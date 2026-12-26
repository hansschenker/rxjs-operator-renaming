# Practical RxJS Operator Naming Scheme

*Hans Schenker and ChatGPT (OpenAI) · RxJS 7.8.2*

Two readers see `takeLastCount(3)` for the first time. One asks, “Which values do we keep?” The other asks, “What does the 3 mean?” The word **Last** answers the first question. **Count** answers the second.

> **Operator Name = Behavioral Root + [Explicit Behavioral Modifier] + [Explicit Input Form]**

Brackets mean optional. Keep a word when it helps a reader predict the behavior or choose an input. Leave the actual value or function in the argument list.

[Open the interactive Naming Test](https://netxpert.ch/rxjs-operator-renaming/#test) · [Compare all 114 names](#naming-test) · [Download the interactive table](https://github.com/hansschenker/rxjs-operator-renaming/raw/refs/heads/main/index.html) · [Verify the comparison](#verification)

**Start here** · [62 Behavioral Roots](naming-lessons.md#behavioral-roots) → [14 Modifiers](naming-lessons.md#modifiers) → [16 Input Forms](naming-lessons.md#input-forms) → [114 names](#naming-test)

## Read the name

| Part | Question | Example |
| --- | --- | --- |
| Behavioral Root | What does the operator do? | `take` keeps values. |
| Explicit Behavioral Modifier | Which variation applies? | `Last` selects from the end. |
| Explicit Input Form | What should I supply? | `Count` asks for a number of values. |

Try the real RxJS call `takeLast(3)` with the values 1, 2, 3, 4, 5. On normal completion it delivers 3, 4 and 5 separately. Disconnect before completion and no retained value reaches the observer. The proposed spelling tells us which values to expect. We still need the completion rule to predict when they arrive.

| Behavioral Root | Explicit Behavioral Modifier | Explicit Input Form | Name in the test |
| --- | --- | --- | --- |
| `map` | — | — | `map` |
| `take` | — | `Count` | `takeCount` |
| `take` | `Last` | `Count` | `takeLastCount` |
| `buffer` | — | `Signal` | `bufferSignal` |
| `audit` | — | `When` | `auditWhen` |
| `distinct` | `Consecutive` | `Key` | `distinctConsecutiveKey` |
| `merge` | `Map` | — | `mergeMap` |
| `merge` | `Map` | `To` | `mergeMapTo` |
| `publish` | `Current` | `FromInitial` | `publishCurrentFromInitial` |

### Family and root

A **family** groups operators by the job they do. A **root** is the part of the name we recognize first. It can be an action such as `take` or a policy such as `merge`. Compare `mergeWith`, `mergeMap` and `mergeScan`. Each allows overlap, but the jobs are forwarding, flattening and accumulating state through Branches.

Keep `mergeMap` and `mergeAll` distinct. In the first, a projection describes a Branch for each admitted input. In the second, the source supplies Branches directly. Both flatten. Some familiar phrases, such as `withLatestFrom`, stay together as a single root in this test.

### Signal or When?

Imagine a Save button. Should we pass the sequence of clicks, or a function that chooses the next closing condition?

| Teaching expression | What the caller supplies | What happens |
| --- | --- | --- |
| `bufferSignal(save$)` | A Control Source directly | Each Save value releases a Batch and opens another. The same control connection stays active. |
| `bufferWhen(() => save$)` | A Control Source factory | Each new Batch asks the factory for its closing source. Even if it returns the same Observable, the control connection is renewed. |
| `auditWhen(selectDuration)` | A Control Source selector | An input starts a period when none is active. The first duration value releases the latest pending item. |
| `bufferCount(5, 2)` | A size and a start interval measured in values | Each full Batch holds five values. A new Batch starts every two values. |

**Signal** means “use this Control Source.” **When** means “call this function to obtain the Control Source.” The root determines when the function runs. In RxJS the accepted inputs can include other forms of `ObservableInput`.

### How much history matters?

Feed A, B, A into both versions. The proposed `distinctHistory` gives A, B by default. The proposed `distinctConsecutive` gives A, B, A. For `distinctConsecutiveKey('id')`, compare the named property with that of the last accepted item. These names expose the scope of the comparison.

### What does a new observer receive?

For the proposed `publishCurrentFromInitial(0)`, the caller supplies the initial value 0. Before the source sends its first value, a new observer receives 0. Once the shared source has delivered 20, a new observer receives 20 while the sequence remains active. After completion, a new observer receives completion alone. The RxJS 7.8.2 spelling is [`publishBehavior`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publishBehavior.ts).

## Essential Statement

> **A well-designed operator name makes implicit behavior explicit, reveals the expected input form and enables the programmer to predict the behavior before consulting the documentation.**

## Naming Test

**114 original names · 23 changes · 91 retained.** The changed rows come first. Each original name links to its RxJS 7.8.2 implementation. Use the original names in RxJS code. The second column records teaching proposals. For the separate alias project, see its [migration tables](https://github.com/hansschenker/rxjs-operator-renaming-claude/blob/d75b5d4febe6debc7001a75810080960243bc264/MIGRATION.md).

Of the 23 changes, 19 introduce proposed spellings. Four select an existing name for the same exported function. These pairs are `combineAll` → `combineLatestAll`, `exhaust` → `exhaustAll`, `flatMap` → `mergeMap` and the pipeable `onErrorResumeNext` → `onErrorResumeNextWith`.

<!-- naming-table:start -->

| Original name | New name |
| --- | --- |
| [`audit`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/audit.ts) | `auditWhen` |
| [`buffer`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/buffer.ts) | `bufferSignal` |
| [`bufferToggle`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferToggle.ts) | `bufferOpenClose` |
| [`combineAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/combineAll.ts) | `combineLatestAll` |
| [`connect`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/connect.ts) | `connectScoped` |
| [`debounce`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/debounce.ts) | `debounceWhen` |
| [`delay`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/delay.ts) | `delayTime` |
| [`distinct`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinct.ts) | `distinctHistory` |
| [`distinctUntilChanged`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinctUntilChanged.ts) | `distinctConsecutive` |
| [`distinctUntilKeyChanged`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinctUntilKeyChanged.ts) | `distinctConsecutiveKey` |
| [`exhaust`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/exhaust.ts) | `exhaustAll` |
| [`flatMap`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/flatMap.ts) | `mergeMap` |
| [`onErrorResumeNext`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/onErrorResumeNextWith.ts) | `onErrorResumeNextWith` |
| [`pluck`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pluck.ts) | `pluckPath` |
| [`publishBehavior`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publishBehavior.ts) | `publishCurrentFromInitial` |
| [`sample`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sample.ts) | `sampleSignal` |
| [`skip`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skip.ts) | `skipCount` |
| [`skipLast`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skipLast.ts) | `skipLastCount` |
| [`take`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/take.ts) | `takeCount` |
| [`takeLast`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeLast.ts) | `takeLastCount` |
| [`throttle`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/throttle.ts) | `throttleWhen` |
| [`window`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/window.ts) | `windowSignal` |
| [`windowToggle`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/windowToggle.ts) | `windowOpenClose` |
| [`auditTime`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/auditTime.ts) | `auditTime` |
| [`bufferCount`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferCount.ts) | `bufferCount` |
| [`bufferTime`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferTime.ts) | `bufferTime` |
| [`bufferWhen`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferWhen.ts) | `bufferWhen` |
| [`catchError`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/catchError.ts) | `catchError` |
| [`combineLatest`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/combineLatest.ts) | `combineLatest` |
| [`combineLatestAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/combineLatestAll.ts) | `combineLatestAll` |
| [`combineLatestWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/combineLatestWith.ts) | `combineLatestWith` |
| [`concat`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/concat.ts) | `concat` |
| [`concatAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/concatAll.ts) | `concatAll` |
| [`concatMap`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/concatMap.ts) | `concatMap` |
| [`concatMapTo`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/concatMapTo.ts) | `concatMapTo` |
| [`concatWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/concatWith.ts) | `concatWith` |
| [`count`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/count.ts) | `count` |
| [`debounceTime`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/debounceTime.ts) | `debounceTime` |
| [`defaultIfEmpty`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/defaultIfEmpty.ts) | `defaultIfEmpty` |
| [`delayWhen`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/delayWhen.ts) | `delayWhen` |
| [`dematerialize`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/dematerialize.ts) | `dematerialize` |
| [`elementAt`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/elementAt.ts) | `elementAt` |
| [`endWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/endWith.ts) | `endWith` |
| [`every`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/every.ts) | `every` |
| [`exhaustAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/exhaustAll.ts) | `exhaustAll` |
| [`exhaustMap`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/exhaustMap.ts) | `exhaustMap` |
| [`expand`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/expand.ts) | `expand` |
| [`filter`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/filter.ts) | `filter` |
| [`finalize`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/finalize.ts) | `finalize` |
| [`find`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/find.ts) | `find` |
| [`findIndex`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/findIndex.ts) | `findIndex` |
| [`first`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/first.ts) | `first` |
| [`groupBy`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/groupBy.ts) | `groupBy` |
| [`ignoreElements`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/ignoreElements.ts) | `ignoreElements` |
| [`isEmpty`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/isEmpty.ts) | `isEmpty` |
| [`last`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/last.ts) | `last` |
| [`map`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/map.ts) | `map` |
| [`mapTo`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mapTo.ts) | `mapTo` |
| [`materialize`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/materialize.ts) | `materialize` |
| [`max`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/max.ts) | `max` |
| [`merge`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/merge.ts) | `merge` |
| [`mergeAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeAll.ts) | `mergeAll` |
| [`mergeMap`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeMap.ts) | `mergeMap` |
| [`mergeMapTo`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeMapTo.ts) | `mergeMapTo` |
| [`mergeScan`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeScan.ts) | `mergeScan` |
| [`mergeWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeWith.ts) | `mergeWith` |
| [`min`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/min.ts) | `min` |
| [`multicast`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/multicast.ts) | `multicast` |
| [`observeOn`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/observeOn.ts) | `observeOn` |
| [`onErrorResumeNextWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/onErrorResumeNextWith.ts) | `onErrorResumeNextWith` |
| [`pairwise`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pairwise.ts) | `pairwise` |
| [`partition`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/partition.ts) | `partition` |
| [`publish`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publish.ts) | `publish` |
| [`publishLast`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publishLast.ts) | `publishLast` |
| [`publishReplay`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publishReplay.ts) | `publishReplay` |
| [`race`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/race.ts) | `race` |
| [`raceWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/raceWith.ts) | `raceWith` |
| [`reduce`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/reduce.ts) | `reduce` |
| [`refCount`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/refCount.ts) | `refCount` |
| [`repeat`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/repeat.ts) | `repeat` |
| [`repeatWhen`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/repeatWhen.ts) | `repeatWhen` |
| [`retry`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/retry.ts) | `retry` |
| [`retryWhen`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/retryWhen.ts) | `retryWhen` |
| [`sampleTime`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sampleTime.ts) | `sampleTime` |
| [`scan`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/scan.ts) | `scan` |
| [`sequenceEqual`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sequenceEqual.ts) | `sequenceEqual` |
| [`share`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/share.ts) | `share` |
| [`shareReplay`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/shareReplay.ts) | `shareReplay` |
| [`single`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/single.ts) | `single` |
| [`skipUntil`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skipUntil.ts) | `skipUntil` |
| [`skipWhile`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skipWhile.ts) | `skipWhile` |
| [`startWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/startWith.ts) | `startWith` |
| [`subscribeOn`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/subscribeOn.ts) | `subscribeOn` |
| [`switchAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchAll.ts) | `switchAll` |
| [`switchMap`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchMap.ts) | `switchMap` |
| [`switchMapTo`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchMapTo.ts) | `switchMapTo` |
| [`switchScan`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchScan.ts) | `switchScan` |
| [`takeUntil`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeUntil.ts) | `takeUntil` |
| [`takeWhile`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeWhile.ts) | `takeWhile` |
| [`tap`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/tap.ts) | `tap` |
| [`throttleTime`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/throttleTime.ts) | `throttleTime` |
| [`throwIfEmpty`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/throwIfEmpty.ts) | `throwIfEmpty` |
| [`timeInterval`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timeInterval.ts) | `timeInterval` |
| [`timeout`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timeout.ts) | `timeout` |
| [`timeoutWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timeoutWith.ts) | `timeoutWith` |
| [`timestamp`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timestamp.ts) | `timestamp` |
| [`toArray`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/toArray.ts) | `toArray` |
| [`windowCount`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/windowCount.ts) | `windowCount` |
| [`windowTime`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/windowTime.ts) | `windowTime` |
| [`windowWhen`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/windowWhen.ts) | `windowWhen` |
| [`withLatestFrom`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/withLatestFrom.ts) | `withLatestFrom` |
| [`zip`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/zip.ts) | `zip` |
| [`zipAll`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/zipAll.ts) | `zipAll` |
| [`zipWith`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/zipWith.ts) | `zipWith` |

<!-- naming-table:end -->

## Verification

The inventory counts pipeable **names**, including deprecated spellings, across [rxjs/operators](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/operators/index.ts) and [rxjs](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/index.ts). The subpath supplies 113 names. The root also supplies `onErrorResumeNextWith`. Seven names have a different role at the root. For `combineLatest`, `concat`, `merge`, `onErrorResumeNext`, `partition`, `race` and `zip`, the table describes the pipeable imports from `rxjs/operators`.

After `npm ci`, run `npm test`. The check compares the two editions, verifies coverage and tests that a shared proposed name always refers to the same exported function. The installed library decides identity. The tests also check selected predictions against RxJS on a virtual clock, including when a Branch is disconnected and when a Control Source is renewed. The naming choices remain open to discussion.

To revise the comparison, edit the `namingRows`, `vocabulary` and `groups` data in `index.html`, then run `node scripts/check-naming-test.mjs --write` to refresh this table and the three teaching lists.
