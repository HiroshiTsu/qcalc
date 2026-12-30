# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,045、ページの関数の一番上の関数 1,842、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25117 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33494 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32489 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26552 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5979 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34419 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24861 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28007 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30235 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15141 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37350 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18567 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27222 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23946 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9973 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21250 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35579 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22939 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22022 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18790 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12512 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23738 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32082 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28448 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19354 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35270 | 146 | tools | 0480-tools-1.js |
| revShells | 18046 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18310 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5277 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15861 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12682 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2911 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11714 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2472 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28629 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9100 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28768 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32361 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 63 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13872 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39568 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5901 | 4 | 2 | commit, commitWork |
| stopping | 5901 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39633 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3721 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5901 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13193 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13872 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38249 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38873 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3721 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2472 | 6 | 1 | applyDualKeys |
| rpnKeys | 2427 | 5 | 1 | buildKeypad |
| digitsSeen | 29644 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37761 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2586 | 2 | 1 | progBand |
| rpnEl | 2786 | 2 | 1 | rpnPaint |
| previewTimer | 3721 | 2 | 1 | exprChanged |
| busyTimer | 5901 | 2 | 1 | commitWork |
| flashTimer | 6272 | 2 | 1 | flashRecorded |
| iRad | 16276 | 2 | 1 | computeCurveSolid |
| engineError | 37761 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 49 | — | 0080-elements-1.js |
| bindPress | 2317 | 25 | — | 0080-elements-1.js |
| openVarPop | 2345 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFindKey | 2393 | 1 | — | 0080-elements-1.js |
| openSymFind | 2394 | 14 | — | 0080-elements-1.js |
| symFields | 2410 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2428 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2474 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2497 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2498 | 12 | — | 0080-elements-1.js |
| setPage | 2510 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2523 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2536 | 9 | — | 0080-elements-1.js |
| progOn | 2556 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2557 | 4 | — | 0080-elements-1.js |
| progType | 2562 | 7 | — | 0080-elements-1.js |
| progInt | 2570 | 5 | — | 0080-elements-1.js |
| progParts | 2575 | 11 | — | 0080-elements-1.js |
| progBand | 2587 | 10 | progEl | 0080-elements-1.js |
| progSave | 2597 | 1 | — | 0080-elements-1.js |
| rpnClean | 2613 | 10 | — | 0080-elements-1.js |
| rpnItem | 2624 | 8 | — | 0080-elements-1.js |
| rpnLine | 2633 | 1 | — | 0080-elements-1.js |
| rpnFill | 2635 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2642 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2649 | 1 | — | 0080-elements-1.js |
| rpnSave | 2651 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2652 | 1 | — | 0080-elements-1.js |
| rpnKey | 2656 | 7 | — | 0080-elements-1.js |
| rpnArg | 2666 | 14 | — | 0080-elements-1.js |
| rpnWork | 2683 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2693 | 1 | — | 0080-elements-1.js |
| rpnTake | 2694 | 16 | — | 0080-elements-1.js |
| rpnOp | 2710 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2735 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2746 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2757 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2763 | 7 | — | 0080-elements-1.js |
| rpnShown | 2774 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2787 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2816 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2819 | 6 | — | 0080-elements-1.js |
| progRefresh | 2826 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2831 | 37 | — | 0080-elements-1.js |
| stepArrow | 2871 | 1 | — | 0080-elements-1.js |
| setExpr | 2903 | 5 | — | 0080-elements-1.js |
| nfOpts | 2912 | 1 | — | 0080-elements-1.js |
| tgt | 2916 | 1 | — | 0080-elements-1.js |
| boxed | 2916 | 1 | — | 0080-elements-1.js |
| targetChanged | 2919 | 1 | — | 0080-elements-1.js |
| boxSelected | 2921 | 1 | — | 0080-elements-1.js |
| stepOver | 2923 | 1 | — | 0080-elements-1.js |
| insert | 2924 | 41 | — | 0080-elements-1.js |
| naturalKey | 2970 | 17 | — | 0080-elements-1.js |
| naturalMove | 2989 | 11 | — | 0080-elements-1.js |
| mlOn | 3008 | 1 | — | 0080-elements-1.js |
| mlSetup | 3018 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3049 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3051 | 1 | — | 0080-elements-1.js |
| mlFromField | 3055 | 23 | — | 0080-elements-1.js |
| mlPlain | 3078 | 5 | — | 0080-elements-1.js |
| mlChanged | 3085 | 9 | — | 0080-elements-1.js |
| mlText | 3094 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3095 | 2 | — | 0080-elements-1.js |
| mlWords | 3098 | 5 | — | 0080-elements-1.js |
| mlInsert | 3104 | 15 | — | 0080-elements-1.js |
| mlAction | 3120 | 8 | — | 0080-elements-1.js |
| action | 3128 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3219 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3333 | 14 | — | 0080-elements-1.js |
| autosize | 3347 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3369 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3376 | 15 | — | 0080-elements-1.js |
| revealX | 3391 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3414 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3453 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3454 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3490 | 1 | — | 0086-key-modes.js |
| kmParen | 3492 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3498 | 5 | — | 0086-key-modes.js |
| kmBuild | 3503 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 5 | — | 0086-key-modes.js |
| kmSync | 3549 | 24 | — | 0086-key-modes.js |
| kmLeave | 3574 | 1 | — | 0086-key-modes.js |
| focusExpr | 3575 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3589 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3609 | 9 | — | 0090-elements-2.js |
| givenRead | 3625 | 61 | — | 0090-elements-2.js |
| stopped | 3687 | 1 | — | 0090-elements-2.js |
| partOnly | 3689 | 14 | — | 0090-elements-2.js |
| leftOver | 3704 | 4 | — | 0090-elements-2.js |
| normalizeField | 3711 | 7 | — | 0090-elements-2.js |
| draftNow | 3723 | 1 | — | 0090-elements-2.js |
| syncTyping | 3764 | 1 | — | 0090-elements-2.js |
| widthsNow | 3769 | 1 | — | 0090-elements-2.js |
| exprChanged | 3772 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3796 | 1 | — | 0090-elements-2.js |
| asRead | 3797 | 1 | — | 0090-elements-2.js |
| treeProblem | 3818 | 30 | — | 0090-elements-2.js |
| isOpen | 3849 | 1 | — | 0090-elements-2.js |
| updateMathView | 3853 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3886 | 9 | — | 0090-elements-2.js |
| mathMarks | 3898 | 9 | — | 0090-elements-2.js |
| naturalSource | 3913 | 8 | — | 0090-elements-2.js |
| revealAt | 3921 | 10 | — | 0090-elements-2.js |
| revealIn | 3932 | 5 | — | 0090-elements-2.js |
| inputNotes | 3983 | 72 | — | 0090-elements-2.js |
| withNotes | 4057 | 10 | — | 0090-elements-2.js |
| previewFor | 4069 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4094 | 9 | — | 0090-elements-2.js |
| previewRefs | 4106 | 9 | — | 0090-elements-2.js |
| stopPreview | 4117 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4118 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4157 | 17 | — | 0090-elements-2.js |
| resultOf | 4176 | 1 | — | 0090-elements-2.js |
| shownText | 4177 | 6 | — | 0090-elements-2.js |
| displayResult | 4183 | 7 | — | 0090-elements-2.js |
| typedAgain | 4194 | 5 | — | 0090-elements-2.js |
| copyResultText | 4199 | 5 | — | 0090-elements-2.js |
| latexOf | 4207 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4241 | 20 | — | 0090-elements-2.js |
| ungroupText | 4263 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4269 | 4 | — | 0090-elements-2.js |
| resultText | 4273 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4284 | 40 | — | 0090-elements-2.js |
| supText | 4337 | 1 | — | 0090-elements-2.js |
| topApprox | 4339 | 13 | — | 0090-elements-2.js |
| answerWords | 4355 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4363 | 1 | — | 0090-elements-2.js |
| solved | 4364 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4367 | 1 | — | 0090-elements-2.js |
| resultLines | 4377 | 7 | — | 0090-elements-2.js |
| hasUnits | 4385 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4393 | 7 | — | 0090-elements-2.js |
| numberNodes | 4403 | 41 | — | 0090-elements-2.js |
| plainInto | 4445 | 14 | — | 0090-elements-2.js |
| groupText | 4465 | 14 | — | 0090-elements-2.js |
| mathWords | 4483 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4547 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4578 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4615 | 13 | — | 0090-elements-2.js |
| showResult | 4629 | 9 | — | 0090-elements-2.js |
| nearFit | 4638 | 12 | — | 0090-elements-2.js |
| showOnly | 4650 | 20 | — | 0090-elements-2.js |
| showReply | 4670 | 1 | — | 0090-elements-2.js |
| fitLines | 4673 | 37 | — | 0090-elements-2.js |
| isMathWord | 4713 | 1 | — | 0090-elements-2.js |
| mathResult | 4716 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4931 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4932 | 6 | — | 0090-elements-2.js |
| argName | 5018 | 8 | — | 0090-elements-2.js |
| argNames | 5026 | 1 | — | 0090-elements-2.js |
| kindText | 5027 | 7 | — | 0090-elements-2.js |
| lineMessage | 5037 | 1 | — | 0090-elements-2.js |
| localMessage | 5038 | 1 | — | 0090-elements-2.js |
| engineMessage | 5039 | 16 | — | 0090-elements-2.js |
| sayable | 5063 | 1 | — | 0090-elements-2.js |
| POLE | 5064 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5065 | 1 | — | 0090-elements-2.js |
| typedCall | 5067 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5071 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5082 | 1 | — | 0100-giac-1.js |
| casKind | 5086 | 4 | — | 0100-giac-1.js |
| lateReply | 5090 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5092 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5105 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5106 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5116 | 7 | — | 0100-giac-1.js |
| casHint | 5124 | 13 | — | 0100-giac-1.js |
| casLoad | 5140 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5144 | 9 | — | 0100-giac-1.js |
| casFailText | 5155 | 1 | — | 0100-giac-1.js |
| casPlain | 5162 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5163 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5168 | 6 | — | 0100-giac-1.js |
| casChecks | 5177 | 1 | — | 0100-giac-1.js |
| casSame | 5178 | 1 | — | 0100-giac-1.js |
| casClose | 5178 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5179 | 1 | — | 0100-giac-1.js |
| casCheck | 5179 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5186 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5216 | 21 | — | 0100-giac-1.js |
| casAngled | 5242 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5248 | 16 | — | 0100-giac-1.js |
| casSigned | 5267 | 9 | — | 0100-giac-1.js |
| casTry | 5277 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5425 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5448 | 65 | — | 0100-giac-1.js |
| whyNone | 5514 | 6 | — | 0100-giac-1.js |
| topArgs | 5521 | 10 | — | 0100-giac-1.js |
| orderNote | 5533 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5536 | 1 | — | 0100-giac-1.js |
| engineForm | 5537 | 1 | — | 0100-giac-1.js |
| exactAgain | 5548 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5559 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5597 | 15 | — | 0100-giac-1.js |
| quantityName | 5612 | 1 | — | 0100-giac-1.js |
| dimText | 5614 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5626 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5636 | 11 | — | 0100-giac-1.js |
| targetOf | 5648 | 19 | — | 0100-giac-1.js |
| dimSum | 5668 | 1 | — | 0100-giac-1.js |
| powersOf | 5669 | 1 | — | 0100-giac-1.js |
| sourceOf | 5671 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5690 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5691 | 1 | — | 0100-giac-1.js |
| otherKind | 5692 | 1 | — | 0100-giac-1.js |
| nearKind | 5695 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5753 | 25 | — | 0100-giac-1.js |
| showPreview | 5786 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5796 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5797 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5798 | 39 | — | 0100-giac-1.js |
| inchHint | 5840 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5854 | 1 | — | 0100-giac-1.js |
| symbolNote | 5857 | 21 | — | 0100-giac-1.js |
| inNote | 5879 | 4 | — | 0100-giac-1.js |
| inchNote | 5883 | 10 | — | 0100-giac-1.js |
| cutMessage | 5894 | 6 | — | 0100-giac-1.js |
| STARTING | 5901 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5916 | 1 | — | 0100-giac-1.js |
| fieldStep | 5917 | 1 | — | 0100-giac-1.js |
| later | 5918 | 1 | — | 0100-giac-1.js |
| waits | 5919 | 1 | — | 0100-giac-1.js |
| commit | 5940 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5959 | 5 | — | 0100-giac-1.js |
| unanswered | 5966 | 7 | — | 0100-giac-1.js |
| exactCame | 5976 | 3 | — | 0100-giac-1.js |
| commitWork | 5979 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6264 | 1 | — | 0100-giac-1.js |
| keptStale | 6265 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6269 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6273 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6284 | 11 | — | 0100-giac-1.js |
| keepLine | 6295 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6336 | 20 | — | 0100-giac-1.js |
| releaseKept | 6358 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6391 | 1 | — | 0100-giac-1.js |
| keptCut | 6398 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6449 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6474 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6507 | 16 | — | 0100-giac-1.js |
| definitionKept | 6525 | 23 | — | 0100-giac-1.js |
| definitionMade | 6548 | 11 | — | 0100-giac-1.js |
| setInput | 6559 | 13 | — | 0100-giac-1.js |
| hasAns | 6578 | 1 | — | 0110-giac-2.js |
| ansResolved | 6579 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6600 | 7 | — | 0110-giac-2.js |
| announce | 6632 | 7 | — | 0110-giac-2.js |
| formBoxes | 6665 | 1 | — | 0110-giac-2.js |
| cfRow | 6667 | 1 | — | 0110-giac-2.js |
| cfCol | 6668 | 1 | — | 0110-giac-2.js |
| cfOp | 6669 | 1 | — | 0110-giac-2.js |
| cfBig | 6670 | 1 | — | 0110-giac-2.js |
| cfT | 6671 | 1 | — | 0110-giac-2.js |
| cfLbl | 6672 | 1 | — | 0110-giac-2.js |
| textWidth | 6772 | 1 | — | 0110-giac-2.js |
| cfTeX | 6774 | 1 | — | 0110-giac-2.js |
| renderTeX | 6775 | 4 | — | 0110-giac-2.js |
| scanBox | 6783 | 11 | — | 0110-giac-2.js |
| boxText | 6795 | 5 | — | 0110-giac-2.js |
| asUnknown | 6803 | 5 | — | 0110-giac-2.js |
| formUnknown | 6811 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6813 | 9 | — | 0110-giac-2.js |
| formVar | 6823 | 5 | — | 0110-giac-2.js |
| formValue | 6828 | 10 | — | 0110-giac-2.js |
| eqNames | 6839 | 4 | — | 0110-giac-2.js |
| countEq | 6843 | 1 | — | 0110-giac-2.js |
| formProblems | 6845 | 36 | — | 0110-giac-2.js |
| formMissing | 6882 | 9 | — | 0110-giac-2.js |
| openForm | 6892 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7015 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7077 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7101 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7151 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7155 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7190 | 7 | — | 0110-giac-2.js |
| showCellPos | 7197 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7202 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7231 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7241 | 1 | — | 0110-giac-2.js |
| buildEquations | 7242 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7276 | 2 | — | 0110-giac-2.js |
| removeEquation | 7278 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7289 | 6 | — | 0110-giac-2.js |
| eqSide | 7296 | 5 | — | 0110-giac-2.js |
| solveExpr | 7301 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7315 | 4 | — | 0110-giac-2.js |
| closeForm | 7319 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7331 | 4 | — | 0110-giac-2.js |
| focusBox | 7338 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7347 | 11 | — | 0110-giac-2.js |
| formEnter | 7361 | 17 | — | 0110-giac-2.js |
| formChanged | 7378 | 68 | — | 0110-giac-2.js |
| revealResult | 7450 | 14 | — | 0110-giac-2.js |
| formInsert | 7465 | 16 | — | 0110-giac-2.js |
| formCalculate | 7481 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7514 | 8 | — | 0110-giac-2.js |
| formRestore | 7522 | 8 | — | 0110-giac-2.js |
| formRemember | 7531 | 19 | — | 0110-giac-2.js |
| keepDraft | 7553 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7558 | 5 | — | 0110-giac-2.js |
| formStep | 7564 | 14 | — | 0110-giac-2.js |
| formClear | 7578 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7589 | 23 | — | 0110-giac-2.js |
| matrixCells | 7613 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7623 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7636 | 8 | — | 0110-giac-2.js |
| tableIn | 7653 | 18 | — | 0110-giac-2.js |
| splitRow | 7671 | 1 | — | 0110-giac-2.js |
| pasteValue | 7687 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7695 | 10 | — | 0110-giac-2.js |
| pastedValues | 7706 | 7 | — | 0110-giac-2.js |
| pastedCells | 7714 | 8 | — | 0110-giac-2.js |
| pasteText | 7724 | 6 | — | 0110-giac-2.js |
| clipApi | 7733 | 1 | — | 0110-giac-2.js |
| clipShow | 7736 | 4 | — | 0110-giac-2.js |
| clipLook | 7740 | 8 | — | 0110-giac-2.js |
| clipPaste | 7748 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7761 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7830 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7839 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7868 | 27 | — | 0110-giac-2.js |
| parseBlock | 7896 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7910 | 21 | — | 0110-giac-2.js |
| formPaste | 7931 | 28 | — | 0110-giac-2.js |
| splitTop | 7961 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7972 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8015 | 9 | — | 0110-giac-2.js |
| hasX | 8030 | 1 | — | 0110-giac-2.js |
| r6 | 8031 | 1 | — | 0110-giac-2.js |
| eqVars | 8032 | 4 | — | 0110-giac-2.js |
| formGraphable | 8036 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8056 | 12 | — | 0110-giac-2.js |
| around | 8068 | 1 | — | 0110-giac-2.js |
| pairText | 8070 | 1 | — | 0110-giac-2.js |
| formGraph | 8071 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8155 | 11 | — | 0120-giac-3.js |
| plotSystem | 8167 | 15 | — | 0120-giac-3.js |
| matrixRows | 8193 | 15 | — | 0120-giac-3.js |
| graphRoute | 8208 | 39 | — | 0120-giac-3.js |
| graphOf | 8247 | 23 | — | 0120-giac-3.js |
| graphLabel | 8271 | 2 | — | 0120-giac-3.js |
| plottable | 8278 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8290 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8307 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8313 | 1 | — | 0120-giac-3.js |
| beforeClose | 8315 | 4 | — | 0120-giac-3.js |
| selectBox | 8321 | 17 | — | 0120-giac-3.js |
| firstPart | 8340 | 1 | — | 0120-giac-3.js |
| referenceParts | 8354 | 1 | — | 0120-giac-3.js |
| referenceText | 8355 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8356 | 1 | — | 0120-giac-3.js |
| lineRefs | 8358 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8359 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8386 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8408 | 1 | — | 0120-giac-3.js |
| asValue | 8411 | 1 | — | 0120-giac-3.js |
| refsPut | 8413 | 23 | — | 0120-giac-3.js |
| putAns | 8442 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8453 | 1 | — | 0120-giac-3.js |
| isOwnName | 8464 | 1 | — | 0120-giac-3.js |
| ansApart | 8465 | 1 | — | 0120-giac-3.js |
| ansFixed | 8466 | 12 | — | 0120-giac-3.js |
| ansNot | 8478 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8492 | 1 | — | 0120-giac-3.js |
| hasConstant | 8525 | 4 | — | 0120-giac-3.js |
| rowValue | 8530 | 9 | — | 0120-giac-3.js |
| wrapValue | 8544 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8547 | 7 | — | 0120-giac-3.js |
| roundHowText | 8555 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8561 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8567 | 1 | — | 0120-giac-3.js |
| sureZeros | 8572 | 6 | — | 0120-giac-3.js |
| endsOf | 8579 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8583 | 1 | — | 0120-giac-3.js |
| farFrom | 8585 | 8 | — | 0120-giac-3.js |
| halfUlp | 8594 | 1 | — | 0120-giac-3.js |
| keptValue | 8602 | 11 | — | 0120-giac-3.js |
| applyUnc | 8615 | 1 | — | 0120-giac-3.js |
| settlePM | 8620 | 1 | — | 0120-giac-3.js |
| settleUnc | 8625 | 24 | — | 0120-giac-3.js |
| pmRight | 8666 | 1 | — | 0120-giac-3.js |
| lossKind | 8667 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8682 | 1 | — | 0120-giac-3.js |
| lossFound | 8686 | 18 | — | 0120-giac-3.js |
| settleLoss | 8706 | 35 | — | 0120-giac-3.js |
| lossPreview | 8743 | 6 | — | 0120-giac-3.js |
| decParts | 8751 | 1 | — | 0120-giac-3.js |
| sigDigits | 8753 | 1 | — | 0120-giac-3.js |
| roundSig | 8755 | 1 | — | 0120-giac-3.js |
| decAgree | 8757 | 1 | — | 0120-giac-3.js |
| curPrecision | 8759 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8763 | 1 | — | 0120-giac-3.js |
| ansBack | 8779 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8796 | 1 | — | 0120-giac-3.js |
| bigGet | 8802 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8805 | 1 | — | 0120-giac-3.js |
| bigTried | 8806 | 1 | — | 0120-giac-3.js |
| hpGet | 8807 | 1 | — | 0120-giac-3.js |
| selUnc | 8811 | 5 | — | 0120-giac-3.js |
| lineUsable | 8817 | 1 | — | 0120-giac-3.js |
| refApprox | 8819 | 7 | — | 0120-giac-3.js |
| refineRefs | 8830 | 36 | — | 0120-giac-3.js |
| askExact | 8876 | 8 | — | 0120-giac-3.js |
| askValue | 8884 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8900 | 23 | — | 0120-giac-3.js |
| knowSure | 8925 | 26 | — | 0120-giac-3.js |
| sureRefs | 8952 | 6 | — | 0120-giac-3.js |
| lineAgain | 8963 | 1 | — | 0120-giac-3.js |
| ungrouped | 8964 | 1 | — | 0120-giac-3.js |
| bigExact | 8965 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9006 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9018 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9024 | 4 | — | 0120-giac-3.js |
| insertResult | 9029 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9067 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9076 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9078 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9084 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9085 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9093 | 1 | — | 0120-giac-3.js |
| renderHistory | 9101 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9140 | 6 | — | 0120-giac-3.js |
| drawOlder | 9146 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9163 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9167 | 12 | — | 0120-giac-3.js |
| seenExpr | 9180 | 1 | — | 0120-giac-3.js |
| historyItem | 9182 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9247 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9273 | 16 | — | 0120-giac-3.js |
| oneItems | 9296 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9297 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9298 | 11 | — | 0120-giac-3.js |
| oneLines | 9309 | 19 | — | 0120-giac-3.js |
| edgeFade | 9330 | 6 | — | 0120-giac-3.js |
| fadeSel | 9340 | 1 | — | 0120-giac-3.js |
| fadesIn | 9341 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9354 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9367 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9401 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9423 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9424 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9432 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9467 | 1 | — | 0120-giac-3.js |
| historyMenu | 9468 | 93 | — | 0120-giac-3.js |
| functionOfX | 9563 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9572 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9587 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9646 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9656 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9668 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9683 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9688 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9701 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9703 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9716 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9719 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9740 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9746 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9747 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9754 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9784 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9785 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9789 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9807 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9925 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9973 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10162 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10225 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10260 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10281 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11395 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11409 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11412 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11419 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11436 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11440 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11441 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11453 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11463 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11525 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11565 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11698 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11735 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11742 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11743 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11755 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11756 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11757 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11758 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11764 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11793 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11805 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11815 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11831 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11885 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11926 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11935 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11944 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11953 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11963 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11979 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11987 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11993 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12009 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12013 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12025 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12026 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12028 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12031 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12037 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12053 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12054 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12056 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12063 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12084 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12095 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12106 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12129 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12139 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12149 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12156 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12164 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12165 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12214 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12218 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12230 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12284 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12296 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12314 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12315 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12316 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12316 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12316 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12320 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12331 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12332 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12338 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12355 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12362 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12373 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12381 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12409 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12411 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12425 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12440 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12473 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12487 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12494 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12495 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12507 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12512 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12674 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12684 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12702 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12711 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12732 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12738 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12759 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12765 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12775 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12790 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12823 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12828 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12867 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12895 | 4 | — | 0150-a-line-of-the.js |
| layers | 12899 | 17 | — | 0150-a-line-of-the.js |
| panel | 12918 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12963 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13038 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13069 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13086 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13137 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13167 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13194 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13199 | 14 | — | 0160-examples.js |
| runStarter | 13213 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13223 | 1 | — | 0160-examples.js |
| useExample | 13365 | 4 | — | 0160-examples.js |
| openExamples | 13369 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13405 | 8 | — | 0170-catalogs.js |
| readCatalog | 13420 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13486 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13494 | 7 | — | 0170-catalogs.js |
| catName | 13542 | 1 | — | 0170-catalogs.js |
| openCatalog | 13712 | 67 | — | 0170-catalogs.js |
| localName | 13784 | 8 | — | 0170-catalogs.js |
| catalogRow | 13792 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13832 | 6 | — | 0170-catalogs.js |
| argSep | 13840 | 1 | — | 0170-catalogs.js |
| syntaxText | 13841 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13852 | 4 | — | 0170-catalogs.js |
| useItem | 13856 | 5 | — | 0170-catalogs.js |
| unitText | 13899 | 5 | — | 0170-catalogs.js |
| loadSugData | 13904 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13911 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13939 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13955 | 15 | — | 0170-catalogs.js |
| unitsIn | 13972 | 14 | — | 0170-catalogs.js |
| unitNote | 13986 | 1 | — | 0170-catalogs.js |
| conversionChips | 14026 | 13 | — | 0170-catalogs.js |
| nameChips | 14041 | 40 | — | 0170-catalogs.js |
| ownChips | 14082 | 7 | — | 0170-catalogs.js |
| unitCategory | 14090 | 4 | — | 0170-catalogs.js |
| showSuggest | 14094 | 11 | — | 0170-catalogs.js |
| applySuggest | 14106 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14132 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14174 | 62 | — | 0170-catalogs.js |
| argContext | 14242 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14260 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14297 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14331 | 1 | — | 0180-plot.js |
| topParts | 14333 | 12 | — | 0180-plot.js |
| topEquals | 14346 | 9 | — | 0180-plot.js |
| polarText | 14356 | 1 | — | 0180-plot.js |
| lineItems | 14358 | 28 | — | 0180-plot.js |
| equal2dKey | 14390 | 1 | — | 0180-plot.js |
| equal2dFor | 14391 | 9 | — | 0180-plot.js |
| plotItems | 14400 | 7 | — | 0180-plot.js |
| itemDefines | 14410 | 1 | — | 0180-plot.js |
| boxKind | 14425 | 1 | — | 0180-plot.js |
| tRange | 14427 | 1 | — | 0180-plot.js |
| sampleCurve | 14429 | 28 | — | 0180-plot.js |
| marchCells | 14459 | 48 | — | 0180-plot.js |
| gridAxis | 14507 | 1 | — | 0180-plot.js |
| computeImplicit | 14509 | 50 | — | 0180-plot.js |
| implicitWindow | 14560 | 8 | — | 0180-plot.js |
| shownExpr | 14571 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14583 | 1 | — | 0190-sliders.js |
| fkLetters | 14586 | 4 | — | 0190-sliders.js |
| sliderLetters | 14590 | 10 | — | 0190-sliders.js |
| withSliders | 14601 | 4 | — | 0190-sliders.js |
| sliderOf | 14608 | 9 | — | 0190-sliders.js |
| sliderSet | 14617 | 5 | — | 0190-sliders.js |
| sliderValues | 14622 | 5 | — | 0190-sliders.js |
| sliderShown | 14627 | 1 | — | 0190-sliders.js |
| sliderBox | 14630 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14758 | 22 | — | 0190-sliders.js |
| sliderGif | 14782 | 39 | — | 0190-sliders.js |
| frameWithBand | 14822 | 12 | — | 0190-sliders.js |
| closedCurve | 14836 | 6 | — | 0190-sliders.js |
| selfCrossings | 14848 | 35 | — | 0190-sliders.js |
| crossesItself | 14883 | 40 | — | 0190-sliders.js |
| polarCover | 14932 | 42 | — | 0190-sliders.js |
| overlapShare | 14974 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15014 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15045 | 1 | — | 0190-sliders.js |
| curveValue | 15046 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15067 | 23 | — | 0190-sliders.js |
| computeCurves | 15090 | 12 | — | 0190-sliders.js |
| curvesBox | 15103 | 8 | — | 0190-sliders.js |
| drawCurves | 15111 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15131 | 10 | — | 0190-sliders.js |
| openPlot | 15141 | 213 | — | 0190-sliders.js |
| openPlotWith | 15362 | 30 | — | 0190-sliders.js |
| askEngine | 15397 | 4 | — | 0190-sliders.js |
| askNumber | 15406 | 4 | — | 0190-sliders.js |
| askText | 15412 | 1 | — | 0190-sliders.js |
| withoutC | 15416 | 8 | — | 0190-sliders.js |
| applyPending | 15425 | 45 | — | 0190-sliders.js |
| compute | 15484 | 100 | — | 0190-sliders.js |
| autoView | 15584 | 50 | — | 0190-sliders.js |
| ctlRoom | 15635 | 4 | — | 0190-sliders.js |
| withoutRoom | 15640 | 5 | — | 0190-sliders.js |
| gifRoom | 15646 | 5 | — | 0190-sliders.js |
| niceStep | 15651 | 6 | — | 0190-sliders.js |
| fmt | 15658 | 7 | — | 0190-sliders.js |
| gridValues | 15667 | 8 | — | 0190-sliders.js |
| viewOk | 15676 | 4 | — | 0190-sliders.js |
| draw | 15680 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15791 | 27 | — | 0190-sliders.js |
| shortValue | 15820 | 10 | — | 0190-sliders.js |
| zoom | 15830 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15861 | 134 | — | 0190-sliders.js |
| showPoint | 15995 | 22 | — | 0190-sliders.js |
| setItems | 16018 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16050 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16098 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16099 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16104 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16123 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16127 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16128 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16143 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16172 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16186 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16211 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16274 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16280 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16286 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16298 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16312 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16318 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16327 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16353 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16371 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16395 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16407 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16429 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16449 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16472 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16480 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16482 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16496 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16524 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16530 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16552 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16554 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16574 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16597 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16603 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16611 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16633 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16664 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16670 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16680 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16712 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16732 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16734 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16744 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16762 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16770 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16779 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16809 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16821 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16834 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16836 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16841 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16847 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16848 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16850 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16851 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16858 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16868 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16876 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16928 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16949 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16954 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16962 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16977 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17009 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17078 | 65 | — | 0230-area.js |
| syncAreaBox | 17144 | 8 | — | 0230-area.js |
| setAreaOpen | 17154 | 11 | — | 0230-area.js |
| revToggled | 17167 | 11 | — | 0230-area.js |
| revFailed | 17186 | 6 | — | 0230-area.js |
| revLit | 17192 | 1 | — | 0230-area.js |
| revTo3d | 17193 | 25 | — | 0230-area.js |
| revHint | 17220 | 13 | — | 0230-area.js |
| revReady | 17235 | 7 | — | 0230-area.js |
| buildShapes | 17246 | 27 | — | 0230-area.js |
| buildShapes2d | 17273 | 1 | — | 0230-area.js |
| drawShape2d | 17276 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17288 | 23 | — | 0230-area.js |
| areaG | 17311 | 1 | — | 0230-area.js |
| areaTyped | 17315 | 1 | — | 0230-area.js |
| areaPairChanged | 17316 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17388 | 16 | — | 0230-area.js |
| findCrossings | 17408 | 52 | — | 0230-area.js |
| crossingsOver | 17463 | 12 | — | 0230-area.js |
| short | 17476 | 1 | — | 0230-area.js |
| splitRoots | 17478 | 8 | — | 0230-area.js |
| computeArea | 17489 | 12 | — | 0230-area.js |
| areaNotDrawn | 17502 | 10 | — | 0230-area.js |
| areaKey | 17513 | 4 | — | 0230-area.js |
| showAreaMode | 17517 | 7 | — | 0230-area.js |
| setAreaMode | 17524 | 11 | — | 0230-area.js |
| revealArea | 17536 | 9 | — | 0230-area.js |
| computeAreaOnly | 17546 | 95 | — | 0230-area.js |
| seriesY | 17643 | 11 | — | 0230-area.js |
| drawArea | 17654 | 88 | — | 0230-area.js |
| fmtK | 17743 | 5 | — | 0230-area.js |
| revState | 17749 | 4 | — | 0230-area.js |
| revUndoable | 17753 | 12 | — | 0230-area.js |
| revRestore | 17765 | 7 | — | 0230-area.js |
| revOpen | 17773 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17792 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17793 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17795 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17800 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17812 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17815 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17828 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17843 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17892 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17899 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17906 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17917 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17940 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17961 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17975 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17985 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17989 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18044 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18046 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18192 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18219 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18310 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18456 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18488 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18501 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18517 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18518 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18520 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18532 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18545 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18552 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18556 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18567 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18773 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18790 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18956 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18974 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18977 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19001 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19021 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19028 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19053 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19066 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19132 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19245 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19280 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19293 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19323 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19345 | 1 | — | 0260-volume.js |
| shapeTo3d | 19347 | 7 | — | 0260-volume.js |
| buildVolume3d | 19354 | 146 | — | 0260-volume.js |
| volumeAuto | 19502 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19514 | 7 | — | 0260-volume.js |
| drawSphere | 19523 | 26 | — | 0260-volume.js |
| clearVolume | 19550 | 8 | — | 0260-volume.js |
| setVolumeShade | 19560 | 15 | — | 0260-volume.js |
| solidNow | 19583 | 7 | — | 0260-volume.js |
| showSolidValues | 19590 | 17 | — | 0260-volume.js |
| solidRefresh | 19608 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19613 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19620 | 30 | — | 0260-volume.js |
| volumeSetup | 19651 | 10 | — | 0260-volume.js |
| realRegion | 19671 | 10 | — | 0260-volume.js |
| findRealRegion | 19681 | 58 | — | 0260-volume.js |
| signChanges | 19740 | 9 | — | 0260-volume.js |
| polar | 19749 | 1 | — | 0260-volume.js |
| regionExpr | 19752 | 6 | — | 0260-volume.js |
| regionNumeric | 19760 | 10 | — | 0260-volume.js |
| regionDigits | 19771 | 1 | — | 0260-volume.js |
| regionExact | 19777 | 1 | — | 0260-volume.js |
| regionIntegral | 19780 | 8 | — | 0260-volume.js |
| aboutValue | 19789 | 1 | — | 0260-volume.js |
| computeVolume | 19792 | 32 | — | 0260-volume.js |
| encOffer | 19827 | 9 | — | 0260-volume.js |
| computeSurface | 19838 | 71 | — | 0260-volume.js |
| encD | 19932 | 1 | — | 0260-volume.js |
| encGrid | 19934 | 5 | — | 0260-volume.js |
| encParts | 19940 | 22 | — | 0260-volume.js |
| encEdge | 19964 | 14 | — | 0260-volume.js |
| nearSimples | 19979 | 12 | — | 0260-volume.js |
| nearSimple | 19991 | 1 | — | 0260-volume.js |
| shiftSq | 19993 | 1 | — | 0260-volume.js |
| encValues | 19995 | 1 | — | 0260-volume.js |
| encRound | 19997 | 39 | — | 0260-volume.js |
| encRect | 20038 | 33 | — | 0260-volume.js |
| encSum | 20073 | 28 | — | 0260-volume.js |
| encNumeric | 20103 | 6 | — | 0260-volume.js |
| encText | 20110 | 12 | — | 0260-volume.js |
| encExpr | 20124 | 13 | — | 0260-volume.js |
| encIntegral | 20139 | 20 | — | 0260-volume.js |
| encRegion | 20162 | 34 | — | 0260-volume.js |
| computeEnclosed | 20197 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20287 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20288 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20301 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20313 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20334 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20336 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20436 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20509 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20526 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20526 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20528 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20536 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20551 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20559 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20565 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20600 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20610 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20622 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20706 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20712 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20721 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20800 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20802 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20811 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20836 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20867 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20933 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20953 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20966 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20977 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20978 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20984 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21042 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21044 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21045 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21046 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21047 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21084 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21098 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21099 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21105 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21129 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21138 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21173 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21180 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21183 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21190 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21208 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21215 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21243 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21249 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21250 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21440 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21453 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21503 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21511 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21527 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21561 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21579 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21580 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21587 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21593 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21605 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21610 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21625 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21644 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21665 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21715 | 10 | — | 0290-3d-plot-1.js |
| labText | 21726 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21729 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21730 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21741 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21756 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21761 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21780 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21795 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21824 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21826 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21828 | 1 | — | 0290-3d-plot-1.js |
| digits | 21830 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21840 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21844 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21851 | 29 | — | 0290-3d-plot-1.js |
| digText | 21881 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21890 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21892 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21894 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21898 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21910 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21990 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21999 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22015 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22022 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22197 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22224 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22253 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22274 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22286 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22299 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22312 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22370 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22373 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22402 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22480 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22511 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22552 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22597 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22604 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22610 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22619 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22624 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22630 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22631 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22632 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22636 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22637 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22638 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22646 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22698 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22722 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22779 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22809 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22842 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22866 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22873 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22932 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22939 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23150 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23169 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23212 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23215 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23216 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23218 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23222 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23228 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23343 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23392 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23412 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23547 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23560 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23617 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23738 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23903 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23946 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24147 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24168 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24170 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24181 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24200 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24231 | 1 | — | 0310-3d-plot-3.js |
| pp | 24233 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24236 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24243 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24253 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24260 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24298 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24338 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24346 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24353 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24383 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24385 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24392 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24409 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24423 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24498 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24613 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24683 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24712 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24765 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24790 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24849 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24861 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25113 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25117 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25904 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25917 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25938 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25969 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26190 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26192 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26202 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26206 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26214 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26215 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26221 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26232 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26233 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26246 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26279 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26293 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26313 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26336 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26360 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26380 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26397 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26402 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26408 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26422 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26423 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26448 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26474 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26488 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26512 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26525 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26552 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27096 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27102 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27106 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27107 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27108 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27114 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27133 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27191 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27195 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27201 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27209 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27222 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27427 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27484 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27487 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27490 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27491 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27492 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27518 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27525 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27537 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27546 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27566 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27589 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27595 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27599 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27618 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27656 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27700 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27734 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27736 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27737 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27743 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27745 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27757 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27770 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27782 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27793 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27812 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27825 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27847 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27854 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27866 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27871 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27916 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27944 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27959 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28007 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28255 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28280 | 14 | — | 0380-user-definitions.js |
| noteNames | 28295 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28314 | 8 | — | 0380-user-definitions.js |
| noArgument | 28323 | 1 | — | 0380-user-definitions.js |
| savedForm | 28325 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28330 | 30 | — | 0380-user-definitions.js |
| renameDef | 28364 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28375 | 5 | — | 0380-user-definitions.js |
| defsNow | 28425 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28431 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28447 | 1 | — | 0380-user-definitions.js |
| openDefs | 28448 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28603 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28611 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28630 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28665 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28676 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28677 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28689 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28696 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28705 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28709 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28757 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28769 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28790 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28802 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28815 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28828 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28829 | 31 | — | 0400-history-search-selection.js |
| selKey | 28865 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28866 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28890 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28915 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28923 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28952 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28959 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28973 | 15 | — | 0400-history-search-selection.js |
| putSum | 28989 | 35 | — | 0400-history-search-selection.js |
| selMore | 29024 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29062 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29067 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29079 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29080 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29096 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29105 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29142 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29156 | 7 | — | 0410-memory-keys.js |
| showMemory | 29163 | 12 | — | 0410-memory-keys.js |
| memOp | 29181 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29201 | 1 | — | 0410-memory-keys.js |
| memRecall | 29210 | 3 | — | 0410-memory-keys.js |
| memAdd | 29215 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29289 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29294 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29309 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29327 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29342 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29359 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29364 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29381 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29391 | 5 | — | 0420-what-is-new.js |
| CARDS | 29398 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29409 | 5 | — | 0420-what-is-new.js |
| closeNews | 29416 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29417 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29461 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29484 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29485 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29488 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29499 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29501 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29529 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29535 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29543 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29548 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29557 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29607 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29609 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29625 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29635 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29645 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29653 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29655 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29676 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29698 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29716 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29725 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29742 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29745 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29751 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29760 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29770 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29781 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29806 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29810 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29817 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29838 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29839 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29853 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29859 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29865 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29880 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29984 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29991 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30019 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30025 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30034 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30041 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30048 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30054 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30059 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30064 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30065 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30066 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30075 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30080 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30091 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30098 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30122 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30125 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30139 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30140 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30149 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30180 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30190 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30195 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30198 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30201 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30205 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30216 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30235 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30476 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30493 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30495 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30503 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30507 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30514 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30523 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30530 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30537 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30560 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30561 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30565 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30577 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30591 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30653 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30686 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30773 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30790 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30795 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30801 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30839 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30841 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30843 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30846 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30853 | 1 | — | 0440-everyday-calculations.js |
| grown | 30856 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30858 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30938 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30940 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30980 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30987 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30989 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31006 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31007 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31011 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31024 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31028 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31033 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31092 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31104 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31114 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31212 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31286 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31337 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31414 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31458 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31468 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31530 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31537 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31539 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31559 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31560 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31561 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31563 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31566 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31567 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31613 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31628 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31632 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31638 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31644 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31691 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31707 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31709 | 5 | — | 0460-statistics-1.js |
| statNum | 31715 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31730 | 5 | — | 0460-statistics-1.js |
| statVal | 31739 | 4 | — | 0460-statistics-1.js |
| statPlain | 31751 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31762 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31774 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31786 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31799 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31806 | 4 | — | 0460-statistics-1.js |
| statMedian | 31816 | 1 | — | 0460-statistics-1.js |
| statSum | 31820 | 5 | — | 0460-statistics-1.js |
| statDevs | 31827 | 4 | — | 0460-statistics-1.js |
| statOne | 31832 | 17 | — | 0460-statistics-1.js |
| allSame | 31852 | 1 | — | 0460-statistics-1.js |
| statLine | 31855 | 17 | — | 0460-statistics-1.js |
| statR2 | 31875 | 9 | — | 0460-statistics-1.js |
| statModels | 31885 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32010 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32024 | 1 | — | 0460-statistics-1.js |
| notePut | 32025 | 1 | — | 0460-statistics-1.js |
| noteSum | 32026 | 1 | — | 0460-statistics-1.js |
| cellPut | 32029 | 1 | — | 0460-statistics-1.js |
| cellSum | 32030 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32031 | 21 | — | 0460-statistics-1.js |
| slipKey | 32080 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32082 | 155 | — | 0460-statistics-1.js |
| importDecode | 32254 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32272 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32293 | 7 | — | 0460-statistics-1.js |
| importParse | 32301 | 33 | — | 0460-statistics-1.js |
| importFailText | 32334 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32348 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32363 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32439 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32463 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32469 | 2 | — | 0460-statistics-1.js |
| noteWord | 32473 | 1 | — | 0460-statistics-1.js |
| noteUses | 32475 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32489 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33202 | 9 | — | 0470-statistics-2.js |
| DISTS | 33212 | 7 | — | 0470-statistics-2.js |
| distCheck | 33221 | 7 | — | 0470-statistics-2.js |
| distPdf | 33229 | 14 | — | 0470-statistics-2.js |
| distMoments | 33264 | 7 | — | 0470-statistics-2.js |
| distRange | 33271 | 8 | — | 0470-statistics-2.js |
| distExpr | 33285 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33300 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33320 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33363 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33391 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33407 | 8 | — | 0470-statistics-2.js |
| tickNum | 33415 | 1 | — | 0470-statistics-2.js |
| binStep | 33419 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33430 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33432 | 1 | — | 0470-statistics-2.js |
| statsNow | 33438 | 1 | — | 0470-statistics-2.js |
| statsWith | 33445 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33457 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33480 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33494 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34250 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34256 | 5 | — | 0470-statistics-2.js |
| unitKind | 34274 | 1 | — | 0470-statistics-2.js |
| convUnits | 34277 | 1 | — | 0470-statistics-2.js |
| unitShort | 34279 | 1 | — | 0470-statistics-2.js |
| unitName | 34281 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34283 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34284 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34286 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34288 | 4 | — | 0470-statistics-2.js |
| plainText | 34298 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34300 | 6 | — | 0470-statistics-2.js |
| currencySign | 34307 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34314 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34320 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34322 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34325 | 1 | — | 0470-statistics-2.js |
| unitParts | 34327 | 13 | — | 0470-statistics-2.js |
| unitWords | 34341 | 1 | — | 0470-statistics-2.js |
| unitFind | 34343 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34365 | 33 | — | 0470-statistics-2.js |
| openConverter | 34400 | 5 | — | 0470-statistics-2.js |
| convertPane | 34412 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34419 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34883 | 7 | — | 0480-tools-1.js |
| toolTexts | 34895 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34908 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34917 | 4 | — | 0480-tools-1.js |
| toolMoment | 34926 | 1 | — | 0480-tools-1.js |
| toolCopy | 34927 | 1 | — | 0480-tools-1.js |
| toolKeep | 34928 | 1 | — | 0480-tools-1.js |
| toolMemo | 34930 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34931 | 1 | — | 0480-tools-1.js |
| itApi | 34932 | 8 | — | 0480-tools-1.js |
| loadCAD | 34941 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34947 | 4 | — | 0480-tools-1.js |
| cadApi | 34951 | 12 | — | 0480-tools-1.js |
| openCAD | 34963 | 4 | — | 0480-tools-1.js |
| pickCad | 34969 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34994 | 8 | — | 0480-tools-1.js |
| cadArrived | 35002 | 26 | — | 0480-tools-1.js |
| loadAR | 35029 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35032 | 4 | — | 0480-tools-1.js |
| arApi | 35038 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35045 | 3 | — | 0480-tools-1.js |
| loadTech | 35051 | 4 | — | 0480-tools-1.js |
| jsonOf | 35055 | 1 | — | 0480-tools-1.js |
| techApi | 35056 | 23 | — | 0480-tools-1.js |
| openTech | 35079 | 3 | — | 0480-tools-1.js |
| openToolLine | 35083 | 1 | — | 0480-tools-1.js |
| itKindOf | 35088 | 17 | — | 0480-tools-1.js |
| itWork | 35105 | 4 | — | 0480-tools-1.js |
| itPreview | 35110 | 8 | — | 0480-tools-1.js |
| itCommit | 35119 | 13 | — | 0480-tools-1.js |
| updateItBand | 35135 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35151 | 3 | — | 0480-tools-1.js |
| useTool | 35154 | 12 | — | 0480-tools-1.js |
| toolRow | 35166 | 5 | — | 0480-tools-1.js |
| openTools | 35172 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35242 | 2 | — | 0480-tools-1.js |
| PV | 35245 | 23 | — | 0480-tools-1.js |
| PHYS | 35270 | 146 | — | 0480-tools-1.js |
| typedSig | 35418 | 8 | — | 0480-tools-1.js |
| sigRound | 35430 | 17 | — | 0480-tools-1.js |
| unitShow | 35448 | 1 | — | 0480-tools-1.js |
| supNum | 35449 | 1 | — | 0480-tools-1.js |
| unitDim | 35452 | 8 | — | 0480-tools-1.js |
| closedExpr | 35463 | 1 | — | 0480-tools-1.js |
| physValue | 35464 | 16 | — | 0480-tools-1.js |
| physParse | 35481 | 6 | — | 0480-tools-1.js |
| physAsk | 35500 | 1 | — | 0480-tools-1.js |
| physGate | 35502 | 25 | — | 0480-tools-1.js |
| physSolve | 35527 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35579 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35776 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35777 | 1 | — | 0480-tools-1.js |
| prRng | 35780 | 5 | — | 0480-tools-1.js |
| prGcd | 35785 | 1 | — | 0480-tools-1.js |
| prQ | 35786 | 1 | — | 0480-tools-1.js |
| prQtext | 35787 | 1 | — | 0480-tools-1.js |
| prPoly | 35790 | 9 | — | 0480-tools-1.js |
| prMake | 35800 | 75 | — | 0480-tools-1.js |
| prSteps | 35876 | 1 | — | 0480-tools-1.js |
| prAsk | 35877 | 6 | — | 0480-tools-1.js |
| prAnswer | 35884 | 8 | — | 0480-tools-1.js |
| prParts | 35893 | 7 | — | 0480-tools-1.js |
| prJudge | 35901 | 23 | — | 0480-tools-1.js |
| prHint | 35925 | 11 | — | 0480-tools-1.js |
| prRedo | 35936 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35937 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35938 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35942 | 2 | — | 0480-tools-1.js |
| prIsIT | 35944 | 1 | — | 0480-tools-1.js |
| prSub | 35945 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35946 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35947 | 76 | — | 0480-tools-1.js |
| prAskIT | 36023 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36049 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36061 | 18 | — | 0480-tools-1.js |
| prHintIT | 36080 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36108 | 32 | — | 0480-tools-1.js |
| itGoName | 36256 | 6 | — | 0490-tools-2.js |
| itGo | 36262 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36267 | 23 | — | 0490-tools-2.js |
| openITIndex | 36290 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36304 | 13 | — | 0490-tools-2.js |
| prPrint | 36317 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36327 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36437 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36521 | 1 | — | 0490-tools-2.js |
| cardOf | 36530 | 1 | — | 0490-tools-2.js |
| levelName | 36531 | 1 | — | 0490-tools-2.js |
| openLearn | 36532 | 31 | — | 0490-tools-2.js |
| cardGraph | 36564 | 37 | — | 0490-tools-2.js |
| cardExample | 36605 | 18 | — | 0490-tools-2.js |
| cardSection | 36623 | 1 | — | 0490-tools-2.js |
| symLearned | 36640 | 1 | — | 0490-tools-2.js |
| symDictInto | 36641 | 25 | — | 0490-tools-2.js |
| symExample | 36670 | 7 | — | 0490-tools-2.js |
| symSlider | 36678 | 28 | — | 0490-tools-2.js |
| openSymCard | 36707 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36734 | 33 | — | 0490-tools-2.js |
| openCard | 36768 | 35 | — | 0490-tools-2.js |
| autoArgs | 36804 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36805 | 27 | — | 0490-tools-2.js |
| keyWhere | 36836 | 8 | — | 0490-tools-2.js |
| howShown | 36844 | 1 | — | 0490-tools-2.js |
| howGo | 36845 | 1 | — | 0490-tools-2.js |
| howRow | 36846 | 9 | — | 0490-tools-2.js |
| cardForLine | 36856 | 24 | — | 0490-tools-2.js |
| cardKeys | 36881 | 1 | — | 0490-tools-2.js |
| cardHow | 36886 | 7 | — | 0490-tools-2.js |
| lsE | 36894 | 1 | — | 0490-tools-2.js |
| lsS | 36895 | 1 | — | 0490-tools-2.js |
| ownText | 36897 | 1 | — | 0490-tools-2.js |
| lessonFill | 36908 | 10 | — | 0490-tools-2.js |
| prHow | 36920 | 1 | — | 0490-tools-2.js |
| unitSheet | 36923 | 10 | — | 0490-tools-2.js |
| newestLine | 36936 | 1 | — | 0490-tools-2.js |
| openToolId | 36937 | 1 | — | 0490-tools-2.js |
| open3dTry | 36939 | 7 | — | 0490-tools-2.js |
| needLine | 36946 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36947 | 36 | — | 0490-tools-2.js |
| openAppCard | 36983 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37002 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37007 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37015 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37025 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37059 | 8 | — | 0500-lists.js |
| openLists | 37067 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37091 | 2 | — | 0510-result-actions.js |
| copyActs | 37093 | 1 | — | 0510-result-actions.js |
| valueSheet | 37094 | 6 | — | 0510-result-actions.js |
| resultSheet | 37108 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37121 | 7 | — | 0510-result-actions.js |
| keepResult | 37136 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37146 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37327 | 23 | — | 0520-settings.js |
| openSettings | 37350 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37558 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37600 | 1 | — | 0520-settings.js |
| updateChips | 37601 | 12 | — | 0520-settings.js |
| fitBar | 37621 | 6 | — | 0520-settings.js |
| fitEntry | 37646 | 33 | — | 0520-settings.js |
| fieldInSight | 37681 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37691 | 10 | — | 0520-settings.js |
| precisionOther | 37702 | 6 | — | 0520-settings.js |
| cycle | 37708 | 7 | — | 0520-settings.js |
| quickNow | 37719 | 1 | — | 0520-settings.js |
| quickSheet | 37720 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37742 | 6 | — | 0520-settings.js |
| saveSettings | 37753 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37771 | 5 | — | 0530-about.js |
| shareApp | 37777 | 6 | — | 0530-about.js |
| sendFeedback | 37785 | 9 | — | 0530-about.js |
| openAbout | 37794 | 53 | — | 0530-about.js |
| loadLicenses | 37848 | 10 | — | 0530-about.js |
| openLicenses | 37858 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37887 | 1 | — | 0540-pro.js |
| proPrompt | 37893 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37930 | 5 | — | 0540-pro.js |
| openTerms | 37938 | 1 | — | 0540-pro.js |
| cautionLine | 37944 | 4 | — | 0540-pro.js |
| joinSentences | 37949 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37954 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37966 | 1 | — | 0540-pro.js |
| PRO_LINE | 37968 | 24 | — | 0540-pro.js |
| PRO_INFO | 37993 | 32 | — | 0540-pro.js |
| proFeatures | 38029 | 7 | — | 0540-pro.js |
| proIco | 38059 | 6 | — | 0540-pro.js |
| freeFeatures | 38066 | 6 | — | 0540-pro.js |
| openPro | 38072 | 7 | — | 0540-pro.js |
| proStrip | 38083 | 18 | — | 0540-pro.js |
| fillPro | 38101 | 78 | — | 0540-pro.js |
| buyPro | 38179 | 4 | — | 0540-pro.js |
| restorePro | 38183 | 5 | — | 0540-pro.js |
| proChanged | 38189 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38205 | 30 | — | 0550-export.js |
| plainNumber | 38240 | 4 | — | 0550-export.js |
| clearHistImport | 38252 | 4 | histImport | 0550-export.js |
| importHistory | 38256 | 6 | histImport | 0550-export.js |
| csvContext | 38277 | 6 | — | 0550-export.js |
| readContext | 38283 | 13 | — | 0550-export.js |
| mapSnapshot | 38296 | 1 | — | 0550-export.js |
| fitFormOk | 38301 | 1 | — | 0550-export.js |
| histArith | 38302 | 1 | — | 0550-export.js |
| histValueOk | 38303 | 1 | — | 0550-export.js |
| saysExact | 38306 | 1 | — | 0550-export.js |
| keptValueOk | 38307 | 1 | — | 0550-export.js |
| histDec | 38315 | 1 | — | 0550-export.js |
| histStale | 38326 | 1 | — | 0550-export.js |
| histOwn | 38328 | 1 | — | 0550-export.js |
| histKindCell | 38329 | 1 | — | 0550-export.js |
| histValueCell | 38337 | 1 | — | 0550-export.js |
| histSolFits | 38340 | 9 | — | 0550-export.js |
| histValueFits | 38352 | 21 | — | 0550-export.js |
| histToolFromFile | 38377 | 15 | — | 0550-export.js |
| exprForm | 38396 | 1 | — | 0550-export.js |
| histKeyExpr | 38397 | 1 | — | 0550-export.js |
| histFromComma | 38399 | 7 | — | 0550-export.js |
| histFromFile | 38410 | 6 | — | 0550-export.js |
| histExprFromFile | 38419 | 4 | — | 0550-export.js |
| histMinute | 38425 | 1 | — | 0550-export.js |
| histFileSame | 38438 | 23 | — | 0550-export.js |
| histAnswerKey | 38464 | 6 | — | 0550-export.js |
| histSameLine | 38473 | 2 | — | 0550-export.js |
| renumberRead | 38479 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38494 | 6 | — | 0550-export.js |
| parseHistoryFile | 38501 | 102 | — | 0550-export.js |
| histCsvKey | 38628 | 1 | — | 0550-export.js |
| readHistoryFile | 38637 | 85 | histPinned | 0550-export.js |
| historyFileText | 38726 | 1 | — | 0550-export.js |
| exportHistory | 38729 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38753 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38758 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38766 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38776 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38782 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38791 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38809 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38839 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38862 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38874 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38885 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38926 | 7 | — | 0570-back-pause.js |
| resetKeys | 38937 | 5 | — | 0570-back-pause.js |
| resetSheet | 38942 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38967 | 12 | — | 0570-back-pause.js |
| undoReady | 38981 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38985 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38987 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38990 | 7 | — | 0570-back-pause.js |
| resetAll | 38997 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39027 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39036 | 23 | — | 0570-back-pause.js |
| defsOf | 39059 | 1 | — | 0570-back-pause.js |
| namesGone | 39061 | 10 | — | 0570-back-pause.js |
| putBackLater | 39074 | 7 | — | 0570-back-pause.js |
| lostSheet | 39083 | 10 | — | 0570-back-pause.js |
| resetUndo | 39093 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39154 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39163 | 4 | — | 0570-back-pause.js |
| plainObj | 39167 | 1 | — | 0570-back-pause.js |
| keptInner | 39169 | 1 | — | 0570-back-pause.js |
| nameOk | 39171 | 1 | — | 0570-back-pause.js |
| textOk | 39172 | 1 | — | 0570-back-pause.js |
| defVarOk | 39173 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39174 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39177 | 2 | — | 0570-back-pause.js |
| backupValue | 39180 | 57 | — | 0570-back-pause.js |
| backupCheck | 39240 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39289 | 4 | — | 0570-back-pause.js |
| utf8Size | 39314 | 10 | — | 0570-back-pause.js |
| megabytes | 39324 | 1 | — | 0570-back-pause.js |
| groupedInt | 39325 | 1 | — | 0570-back-pause.js |
| backupOver | 39327 | 35 | — | 0570-back-pause.js |
| backupData | 39363 | 24 | — | 0570-back-pause.js |
| backupExport | 39387 | 31 | — | 0570-back-pause.js |
| backupSaved | 39419 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39433 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39451 | 13 | — | 0570-back-pause.js |
| backupArrived | 39465 | 7 | — | 0570-back-pause.js |
| backupSheet | 39473 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39503 | 1 | — | 0570-back-pause.js |
| defineEach | 39505 | 13 | — | 0570-back-pause.js |
| backupApply | 39518 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39569 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39570 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39603 | 3 | — | 0580-boot.js |
| activeSkin | 39606 | 1 | — | 0580-boot.js |
| skinFace | 39608 | 6 | — | 0580-boot.js |
| openSettingAt | 39615 | 8 | — | 0580-boot.js |
| openThemes | 39624 | 5 | — | 0580-boot.js |
| closeSkinTip | 39634 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39635 | 21 | skinTip | 0580-boot.js |
| tellBars | 39659 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39669 | 7 | — | 0580-boot.js |
| addKeyHint | 39677 | 4 | — | 0580-boot.js |
| syncKeyHints | 39681 | 6 | — | 0580-boot.js |
| fitKeyHints | 39689 | 13 | — | 0580-boot.js |
| applyTheme | 39703 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39734 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39759 | 18 | — | 0580-boot.js |
| chooseLanguage | 39780 | 5 | — | 0580-boot.js |
| langAutoLabel | 39786 | 5 | — | 0580-boot.js |
| langAutoNote | 39791 | 1 | — | 0580-boot.js |
| setLanguage | 39792 | 27 | — | 0580-boot.js |
| laterScript | 39848 | 23 | — | 0580-boot.js |
| holdTaps | 39873 | 18 | — | 0580-boot.js |
| readKatex | 39892 | 19 | — | 0580-boot.js |
| wordsMoved | 39915 | 7 | — | 0580-boot.js |
| afterStart | 39922 | 1 | — | 0580-boot.js |
| boot | 39923 | 38 | — | 0580-boot.js |
| startEngine | 39963 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39965 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40012 | 7 | — | 0580-boot.js |
