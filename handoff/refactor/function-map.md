# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,054、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25124 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33501 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32496 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26559 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5981 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34426 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24868 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28014 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30242 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15148 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37358 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18574 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27229 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23953 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9980 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21257 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35586 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22946 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22029 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18797 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12519 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23745 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32089 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28455 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19361 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35277 | 146 | tools | 0480-tools-1.js |
| revShells | 18053 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18317 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5279 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15868 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12689 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2911 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11721 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2472 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28636 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9107 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28775 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32368 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 63 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13879 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39577 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5903 | 4 | 2 | commit, commitWork |
| stopping | 5903 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39642 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3721 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5903 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13200 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13879 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38258 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38882 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3721 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2472 | 6 | 1 | applyDualKeys |
| rpnKeys | 2427 | 5 | 1 | buildKeypad |
| digitsSeen | 29651 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37770 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2586 | 2 | 1 | progBand |
| rpnEl | 2786 | 2 | 1 | rpnPaint |
| previewTimer | 3721 | 2 | 1 | exprChanged |
| busyTimer | 5903 | 2 | 1 | commitWork |
| flashTimer | 6274 | 2 | 1 | flashRecorded |
| iRad | 16283 | 2 | 1 | computeCurveSolid |
| engineError | 37770 | 2 | 1 | tryEngine |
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
| treeProblem | 3820 | 30 | — | 0090-elements-2.js |
| isOpen | 3851 | 1 | — | 0090-elements-2.js |
| updateMathView | 3855 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3888 | 9 | — | 0090-elements-2.js |
| mathMarks | 3900 | 9 | — | 0090-elements-2.js |
| naturalSource | 3915 | 8 | — | 0090-elements-2.js |
| revealAt | 3923 | 10 | — | 0090-elements-2.js |
| revealIn | 3934 | 5 | — | 0090-elements-2.js |
| inputNotes | 3985 | 72 | — | 0090-elements-2.js |
| withNotes | 4059 | 10 | — | 0090-elements-2.js |
| previewFor | 4071 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4096 | 9 | — | 0090-elements-2.js |
| previewRefs | 4108 | 9 | — | 0090-elements-2.js |
| stopPreview | 4119 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4120 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4159 | 17 | — | 0090-elements-2.js |
| resultOf | 4178 | 1 | — | 0090-elements-2.js |
| shownText | 4179 | 6 | — | 0090-elements-2.js |
| displayResult | 4185 | 7 | — | 0090-elements-2.js |
| typedAgain | 4196 | 5 | — | 0090-elements-2.js |
| copyResultText | 4201 | 5 | — | 0090-elements-2.js |
| latexOf | 4209 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4243 | 20 | — | 0090-elements-2.js |
| ungroupText | 4265 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4271 | 4 | — | 0090-elements-2.js |
| resultText | 4275 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4286 | 40 | — | 0090-elements-2.js |
| supText | 4339 | 1 | — | 0090-elements-2.js |
| topApprox | 4341 | 13 | — | 0090-elements-2.js |
| answerWords | 4357 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4365 | 1 | — | 0090-elements-2.js |
| solved | 4366 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4369 | 1 | — | 0090-elements-2.js |
| resultLines | 4379 | 7 | — | 0090-elements-2.js |
| hasUnits | 4387 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4395 | 7 | — | 0090-elements-2.js |
| numberNodes | 4405 | 41 | — | 0090-elements-2.js |
| plainInto | 4447 | 14 | — | 0090-elements-2.js |
| groupText | 4467 | 14 | — | 0090-elements-2.js |
| mathWords | 4485 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4549 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4580 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4617 | 13 | — | 0090-elements-2.js |
| showResult | 4631 | 9 | — | 0090-elements-2.js |
| nearFit | 4640 | 12 | — | 0090-elements-2.js |
| showOnly | 4652 | 20 | — | 0090-elements-2.js |
| showReply | 4672 | 1 | — | 0090-elements-2.js |
| fitLines | 4675 | 37 | — | 0090-elements-2.js |
| isMathWord | 4715 | 1 | — | 0090-elements-2.js |
| mathResult | 4718 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4933 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4934 | 6 | — | 0090-elements-2.js |
| argName | 5020 | 8 | — | 0090-elements-2.js |
| argNames | 5028 | 1 | — | 0090-elements-2.js |
| kindText | 5029 | 7 | — | 0090-elements-2.js |
| lineMessage | 5039 | 1 | — | 0090-elements-2.js |
| localMessage | 5040 | 1 | — | 0090-elements-2.js |
| engineMessage | 5041 | 16 | — | 0090-elements-2.js |
| sayable | 5065 | 1 | — | 0090-elements-2.js |
| POLE | 5066 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5067 | 1 | — | 0090-elements-2.js |
| typedCall | 5069 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5073 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5084 | 1 | — | 0100-giac-1.js |
| casKind | 5088 | 4 | — | 0100-giac-1.js |
| lateReply | 5092 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5094 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5107 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5108 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5118 | 7 | — | 0100-giac-1.js |
| casHint | 5126 | 13 | — | 0100-giac-1.js |
| casLoad | 5142 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5146 | 9 | — | 0100-giac-1.js |
| casFailText | 5157 | 1 | — | 0100-giac-1.js |
| casPlain | 5164 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5165 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5170 | 6 | — | 0100-giac-1.js |
| casChecks | 5179 | 1 | — | 0100-giac-1.js |
| casSame | 5180 | 1 | — | 0100-giac-1.js |
| casClose | 5180 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5181 | 1 | — | 0100-giac-1.js |
| casCheck | 5181 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5188 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5218 | 21 | — | 0100-giac-1.js |
| casAngled | 5244 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5250 | 16 | — | 0100-giac-1.js |
| casSigned | 5269 | 9 | — | 0100-giac-1.js |
| casTry | 5279 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5427 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5450 | 65 | — | 0100-giac-1.js |
| whyNone | 5516 | 6 | — | 0100-giac-1.js |
| topArgs | 5523 | 10 | — | 0100-giac-1.js |
| orderNote | 5535 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5538 | 1 | — | 0100-giac-1.js |
| engineForm | 5539 | 1 | — | 0100-giac-1.js |
| exactAgain | 5550 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5561 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5599 | 15 | — | 0100-giac-1.js |
| quantityName | 5614 | 1 | — | 0100-giac-1.js |
| dimText | 5616 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5628 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5638 | 11 | — | 0100-giac-1.js |
| targetOf | 5650 | 19 | — | 0100-giac-1.js |
| dimSum | 5670 | 1 | — | 0100-giac-1.js |
| powersOf | 5671 | 1 | — | 0100-giac-1.js |
| sourceOf | 5673 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5692 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5693 | 1 | — | 0100-giac-1.js |
| otherKind | 5694 | 1 | — | 0100-giac-1.js |
| nearKind | 5697 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5755 | 25 | — | 0100-giac-1.js |
| showPreview | 5788 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5798 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5799 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5800 | 39 | — | 0100-giac-1.js |
| inchHint | 5842 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5856 | 1 | — | 0100-giac-1.js |
| symbolNote | 5859 | 21 | — | 0100-giac-1.js |
| inNote | 5881 | 4 | — | 0100-giac-1.js |
| inchNote | 5885 | 10 | — | 0100-giac-1.js |
| cutMessage | 5896 | 6 | — | 0100-giac-1.js |
| STARTING | 5903 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5918 | 1 | — | 0100-giac-1.js |
| fieldStep | 5919 | 1 | — | 0100-giac-1.js |
| later | 5920 | 1 | — | 0100-giac-1.js |
| waits | 5921 | 1 | — | 0100-giac-1.js |
| commit | 5942 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5961 | 5 | — | 0100-giac-1.js |
| unanswered | 5968 | 7 | — | 0100-giac-1.js |
| exactCame | 5978 | 3 | — | 0100-giac-1.js |
| commitWork | 5981 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6266 | 1 | — | 0100-giac-1.js |
| keptStale | 6267 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6271 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6275 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6286 | 11 | — | 0100-giac-1.js |
| keepLine | 6297 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6338 | 20 | — | 0100-giac-1.js |
| releaseKept | 6360 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6393 | 1 | — | 0100-giac-1.js |
| keptCut | 6400 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6451 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6476 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6509 | 16 | — | 0100-giac-1.js |
| definitionKept | 6527 | 23 | — | 0100-giac-1.js |
| definitionMade | 6550 | 11 | — | 0100-giac-1.js |
| setInput | 6561 | 13 | — | 0100-giac-1.js |
| hasAns | 6580 | 1 | — | 0110-giac-2.js |
| ansResolved | 6581 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6602 | 7 | — | 0110-giac-2.js |
| announce | 6634 | 7 | — | 0110-giac-2.js |
| formBoxes | 6667 | 1 | — | 0110-giac-2.js |
| cfRow | 6669 | 1 | — | 0110-giac-2.js |
| cfCol | 6670 | 1 | — | 0110-giac-2.js |
| cfOp | 6671 | 1 | — | 0110-giac-2.js |
| cfBig | 6672 | 1 | — | 0110-giac-2.js |
| cfT | 6673 | 1 | — | 0110-giac-2.js |
| cfLbl | 6674 | 1 | — | 0110-giac-2.js |
| textWidth | 6774 | 1 | — | 0110-giac-2.js |
| cfTeX | 6776 | 1 | — | 0110-giac-2.js |
| renderTeX | 6777 | 4 | — | 0110-giac-2.js |
| scanBox | 6785 | 11 | — | 0110-giac-2.js |
| boxText | 6797 | 5 | — | 0110-giac-2.js |
| asUnknown | 6805 | 5 | — | 0110-giac-2.js |
| formUnknown | 6813 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6815 | 9 | — | 0110-giac-2.js |
| formVar | 6825 | 5 | — | 0110-giac-2.js |
| formValue | 6830 | 10 | — | 0110-giac-2.js |
| eqNames | 6841 | 4 | — | 0110-giac-2.js |
| countEq | 6845 | 1 | — | 0110-giac-2.js |
| formProblems | 6847 | 36 | — | 0110-giac-2.js |
| formMissing | 6884 | 9 | — | 0110-giac-2.js |
| openForm | 6894 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7017 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7079 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7103 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7153 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7157 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7192 | 7 | — | 0110-giac-2.js |
| showCellPos | 7199 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7204 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7233 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7243 | 1 | — | 0110-giac-2.js |
| buildEquations | 7244 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7278 | 2 | — | 0110-giac-2.js |
| removeEquation | 7280 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7291 | 6 | — | 0110-giac-2.js |
| eqSide | 7298 | 5 | — | 0110-giac-2.js |
| solveExpr | 7303 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7317 | 4 | — | 0110-giac-2.js |
| closeForm | 7321 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7333 | 4 | — | 0110-giac-2.js |
| focusBox | 7340 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7349 | 11 | — | 0110-giac-2.js |
| formEnter | 7363 | 17 | — | 0110-giac-2.js |
| formChanged | 7380 | 68 | — | 0110-giac-2.js |
| revealResult | 7452 | 14 | — | 0110-giac-2.js |
| formInsert | 7467 | 16 | — | 0110-giac-2.js |
| formCalculate | 7483 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7516 | 8 | — | 0110-giac-2.js |
| formRestore | 7524 | 8 | — | 0110-giac-2.js |
| formRemember | 7533 | 19 | — | 0110-giac-2.js |
| keepDraft | 7555 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7560 | 5 | — | 0110-giac-2.js |
| formStep | 7566 | 14 | — | 0110-giac-2.js |
| formClear | 7580 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7591 | 23 | — | 0110-giac-2.js |
| matrixCells | 7615 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7625 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7638 | 8 | — | 0110-giac-2.js |
| tableIn | 7655 | 18 | — | 0110-giac-2.js |
| splitRow | 7673 | 1 | — | 0110-giac-2.js |
| pasteValue | 7689 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7697 | 10 | — | 0110-giac-2.js |
| pastedValues | 7708 | 7 | — | 0110-giac-2.js |
| pastedCells | 7716 | 8 | — | 0110-giac-2.js |
| pasteText | 7726 | 6 | — | 0110-giac-2.js |
| clipApi | 7735 | 1 | — | 0110-giac-2.js |
| clipShow | 7738 | 4 | — | 0110-giac-2.js |
| clipLook | 7742 | 8 | — | 0110-giac-2.js |
| clipPaste | 7750 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7763 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7832 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7841 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7870 | 27 | — | 0110-giac-2.js |
| parseBlock | 7898 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7912 | 21 | — | 0110-giac-2.js |
| formPaste | 7933 | 28 | — | 0110-giac-2.js |
| splitTop | 7963 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7974 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8017 | 9 | — | 0110-giac-2.js |
| hasX | 8032 | 1 | — | 0110-giac-2.js |
| r6 | 8033 | 1 | — | 0110-giac-2.js |
| eqVars | 8034 | 4 | — | 0110-giac-2.js |
| formGraphable | 8038 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8058 | 12 | — | 0110-giac-2.js |
| around | 8070 | 1 | — | 0110-giac-2.js |
| pairText | 8072 | 1 | — | 0110-giac-2.js |
| formGraph | 8073 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8157 | 11 | — | 0120-giac-3.js |
| plotSystem | 8169 | 15 | — | 0120-giac-3.js |
| matrixRows | 8195 | 15 | — | 0120-giac-3.js |
| graphRoute | 8210 | 39 | — | 0120-giac-3.js |
| graphOf | 8249 | 23 | — | 0120-giac-3.js |
| graphLabel | 8273 | 2 | — | 0120-giac-3.js |
| plottable | 8280 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8292 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8309 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8316 | 1 | — | 0120-giac-3.js |
| beforeClose | 8318 | 4 | — | 0120-giac-3.js |
| selectBox | 8324 | 17 | — | 0120-giac-3.js |
| firstPart | 8343 | 1 | — | 0120-giac-3.js |
| referenceParts | 8357 | 1 | — | 0120-giac-3.js |
| referenceText | 8358 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8359 | 1 | — | 0120-giac-3.js |
| lineRefs | 8361 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8362 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8389 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8411 | 1 | — | 0120-giac-3.js |
| asValue | 8414 | 1 | — | 0120-giac-3.js |
| refsPut | 8416 | 23 | — | 0120-giac-3.js |
| putAns | 8445 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8456 | 1 | — | 0120-giac-3.js |
| isOwnName | 8467 | 1 | — | 0120-giac-3.js |
| ansApart | 8468 | 1 | — | 0120-giac-3.js |
| ansFixed | 8469 | 12 | — | 0120-giac-3.js |
| ansNot | 8481 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8496 | 1 | — | 0120-giac-3.js |
| hasConstant | 8529 | 4 | — | 0120-giac-3.js |
| madeFunction | 8534 | 1 | — | 0120-giac-3.js |
| rowValue | 8536 | 10 | — | 0120-giac-3.js |
| wrapValue | 8551 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8554 | 7 | — | 0120-giac-3.js |
| roundHowText | 8562 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8568 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8574 | 1 | — | 0120-giac-3.js |
| sureZeros | 8579 | 6 | — | 0120-giac-3.js |
| endsOf | 8586 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8590 | 1 | — | 0120-giac-3.js |
| farFrom | 8592 | 8 | — | 0120-giac-3.js |
| halfUlp | 8601 | 1 | — | 0120-giac-3.js |
| keptValue | 8609 | 11 | — | 0120-giac-3.js |
| applyUnc | 8622 | 1 | — | 0120-giac-3.js |
| settlePM | 8627 | 1 | — | 0120-giac-3.js |
| settleUnc | 8632 | 24 | — | 0120-giac-3.js |
| pmRight | 8673 | 1 | — | 0120-giac-3.js |
| lossKind | 8674 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8689 | 1 | — | 0120-giac-3.js |
| lossFound | 8693 | 18 | — | 0120-giac-3.js |
| settleLoss | 8713 | 35 | — | 0120-giac-3.js |
| lossPreview | 8750 | 6 | — | 0120-giac-3.js |
| decParts | 8758 | 1 | — | 0120-giac-3.js |
| sigDigits | 8760 | 1 | — | 0120-giac-3.js |
| roundSig | 8762 | 1 | — | 0120-giac-3.js |
| decAgree | 8764 | 1 | — | 0120-giac-3.js |
| curPrecision | 8766 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8770 | 1 | — | 0120-giac-3.js |
| ansBack | 8786 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8803 | 1 | — | 0120-giac-3.js |
| bigGet | 8809 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8812 | 1 | — | 0120-giac-3.js |
| bigTried | 8813 | 1 | — | 0120-giac-3.js |
| hpGet | 8814 | 1 | — | 0120-giac-3.js |
| selUnc | 8818 | 5 | — | 0120-giac-3.js |
| lineUsable | 8824 | 1 | — | 0120-giac-3.js |
| refApprox | 8826 | 7 | — | 0120-giac-3.js |
| refineRefs | 8837 | 36 | — | 0120-giac-3.js |
| askExact | 8883 | 8 | — | 0120-giac-3.js |
| askValue | 8891 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8907 | 23 | — | 0120-giac-3.js |
| knowSure | 8932 | 26 | — | 0120-giac-3.js |
| sureRefs | 8959 | 6 | — | 0120-giac-3.js |
| lineAgain | 8970 | 1 | — | 0120-giac-3.js |
| ungrouped | 8971 | 1 | — | 0120-giac-3.js |
| bigExact | 8972 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9013 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9025 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9031 | 4 | — | 0120-giac-3.js |
| insertResult | 9036 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9074 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9083 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9085 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9091 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9092 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9100 | 1 | — | 0120-giac-3.js |
| renderHistory | 9108 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9147 | 6 | — | 0120-giac-3.js |
| drawOlder | 9153 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9170 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9174 | 12 | — | 0120-giac-3.js |
| seenExpr | 9187 | 1 | — | 0120-giac-3.js |
| historyItem | 9189 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9254 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9280 | 16 | — | 0120-giac-3.js |
| oneItems | 9303 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9304 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9305 | 11 | — | 0120-giac-3.js |
| oneLines | 9316 | 19 | — | 0120-giac-3.js |
| edgeFade | 9337 | 6 | — | 0120-giac-3.js |
| fadeSel | 9347 | 1 | — | 0120-giac-3.js |
| fadesIn | 9348 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9361 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9374 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9408 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9430 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9431 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9439 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9474 | 1 | — | 0120-giac-3.js |
| historyMenu | 9475 | 93 | — | 0120-giac-3.js |
| functionOfX | 9570 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9579 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9594 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9653 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9663 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9675 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9690 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9695 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9708 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9710 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9723 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9726 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9747 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9753 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9754 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9761 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9791 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9792 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9796 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9814 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9932 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9980 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10169 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10232 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10267 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10288 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11402 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11416 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11419 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11425 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11426 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11443 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11447 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11448 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11460 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11470 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11532 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11572 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11705 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11742 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11749 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11750 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11762 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11763 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11764 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11765 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11771 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11800 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11812 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11822 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11838 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11892 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11933 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11942 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11951 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11960 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11970 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11986 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11994 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12000 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12016 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12020 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12032 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12033 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12035 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12038 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12044 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12060 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12061 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12063 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12070 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12091 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12102 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12113 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12136 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12146 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12156 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12163 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12171 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12172 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12221 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12225 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12237 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12291 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12303 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12321 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12322 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12323 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12323 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12323 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12327 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12338 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12339 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12345 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12362 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12369 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12380 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12388 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12416 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12418 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12432 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12447 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12480 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12494 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12501 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12502 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12514 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12519 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12681 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12691 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12709 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12718 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12739 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12745 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12766 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12772 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12782 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12797 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12830 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12835 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12874 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12902 | 4 | — | 0150-a-line-of-the.js |
| layers | 12906 | 17 | — | 0150-a-line-of-the.js |
| panel | 12925 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12970 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13045 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13076 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13093 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13144 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13174 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13201 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13206 | 14 | — | 0160-examples.js |
| runStarter | 13220 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13230 | 1 | — | 0160-examples.js |
| useExample | 13372 | 4 | — | 0160-examples.js |
| openExamples | 13376 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13412 | 8 | — | 0170-catalogs.js |
| readCatalog | 13427 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13493 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13501 | 7 | — | 0170-catalogs.js |
| catName | 13549 | 1 | — | 0170-catalogs.js |
| openCatalog | 13719 | 67 | — | 0170-catalogs.js |
| localName | 13791 | 8 | — | 0170-catalogs.js |
| catalogRow | 13799 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13839 | 6 | — | 0170-catalogs.js |
| argSep | 13847 | 1 | — | 0170-catalogs.js |
| syntaxText | 13848 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13859 | 4 | — | 0170-catalogs.js |
| useItem | 13863 | 5 | — | 0170-catalogs.js |
| unitText | 13906 | 5 | — | 0170-catalogs.js |
| loadSugData | 13911 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13918 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13946 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13962 | 15 | — | 0170-catalogs.js |
| unitsIn | 13979 | 14 | — | 0170-catalogs.js |
| unitNote | 13993 | 1 | — | 0170-catalogs.js |
| conversionChips | 14033 | 13 | — | 0170-catalogs.js |
| nameChips | 14048 | 40 | — | 0170-catalogs.js |
| ownChips | 14089 | 7 | — | 0170-catalogs.js |
| unitCategory | 14097 | 4 | — | 0170-catalogs.js |
| showSuggest | 14101 | 11 | — | 0170-catalogs.js |
| applySuggest | 14113 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14139 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14181 | 62 | — | 0170-catalogs.js |
| argContext | 14249 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14267 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14304 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14338 | 1 | — | 0180-plot.js |
| topParts | 14340 | 12 | — | 0180-plot.js |
| topEquals | 14353 | 9 | — | 0180-plot.js |
| polarText | 14363 | 1 | — | 0180-plot.js |
| lineItems | 14365 | 28 | — | 0180-plot.js |
| equal2dKey | 14397 | 1 | — | 0180-plot.js |
| equal2dFor | 14398 | 9 | — | 0180-plot.js |
| plotItems | 14407 | 7 | — | 0180-plot.js |
| itemDefines | 14417 | 1 | — | 0180-plot.js |
| boxKind | 14432 | 1 | — | 0180-plot.js |
| tRange | 14434 | 1 | — | 0180-plot.js |
| sampleCurve | 14436 | 28 | — | 0180-plot.js |
| marchCells | 14466 | 48 | — | 0180-plot.js |
| gridAxis | 14514 | 1 | — | 0180-plot.js |
| computeImplicit | 14516 | 50 | — | 0180-plot.js |
| implicitWindow | 14567 | 8 | — | 0180-plot.js |
| shownExpr | 14578 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14590 | 1 | — | 0190-sliders.js |
| fkLetters | 14593 | 4 | — | 0190-sliders.js |
| sliderLetters | 14597 | 10 | — | 0190-sliders.js |
| withSliders | 14608 | 4 | — | 0190-sliders.js |
| sliderOf | 14615 | 9 | — | 0190-sliders.js |
| sliderSet | 14624 | 5 | — | 0190-sliders.js |
| sliderValues | 14629 | 5 | — | 0190-sliders.js |
| sliderShown | 14634 | 1 | — | 0190-sliders.js |
| sliderBox | 14637 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14765 | 22 | — | 0190-sliders.js |
| sliderGif | 14789 | 39 | — | 0190-sliders.js |
| frameWithBand | 14829 | 12 | — | 0190-sliders.js |
| closedCurve | 14843 | 6 | — | 0190-sliders.js |
| selfCrossings | 14855 | 35 | — | 0190-sliders.js |
| crossesItself | 14890 | 40 | — | 0190-sliders.js |
| polarCover | 14939 | 42 | — | 0190-sliders.js |
| overlapShare | 14981 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15021 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15052 | 1 | — | 0190-sliders.js |
| curveValue | 15053 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15074 | 23 | — | 0190-sliders.js |
| computeCurves | 15097 | 12 | — | 0190-sliders.js |
| curvesBox | 15110 | 8 | — | 0190-sliders.js |
| drawCurves | 15118 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15138 | 10 | — | 0190-sliders.js |
| openPlot | 15148 | 213 | — | 0190-sliders.js |
| openPlotWith | 15369 | 30 | — | 0190-sliders.js |
| askEngine | 15404 | 4 | — | 0190-sliders.js |
| askNumber | 15413 | 4 | — | 0190-sliders.js |
| askText | 15419 | 1 | — | 0190-sliders.js |
| withoutC | 15423 | 8 | — | 0190-sliders.js |
| applyPending | 15432 | 45 | — | 0190-sliders.js |
| compute | 15491 | 100 | — | 0190-sliders.js |
| autoView | 15591 | 50 | — | 0190-sliders.js |
| ctlRoom | 15642 | 4 | — | 0190-sliders.js |
| withoutRoom | 15647 | 5 | — | 0190-sliders.js |
| gifRoom | 15653 | 5 | — | 0190-sliders.js |
| niceStep | 15658 | 6 | — | 0190-sliders.js |
| fmt | 15665 | 7 | — | 0190-sliders.js |
| gridValues | 15674 | 8 | — | 0190-sliders.js |
| viewOk | 15683 | 4 | — | 0190-sliders.js |
| draw | 15687 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15798 | 27 | — | 0190-sliders.js |
| shortValue | 15827 | 10 | — | 0190-sliders.js |
| zoom | 15837 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15868 | 134 | — | 0190-sliders.js |
| showPoint | 16002 | 22 | — | 0190-sliders.js |
| setItems | 16025 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16057 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16105 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16106 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16111 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16130 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16134 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16135 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16150 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16179 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16193 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16218 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16281 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16293 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16305 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16319 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16325 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16334 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16360 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16378 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16402 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16414 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16423 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16436 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16456 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16479 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16489 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16503 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16531 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16537 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16561 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16581 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16604 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16610 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16618 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16640 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16671 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16677 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16687 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16719 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16739 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16741 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16751 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16769 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16777 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16786 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16816 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16828 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16841 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16843 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16848 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16854 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16855 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16857 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16858 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16865 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16875 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16883 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16935 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16956 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16961 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16969 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16984 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17016 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17085 | 65 | — | 0230-area.js |
| syncAreaBox | 17151 | 8 | — | 0230-area.js |
| setAreaOpen | 17161 | 11 | — | 0230-area.js |
| revToggled | 17174 | 11 | — | 0230-area.js |
| revFailed | 17193 | 6 | — | 0230-area.js |
| revLit | 17199 | 1 | — | 0230-area.js |
| revTo3d | 17200 | 25 | — | 0230-area.js |
| revHint | 17227 | 13 | — | 0230-area.js |
| revReady | 17242 | 7 | — | 0230-area.js |
| buildShapes | 17253 | 27 | — | 0230-area.js |
| buildShapes2d | 17280 | 1 | — | 0230-area.js |
| drawShape2d | 17283 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17295 | 23 | — | 0230-area.js |
| areaG | 17318 | 1 | — | 0230-area.js |
| areaTyped | 17322 | 1 | — | 0230-area.js |
| areaPairChanged | 17323 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17395 | 16 | — | 0230-area.js |
| findCrossings | 17415 | 52 | — | 0230-area.js |
| crossingsOver | 17470 | 12 | — | 0230-area.js |
| short | 17483 | 1 | — | 0230-area.js |
| splitRoots | 17485 | 8 | — | 0230-area.js |
| computeArea | 17496 | 12 | — | 0230-area.js |
| areaNotDrawn | 17509 | 10 | — | 0230-area.js |
| areaKey | 17520 | 4 | — | 0230-area.js |
| showAreaMode | 17524 | 7 | — | 0230-area.js |
| setAreaMode | 17531 | 11 | — | 0230-area.js |
| revealArea | 17543 | 9 | — | 0230-area.js |
| computeAreaOnly | 17553 | 95 | — | 0230-area.js |
| seriesY | 17650 | 11 | — | 0230-area.js |
| drawArea | 17661 | 88 | — | 0230-area.js |
| fmtK | 17750 | 5 | — | 0230-area.js |
| revState | 17756 | 4 | — | 0230-area.js |
| revUndoable | 17760 | 12 | — | 0230-area.js |
| revRestore | 17772 | 7 | — | 0230-area.js |
| revOpen | 17780 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17799 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17800 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17802 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17807 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17819 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17822 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17835 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17850 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17899 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17906 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17913 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17924 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17947 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17968 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17982 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17992 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17996 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18051 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18053 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18199 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18226 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18317 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18463 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18495 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18508 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18524 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18525 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18527 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18539 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18552 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18559 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18563 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18574 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18780 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18797 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18963 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18981 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18984 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19008 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19028 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19035 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19060 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19073 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19139 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19252 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19287 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19300 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19330 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19352 | 1 | — | 0260-volume.js |
| shapeTo3d | 19354 | 7 | — | 0260-volume.js |
| buildVolume3d | 19361 | 146 | — | 0260-volume.js |
| volumeAuto | 19509 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19521 | 7 | — | 0260-volume.js |
| drawSphere | 19530 | 26 | — | 0260-volume.js |
| clearVolume | 19557 | 8 | — | 0260-volume.js |
| setVolumeShade | 19567 | 15 | — | 0260-volume.js |
| solidNow | 19590 | 7 | — | 0260-volume.js |
| showSolidValues | 19597 | 17 | — | 0260-volume.js |
| solidRefresh | 19615 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19620 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19627 | 30 | — | 0260-volume.js |
| volumeSetup | 19658 | 10 | — | 0260-volume.js |
| realRegion | 19678 | 10 | — | 0260-volume.js |
| findRealRegion | 19688 | 58 | — | 0260-volume.js |
| signChanges | 19747 | 9 | — | 0260-volume.js |
| polar | 19756 | 1 | — | 0260-volume.js |
| regionExpr | 19759 | 6 | — | 0260-volume.js |
| regionNumeric | 19767 | 10 | — | 0260-volume.js |
| regionDigits | 19778 | 1 | — | 0260-volume.js |
| regionExact | 19784 | 1 | — | 0260-volume.js |
| regionIntegral | 19787 | 8 | — | 0260-volume.js |
| aboutValue | 19796 | 1 | — | 0260-volume.js |
| computeVolume | 19799 | 32 | — | 0260-volume.js |
| encOffer | 19834 | 9 | — | 0260-volume.js |
| computeSurface | 19845 | 71 | — | 0260-volume.js |
| encD | 19939 | 1 | — | 0260-volume.js |
| encGrid | 19941 | 5 | — | 0260-volume.js |
| encParts | 19947 | 22 | — | 0260-volume.js |
| encEdge | 19971 | 14 | — | 0260-volume.js |
| nearSimples | 19986 | 12 | — | 0260-volume.js |
| nearSimple | 19998 | 1 | — | 0260-volume.js |
| shiftSq | 20000 | 1 | — | 0260-volume.js |
| encValues | 20002 | 1 | — | 0260-volume.js |
| encRound | 20004 | 39 | — | 0260-volume.js |
| encRect | 20045 | 33 | — | 0260-volume.js |
| encSum | 20080 | 28 | — | 0260-volume.js |
| encNumeric | 20110 | 6 | — | 0260-volume.js |
| encText | 20117 | 12 | — | 0260-volume.js |
| encExpr | 20131 | 13 | — | 0260-volume.js |
| encIntegral | 20146 | 20 | — | 0260-volume.js |
| encRegion | 20169 | 34 | — | 0260-volume.js |
| computeEnclosed | 20204 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20294 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20295 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20308 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20320 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20341 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20343 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20443 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20516 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20533 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20533 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20535 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20543 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20558 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20566 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20572 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20607 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20617 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20629 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20713 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20719 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20728 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20807 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20809 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20818 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20843 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20874 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20940 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20960 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20973 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20984 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20985 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20991 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21049 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21051 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21053 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21054 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21091 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21105 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21106 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21112 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21136 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21145 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21180 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21187 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21190 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21197 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21215 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21222 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21250 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21256 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21257 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21447 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21460 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21510 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21518 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21534 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21568 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21586 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21587 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21594 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21600 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21612 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21617 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21632 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21651 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21672 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21722 | 10 | — | 0290-3d-plot-1.js |
| labText | 21733 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21736 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21737 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21748 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21763 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21768 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21787 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21802 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21831 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21833 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21835 | 1 | — | 0290-3d-plot-1.js |
| digits | 21837 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21847 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21851 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21858 | 29 | — | 0290-3d-plot-1.js |
| digText | 21888 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21897 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21899 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21901 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21905 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21917 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21997 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22006 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22022 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22029 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22204 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22231 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22260 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22281 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22293 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22306 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22319 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22377 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22380 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22409 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22487 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22518 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22559 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22604 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22611 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22617 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22626 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22631 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22637 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22638 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22639 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22643 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22644 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22645 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22653 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22705 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22729 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22786 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22816 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22849 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22873 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22880 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22939 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22946 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23157 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23176 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23219 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23222 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23223 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23225 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23229 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23235 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23350 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23399 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23419 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23554 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23567 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23624 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23745 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23910 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23953 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24154 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24175 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24177 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24188 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24207 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24238 | 1 | — | 0310-3d-plot-3.js |
| pp | 24240 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24243 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24250 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24260 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24267 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24305 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24345 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24353 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24360 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24390 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24392 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24399 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24416 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24430 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24505 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24620 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24690 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24719 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24772 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24797 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24856 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24868 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25120 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25124 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25911 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25924 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25945 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25976 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26196 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26197 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26199 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26208 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26209 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26213 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26221 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26222 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26228 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26239 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26240 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26253 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26286 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26300 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26320 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26343 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26367 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26387 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26404 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26409 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26415 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26429 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26430 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26455 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26481 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26495 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26519 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26532 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26559 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27103 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27109 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27113 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27114 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27115 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27121 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27140 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27198 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27202 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27208 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27216 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27229 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27434 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27491 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27494 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27497 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27498 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27499 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27525 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27532 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27544 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27553 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27573 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27596 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27602 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27606 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27625 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27663 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27707 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27741 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27743 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27744 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27750 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27752 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27764 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27777 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27789 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27800 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27819 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27832 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27854 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27861 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27873 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27878 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27923 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27951 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27966 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28014 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28262 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28287 | 14 | — | 0380-user-definitions.js |
| noteNames | 28302 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28321 | 8 | — | 0380-user-definitions.js |
| noArgument | 28330 | 1 | — | 0380-user-definitions.js |
| savedForm | 28332 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28337 | 30 | — | 0380-user-definitions.js |
| renameDef | 28371 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28382 | 5 | — | 0380-user-definitions.js |
| defsNow | 28432 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28438 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28454 | 1 | — | 0380-user-definitions.js |
| openDefs | 28455 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28610 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28618 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28637 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28672 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28683 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28684 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28696 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28703 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28712 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28716 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28764 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28776 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28797 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28809 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28822 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28835 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28836 | 31 | — | 0400-history-search-selection.js |
| selKey | 28872 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28873 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28897 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28922 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28930 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28959 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28966 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28980 | 15 | — | 0400-history-search-selection.js |
| putSum | 28996 | 35 | — | 0400-history-search-selection.js |
| selMore | 29031 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29069 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29074 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29086 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29087 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29103 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29112 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29149 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29163 | 7 | — | 0410-memory-keys.js |
| showMemory | 29170 | 12 | — | 0410-memory-keys.js |
| memOp | 29188 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29208 | 1 | — | 0410-memory-keys.js |
| memRecall | 29217 | 3 | — | 0410-memory-keys.js |
| memAdd | 29222 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29296 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29301 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29316 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29334 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29349 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29366 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29371 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29388 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29398 | 5 | — | 0420-what-is-new.js |
| CARDS | 29405 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29416 | 5 | — | 0420-what-is-new.js |
| closeNews | 29423 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29424 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29468 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29491 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29492 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29495 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29506 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29508 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29536 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29542 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29550 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29555 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29564 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29614 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29616 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29632 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29642 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29652 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29660 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29662 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29683 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29705 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29723 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29732 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29749 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29752 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29758 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29767 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29777 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29788 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29813 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29817 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29824 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29845 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29846 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29860 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29866 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29872 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29887 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29991 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29998 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30026 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30032 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30041 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30048 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30055 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30061 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30066 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30071 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30072 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30073 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30082 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30087 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30098 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30105 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30129 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30132 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30146 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30147 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30156 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30187 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30197 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30202 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30205 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30208 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30212 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30223 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30242 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30483 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30500 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30502 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30510 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30514 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30521 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30530 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30537 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30544 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30567 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30568 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30572 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30584 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30598 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30660 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30693 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30780 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30797 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30802 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30808 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30846 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30848 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30850 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30853 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30860 | 1 | — | 0440-everyday-calculations.js |
| grown | 30863 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30865 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30945 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30947 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30987 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30997 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31006 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31010 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31010 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31018 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31035 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31040 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31099 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31111 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31121 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31219 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31293 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31344 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31421 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31465 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31475 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31537 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31544 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31546 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31566 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31567 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31568 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31570 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31573 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31574 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31620 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31635 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31639 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31645 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31651 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31698 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31714 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31716 | 5 | — | 0460-statistics-1.js |
| statNum | 31722 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31737 | 5 | — | 0460-statistics-1.js |
| statVal | 31746 | 4 | — | 0460-statistics-1.js |
| statPlain | 31758 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31769 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31781 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31793 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31806 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31813 | 4 | — | 0460-statistics-1.js |
| statMedian | 31823 | 1 | — | 0460-statistics-1.js |
| statSum | 31827 | 5 | — | 0460-statistics-1.js |
| statDevs | 31834 | 4 | — | 0460-statistics-1.js |
| statOne | 31839 | 17 | — | 0460-statistics-1.js |
| allSame | 31859 | 1 | — | 0460-statistics-1.js |
| statLine | 31862 | 17 | — | 0460-statistics-1.js |
| statR2 | 31882 | 9 | — | 0460-statistics-1.js |
| statModels | 31892 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32017 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32031 | 1 | — | 0460-statistics-1.js |
| notePut | 32032 | 1 | — | 0460-statistics-1.js |
| noteSum | 32033 | 1 | — | 0460-statistics-1.js |
| cellPut | 32036 | 1 | — | 0460-statistics-1.js |
| cellSum | 32037 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32038 | 21 | — | 0460-statistics-1.js |
| slipKey | 32087 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32089 | 155 | — | 0460-statistics-1.js |
| importDecode | 32261 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32279 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32300 | 7 | — | 0460-statistics-1.js |
| importParse | 32308 | 33 | — | 0460-statistics-1.js |
| importFailText | 32341 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32355 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32370 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32446 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32470 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32476 | 2 | — | 0460-statistics-1.js |
| noteWord | 32480 | 1 | — | 0460-statistics-1.js |
| noteUses | 32482 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32496 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33209 | 9 | — | 0470-statistics-2.js |
| DISTS | 33219 | 7 | — | 0470-statistics-2.js |
| distCheck | 33228 | 7 | — | 0470-statistics-2.js |
| distPdf | 33236 | 14 | — | 0470-statistics-2.js |
| distMoments | 33271 | 7 | — | 0470-statistics-2.js |
| distRange | 33278 | 8 | — | 0470-statistics-2.js |
| distExpr | 33292 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33307 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33327 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33370 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33398 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33414 | 8 | — | 0470-statistics-2.js |
| tickNum | 33422 | 1 | — | 0470-statistics-2.js |
| binStep | 33426 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33437 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33439 | 1 | — | 0470-statistics-2.js |
| statsNow | 33445 | 1 | — | 0470-statistics-2.js |
| statsWith | 33452 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33464 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33487 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33501 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34257 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34263 | 5 | — | 0470-statistics-2.js |
| unitKind | 34281 | 1 | — | 0470-statistics-2.js |
| convUnits | 34284 | 1 | — | 0470-statistics-2.js |
| unitShort | 34286 | 1 | — | 0470-statistics-2.js |
| unitName | 34288 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34290 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34291 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34293 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34295 | 4 | — | 0470-statistics-2.js |
| plainText | 34305 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34307 | 6 | — | 0470-statistics-2.js |
| currencySign | 34314 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34321 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34327 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34329 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34332 | 1 | — | 0470-statistics-2.js |
| unitParts | 34334 | 13 | — | 0470-statistics-2.js |
| unitWords | 34348 | 1 | — | 0470-statistics-2.js |
| unitFind | 34350 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34372 | 33 | — | 0470-statistics-2.js |
| openConverter | 34407 | 5 | — | 0470-statistics-2.js |
| convertPane | 34419 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34426 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34890 | 7 | — | 0480-tools-1.js |
| toolTexts | 34902 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34915 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34924 | 4 | — | 0480-tools-1.js |
| toolMoment | 34933 | 1 | — | 0480-tools-1.js |
| toolCopy | 34934 | 1 | — | 0480-tools-1.js |
| toolKeep | 34935 | 1 | — | 0480-tools-1.js |
| toolMemo | 34937 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34938 | 1 | — | 0480-tools-1.js |
| itApi | 34939 | 8 | — | 0480-tools-1.js |
| loadCAD | 34948 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34954 | 4 | — | 0480-tools-1.js |
| cadApi | 34958 | 12 | — | 0480-tools-1.js |
| openCAD | 34970 | 4 | — | 0480-tools-1.js |
| pickCad | 34976 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35001 | 8 | — | 0480-tools-1.js |
| cadArrived | 35009 | 26 | — | 0480-tools-1.js |
| loadAR | 35036 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35039 | 4 | — | 0480-tools-1.js |
| arApi | 35045 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35052 | 3 | — | 0480-tools-1.js |
| loadTech | 35058 | 4 | — | 0480-tools-1.js |
| jsonOf | 35062 | 1 | — | 0480-tools-1.js |
| techApi | 35063 | 23 | — | 0480-tools-1.js |
| openTech | 35086 | 3 | — | 0480-tools-1.js |
| openToolLine | 35090 | 1 | — | 0480-tools-1.js |
| itKindOf | 35095 | 17 | — | 0480-tools-1.js |
| itWork | 35112 | 4 | — | 0480-tools-1.js |
| itPreview | 35117 | 8 | — | 0480-tools-1.js |
| itCommit | 35126 | 13 | — | 0480-tools-1.js |
| updateItBand | 35142 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35158 | 3 | — | 0480-tools-1.js |
| useTool | 35161 | 12 | — | 0480-tools-1.js |
| toolRow | 35173 | 5 | — | 0480-tools-1.js |
| openTools | 35179 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35249 | 2 | — | 0480-tools-1.js |
| PV | 35252 | 23 | — | 0480-tools-1.js |
| PHYS | 35277 | 146 | — | 0480-tools-1.js |
| typedSig | 35425 | 8 | — | 0480-tools-1.js |
| sigRound | 35437 | 17 | — | 0480-tools-1.js |
| unitShow | 35455 | 1 | — | 0480-tools-1.js |
| supNum | 35456 | 1 | — | 0480-tools-1.js |
| unitDim | 35459 | 8 | — | 0480-tools-1.js |
| closedExpr | 35470 | 1 | — | 0480-tools-1.js |
| physValue | 35471 | 16 | — | 0480-tools-1.js |
| physParse | 35488 | 6 | — | 0480-tools-1.js |
| physAsk | 35507 | 1 | — | 0480-tools-1.js |
| physGate | 35509 | 25 | — | 0480-tools-1.js |
| physSolve | 35534 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35586 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35783 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35784 | 1 | — | 0480-tools-1.js |
| prRng | 35787 | 5 | — | 0480-tools-1.js |
| prGcd | 35792 | 1 | — | 0480-tools-1.js |
| prQ | 35793 | 1 | — | 0480-tools-1.js |
| prQtext | 35794 | 1 | — | 0480-tools-1.js |
| prPoly | 35797 | 9 | — | 0480-tools-1.js |
| prMake | 35807 | 75 | — | 0480-tools-1.js |
| prSteps | 35883 | 1 | — | 0480-tools-1.js |
| prAsk | 35884 | 6 | — | 0480-tools-1.js |
| prAnswer | 35891 | 8 | — | 0480-tools-1.js |
| prParts | 35900 | 7 | — | 0480-tools-1.js |
| prJudge | 35908 | 23 | — | 0480-tools-1.js |
| prHint | 35932 | 11 | — | 0480-tools-1.js |
| prRedo | 35943 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35944 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35945 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35949 | 2 | — | 0480-tools-1.js |
| prIsIT | 35951 | 1 | — | 0480-tools-1.js |
| prSub | 35952 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35953 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35954 | 76 | — | 0480-tools-1.js |
| prAskIT | 36030 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36056 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36068 | 18 | — | 0480-tools-1.js |
| prHintIT | 36087 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36115 | 32 | — | 0480-tools-1.js |
| itGoName | 36263 | 6 | — | 0490-tools-2.js |
| itGo | 36269 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36274 | 23 | — | 0490-tools-2.js |
| openITIndex | 36297 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36311 | 13 | — | 0490-tools-2.js |
| prPrint | 36324 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36334 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36444 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36528 | 1 | — | 0490-tools-2.js |
| cardOf | 36537 | 1 | — | 0490-tools-2.js |
| levelName | 36538 | 1 | — | 0490-tools-2.js |
| openLearn | 36539 | 31 | — | 0490-tools-2.js |
| cardGraph | 36571 | 37 | — | 0490-tools-2.js |
| cardExample | 36612 | 18 | — | 0490-tools-2.js |
| cardSection | 36630 | 1 | — | 0490-tools-2.js |
| symLearned | 36647 | 1 | — | 0490-tools-2.js |
| symDictInto | 36648 | 25 | — | 0490-tools-2.js |
| symExample | 36677 | 7 | — | 0490-tools-2.js |
| symSlider | 36685 | 28 | — | 0490-tools-2.js |
| openSymCard | 36714 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36741 | 33 | — | 0490-tools-2.js |
| openCard | 36775 | 35 | — | 0490-tools-2.js |
| autoArgs | 36811 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36812 | 27 | — | 0490-tools-2.js |
| keyWhere | 36843 | 8 | — | 0490-tools-2.js |
| howShown | 36851 | 1 | — | 0490-tools-2.js |
| howGo | 36852 | 1 | — | 0490-tools-2.js |
| howRow | 36853 | 9 | — | 0490-tools-2.js |
| cardForLine | 36863 | 24 | — | 0490-tools-2.js |
| cardKeys | 36888 | 1 | — | 0490-tools-2.js |
| cardHow | 36893 | 7 | — | 0490-tools-2.js |
| lsE | 36901 | 1 | — | 0490-tools-2.js |
| lsS | 36902 | 1 | — | 0490-tools-2.js |
| ownText | 36904 | 1 | — | 0490-tools-2.js |
| lessonFill | 36915 | 10 | — | 0490-tools-2.js |
| prHow | 36927 | 1 | — | 0490-tools-2.js |
| unitSheet | 36930 | 10 | — | 0490-tools-2.js |
| newestLine | 36943 | 1 | — | 0490-tools-2.js |
| openToolId | 36944 | 1 | — | 0490-tools-2.js |
| open3dTry | 36946 | 7 | — | 0490-tools-2.js |
| needLine | 36953 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36954 | 36 | — | 0490-tools-2.js |
| openAppCard | 36990 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37009 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37014 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37022 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37032 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37066 | 8 | — | 0500-lists.js |
| openLists | 37074 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37098 | 2 | — | 0510-result-actions.js |
| copyActs | 37100 | 1 | — | 0510-result-actions.js |
| valueSheet | 37101 | 6 | — | 0510-result-actions.js |
| resultSheet | 37115 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37128 | 7 | — | 0510-result-actions.js |
| keepResult | 37143 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37153 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37334 | 24 | — | 0520-settings.js |
| openSettings | 37358 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37567 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37609 | 1 | — | 0520-settings.js |
| updateChips | 37610 | 12 | — | 0520-settings.js |
| fitBar | 37630 | 6 | — | 0520-settings.js |
| fitEntry | 37655 | 33 | — | 0520-settings.js |
| fieldInSight | 37690 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37700 | 10 | — | 0520-settings.js |
| precisionOther | 37711 | 6 | — | 0520-settings.js |
| cycle | 37717 | 7 | — | 0520-settings.js |
| quickNow | 37728 | 1 | — | 0520-settings.js |
| quickSheet | 37729 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37751 | 6 | — | 0520-settings.js |
| saveSettings | 37762 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37780 | 5 | — | 0530-about.js |
| shareApp | 37786 | 6 | — | 0530-about.js |
| sendFeedback | 37794 | 9 | — | 0530-about.js |
| openAbout | 37803 | 53 | — | 0530-about.js |
| loadLicenses | 37857 | 10 | — | 0530-about.js |
| openLicenses | 37867 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37896 | 1 | — | 0540-pro.js |
| proPrompt | 37902 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37939 | 5 | — | 0540-pro.js |
| openTerms | 37947 | 1 | — | 0540-pro.js |
| cautionLine | 37953 | 4 | — | 0540-pro.js |
| joinSentences | 37958 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37963 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37975 | 1 | — | 0540-pro.js |
| PRO_LINE | 37977 | 24 | — | 0540-pro.js |
| PRO_INFO | 38002 | 32 | — | 0540-pro.js |
| proFeatures | 38038 | 7 | — | 0540-pro.js |
| proIco | 38068 | 6 | — | 0540-pro.js |
| freeFeatures | 38075 | 6 | — | 0540-pro.js |
| openPro | 38081 | 7 | — | 0540-pro.js |
| proStrip | 38092 | 18 | — | 0540-pro.js |
| fillPro | 38110 | 78 | — | 0540-pro.js |
| buyPro | 38188 | 4 | — | 0540-pro.js |
| restorePro | 38192 | 5 | — | 0540-pro.js |
| proChanged | 38198 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38214 | 30 | — | 0550-export.js |
| plainNumber | 38249 | 4 | — | 0550-export.js |
| clearHistImport | 38261 | 4 | histImport | 0550-export.js |
| importHistory | 38265 | 6 | histImport | 0550-export.js |
| csvContext | 38286 | 6 | — | 0550-export.js |
| readContext | 38292 | 13 | — | 0550-export.js |
| mapSnapshot | 38305 | 1 | — | 0550-export.js |
| fitFormOk | 38310 | 1 | — | 0550-export.js |
| histArith | 38311 | 1 | — | 0550-export.js |
| histValueOk | 38312 | 1 | — | 0550-export.js |
| saysExact | 38315 | 1 | — | 0550-export.js |
| keptValueOk | 38316 | 1 | — | 0550-export.js |
| histDec | 38324 | 1 | — | 0550-export.js |
| histStale | 38335 | 1 | — | 0550-export.js |
| histOwn | 38337 | 1 | — | 0550-export.js |
| histKindCell | 38338 | 1 | — | 0550-export.js |
| histValueCell | 38346 | 1 | — | 0550-export.js |
| histSolFits | 38349 | 9 | — | 0550-export.js |
| histValueFits | 38361 | 21 | — | 0550-export.js |
| histToolFromFile | 38386 | 15 | — | 0550-export.js |
| exprForm | 38405 | 1 | — | 0550-export.js |
| histKeyExpr | 38406 | 1 | — | 0550-export.js |
| histFromComma | 38408 | 7 | — | 0550-export.js |
| histFromFile | 38419 | 6 | — | 0550-export.js |
| histExprFromFile | 38428 | 4 | — | 0550-export.js |
| histMinute | 38434 | 1 | — | 0550-export.js |
| histFileSame | 38447 | 23 | — | 0550-export.js |
| histAnswerKey | 38473 | 6 | — | 0550-export.js |
| histSameLine | 38482 | 2 | — | 0550-export.js |
| renumberRead | 38488 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38503 | 6 | — | 0550-export.js |
| parseHistoryFile | 38510 | 102 | — | 0550-export.js |
| histCsvKey | 38637 | 1 | — | 0550-export.js |
| readHistoryFile | 38646 | 85 | histPinned | 0550-export.js |
| historyFileText | 38735 | 1 | — | 0550-export.js |
| exportHistory | 38738 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38762 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38767 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38775 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38785 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38791 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38800 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38818 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38848 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38871 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38883 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38894 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38935 | 7 | — | 0570-back-pause.js |
| resetKeys | 38946 | 5 | — | 0570-back-pause.js |
| resetSheet | 38951 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38976 | 12 | — | 0570-back-pause.js |
| undoReady | 38990 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38994 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38996 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38999 | 7 | — | 0570-back-pause.js |
| resetAll | 39006 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39036 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39045 | 23 | — | 0570-back-pause.js |
| defsOf | 39068 | 1 | — | 0570-back-pause.js |
| namesGone | 39070 | 10 | — | 0570-back-pause.js |
| putBackLater | 39083 | 7 | — | 0570-back-pause.js |
| lostSheet | 39092 | 10 | — | 0570-back-pause.js |
| resetUndo | 39102 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39163 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39172 | 4 | — | 0570-back-pause.js |
| plainObj | 39176 | 1 | — | 0570-back-pause.js |
| keptInner | 39178 | 1 | — | 0570-back-pause.js |
| nameOk | 39180 | 1 | — | 0570-back-pause.js |
| textOk | 39181 | 1 | — | 0570-back-pause.js |
| defVarOk | 39182 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39183 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39186 | 2 | — | 0570-back-pause.js |
| backupValue | 39189 | 57 | — | 0570-back-pause.js |
| backupCheck | 39249 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39298 | 4 | — | 0570-back-pause.js |
| utf8Size | 39323 | 10 | — | 0570-back-pause.js |
| megabytes | 39333 | 1 | — | 0570-back-pause.js |
| groupedInt | 39334 | 1 | — | 0570-back-pause.js |
| backupOver | 39336 | 35 | — | 0570-back-pause.js |
| backupData | 39372 | 24 | — | 0570-back-pause.js |
| backupExport | 39396 | 31 | — | 0570-back-pause.js |
| backupSaved | 39428 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39442 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39460 | 13 | — | 0570-back-pause.js |
| backupArrived | 39474 | 7 | — | 0570-back-pause.js |
| backupSheet | 39482 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39512 | 1 | — | 0570-back-pause.js |
| defineEach | 39514 | 13 | — | 0570-back-pause.js |
| backupApply | 39527 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39578 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39579 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39612 | 3 | — | 0580-boot.js |
| activeSkin | 39615 | 1 | — | 0580-boot.js |
| skinFace | 39617 | 6 | — | 0580-boot.js |
| openSettingAt | 39624 | 8 | — | 0580-boot.js |
| openThemes | 39633 | 5 | — | 0580-boot.js |
| closeSkinTip | 39643 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39644 | 21 | skinTip | 0580-boot.js |
| tellBars | 39668 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39678 | 7 | — | 0580-boot.js |
| addKeyHint | 39686 | 4 | — | 0580-boot.js |
| syncKeyHints | 39690 | 6 | — | 0580-boot.js |
| fitKeyHints | 39698 | 13 | — | 0580-boot.js |
| applyTheme | 39712 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39743 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39768 | 18 | — | 0580-boot.js |
| chooseLanguage | 39789 | 5 | — | 0580-boot.js |
| langAutoLabel | 39795 | 5 | — | 0580-boot.js |
| langAutoNote | 39800 | 1 | — | 0580-boot.js |
| setLanguage | 39801 | 27 | — | 0580-boot.js |
| laterScript | 39857 | 23 | — | 0580-boot.js |
| holdTaps | 39882 | 18 | — | 0580-boot.js |
| readKatex | 39901 | 19 | — | 0580-boot.js |
| wordsMoved | 39924 | 7 | — | 0580-boot.js |
| afterStart | 39931 | 1 | — | 0580-boot.js |
| boot | 39932 | 38 | — | 0580-boot.js |
| startEngine | 39972 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39974 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40021 | 7 | — | 0580-boot.js |
