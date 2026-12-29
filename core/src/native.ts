// QCalc core: what the page asks of the phone (2.2.1, refactor/native-calls-221, D-130). Every method of the app's Java that the page may call
// (window.QalcNative: JsApi of MainActivity.java), in one list, each with what happens when the phone cannot do it. Until then some of them only
// wrote it to the log, and the button did nothing: "Share" with a text of over 100,000 characters, "Print", a link with no browser.
// tests/refactor/native-calls.cjs keeps the list, the Java and the page together: a method or a call that is not here, or a failure in the Java
// that is not told, stops CI.

/**
 * How the page learns that it failed:
 *   answer  the request is answered with ok: false
 *   value   the value given back says it (why: which value)
 *   event   an event of its own (event: its name), with the error in it
 *   say     the event "nativefail": the page says it in a toast
 *   quiet   nothing is said (why)
 */
export type Failure =
  | { readonly how: 'answer' }
  | { readonly how: 'value'; readonly why: string }
  | { readonly how: 'event'; readonly event: string }
  | { readonly how: 'say' }
  | { readonly how: 'quiet'; readonly why: string };

const answer: Failure = Object.freeze({ how: 'answer' }), say: Failure = Object.freeze({ how: 'say' });
const value = (why: string): Failure => Object.freeze({ how: 'value', why });
const event = (name: string): Failure => Object.freeze({ how: 'event', event: name });
const quiet = (why: string): Failure => Object.freeze({ how: 'quiet', why });

/** The methods, by name. */
export const CALLS: { readonly [name: string]: Failure } = Object.freeze({
  // the engines
  send: answer, giacSend: answer, updateRates: answer,
  cancel: quiet('the calculation still ends at its time limit'), giacCancel: quiet('the calculation still ends at its time limit'),
  giacPresent: value('false: the engine works alone'), autoRatesAllowed: value('true: as before it was asked'),
  // the state and the language
  loadState: value('null: the copy of the page is used'), saveState: say,
  startLang: value('en'), deviceLocale: value('empty: the locale of the page'), deviceLang: value('en'), setLangAuto: value('en'),
  setLang: quiet('the page keeps the language itself'),
  // the screen, and what the phone is
  setBarColors: quiet('a colour'), setAppearance: quiet('a colour'), pageReady: quiet('PageQueue.waited gives what waits after 15 s'),
  clipState: value('empty: nothing is offered'), clipText: value('empty: the page says that there is nothing to paste'),
  appInfo: value('what could be read'), techInfo: value('what could be read'), startTimes: value('no line of the times in About'), rendererGone: value('false: the record of the page says it'), installTime: value('0: not known'),
  // QCalc Pro and the review
  proInfo: value('billing none'), buyPro: say, restorePro: say, refreshPro: quiet('asked by the page itself; the state stays'),
  setTestPro: quiet('a test build only'), reviewAvailable: value('false'), requestReview: quiet('Google Play decides whether its sheet is shown'),
  // the widget and the tile
  setWidget: quiet('drawn again at the next answer'), setQuickLabels: quiet('drawn again at the next start'), pinWidget: value('failed: the steps by hand are shown'),
  widgetCount: value('0'), addTile: event('quick'),
  // what a tap asks for
  copy: say, openUrl: say, shareText: say, printHtml: say, arSettings: say,
  shareImage: event('shared'), saveFile: event('saved'), openTextFile: event('import'), openBackupFile: event('backupfile'), openCadFile: event('cadfile'),
  // the large files of the CAD tool, the realistic view, AR
  cadPart: value('empty'), cadDone: quiet('memory given back later'), occtSize: value('-1'), occtPart: value('empty'), occtDone: quiet('memory given back later'),
  realBegin: value('false: drawn by the page'), realPart: value('false: drawn by the page'), realOpen: event('realview'),
  arState: value('error'), arStart: event('armeasure')
});

/** Whether a failure told by "nativefail" is said: not for a method that is quiet, and for one that is not known, yes. */
export function said(name: string): boolean {
  return !(Object.prototype.hasOwnProperty.call(CALLS, name) && CALLS[name].how === 'quiet');
}
