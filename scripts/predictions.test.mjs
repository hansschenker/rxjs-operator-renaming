import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  auditTime, buffer, bufferWhen, concatMap, debounceTime, distinct, distinctUntilChanged,
  exhaustMap, filter, map, mergeMap, of, publishBehavior, reduce, scan, skip,
  Subject, switchMap, take, takeLast,
} from 'rxjs'
import { TestScheduler } from 'rxjs/testing'

const run = work => new TestScheduler((actual, expected) => {
  assert.deepEqual(actual, expected)
}).run(work)

test('Follow one value through map, filter, take and skip', () => {
  const cases = [
    [map(n => n * 2), [2, 4, 6]],
    [filter(n => n > 1), [2, 3]],
    [take(2), [1, 2]],
    [skip(2), [3]],
  ]
  for (const [operation, expected] of cases) {
    const seen = []
    of(1, 2, 3).pipe(operation).subscribe(value => seen.push(value))
    assert.deepEqual(seen, expected)
  }
})

test('Count and LastCount differ in both selection and lifetime', () => {
  run(({ cold, expectObservable, expectSubscriptions }) => {
    const source = cold('a-b-c-|')
    expectObservable(source.pipe(take(2))).toBe('a-(b|)')
    expectObservable(source.pipe(takeLast(2))).toBe('------(bc|)')
    expectObservable(source.pipe(takeLast(2)), '^----!').toBe('-----')
    expectSubscriptions(source.subscriptions).toBe(['^-!', '^-----!', '^----!'])
  })
})

test('History remembers the first A across an intervening B', () => {
  run(({ cold, expectObservable }) => {
    const source = cold('a-a-b-a-|')
    expectObservable(source.pipe(distinct())).toBe('a---b---|')
    expectObservable(source.pipe(distinctUntilChanged())).toBe('a---b-a-|')
  })
})

test('scan shows each total while reduce waits for completion', () => {
  run(({ cold, expectObservable }) => {
    const source = cold('a-b-c-|', { a: 1, b: 2, c: 3 })
    const add = (a, b) => a + b
    expectObservable(source.pipe(scan(add, 0))).toBe('a-b-c-|', { a: 1, b: 3, c: 6 })
    expectObservable(source.pipe(reduce(add, 0))).toBe('------(c|)', { c: 6 })
  })
})

for (const [operator, output, first, second] of [
  [mergeMap,   '---b(a|)', '^---!', '--^!'],
  [concatMap,  '----a(b|)', '^---!', '----^!'],
  [switchMap,  '---(b|)', '^-!', '--^!'],
  [exhaustMap, '----(a|)', '^---!', null],
]) {
  test(operator.name + ' decides when a new Branch can run', () => {
    run(({ cold, expectObservable, expectSubscriptions }) => {
      const inputs = cold('a-b|')
      const a = cold('----(a|)')
      const b = cold('-(b|)')
      const lookup = key => key === 'a' ? a : b
      expectObservable(inputs.pipe(operator(lookup))).toBe(output)
      expectSubscriptions(a.subscriptions).toBe(first)
      expectSubscriptions(b.subscriptions).toBe(second === null ? [] : [second])
    })
  })
}

test('A second arrival moves the debounce deadline but leaves the audit deadline in place', () => {
  run(({ cold, expectObservable }) => {
    const source = cold('a 39ms b 209ms |')
    expectObservable(source.pipe(auditTime(100))).toBe('100ms b 149ms |')
    expectObservable(source.pipe(debounceTime(100))).toBe('140ms b 109ms |')
  })
})

for (const factory of [false, true]) {
  test(factory ? 'When renews the control connection' : 'Signal keeps one control connection', () => {
    run(({ cold, hot, expectObservable, expectSubscriptions }) => {
      const source = cold('a-b---c---|')
      const save = hot('----s---s')
      const operation = factory ? bufferWhen(() => save) : buffer(save)
      expectObservable(source.pipe(operation)).toBe('----x---y-(z|)', {
        x: ['a', 'b'], y: ['c'], z: [],
      })
      expectSubscriptions(save.subscriptions).toBe(factory
        ? ['^---!', '----^---!', '--------^-!']
        : ['^---------!'])
    })
  })
}

test('CurrentFromInitial delivers the initial value, then the latest value, then completion alone', () => {
  const source = new Subject()
  const shared = source.pipe(publishBehavior(0))
  const join = () => {
    const seen = []
    shared.subscribe({ next: value => seen.push(value), complete: () => seen.push('|') })
    return seen
  }
  const first = join()
  assert.deepEqual(first, [0])
  shared.connect()
  source.next(10)
  source.next(20)
  const second = join()
  assert.deepEqual(second, [20])
  source.complete()
  assert.deepEqual(first, [0, 10, 20, '|'])
  assert.deepEqual(second, [20, '|'])
  assert.deepEqual(join(), ['|'])
})
