# Reading RxJS operator names

*Hans Schenker and ChatGPT (OpenAI) · RxJS 7.8.2*

[1. Behavioral roots](#behavioral-roots) · [2. Modifiers](#modifiers) · [3. Input forms](#input-forms) · [4. Naming Test](practical-naming.md#naming-test)

**Start with the verb.** Imagine sending 1, 2 and 3, then completing. Does the observer receive a new number for every input, just the numbers that pass a test, or one final answer? Read the first two columns below, cover the last one and make a prediction.

[Start the interactive lessons](https://netxpert.ch/rxjs-operator-renaming/) to reveal the answers one at a time. You can also [download the lessons](https://github.com/hansschenker/rxjs-operator-renaming/raw/refs/heads/main/index.html) or [read the full scheme](practical-naming.md).

> **Operator Name = Behavioral Root + [Explicit Behavioral Modifier] + [Explicit Input Form]**

The lists count distinct parts of the **proposed** names. Examples use **original RxJS calls** so you can try them. Each example links to the implementation. Some roots work alone. Others, such as `switch`, need an ending to form an operator name. Read familiar phrases such as `withLatestFrom` as a unit.

## Behavioral roots

**62 roots in nine lessons.** A root describes an action or strategy. Start with one lesson and compare its examples. The lesson groups give a reading order, independent of the project’s operator families.

Read each example as one subscription unless it describes shared work. Assume normal completion for finite lists unless stated otherwise. In timing examples, connect at 0 ms. Names such as `add`, `lookup` and `isEven` stand for your functions. Use `partition` from `rxjs/operators` in its pipeable example and the source-creation function `merge` from `rxjs` inside `connect`.

<!-- root:start -->

### 1. Follow one value

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `map` | Transform each incoming value. | [`map(n => n * 2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/map.ts) | 1, 2, 3 become 2, 4, 6. The function supplies the arithmetic. |
| `filter` | Let a value through when a test passes. | [`filter(n => n > 1)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/filter.ts) | 1, 2, 3 become 2, 3. Rejecting 1 leaves the connection open. |
| `take` | Keep the part of the sequence you need. | [`take(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/take.ts) | 1, 2, 3 give 1, 2. The result completes after 2 and closes its upstream connection. |
| `skip` | Leave out part of the sequence. | [`skip(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/skip.ts) | 1, 2, 3 give only 3. The first two values pass without reaching the observer. |
| `tap` | Perform an action as a notification passes. | [`tap(log)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/tap.ts) | If log records 4 and returns 9, the observer still receives 4. |
| `pluck` | Read a value at a property path. | [`pluck('station', 'name')`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pluck.ts) | A station named Bern gives Bern. A missing path gives undefined. |
| `ignore` | Suppress the values while preserving terminal events. | [`ignoreElements()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/ignoreElements.ts) | 1 and 2 followed by completion give only completion. |

### 2. Choose a position or a match

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `first` | Take the first value that qualifies, then finish. | [`first(n => n > 2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/first.ts) | 1, 4, 3 give 4. With no match and no default, completion raises EmptyError. |
| `last` | Remember the last qualifying value until completion. | [`last()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/last.ts) | 1, 4, 3 give 3 only when the source completes. |
| `element` | Choose by a zero-based position. | [`elementAt(1)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/elementAt.ts) | A, B, C give B. Position 0 is the first value. |
| `find` | Stop at the first match or report that none was found. | [`find(n => n > 5)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/find.ts) | 1, 2, 3 followed by completion give undefined. |
| `single` | Require exactly one qualifying value. | [`single(n => n > 5)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/single.ts) | 6 followed by 7 proves there are too many matches and raises an error. |
| `every` | Check whether all values pass a test. | [`every(n => n > 0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/every.ts) | 3, 0, 2 give false as soon as 0 arrives. |
| `isEmpty` | Check whether the source finishes without a value. | [`isEmpty()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/isEmpty.ts) | A first value proves false immediately. Empty completion proves true. |
| `distinct` | Suppress repetitions according to the chosen memory rule. | [`distinct()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinct.ts) | A, B, A give A, B. The default remembers the first A even after B. |

### 3. Remember earlier values

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `pairwise` | Keep adjacent values together in pairs. | [`pairwise()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pairwise.ts) | 1, 2, 3 give [1, 2] and [2, 3]. The first value alone cannot make a pair. |
| `scan` | Deliver each successive accumulated state. | [`scan(add, 0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/scan.ts) | With addition, 1, 2, 3 give 1, 3, 6. The starting state 0 is not emitted on its own. |
| `reduce` | Deliver the accumulated result on completion. | [`reduce(add, 0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/reduce.ts) | The same 1, 2, 3 give just 6 when the source completes. |
| `count` | Count qualifying values and report the total on completion. | [`count(n => n > 1)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/count.ts) | 1, 2, 3 give a final count of 2. |
| `min` | Keep the smallest value and deliver it on completion. | [`min()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/min.ts) | 3, 1, 2 give 1 when the source completes. |
| `max` | Keep the largest value and deliver it on completion. | [`max()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/max.ts) | 3, 1, 2 give 3 when the source completes. |
| `toArray` | Collect all values into one array at completion. | [`toArray()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/toArray.ts) | 1, 2, 3 give a single [1, 2, 3]. If the source stays open, no array is delivered. |

### 4. Form groups and control boundaries

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `buffer` | Collect values into a Batch and release it at a boundary. | [`bufferCount(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferCount.ts) | 1, 2, 3 give [1, 2]. Normal completion releases the remaining [3]. |
| `window` | Open a live Chunk whose values can be observed as they arrive. | [`windowCount(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/windowCount.ts) | With immediate connections, the first Chunk delivers 1 and 2. The second starts with 3. |
| `group` | Route values with the same key to the same active group. | [`groupBy(n => n % 2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/groupBy.ts) | 1 and 3 go to the odd group. 2 goes to the even group. |
| `partition` | Describe two outputs using a test and its opposite. | [`partition(isEven)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/partition.ts) | 1, 2, 3 give 2 on one output and 1, 3 on the other. Separate subscriptions can repeat unshared work. |
| `start` | Supply values before connecting to the source. | [`startWith(0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/startWith.ts) | A source of 1, 2 produces 0, 1, 2 for the observer. |
| `end` | Append values after normal completion. | [`endWith('done')`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/endWith.ts) | A successful end adds done. An error or cancellation skips it. |

### 5. Decide what happens when work overlaps

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `merge` | Allow work to overlap and forward results as they arrive. | [`mergeMap(lookup, 2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeMap.ts) | Two searches may run together. A third waits for room. The second can reply first. |
| `concat` | Wait for earlier work to complete before starting the next. | [`concatMap(lookup)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/concatMap.ts) | If B arrives while A is active, B waits. If A never completes, B stays queued. |
| `switch` | Replace the current Branch when a new one is chosen. | [`switchMap(lookup)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchMap.ts) | B disconnects A. Later A replies cannot reach the observer. Physical cancellation depends on the source. |
| `exhaust` | Ignore new work while a Branch is active. | [`exhaustMap(save)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/exhaustMap.ts) | Press Save twice while the first save is running. Only the first press starts a save. |
| `expand` | Use each value to describe possible successors. | [`expand(nextPage, 1)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/expand.ts) | The first page supplies the next address. Returning EMPTY for the last page ends that chain. |

### 6. Coordinate several sequences

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `combine` | Build one result from values supplied by several inputs. | [`combineLatestWith(b$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/combineLatestWith.ts) | After both inputs have a value, a new value from either input updates the pair. |
| `withLatestFrom` | Read other inputs when the main input delivers a value. | [`withLatestFrom(state$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/withLatestFrom.ts) | A click reads the latest state once state has emitted. A state change alone produces no output. |
| `zip` | Match values by position, consuming each matched value once. | [`zipWith(b$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/zipWith.ts) | A, B on one input and 1, 2 on the other give [A, 1] and [B, 2]. |
| `race` | Let the first notification decide the result. | [`raceWith(b$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/raceWith.ts) | A value can win and disconnect competitors. An early completion or error can end the race before any value. |
| `sequenceEqual` | Compare two sequences in order, including length. | [`sequenceEqual(other$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sequenceEqual.ts) | A, B and A, B, C have matching prefixes but different lengths. The result is false. |

### 7. Decide when to deliver

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `audit` | Start a period on an arrival and release the latest pending value at its end. | [`auditTime(100)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/auditTime.ts) | A at 0 ms and B at 40 ms give B at 100 ms. B does not restart the period. |
| `debounce` | Wait for a quiet period after the most recent arrival. | [`debounceTime(100)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/debounceTime.ts) | A at 0 ms and B at 40 ms give B at 140 ms if the source stays open and quiet. |
| `sample` | Read a fresh latest value when a separate trigger fires. | [`sampleTime(100)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/sampleTime.ts) | A at 10 ms and B at 40 ms give B at the 100 ms tick. The 200 ms tick adds nothing without fresh input. |
| `throttle` | Limit delivery while a suppression period is active. | [`throttleTime(100)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/throttleTime.ts) | By default A at 0 ms passes and B at 40 ms is ignored. Settings can change which edge releases a value. |
| `delay` | Postpone delivery of individual values. | [`delay(100)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/delay.ts) | A at 0 ms and B at 40 ms arrive at 100 and 140 ms on the same clock. |
| `timeout` | Enforce a deadline for the expected arrival. | [`timeout({ first: 100 })`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timeout.ts) | If the source stays open and silent for 100 ms, the result raises TimeoutError. |
| `time` | Measure the elapsed interval between arrivals. | [`timeInterval()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timeInterval.ts) | Connect at 0 ms. Values at 30 and 50 ms carry intervals of 30 and 20 ms. |
| `timestamp` | Attach the current clock reading to each value. | [`timestamp(clock)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timestamp.ts) | When the clock reads 50, the value carries timestamp 50 regardless of the previous arrival. |

### 8. Handle endings and a fresh start

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `default` | Supply a fallback value when the condition holds. | [`defaultIfEmpty(0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/defaultIfEmpty.ts) | Empty completion gives 0. A value of 5 followed by completion gives only 5. |
| `throw` | Turn the specified condition into an error. | [`throwIfEmpty()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/throwIfEmpty.ts) | An empty completion produces EmptyError. A source that emitted 5 completes normally. |
| `catch` | Choose what to connect to after an error. | [`catchError(() => of(0))`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/catchError.ts) | A value of 5 followed by an error gives 5, then 0 from the replacement, then completion. |
| `retry` | Reconnect to the source after failure. | [`retry(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/retry.ts) | Two retries allow up to three attempts including the original one. |
| `repeat` | Reconnect to the source after normal completion. | [`repeat(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/repeat.ts) | A source that emits A and completes runs twice in total, giving A, A. |
| `onErrorResumeNext` | Advance to another input after completion or error. | [`onErrorResumeNextWith(b$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/onErrorResumeNextWith.ts) | An error in A is suppressed and B starts. Normal completion of A also starts B. |
| `finalize` | Run cleanup when the connection closes. | [`finalize(cleanup)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/finalize.ts) | Leaving early runs cleanup even though the observer receives no completion. |
| `materialize` | Represent notifications as ordinary values. | [`materialize()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/materialize.ts) | A source error becomes an error notification value followed by normal completion. |
| `dematerialize` | Treat notification values as actual sequence events. | [`dematerialize()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/dematerialize.ts) | A value representing completion closes the result and stops later values. |

### 9. Schedule, share and disconnect

| Root | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `subscribe` | Choose when to connect upstream. | [`subscribeOn(asyncScheduler)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/subscribeOn.ts) | The upstream subscription is scheduled. Leaving before it runs can prevent the source from starting. |
| `observe` | Choose when notifications reach the observer. | [`observeOn(asyncScheduler)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/observeOn.ts) | A source may finish producing synchronously while delivery is still scheduled. |
| `publish` | Let observers join a shared sequence with explicit connection control. | [`publish()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publish.ts) | Two observers can join first. Calling connect() then connects both to one source execution. |
| `connect` | Share one source execution inside a selector. | [`connect(s => merge(s, s))`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/connect.ts) | A single source value reaches two paths in the selector, so the result receives it twice. |
| `multicast` | Distribute one source through a chosen Subject. | [`multicast(() => new Subject())`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/multicast.ts) | With this plain Subject and an explicit connection, late observers see only future values. |
| `share` | Let overlapping observers share one upstream connection. | [`share()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/share.ts) | Under the defaults, closing one of two observers leaves the source active. Closing the last disconnects the still-active source. |
| `refCount` | Tie the upstream connection to the number of observers. | [`refCount()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/refCount.ts) | For a published source, the first observer connects. The last departure disconnects an active source. |

<!-- root:end -->

## Modifiers

**14 modifiers.** An explicit behavioral modifier narrows the root’s meaning. Start with `History` and `Consecutive`. Would the second A in A, B, A reach the observer? Try both rules before looking at the results.

<!-- modifier:start -->

| Modifier | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `Consecutive` | Compare each arrival with the last value that passed. | [`distinctUntilChanged()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinctUntilChanged.ts) | A, A, B, A gives A, B, A. |
| `Current` | Give each joining observer the current value immediately while the shared sequence is active. | [`publishBehavior(0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publishBehavior.ts) | After the source sends 10 and 20, a new observer immediately receives 20. |
| `Elements` | Suppress values while passing completion or error through. | [`ignoreElements()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/ignoreElements.ts) | A, B and completion give only completion. |
| `Error` | Act when the source reports a failure. | [`catchError(() => of('offline'))`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/catchError.ts) | If A arrives and the source fails, you get A, then offline, then completion. |
| `History` | Remember which values or keys have appeared since the start or the last reset. | [`distinct()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinct.ts) | A, B, A gives A, B. |
| `IfEmpty` | Act only when the source completes without having supplied a value. | [`defaultIfEmpty(0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/defaultIfEmpty.ts) | An empty sequence gives 0. A sequence containing 7 gives just 7. |
| `Index` | Report the position of the first match, counting from zero. | [`findIndex(n => n > 5)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/findIndex.ts) | For 2, 4, 9 the first match is at index 2. |
| `Interval` | Measure elapsed time since connection for the first value and since the previous arrival thereafter. | [`timeInterval()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/timeInterval.ts) | If A arrives at 10 ms and B at 35 ms, their intervals are 10 ms and 25 ms. |
| `Last` | Select the end of the sequence for the root’s action. | [`takeLast(2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeLast.ts) | When A, B, C completes, you receive B and C. |
| `Latest` | Once every input has emitted, combine the most recent value from each whenever any input changes. | [`combineLatestWith(price$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/combineLatestWith.ts) | If the quantity stays at 2 and the price changes from 5 to 6, you get [2, 5] then [2, 6]. |
| `Map` | Turn each accepted input into a Branch and forward its values under the root’s policy. | [`switchMap(lookup)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchMap.ts) | A search for Bern disconnects the unfinished search for Ber. |
| `Replay` | Remember earlier values so that a new observer can receive them on joining. | [`shareReplay({ bufferSize: 2, refCount: true })`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/shareReplay.ts) | While one observer stays connected through A, B, C, a second observer joins and receives B, C. |
| `Scan` | Use the current state and input to create a Branch whose outputs become the new state. | [`mergeScan((sum, n) => of(sum + n), 0, 1)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mergeScan.ts) | Inputs 2, 3, 4 give running totals 2, 5, 9. |
| `Scoped` | Share a single source connection among the paths inside one call to the selector. | [`connect(shared$ => merge(shared$, shared$))`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/connect.ts) | When the source emits A once, the two paths deliver A twice. |

<!-- modifier:end -->

## Input forms

**16 input forms.** An explicit input form tells you what to supply. Try `Signal` and `When` first. Do you pass a Control Source directly or provide a function that returns one? In this proposed vocabulary, `On` marks a scheduler in `observeOn` and `subscribeOn`.

<!-- form:start -->

| Input form | What it means | Example in RxJS | What to expect |
| --- | --- | --- | --- |
| `All` | Supply a sequence of Branches and let the root decide how to handle them. | [`switchAll()`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/switchAll.ts) | When Branch B arrives, the operator disconnects Branch A and listens to B. |
| `At` | Supply a position in the sequence, counting from zero. | [`elementAt(1)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/elementAt.ts) | For A, B, C you receive B, then completion. |
| `By` | Supply a function that chooses a group key for each value. | [`groupBy(n => n % 2)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/groupBy.ts) | The numbers 1 and 3 enter the same group. The number 2 enters a different group. |
| `Count` | Supply a number of values to count. | [`bufferCount(3)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferCount.ts) | A, B, C fill one Batch. If D arrives and the source completes, [D] follows. |
| `FromInitial` | Supply the starting value that is current before the source sends anything. | [`publishBehavior(initialValue)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/publishBehavior.ts) | With initialValue set to 0, an observer who joins before the first source value immediately receives 0. |
| `Key` | Supply the name of the property to compare. | [`distinctUntilKeyChanged('id')`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/distinctUntilKeyChanged.ts) | For three records with IDs 7, 7, 8, the first and third pass. |
| `On` | Supply the scheduler that controls when the named step runs. | [`observeOn(asyncScheduler)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/observeOn.ts) | A synchronous source can finish producing A and B before you receive either value. |
| `OpenClose` | Supply an opening source and a function that selects a closing source for each opening. | [`bufferToggle(down$, () => up$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/bufferToggle.ts) | Press, receive A and B, then release. The Batch contains A and B. |
| `Path` | Supply a series of property names to follow inside each value. | [`pluck('user', 'name')`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/pluck.ts) | When the user’s name is Mia, you receive Mia. |
| `Signal` | Supply the control source directly so its values trigger the operator’s action. | [`buffer(save$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/buffer.ts) | After A and B arrive, a save signal releases [A, B]. |
| `Time` | Supply a clock setting such as a duration in milliseconds or, for delay, a date. | [`debounceTime(100)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/debounceTime.ts) | If A arrives at 0 ms and B at 40 ms, then the source stays open and quiet, B is due at 140 ms. |
| `To` | Supply one fixed value or Branch description to use for every accepted input. | [`mapTo(0)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/mapTo.ts) | A, B, C gives 0, 0, 0. |
| `Until` | In takeUntil and skipUntil, supply a control source whose first value ends the current rule. | [`takeUntil(stop$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeUntil.ts) | A stop signal after A closes the result before B can pass. Completing the control source alone does not stop it. |
| `When` | Supply a function that selects or creates a control source when the operator needs one. | [`audit(() => close$)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/audit.ts) | If A starts the wait and B arrives before the closing signal, that signal releases B. |
| `While` | Supply a test that keeps the current rule in force as long as the test succeeds. | [`takeWhile(n => n < 3)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/takeWhile.ts) | For 1, 2, 3, 1 you receive 1 and 2, then completion. |
| `With` | Supply extra inputs or values directly, as required by the root. | [`startWith('ready')`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/startWith.ts) | If the source sends A and B, you receive ready, A, B. |

<!-- form:end -->

## Test your reading

1. Hold `take` fixed. What changes between `takeCount(2)` and `takeLastCount(2)`?
2. Hold `Map` fixed. If A is still active when B arrives, which replies can reach the observer under `mergeMap` and `switchMap`?
3. Hold `buffer` fixed. Which call supplies a function, `bufferSignal(save$)` or `bufferWhen(() => save$)`?

**Check your predictions.** The first two values can be delivered immediately as they arrive. The last two must wait for completion. Merge allows both searches to reply. Switch disconnects A when B arrives. Signal passes the Control Source directly. When asks a function for the Control Source for each new Batch.

[Compare your predictions with the 114 original and proposed names](practical-naming.md#naming-test)
