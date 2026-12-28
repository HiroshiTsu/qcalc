# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,682、ページの関数の一番上の関数 1,819、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25035 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33216 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32234 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26455 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5973 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34139 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24779 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27910 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30037 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15105 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37008 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18487 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27125 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23864 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9959 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21170 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35290 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22857 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21942 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18710 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12483 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23656 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31827 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28339 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19274 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34985 | 146 | tools | 0480-tools-1.js |
| revShells | 17966 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18230 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5269 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15809 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12653 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1945 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2940 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1766 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11701 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1952 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28520 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9067 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2907 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28633 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32106 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1949 | 61 | 2 | keepLine, releaseKept |
| histSel | 1926 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1954 | 8 | 2 | liveCell, liveCellOff |
| page | 2236 | 8 | 2 | setPage, settingsChanged |
| sugData | 13845 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1928 | 5 | 2 | memAdd, memOp |
| backupTip | 39208 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1926 | 4 | 2 | closeNews, showNews |
| fromBand | 1955 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5895 | 4 | 2 | commit, commitWork |
| stopping | 5895 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39273 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1926 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1954 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2025 | 2 | 2 | autoFold, foldKeys |
| refitT | 915 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1001 | 1 | 2 | openSettings, saveSettings |
| livePending | 1953 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3728 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5895 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13166 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13845 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37902 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38516 | 1 | 2 | fileSaved, saveText |
| S | 964 | 81 | 1 | openSettings |
| NF | 1033 | 46 | 1 | applyNumFmt |
| commaMode | 1033 | 30 | 1 | applyNumFmt |
| engineReady | 3728 | 13 | 1 | tryEngine |
| ansNos | 1784 | 10 | 1 | setAnsNos |
| PRO | 1324 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| keysFolded | 2489 | 6 | 1 | foldKeys |
| rpnKeys | 2400 | 5 | 1 | buildKeypad |
| histTouching | 1968 | 4 | 1 | histTouchEnd |
| digitsSeen | 29453 | 4 | 1 | digitsMark |
| histReveal | 1958 | 3 | 1 | revealHistLine |
| pinch | 2085 | 3 | 1 | bindPinch |
| engineName | 37414 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1953 | 2 | 1 | showPreview |
| progEl | 2617 | 2 | 1 | progBand |
| rpnEl | 2817 | 2 | 1 | rpnPaint |
| previewTimer | 3728 | 2 | 1 | exprChanged |
| busyTimer | 5895 | 2 | 1 | commitWork |
| flashTimer | 6266 | 2 | 1 | flashRecorded |
| iRad | 16220 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 893 | 1 | — | 0040-settings.js |
| clampText | 894 | 1 | — | 0040-settings.js |
| textFactor | 895 | 1 | — | 0040-settings.js |
| textScale | 896 | 1 | — | 0040-settings.js |
| histScale | 897 | 1 | — | 0040-settings.js |
| wrapMode | 905 | 1 | — | 0040-settings.js |
| wrapChars | 906 | 1 | — | 0040-settings.js |
| applyWrap | 907 | 5 | — | 0040-settings.js |
| applyTextSize | 916 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 932 | 5 | refitT | 0040-settings.js |
| setTextFactor | 939 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1015 | 4 | — | 0050-number-format.js |
| localeFormat | 1022 | 11 | — | 0050-number-format.js |
| groupLike | 1040 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1055 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1097 | 14 | — | 0050-number-format.js |
| isDigit | 1111 | 1 | — | 0050-number-format.js |
| dotInComma | 1113 | 1 | — | 0050-number-format.js |
| ungroupDots | 1119 | 5 | — | 0050-number-format.js |
| unApart | 1127 | 1 | — | 0050-number-format.js |
| toInternal | 1128 | 12 | — | 0050-number-format.js |
| basedPoint | 1141 | 1 | — | 0050-number-format.js |
| toDisplay | 1146 | 1 | — | 0050-number-format.js |
| answerDisplay | 1148 | 1 | — | 0050-number-format.js |
| withSigns | 1149 | 7 | — | 0050-number-format.js |
| displayed | 1156 | 8 | — | 0050-number-format.js |
| mathSource | 1181 | 13 | — | 0050-number-format.js |
| commaMath | 1195 | 17 | — | 0050-number-format.js |
| decSign | 1213 | 1 | — | 0050-number-format.js |
| digitSpaces | 1225 | 27 | — | 0050-number-format.js |
| groupedRun | 1255 | 11 | — | 0050-number-format.js |
| barsProblem | 1269 | 5 | — | 0050-number-format.js |
| formatProblem | 1275 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1325 | 8 | — | 0060-pro.js |
| proOffered | 1333 | 1 | — | 0060-pro.js |
| hasPro | 1334 | 1 | — | 0060-pro.js |
| proGate | 1405 | 6 | — | 0060-pro.js |
| maxPrecision | 1411 | 1 | — | 0060-pro.js |
| try3dLeft | 1421 | 4 | — | 0060-pro.js |
| can3d | 1425 | 1 | — | 0060-pro.js |
| may3d | 1427 | 1 | — | 0060-pro.js |
| open3dOk | 1429 | 6 | — | 0060-pro.js |
| startTry3d | 1435 | 6 | — | 0060-pro.js |
| endTry3d | 1442 | 7 | — | 0060-pro.js |
| showTry3d | 1449 | 1 | — | 0060-pro.js |
| trycadLeft | 1454 | 1 | — | 0060-pro.js |
| trycadMark | 1458 | 1 | — | 0060-pro.js |
| trycadWasOn | 1459 | 1 | — | 0060-pro.js |
| cadOk | 1460 | 12 | — | 0060-pro.js |
| endTrycad | 1472 | 6 | — | 0060-pro.js |
| left3d | 1480 | 6 | — | 0060-pro.js |
| reviewApi | 1510 | 4 | — | 0060-pro.js |
| reviewRec | 1514 | 1 | — | 0060-pro.js |
| installTime | 1522 | 6 | — | 0060-pro.js |
| reviewWhy | 1529 | 22 | — | 0060-pro.js |
| reviewMoment | 1552 | 6 | — | 0060-pro.js |
| askReview | 1558 | 6 | — | 0060-pro.js |
| reviewNote | 1564 | 1 | — | 0060-pro.js |
| noteUse | 1570 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1575 | 9 | — | 0060-pro.js |
| reviewDone | 1585 | 7 | — | 0060-pro.js |
| decimalsOnly | 1599 | 1 | — | 0060-pro.js |
| withFraction | 1601 | 1 | — | 0060-pro.js |
| optsFor | 1602 | 4 | — | 0060-pro.js |
| addNotes | 1609 | 4 | — | 0060-pro.js |
| exactBeside | 1616 | 4 | — | 0060-pro.js |
| plainerForms | 1620 | 19 | — | 0060-pro.js |
| engineOpts | 1639 | 7 | — | 0060-pro.js |
| timeLimit | 1671 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1689 | 14 | — | 0070-history.js |
| histLineCheck | 1731 | 16 | — | 0070-history.js |
| validAnsNo | 1747 | 1 | — | 0070-history.js |
| histNoOf | 1765 | 1 | — | 0070-history.js |
| numberLines | 1768 | 6 | histNo | 0070-history.js |
| ansSkip | 1783 | 1 | — | 0070-history.js |
| setAnsNos | 1792 | 4 | ansNos | 0070-history.js |
| ansOf | 1798 | 13 | — | 0070-history.js |
| ansFollowHistory | 1813 | 9 | — | 0070-history.js |
| ansOfNow | 1823 | 7 | — | 0070-history.js |
| keepAsAns | 1832 | 15 | — | 0070-history.js |
| ansAgain | 1847 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1870 | 6 | — | 0070-history.js |
| ansNowAt | 1877 | 6 | — | 0070-history.js |
| toAsk | 1898 | 1 | — | 0070-history.js |
| askUses | 1899 | 16 | — | 0070-history.js |
| saveHistoryNow | 1916 | 1 | — | 0070-history.js |
| trimHistory | 1919 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1979 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1985 | 1 | — | 0080-elements-1.js |
| histUser | 1986 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1987 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2013 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2028 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2039 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2061 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2067 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2086 | 1 | — | 0080-elements-1.js |
| pinchApply | 2089 | 9 | — | 0080-elements-1.js |
| freezeLong | 2102 | 9 | — | 0080-elements-1.js |
| thawLong | 2111 | 1 | — | 0080-elements-1.js |
| bindPinch | 2112 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2222 | 1 | — | 0080-elements-1.js |
| makeKey | 2261 | 46 | — | 0080-elements-1.js |
| bindPress | 2310 | 25 | — | 0080-elements-1.js |
| openVarPop | 2338 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2350 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2356 | 1 | — | 0080-elements-1.js |
| symPage | 2360 | 23 | — | 0080-elements-1.js |
| symFields | 2384 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2401 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2447 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2470 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2471 | 12 | — | 0080-elements-1.js |
| foldKeys | 2490 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2506 | 35 | — | 0080-elements-1.js |
| setPage | 2541 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2554 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2567 | 9 | — | 0080-elements-1.js |
| progOn | 2587 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2588 | 4 | — | 0080-elements-1.js |
| progType | 2593 | 7 | — | 0080-elements-1.js |
| progInt | 2601 | 5 | — | 0080-elements-1.js |
| progParts | 2606 | 11 | — | 0080-elements-1.js |
| progBand | 2618 | 10 | progEl | 0080-elements-1.js |
| progSave | 2628 | 1 | — | 0080-elements-1.js |
| rpnClean | 2644 | 10 | — | 0080-elements-1.js |
| rpnItem | 2655 | 8 | — | 0080-elements-1.js |
| rpnLine | 2664 | 1 | — | 0080-elements-1.js |
| rpnFill | 2666 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2673 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2680 | 1 | — | 0080-elements-1.js |
| rpnSave | 2682 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2683 | 1 | — | 0080-elements-1.js |
| rpnKey | 2687 | 7 | — | 0080-elements-1.js |
| rpnArg | 2697 | 14 | — | 0080-elements-1.js |
| rpnWork | 2714 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2724 | 1 | — | 0080-elements-1.js |
| rpnTake | 2725 | 16 | — | 0080-elements-1.js |
| rpnOp | 2741 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2766 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2777 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2788 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2794 | 7 | — | 0080-elements-1.js |
| rpnShown | 2805 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2818 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2847 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2850 | 6 | — | 0080-elements-1.js |
| progRefresh | 2857 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2862 | 37 | — | 0080-elements-1.js |
| offerUndo | 2908 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2913 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2931 | 6 | — | 0080-elements-1.js |
| nfOpts | 2941 | 1 | — | 0080-elements-1.js |
| tgt | 2945 | 1 | — | 0080-elements-1.js |
| boxed | 2945 | 1 | — | 0080-elements-1.js |
| targetChanged | 2948 | 1 | — | 0080-elements-1.js |
| boxSelected | 2950 | 1 | — | 0080-elements-1.js |
| stepOver | 2952 | 1 | — | 0080-elements-1.js |
| insert | 2953 | 34 | — | 0080-elements-1.js |
| naturalKey | 2992 | 17 | — | 0080-elements-1.js |
| naturalMove | 3011 | 11 | — | 0080-elements-1.js |
| mlOn | 3030 | 1 | — | 0080-elements-1.js |
| mlSetup | 3041 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3072 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3074 | 1 | — | 0080-elements-1.js |
| mlFromField | 3078 | 22 | — | 0080-elements-1.js |
| mlPlain | 3100 | 5 | — | 0080-elements-1.js |
| mlChanged | 3107 | 9 | — | 0080-elements-1.js |
| mlText | 3116 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3117 | 2 | — | 0080-elements-1.js |
| mlWords | 3120 | 5 | — | 0080-elements-1.js |
| mlInsert | 3126 | 14 | — | 0080-elements-1.js |
| mlAction | 3141 | 8 | — | 0080-elements-1.js |
| action | 3149 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3239 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3358 | 14 | — | 0080-elements-1.js |
| autosize | 3372 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3394 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3401 | 15 | — | 0080-elements-1.js |
| revealX | 3416 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3439 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3474 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3475 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3511 | 1 | — | 0086-key-modes.js |
| kmParen | 3513 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3519 | 5 | — | 0086-key-modes.js |
| kmBuild | 3524 | 12 | — | 0086-key-modes.js |
| firstModes | 3537 | 5 | — | 0086-key-modes.js |
| kmTitle | 3550 | 1 | — | 0086-key-modes.js |
| kmChoose | 3551 | 5 | — | 0086-key-modes.js |
| kmSet | 3556 | 4 | — | 0086-key-modes.js |
| kmSync | 3561 | 23 | — | 0086-key-modes.js |
| kmLeave | 3585 | 1 | — | 0086-key-modes.js |
| focusExpr | 3586 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3600 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3620 | 9 | — | 0090-elements-2.js |
| givenExpr | 3636 | 57 | — | 0090-elements-2.js |
| stopped | 3694 | 1 | — | 0090-elements-2.js |
| partOnly | 3696 | 14 | — | 0090-elements-2.js |
| leftOver | 3711 | 4 | — | 0090-elements-2.js |
| normalizeField | 3718 | 7 | — | 0090-elements-2.js |
| draftNow | 3730 | 1 | — | 0090-elements-2.js |
| noteField | 3735 | 9 | — | 0090-elements-2.js |
| stepField | 3744 | 13 | — | 0090-elements-2.js |
| syncTyping | 3796 | 1 | — | 0090-elements-2.js |
| widthsNow | 3800 | 1 | — | 0090-elements-2.js |
| exprChanged | 3803 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3827 | 1 | — | 0090-elements-2.js |
| asRead | 3828 | 1 | — | 0090-elements-2.js |
| treeProblem | 3836 | 28 | — | 0090-elements-2.js |
| isOpen | 3865 | 1 | — | 0090-elements-2.js |
| updateMathView | 3869 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3902 | 9 | — | 0090-elements-2.js |
| mathMarks | 3914 | 9 | — | 0090-elements-2.js |
| naturalSource | 3929 | 8 | — | 0090-elements-2.js |
| revealAt | 3937 | 10 | — | 0090-elements-2.js |
| revealIn | 3948 | 5 | — | 0090-elements-2.js |
| inputNotes | 3999 | 72 | — | 0090-elements-2.js |
| withNotes | 4073 | 10 | — | 0090-elements-2.js |
| previewFor | 4085 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4110 | 9 | — | 0090-elements-2.js |
| previewRefs | 4122 | 9 | — | 0090-elements-2.js |
| stopPreview | 4133 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4134 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4173 | 17 | — | 0090-elements-2.js |
| resultOf | 4192 | 1 | — | 0090-elements-2.js |
| shownText | 4193 | 6 | — | 0090-elements-2.js |
| displayResult | 4199 | 7 | — | 0090-elements-2.js |
| typedAgain | 4210 | 5 | — | 0090-elements-2.js |
| copyResultText | 4215 | 5 | — | 0090-elements-2.js |
| latexOf | 4223 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4257 | 20 | — | 0090-elements-2.js |
| ungroupText | 4279 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4285 | 4 | — | 0090-elements-2.js |
| resultText | 4289 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4300 | 40 | — | 0090-elements-2.js |
| supText | 4353 | 1 | — | 0090-elements-2.js |
| topApprox | 4355 | 13 | — | 0090-elements-2.js |
| answerWords | 4371 | 6 | — | 0090-elements-2.js |
| resultLines | 4378 | 7 | — | 0090-elements-2.js |
| hasUnits | 4386 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4394 | 7 | — | 0090-elements-2.js |
| numberNodes | 4404 | 41 | — | 0090-elements-2.js |
| plainInto | 4446 | 14 | — | 0090-elements-2.js |
| groupText | 4466 | 14 | — | 0090-elements-2.js |
| mathWords | 4484 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4548 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4579 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4616 | 7 | — | 0090-elements-2.js |
| showResult | 4624 | 9 | — | 0090-elements-2.js |
| nearFit | 4633 | 12 | — | 0090-elements-2.js |
| showOnly | 4645 | 20 | — | 0090-elements-2.js |
| showReply | 4665 | 1 | — | 0090-elements-2.js |
| fitLines | 4668 | 37 | — | 0090-elements-2.js |
| isMathWord | 4708 | 1 | — | 0090-elements-2.js |
| mathResult | 4711 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4926 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4927 | 6 | — | 0090-elements-2.js |
| argName | 5013 | 8 | — | 0090-elements-2.js |
| argNames | 5021 | 1 | — | 0090-elements-2.js |
| kindText | 5022 | 7 | — | 0090-elements-2.js |
| localMessage | 5031 | 16 | — | 0090-elements-2.js |
| sayable | 5055 | 1 | — | 0090-elements-2.js |
| POLE | 5056 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5057 | 1 | — | 0090-elements-2.js |
| typedCall | 5059 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5063 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5074 | 1 | — | 0100-giac-1.js |
| casKind | 5078 | 4 | — | 0100-giac-1.js |
| lateReply | 5082 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5084 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5097 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5098 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5108 | 7 | — | 0100-giac-1.js |
| casHint | 5116 | 13 | — | 0100-giac-1.js |
| casLoad | 5132 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5136 | 9 | — | 0100-giac-1.js |
| casFailText | 5147 | 1 | — | 0100-giac-1.js |
| casPlain | 5154 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5155 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5160 | 6 | — | 0100-giac-1.js |
| casChecks | 5169 | 1 | — | 0100-giac-1.js |
| casSame | 5170 | 1 | — | 0100-giac-1.js |
| casClose | 5170 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5171 | 1 | — | 0100-giac-1.js |
| casCheck | 5171 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5178 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5208 | 21 | — | 0100-giac-1.js |
| casAngled | 5234 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5240 | 16 | — | 0100-giac-1.js |
| casSigned | 5259 | 9 | — | 0100-giac-1.js |
| casTry | 5269 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5417 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5440 | 65 | — | 0100-giac-1.js |
| whyNone | 5506 | 6 | — | 0100-giac-1.js |
| topArgs | 5513 | 10 | — | 0100-giac-1.js |
| orderNote | 5525 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5528 | 1 | — | 0100-giac-1.js |
| engineForm | 5529 | 1 | — | 0100-giac-1.js |
| exactAgain | 5540 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5551 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5589 | 15 | — | 0100-giac-1.js |
| quantityName | 5604 | 1 | — | 0100-giac-1.js |
| dimText | 5606 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5618 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5628 | 11 | — | 0100-giac-1.js |
| targetOf | 5640 | 19 | — | 0100-giac-1.js |
| dimSum | 5660 | 1 | — | 0100-giac-1.js |
| powersOf | 5661 | 1 | — | 0100-giac-1.js |
| sourceOf | 5663 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5682 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5683 | 1 | — | 0100-giac-1.js |
| otherKind | 5684 | 1 | — | 0100-giac-1.js |
| nearKind | 5687 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5745 | 25 | — | 0100-giac-1.js |
| showPreview | 5778 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5790 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5791 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5792 | 39 | — | 0100-giac-1.js |
| inchHint | 5834 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5848 | 1 | — | 0100-giac-1.js |
| symbolNote | 5851 | 21 | — | 0100-giac-1.js |
| inNote | 5873 | 4 | — | 0100-giac-1.js |
| inchNote | 5877 | 10 | — | 0100-giac-1.js |
| cutMessage | 5888 | 6 | — | 0100-giac-1.js |
| STARTING | 5895 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5910 | 1 | — | 0100-giac-1.js |
| fieldStep | 5911 | 1 | — | 0100-giac-1.js |
| later | 5912 | 1 | — | 0100-giac-1.js |
| waits | 5913 | 1 | — | 0100-giac-1.js |
| commit | 5934 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5953 | 5 | — | 0100-giac-1.js |
| unanswered | 5960 | 7 | — | 0100-giac-1.js |
| exactCame | 5970 | 3 | — | 0100-giac-1.js |
| commitWork | 5973 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6258 | 1 | — | 0100-giac-1.js |
| keptStale | 6259 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6263 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6267 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6278 | 11 | — | 0100-giac-1.js |
| keepLine | 6289 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6330 | 20 | — | 0100-giac-1.js |
| releaseKept | 6352 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6384 | 1 | — | 0100-giac-1.js |
| keptCut | 6391 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6442 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6467 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6500 | 16 | — | 0100-giac-1.js |
| definitionKept | 6518 | 23 | — | 0100-giac-1.js |
| definitionMade | 6541 | 11 | — | 0100-giac-1.js |
| setInput | 6552 | 12 | — | 0100-giac-1.js |
| hasAns | 6570 | 1 | — | 0110-giac-2.js |
| ansResolved | 6571 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6592 | 7 | — | 0110-giac-2.js |
| announce | 6624 | 7 | — | 0110-giac-2.js |
| formBoxes | 6657 | 1 | — | 0110-giac-2.js |
| cfRow | 6659 | 1 | — | 0110-giac-2.js |
| cfCol | 6660 | 1 | — | 0110-giac-2.js |
| cfOp | 6661 | 1 | — | 0110-giac-2.js |
| cfBig | 6662 | 1 | — | 0110-giac-2.js |
| cfT | 6663 | 1 | — | 0110-giac-2.js |
| cfLbl | 6664 | 1 | — | 0110-giac-2.js |
| textWidth | 6764 | 1 | — | 0110-giac-2.js |
| cfTeX | 6766 | 1 | — | 0110-giac-2.js |
| renderTeX | 6767 | 4 | — | 0110-giac-2.js |
| scanBox | 6775 | 11 | — | 0110-giac-2.js |
| boxText | 6787 | 5 | — | 0110-giac-2.js |
| asUnknown | 6795 | 5 | — | 0110-giac-2.js |
| formUnknown | 6803 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6805 | 9 | — | 0110-giac-2.js |
| formVar | 6815 | 5 | — | 0110-giac-2.js |
| formValue | 6820 | 10 | — | 0110-giac-2.js |
| eqNames | 6831 | 4 | — | 0110-giac-2.js |
| countEq | 6835 | 1 | — | 0110-giac-2.js |
| formProblems | 6837 | 36 | — | 0110-giac-2.js |
| formMissing | 6874 | 9 | — | 0110-giac-2.js |
| openForm | 6884 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7007 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7069 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7093 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7143 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7147 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7182 | 7 | — | 0110-giac-2.js |
| showCellPos | 7189 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7194 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7223 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7233 | 1 | — | 0110-giac-2.js |
| buildEquations | 7234 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7268 | 2 | — | 0110-giac-2.js |
| removeEquation | 7270 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7281 | 6 | — | 0110-giac-2.js |
| eqSide | 7288 | 5 | — | 0110-giac-2.js |
| solveExpr | 7293 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7307 | 4 | — | 0110-giac-2.js |
| closeForm | 7311 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7323 | 4 | — | 0110-giac-2.js |
| focusBox | 7330 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7339 | 11 | — | 0110-giac-2.js |
| formEnter | 7353 | 17 | — | 0110-giac-2.js |
| formChanged | 7370 | 68 | — | 0110-giac-2.js |
| revealResult | 7442 | 14 | — | 0110-giac-2.js |
| formInsert | 7457 | 17 | — | 0110-giac-2.js |
| formCalculate | 7474 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7507 | 8 | — | 0110-giac-2.js |
| formRestore | 7515 | 8 | — | 0110-giac-2.js |
| formRemember | 7524 | 19 | — | 0110-giac-2.js |
| keepDraft | 7546 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7551 | 5 | — | 0110-giac-2.js |
| formStep | 7557 | 14 | — | 0110-giac-2.js |
| formClear | 7571 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7582 | 23 | — | 0110-giac-2.js |
| matrixCells | 7606 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7616 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7629 | 8 | — | 0110-giac-2.js |
| tableIn | 7646 | 18 | — | 0110-giac-2.js |
| splitRow | 7664 | 1 | — | 0110-giac-2.js |
| pasteValue | 7680 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7688 | 10 | — | 0110-giac-2.js |
| pastedValues | 7699 | 7 | — | 0110-giac-2.js |
| pastedCells | 7707 | 8 | — | 0110-giac-2.js |
| pasteText | 7717 | 6 | — | 0110-giac-2.js |
| clipApi | 7726 | 1 | — | 0110-giac-2.js |
| clipShow | 7729 | 4 | — | 0110-giac-2.js |
| clipLook | 7733 | 8 | — | 0110-giac-2.js |
| clipPaste | 7741 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7754 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7823 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7832 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7861 | 27 | — | 0110-giac-2.js |
| parseBlock | 7889 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7903 | 21 | — | 0110-giac-2.js |
| formPaste | 7924 | 28 | — | 0110-giac-2.js |
| splitTop | 7954 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7965 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8008 | 9 | — | 0110-giac-2.js |
| hasX | 8023 | 1 | — | 0110-giac-2.js |
| r6 | 8024 | 1 | — | 0110-giac-2.js |
| eqVars | 8025 | 4 | — | 0110-giac-2.js |
| formGraphable | 8029 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8049 | 12 | — | 0110-giac-2.js |
| around | 8061 | 1 | — | 0110-giac-2.js |
| pairText | 8063 | 1 | — | 0110-giac-2.js |
| formGraph | 8064 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8148 | 11 | — | 0120-giac-3.js |
| plotSystem | 8160 | 15 | — | 0120-giac-3.js |
| matrixRows | 8186 | 15 | — | 0120-giac-3.js |
| graphRoute | 8201 | 39 | — | 0120-giac-3.js |
| graphOf | 8240 | 23 | — | 0120-giac-3.js |
| graphLabel | 8264 | 2 | — | 0120-giac-3.js |
| plottable | 8271 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8280 | 1 | — | 0120-giac-3.js |
| beforeClose | 8282 | 4 | — | 0120-giac-3.js |
| selectBox | 8288 | 17 | — | 0120-giac-3.js |
| firstPart | 8307 | 1 | — | 0120-giac-3.js |
| referenceParts | 8321 | 1 | — | 0120-giac-3.js |
| referenceText | 8322 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8323 | 1 | — | 0120-giac-3.js |
| lineRefs | 8325 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8326 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8353 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8375 | 1 | — | 0120-giac-3.js |
| asValue | 8378 | 1 | — | 0120-giac-3.js |
| refsPut | 8380 | 23 | — | 0120-giac-3.js |
| putAns | 8409 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8420 | 1 | — | 0120-giac-3.js |
| isOwnName | 8431 | 1 | — | 0120-giac-3.js |
| ansApart | 8432 | 1 | — | 0120-giac-3.js |
| ansFixed | 8433 | 12 | — | 0120-giac-3.js |
| ansNot | 8445 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8459 | 1 | — | 0120-giac-3.js |
| hasConstant | 8492 | 4 | — | 0120-giac-3.js |
| rowValue | 8497 | 9 | — | 0120-giac-3.js |
| wrapValue | 8511 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8514 | 7 | — | 0120-giac-3.js |
| roundHowText | 8522 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8528 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8534 | 1 | — | 0120-giac-3.js |
| sureZeros | 8539 | 6 | — | 0120-giac-3.js |
| endsOf | 8546 | 4 | — | 0120-giac-3.js |
| farFrom | 8551 | 8 | — | 0120-giac-3.js |
| halfUlp | 8560 | 1 | — | 0120-giac-3.js |
| keptValue | 8568 | 11 | — | 0120-giac-3.js |
| applyUnc | 8581 | 1 | — | 0120-giac-3.js |
| settlePM | 8586 | 1 | — | 0120-giac-3.js |
| settleUnc | 8591 | 24 | — | 0120-giac-3.js |
| pmRight | 8632 | 1 | — | 0120-giac-3.js |
| lossKind | 8633 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8648 | 1 | — | 0120-giac-3.js |
| lossFound | 8652 | 18 | — | 0120-giac-3.js |
| settleLoss | 8672 | 35 | — | 0120-giac-3.js |
| lossPreview | 8709 | 6 | — | 0120-giac-3.js |
| decParts | 8717 | 1 | — | 0120-giac-3.js |
| sigDigits | 8719 | 1 | — | 0120-giac-3.js |
| roundSig | 8721 | 1 | — | 0120-giac-3.js |
| decAgree | 8723 | 1 | — | 0120-giac-3.js |
| curPrecision | 8725 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8729 | 1 | — | 0120-giac-3.js |
| ansBack | 8745 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8762 | 1 | — | 0120-giac-3.js |
| bigGet | 8768 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8771 | 1 | — | 0120-giac-3.js |
| bigTried | 8772 | 1 | — | 0120-giac-3.js |
| hpGet | 8773 | 1 | — | 0120-giac-3.js |
| selUnc | 8777 | 5 | — | 0120-giac-3.js |
| lineUsable | 8783 | 1 | — | 0120-giac-3.js |
| refApprox | 8785 | 7 | — | 0120-giac-3.js |
| refineRefs | 8796 | 36 | — | 0120-giac-3.js |
| askExact | 8842 | 8 | — | 0120-giac-3.js |
| askValue | 8850 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8866 | 23 | — | 0120-giac-3.js |
| knowSure | 8891 | 26 | — | 0120-giac-3.js |
| sureRefs | 8918 | 6 | — | 0120-giac-3.js |
| lineAgain | 8929 | 1 | — | 0120-giac-3.js |
| ungrouped | 8930 | 1 | — | 0120-giac-3.js |
| bigExact | 8931 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8972 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8984 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8990 | 4 | — | 0120-giac-3.js |
| insertResult | 8995 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9034 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9043 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9045 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9051 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9052 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9060 | 1 | — | 0120-giac-3.js |
| renderHistory | 9068 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9107 | 6 | — | 0120-giac-3.js |
| drawOlder | 9113 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9131 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9135 | 12 | — | 0120-giac-3.js |
| historyItem | 9148 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9211 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9237 | 16 | — | 0120-giac-3.js |
| oneItems | 9260 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9261 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9262 | 11 | — | 0120-giac-3.js |
| oneLines | 9273 | 14 | — | 0120-giac-3.js |
| edgeFade | 9289 | 6 | — | 0120-giac-3.js |
| fadeSel | 9299 | 1 | — | 0120-giac-3.js |
| fadesIn | 9300 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9313 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9326 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9357 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9409 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9410 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9418 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9453 | 1 | — | 0120-giac-3.js |
| historyMenu | 9454 | 93 | — | 0120-giac-3.js |
| functionOfX | 9549 | 8 | — | 0120-giac-3.js |
| outerParens | 9558 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9573 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9632 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9642 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9654 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9669 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9674 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9687 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9689 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9702 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9705 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9726 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9732 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9733 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9740 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9770 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9771 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9775 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9793 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9911 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9959 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10150 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10212 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10247 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10268 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11382 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11396 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11399 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11405 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11406 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11423 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11427 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11428 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11440 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11450 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11512 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11552 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11685 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11727 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11734 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11735 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11747 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11748 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11749 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11750 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11756 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11782 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11796 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11803 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11819 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11888 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11930 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11939 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11948 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11957 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11967 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11983 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11991 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11997 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12013 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12018 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12030 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12031 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12033 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12036 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12042 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12055 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12056 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12058 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12065 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12086 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12097 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12108 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12129 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12139 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12149 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12156 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12164 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12165 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12214 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12218 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12228 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12277 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12295 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12296 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12297 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12298 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12301 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12306 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12313 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12316 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12329 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12331 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12342 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12350 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12378 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12380 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12394 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12410 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12444 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12458 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12465 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12466 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12478 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12483 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12645 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12655 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12673 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12682 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12703 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12709 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12730 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12736 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12746 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12761 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12794 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12799 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12838 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12868 | 4 | — | 0150-a-line-of-the.js |
| layers | 12872 | 17 | — | 0150-a-line-of-the.js |
| panel | 12891 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12936 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13011 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13042 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13059 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13110 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13140 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13167 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13172 | 14 | — | 0160-examples.js |
| runStarter | 13186 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13196 | 1 | — | 0160-examples.js |
| useExample | 13338 | 4 | — | 0160-examples.js |
| openExamples | 13342 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13378 | 8 | — | 0170-catalogs.js |
| readCatalog | 13393 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13459 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13467 | 7 | — | 0170-catalogs.js |
| catName | 13515 | 1 | — | 0170-catalogs.js |
| openCatalog | 13685 | 67 | — | 0170-catalogs.js |
| localName | 13757 | 8 | — | 0170-catalogs.js |
| catalogRow | 13765 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13805 | 6 | — | 0170-catalogs.js |
| argSep | 13813 | 1 | — | 0170-catalogs.js |
| syntaxText | 13814 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13825 | 4 | — | 0170-catalogs.js |
| useItem | 13829 | 5 | — | 0170-catalogs.js |
| unitText | 13872 | 5 | — | 0170-catalogs.js |
| loadSugData | 13877 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13884 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13912 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13928 | 15 | — | 0170-catalogs.js |
| unitsIn | 13945 | 14 | — | 0170-catalogs.js |
| unitNote | 13959 | 1 | — | 0170-catalogs.js |
| conversionChips | 13999 | 13 | — | 0170-catalogs.js |
| nameChips | 14014 | 40 | — | 0170-catalogs.js |
| unitCategory | 14055 | 4 | — | 0170-catalogs.js |
| showSuggest | 14059 | 11 | — | 0170-catalogs.js |
| applySuggest | 14071 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14098 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14140 | 62 | — | 0170-catalogs.js |
| argContext | 14208 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14226 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14263 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14295 | 1 | — | 0180-plot.js |
| topParts | 14297 | 12 | — | 0180-plot.js |
| topEquals | 14310 | 9 | — | 0180-plot.js |
| polarText | 14320 | 1 | — | 0180-plot.js |
| lineItems | 14322 | 28 | — | 0180-plot.js |
| equal2dKey | 14354 | 1 | — | 0180-plot.js |
| equal2dFor | 14355 | 9 | — | 0180-plot.js |
| plotItems | 14364 | 7 | — | 0180-plot.js |
| itemDefines | 14374 | 1 | — | 0180-plot.js |
| boxKind | 14389 | 1 | — | 0180-plot.js |
| tRange | 14391 | 1 | — | 0180-plot.js |
| sampleCurve | 14393 | 28 | — | 0180-plot.js |
| marchCells | 14423 | 48 | — | 0180-plot.js |
| gridAxis | 14471 | 1 | — | 0180-plot.js |
| computeImplicit | 14473 | 50 | — | 0180-plot.js |
| implicitWindow | 14524 | 8 | — | 0180-plot.js |
| shownExpr | 14535 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14547 | 1 | — | 0190-sliders.js |
| fkLetters | 14550 | 4 | — | 0190-sliders.js |
| sliderLetters | 14554 | 10 | — | 0190-sliders.js |
| withSliders | 14565 | 4 | — | 0190-sliders.js |
| sliderOf | 14572 | 9 | — | 0190-sliders.js |
| sliderSet | 14581 | 5 | — | 0190-sliders.js |
| sliderValues | 14586 | 5 | — | 0190-sliders.js |
| sliderShown | 14591 | 1 | — | 0190-sliders.js |
| sliderBox | 14594 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14722 | 22 | — | 0190-sliders.js |
| sliderGif | 14746 | 39 | — | 0190-sliders.js |
| frameWithBand | 14786 | 12 | — | 0190-sliders.js |
| closedCurve | 14800 | 6 | — | 0190-sliders.js |
| selfCrossings | 14812 | 35 | — | 0190-sliders.js |
| crossesItself | 14847 | 40 | — | 0190-sliders.js |
| polarCover | 14896 | 42 | — | 0190-sliders.js |
| overlapShare | 14938 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14978 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15009 | 1 | — | 0190-sliders.js |
| curveValue | 15010 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15031 | 23 | — | 0190-sliders.js |
| computeCurves | 15054 | 12 | — | 0190-sliders.js |
| curvesBox | 15067 | 8 | — | 0190-sliders.js |
| drawCurves | 15075 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15095 | 10 | — | 0190-sliders.js |
| openPlot | 15105 | 213 | — | 0190-sliders.js |
| openPlotWith | 15326 | 30 | — | 0190-sliders.js |
| askEngine | 15361 | 4 | — | 0190-sliders.js |
| askNumber | 15370 | 4 | — | 0190-sliders.js |
| askText | 15376 | 1 | — | 0190-sliders.js |
| withoutC | 15380 | 8 | — | 0190-sliders.js |
| applyPending | 15389 | 45 | — | 0190-sliders.js |
| compute | 15434 | 98 | — | 0190-sliders.js |
| autoView | 15532 | 50 | — | 0190-sliders.js |
| ctlRoom | 15583 | 4 | — | 0190-sliders.js |
| withoutRoom | 15588 | 5 | — | 0190-sliders.js |
| gifRoom | 15594 | 5 | — | 0190-sliders.js |
| niceStep | 15599 | 6 | — | 0190-sliders.js |
| fmt | 15606 | 7 | — | 0190-sliders.js |
| gridValues | 15615 | 8 | — | 0190-sliders.js |
| viewOk | 15624 | 4 | — | 0190-sliders.js |
| draw | 15628 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15739 | 27 | — | 0190-sliders.js |
| shortValue | 15768 | 10 | — | 0190-sliders.js |
| zoom | 15778 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15809 | 134 | — | 0190-sliders.js |
| showPoint | 15943 | 22 | — | 0190-sliders.js |
| setItems | 15966 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15998 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16046 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16047 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16052 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16068 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16072 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16073 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16088 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16117 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16131 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16156 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16218 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16223 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16224 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16226 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16230 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16242 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16256 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16262 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16271 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16297 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16315 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16339 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16351 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16363 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16365 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16373 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16393 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16416 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16426 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16440 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16468 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16474 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16498 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16518 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16541 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16547 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16554 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16576 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16607 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16613 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16623 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16655 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16675 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16677 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16687 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16705 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16713 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16720 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16737 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16749 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16762 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16764 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16769 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16775 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16776 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16778 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16779 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16786 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16796 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16804 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16856 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16877 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16882 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16890 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16905 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16937 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17006 | 65 | — | 0230-area.js |
| syncAreaBox | 17072 | 8 | — | 0230-area.js |
| setAreaOpen | 17082 | 11 | — | 0230-area.js |
| revToggled | 17095 | 11 | — | 0230-area.js |
| revFailed | 17114 | 6 | — | 0230-area.js |
| revLit | 17120 | 1 | — | 0230-area.js |
| revTo3d | 17121 | 25 | — | 0230-area.js |
| revHint | 17148 | 13 | — | 0230-area.js |
| revReady | 17163 | 7 | — | 0230-area.js |
| buildShapes | 17174 | 27 | — | 0230-area.js |
| buildShapes2d | 17201 | 1 | — | 0230-area.js |
| drawShape2d | 17204 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17216 | 23 | — | 0230-area.js |
| areaG | 17239 | 1 | — | 0230-area.js |
| areaTyped | 17243 | 1 | — | 0230-area.js |
| areaPairChanged | 17244 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17316 | 16 | — | 0230-area.js |
| findCrossings | 17336 | 44 | — | 0230-area.js |
| crossingsOver | 17383 | 12 | — | 0230-area.js |
| short | 17396 | 1 | — | 0230-area.js |
| splitRoots | 17398 | 8 | — | 0230-area.js |
| computeArea | 17409 | 12 | — | 0230-area.js |
| areaNotDrawn | 17422 | 10 | — | 0230-area.js |
| areaKey | 17433 | 4 | — | 0230-area.js |
| showAreaMode | 17437 | 7 | — | 0230-area.js |
| setAreaMode | 17444 | 11 | — | 0230-area.js |
| revealArea | 17456 | 9 | — | 0230-area.js |
| computeAreaOnly | 17466 | 95 | — | 0230-area.js |
| seriesY | 17563 | 11 | — | 0230-area.js |
| drawArea | 17574 | 88 | — | 0230-area.js |
| fmtK | 17663 | 5 | — | 0230-area.js |
| revState | 17669 | 4 | — | 0230-area.js |
| revUndoable | 17673 | 12 | — | 0230-area.js |
| revRestore | 17685 | 7 | — | 0230-area.js |
| revOpen | 17693 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17712 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17713 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17715 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17720 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17732 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17735 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17748 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17763 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17812 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17819 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17826 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17837 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17860 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17881 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17895 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17905 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17909 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17964 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17966 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18112 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18139 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18230 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18376 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18408 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18421 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18437 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18438 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18440 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18452 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18465 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18472 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18476 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18487 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18693 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18710 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18876 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18894 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18897 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18921 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18941 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18948 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18973 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18986 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19052 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19165 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19200 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19213 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19243 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19265 | 1 | — | 0260-volume.js |
| shapeTo3d | 19267 | 7 | — | 0260-volume.js |
| buildVolume3d | 19274 | 146 | — | 0260-volume.js |
| volumeAuto | 19422 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19434 | 7 | — | 0260-volume.js |
| drawSphere | 19443 | 26 | — | 0260-volume.js |
| clearVolume | 19470 | 8 | — | 0260-volume.js |
| setVolumeShade | 19480 | 15 | — | 0260-volume.js |
| solidNow | 19503 | 7 | — | 0260-volume.js |
| showSolidValues | 19510 | 17 | — | 0260-volume.js |
| solidRefresh | 19528 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19533 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19540 | 30 | — | 0260-volume.js |
| volumeSetup | 19571 | 10 | — | 0260-volume.js |
| realRegion | 19591 | 10 | — | 0260-volume.js |
| findRealRegion | 19601 | 58 | — | 0260-volume.js |
| signChanges | 19660 | 9 | — | 0260-volume.js |
| polar | 19669 | 1 | — | 0260-volume.js |
| regionExpr | 19672 | 6 | — | 0260-volume.js |
| regionNumeric | 19680 | 10 | — | 0260-volume.js |
| regionDigits | 19691 | 1 | — | 0260-volume.js |
| regionExact | 19697 | 1 | — | 0260-volume.js |
| regionIntegral | 19700 | 8 | — | 0260-volume.js |
| aboutValue | 19709 | 1 | — | 0260-volume.js |
| computeVolume | 19712 | 32 | — | 0260-volume.js |
| encOffer | 19747 | 9 | — | 0260-volume.js |
| computeSurface | 19758 | 71 | — | 0260-volume.js |
| encD | 19852 | 1 | — | 0260-volume.js |
| encGrid | 19854 | 5 | — | 0260-volume.js |
| encParts | 19860 | 22 | — | 0260-volume.js |
| encEdge | 19884 | 14 | — | 0260-volume.js |
| nearSimples | 19899 | 12 | — | 0260-volume.js |
| nearSimple | 19911 | 1 | — | 0260-volume.js |
| shiftSq | 19913 | 1 | — | 0260-volume.js |
| encValues | 19915 | 1 | — | 0260-volume.js |
| encRound | 19917 | 39 | — | 0260-volume.js |
| encRect | 19958 | 33 | — | 0260-volume.js |
| encSum | 19993 | 28 | — | 0260-volume.js |
| encNumeric | 20023 | 6 | — | 0260-volume.js |
| encText | 20030 | 12 | — | 0260-volume.js |
| encExpr | 20044 | 13 | — | 0260-volume.js |
| encIntegral | 20059 | 20 | — | 0260-volume.js |
| encRegion | 20082 | 34 | — | 0260-volume.js |
| computeEnclosed | 20117 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20207 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20208 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20221 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20233 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20254 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20256 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20356 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20429 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20446 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20446 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20448 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20456 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20471 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20479 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20485 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20520 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20530 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20542 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20626 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20632 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20641 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20722 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20731 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20756 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20787 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20853 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20873 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20886 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20897 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20898 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20904 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20962 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20963 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20963 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20964 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20965 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20966 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20967 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21004 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21019 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21025 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21049 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21058 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21093 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21100 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21103 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21110 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21128 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21135 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21163 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21169 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21170 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21360 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21373 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21423 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21431 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21447 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21481 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21499 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21500 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21507 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21513 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21525 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21530 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21545 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21564 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21585 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21635 | 10 | — | 0290-3d-plot-1.js |
| labText | 21646 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21649 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21650 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21661 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21676 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21681 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21700 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21715 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21744 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21746 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21748 | 1 | — | 0290-3d-plot-1.js |
| digits | 21750 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21760 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21764 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21771 | 29 | — | 0290-3d-plot-1.js |
| digText | 21801 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21810 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21812 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21814 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21818 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21830 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21910 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21919 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21935 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21942 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22115 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22142 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22171 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22192 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22204 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22217 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22230 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22288 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22291 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22320 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22398 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22429 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22470 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22515 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22522 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22528 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22537 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22542 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22548 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22549 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22550 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22554 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22555 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22556 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22564 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22616 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22640 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22697 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22727 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22760 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22784 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22791 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22850 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22857 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23068 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23087 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23130 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23133 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23134 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23136 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23140 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23146 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23261 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23310 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23330 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23465 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23478 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23535 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23656 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23821 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23864 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24065 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24086 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24088 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24099 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24118 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24149 | 1 | — | 0310-3d-plot-3.js |
| pp | 24151 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24154 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24161 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24171 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24178 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24216 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24256 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24264 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24271 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24301 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24303 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24310 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24327 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24341 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24416 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24531 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24601 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24630 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24683 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24708 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24767 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24779 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25031 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25035 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25822 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25835 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25856 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25887 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26107 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26108 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26110 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26119 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26120 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26122 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26125 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26126 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26132 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26143 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26144 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26157 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26190 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26204 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26224 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26247 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26271 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26291 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26308 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26313 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26319 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26333 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26334 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26351 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26377 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26391 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26415 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26428 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26455 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26999 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27005 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27009 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27010 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27011 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27017 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27036 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27094 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27098 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27104 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27112 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27125 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27330 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27387 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27390 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27393 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27394 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27395 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27421 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27428 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27440 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27449 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27469 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27492 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27498 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27502 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27521 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27559 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27603 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27637 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27639 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27640 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27646 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27648 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27660 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27673 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27685 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27696 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27715 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27728 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27750 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27757 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27769 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27774 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27819 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27847 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27862 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27910 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28158 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28183 | 14 | — | 0380-user-definitions.js |
| noteNames | 28198 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28217 | 8 | — | 0380-user-definitions.js |
| noArgument | 28226 | 1 | — | 0380-user-definitions.js |
| savedForm | 28228 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28233 | 30 | — | 0380-user-definitions.js |
| renameDef | 28267 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28278 | 5 | — | 0380-user-definitions.js |
| defsNow | 28316 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28322 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28338 | 1 | — | 0380-user-definitions.js |
| openDefs | 28339 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28494 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28502 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28521 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28549 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28559 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28560 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28569 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28580 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28590 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28634 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28655 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28667 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28680 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28693 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28694 | 28 | — | 0400-history-search-selection.js |
| selKey | 28727 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28728 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28752 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28777 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28785 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28814 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28821 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28835 | 15 | — | 0400-history-search-selection.js |
| selMore | 28850 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28923 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28928 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28940 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28941 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28957 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28966 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28996 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29010 | 7 | — | 0410-memory-keys.js |
| showMemory | 29017 | 12 | — | 0410-memory-keys.js |
| memOp | 29035 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29055 | 1 | — | 0410-memory-keys.js |
| memRecall | 29064 | 3 | — | 0410-memory-keys.js |
| memAdd | 29069 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29139 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29154 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29171 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29176 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29193 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29203 | 5 | — | 0420-what-is-new.js |
| CARDS | 29210 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29218 | 5 | — | 0420-what-is-new.js |
| closeNews | 29225 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29226 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29270 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29293 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29294 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29297 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29308 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29310 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29338 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29344 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29352 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29357 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29366 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29416 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29418 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29434 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29444 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29454 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29462 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29464 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29485 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29507 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29525 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29534 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29551 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29554 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29560 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29569 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29579 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29590 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29615 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29619 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29626 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29647 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29648 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29662 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29668 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29674 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29689 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29793 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29800 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29828 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29834 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29843 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29850 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29857 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29863 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29868 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29873 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29874 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29875 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29884 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29889 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29900 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29907 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29931 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29934 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29951 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29982 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29992 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29997 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30000 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30003 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30007 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30018 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30037 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30259 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30276 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30278 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30286 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30290 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30297 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30306 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30313 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30320 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30343 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30344 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30348 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30360 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30374 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30436 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30469 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30556 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30569 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30606 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30608 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30610 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30613 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30620 | 1 | — | 0440-everyday-calculations.js |
| grown | 30623 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30625 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30704 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30706 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30745 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30752 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30754 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30757 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30757 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30759 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30761 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30764 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30770 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30771 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30772 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30774 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30776 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30793 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30798 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30857 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30867 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30877 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30975 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31049 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31098 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31175 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31219 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31229 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31289 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31296 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31298 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31318 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31319 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31320 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31322 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31325 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31326 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31372 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31387 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31391 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31397 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31403 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31450 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31466 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31468 | 5 | — | 0460-statistics-1.js |
| statNum | 31474 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31489 | 5 | — | 0460-statistics-1.js |
| statVal | 31498 | 4 | — | 0460-statistics-1.js |
| statPlain | 31510 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31521 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31533 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31545 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31558 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31565 | 4 | — | 0460-statistics-1.js |
| statMedian | 31575 | 1 | — | 0460-statistics-1.js |
| statSum | 31579 | 5 | — | 0460-statistics-1.js |
| statOne | 31585 | 17 | — | 0460-statistics-1.js |
| allSame | 31605 | 1 | — | 0460-statistics-1.js |
| statLine | 31608 | 17 | — | 0460-statistics-1.js |
| statR2 | 31627 | 10 | — | 0460-statistics-1.js |
| statModels | 31638 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31755 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31769 | 1 | — | 0460-statistics-1.js |
| notePut | 31770 | 1 | — | 0460-statistics-1.js |
| noteSum | 31771 | 1 | — | 0460-statistics-1.js |
| cellPut | 31774 | 1 | — | 0460-statistics-1.js |
| cellSum | 31775 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31776 | 21 | — | 0460-statistics-1.js |
| slipKey | 31825 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31827 | 155 | — | 0460-statistics-1.js |
| importDecode | 31999 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32017 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32038 | 7 | — | 0460-statistics-1.js |
| importParse | 32046 | 33 | — | 0460-statistics-1.js |
| importFailText | 32079 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32093 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32108 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32184 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32208 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32214 | 2 | — | 0460-statistics-1.js |
| noteWord | 32218 | 1 | — | 0460-statistics-1.js |
| noteUses | 32220 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32234 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32924 | 9 | — | 0470-statistics-2.js |
| DISTS | 32934 | 7 | — | 0470-statistics-2.js |
| distCheck | 32943 | 7 | — | 0470-statistics-2.js |
| distPdf | 32951 | 14 | — | 0470-statistics-2.js |
| distMoments | 32986 | 7 | — | 0470-statistics-2.js |
| distRange | 32993 | 8 | — | 0470-statistics-2.js |
| distExpr | 33007 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33022 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33042 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33085 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33113 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33129 | 8 | — | 0470-statistics-2.js |
| tickNum | 33137 | 1 | — | 0470-statistics-2.js |
| binStep | 33141 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33152 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33154 | 1 | — | 0470-statistics-2.js |
| statsNow | 33160 | 1 | — | 0470-statistics-2.js |
| statsWith | 33167 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33179 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33202 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33216 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33970 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33976 | 5 | — | 0470-statistics-2.js |
| unitKind | 33994 | 1 | — | 0470-statistics-2.js |
| convUnits | 33997 | 1 | — | 0470-statistics-2.js |
| unitShort | 33999 | 1 | — | 0470-statistics-2.js |
| unitName | 34001 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34003 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34004 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34006 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34008 | 4 | — | 0470-statistics-2.js |
| plainText | 34018 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34020 | 6 | — | 0470-statistics-2.js |
| currencySign | 34027 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34034 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34040 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34042 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34045 | 1 | — | 0470-statistics-2.js |
| unitParts | 34047 | 13 | — | 0470-statistics-2.js |
| unitWords | 34061 | 1 | — | 0470-statistics-2.js |
| unitFind | 34063 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34085 | 33 | — | 0470-statistics-2.js |
| openConverter | 34120 | 5 | — | 0470-statistics-2.js |
| convertPane | 34132 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34139 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34601 | 6 | — | 0480-tools-1.js |
| toolTexts | 34612 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34625 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34634 | 4 | — | 0480-tools-1.js |
| toolMoment | 34643 | 1 | — | 0480-tools-1.js |
| toolCopy | 34644 | 1 | — | 0480-tools-1.js |
| toolKeep | 34645 | 1 | — | 0480-tools-1.js |
| toolMemo | 34647 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34648 | 1 | — | 0480-tools-1.js |
| itApi | 34649 | 8 | — | 0480-tools-1.js |
| loadCAD | 34658 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34664 | 4 | — | 0480-tools-1.js |
| cadApi | 34668 | 12 | — | 0480-tools-1.js |
| openCAD | 34680 | 4 | — | 0480-tools-1.js |
| pickCad | 34686 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34711 | 8 | — | 0480-tools-1.js |
| cadArrived | 34719 | 26 | — | 0480-tools-1.js |
| loadAR | 34746 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34749 | 4 | — | 0480-tools-1.js |
| arApi | 34755 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34762 | 3 | — | 0480-tools-1.js |
| loadTech | 34768 | 4 | — | 0480-tools-1.js |
| jsonOf | 34772 | 1 | — | 0480-tools-1.js |
| techApi | 34773 | 23 | — | 0480-tools-1.js |
| openTech | 34796 | 3 | — | 0480-tools-1.js |
| openToolLine | 34800 | 1 | — | 0480-tools-1.js |
| itKindOf | 34805 | 17 | — | 0480-tools-1.js |
| itWork | 34822 | 4 | — | 0480-tools-1.js |
| itPreview | 34827 | 8 | — | 0480-tools-1.js |
| itCommit | 34836 | 13 | — | 0480-tools-1.js |
| updateItBand | 34852 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34868 | 3 | — | 0480-tools-1.js |
| useTool | 34871 | 12 | — | 0480-tools-1.js |
| toolRow | 34883 | 5 | — | 0480-tools-1.js |
| openTools | 34889 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34957 | 2 | — | 0480-tools-1.js |
| PV | 34960 | 23 | — | 0480-tools-1.js |
| PHYS | 34985 | 146 | — | 0480-tools-1.js |
| typedSig | 35133 | 8 | — | 0480-tools-1.js |
| sigRound | 35145 | 17 | — | 0480-tools-1.js |
| unitShow | 35163 | 1 | — | 0480-tools-1.js |
| supNum | 35164 | 1 | — | 0480-tools-1.js |
| unitDim | 35167 | 8 | — | 0480-tools-1.js |
| closedExpr | 35178 | 1 | — | 0480-tools-1.js |
| physValue | 35179 | 16 | — | 0480-tools-1.js |
| physParse | 35196 | 6 | — | 0480-tools-1.js |
| physAsk | 35215 | 1 | — | 0480-tools-1.js |
| physGate | 35217 | 21 | — | 0480-tools-1.js |
| physSolve | 35238 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35290 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35487 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35488 | 1 | — | 0480-tools-1.js |
| prRng | 35491 | 5 | — | 0480-tools-1.js |
| prGcd | 35496 | 1 | — | 0480-tools-1.js |
| prQ | 35497 | 1 | — | 0480-tools-1.js |
| prQtext | 35498 | 1 | — | 0480-tools-1.js |
| prPoly | 35501 | 9 | — | 0480-tools-1.js |
| prMake | 35511 | 75 | — | 0480-tools-1.js |
| prSteps | 35587 | 1 | — | 0480-tools-1.js |
| prAsk | 35588 | 6 | — | 0480-tools-1.js |
| prAnswer | 35595 | 8 | — | 0480-tools-1.js |
| prParts | 35604 | 7 | — | 0480-tools-1.js |
| prJudge | 35612 | 23 | — | 0480-tools-1.js |
| prHint | 35636 | 11 | — | 0480-tools-1.js |
| prRedo | 35647 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35648 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35649 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35653 | 2 | — | 0480-tools-1.js |
| prIsIT | 35655 | 1 | — | 0480-tools-1.js |
| prSub | 35656 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35657 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35658 | 76 | — | 0480-tools-1.js |
| prAskIT | 35734 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35760 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35772 | 18 | — | 0480-tools-1.js |
| prHintIT | 35791 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35819 | 32 | — | 0480-tools-1.js |
| itGoName | 35967 | 6 | — | 0490-tools-2.js |
| itGo | 35973 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35978 | 23 | — | 0490-tools-2.js |
| openITIndex | 36001 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36015 | 13 | — | 0490-tools-2.js |
| prPrint | 36028 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36038 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36148 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36232 | 1 | — | 0490-tools-2.js |
| cardOf | 36241 | 1 | — | 0490-tools-2.js |
| levelName | 36242 | 1 | — | 0490-tools-2.js |
| openLearn | 36243 | 31 | — | 0490-tools-2.js |
| cardGraph | 36275 | 37 | — | 0490-tools-2.js |
| cardExample | 36316 | 18 | — | 0490-tools-2.js |
| cardSection | 36334 | 1 | — | 0490-tools-2.js |
| symLearned | 36351 | 1 | — | 0490-tools-2.js |
| symDictInto | 36352 | 25 | — | 0490-tools-2.js |
| symExample | 36381 | 7 | — | 0490-tools-2.js |
| symSlider | 36389 | 28 | — | 0490-tools-2.js |
| openSymCard | 36418 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36445 | 33 | — | 0490-tools-2.js |
| openCard | 36479 | 35 | — | 0490-tools-2.js |
| autoArgs | 36515 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36516 | 27 | — | 0490-tools-2.js |
| keyWhere | 36547 | 8 | — | 0490-tools-2.js |
| howShown | 36555 | 1 | — | 0490-tools-2.js |
| howGo | 36556 | 1 | — | 0490-tools-2.js |
| howRow | 36557 | 9 | — | 0490-tools-2.js |
| cardForLine | 36567 | 24 | — | 0490-tools-2.js |
| cardKeys | 36592 | 1 | — | 0490-tools-2.js |
| cardHow | 36597 | 7 | — | 0490-tools-2.js |
| lsE | 36605 | 1 | — | 0490-tools-2.js |
| lsS | 36606 | 1 | — | 0490-tools-2.js |
| ownText | 36608 | 1 | — | 0490-tools-2.js |
| lessonFill | 36619 | 10 | — | 0490-tools-2.js |
| prHow | 36631 | 1 | — | 0490-tools-2.js |
| unitSheet | 36634 | 10 | — | 0490-tools-2.js |
| newestLine | 36647 | 1 | — | 0490-tools-2.js |
| openToolId | 36648 | 1 | — | 0490-tools-2.js |
| open3dTry | 36657 | 7 | — | 0490-tools-2.js |
| needLine | 36664 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36665 | 36 | — | 0490-tools-2.js |
| openAppCard | 36701 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36720 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36725 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36733 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36745 | 8 | — | 0500-lists.js |
| openLists | 36753 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36777 | 2 | — | 0510-result-actions.js |
| copyActs | 36779 | 1 | — | 0510-result-actions.js |
| valueSheet | 36780 | 6 | — | 0510-result-actions.js |
| resultSheet | 36794 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36807 | 7 | — | 0510-result-actions.js |
| keepResult | 36822 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36832 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37008 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37216 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37258 | 1 | — | 0520-settings.js |
| updateChips | 37259 | 12 | — | 0520-settings.js |
| fitBar | 37279 | 6 | — | 0520-settings.js |
| fitEntry | 37304 | 28 | — | 0520-settings.js |
| fieldInSight | 37334 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37344 | 10 | — | 0520-settings.js |
| precisionOther | 37355 | 6 | — | 0520-settings.js |
| cycle | 37361 | 7 | — | 0520-settings.js |
| quickNow | 37372 | 1 | — | 0520-settings.js |
| quickSheet | 37373 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37395 | 6 | — | 0520-settings.js |
| saveSettings | 37406 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37424 | 5 | — | 0530-about.js |
| shareApp | 37430 | 6 | — | 0530-about.js |
| sendFeedback | 37438 | 9 | — | 0530-about.js |
| openAbout | 37447 | 53 | — | 0530-about.js |
| loadLicenses | 37501 | 10 | — | 0530-about.js |
| openLicenses | 37511 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37540 | 1 | — | 0540-pro.js |
| proPrompt | 37546 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37583 | 5 | — | 0540-pro.js |
| openTerms | 37591 | 1 | — | 0540-pro.js |
| cautionLine | 37597 | 4 | — | 0540-pro.js |
| joinSentences | 37602 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37607 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37619 | 1 | — | 0540-pro.js |
| PRO_LINE | 37621 | 24 | — | 0540-pro.js |
| PRO_INFO | 37646 | 32 | — | 0540-pro.js |
| proFeatures | 37682 | 7 | — | 0540-pro.js |
| proIco | 37712 | 6 | — | 0540-pro.js |
| freeFeatures | 37719 | 6 | — | 0540-pro.js |
| openPro | 37725 | 7 | — | 0540-pro.js |
| proStrip | 37736 | 18 | — | 0540-pro.js |
| fillPro | 37754 | 78 | — | 0540-pro.js |
| buyPro | 37832 | 4 | — | 0540-pro.js |
| restorePro | 37836 | 5 | — | 0540-pro.js |
| proChanged | 37842 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37858 | 30 | — | 0550-export.js |
| plainNumber | 37893 | 4 | — | 0550-export.js |
| clearHistImport | 37905 | 4 | histImport | 0550-export.js |
| importHistory | 37909 | 6 | histImport | 0550-export.js |
| csvContext | 37930 | 6 | — | 0550-export.js |
| readContext | 37936 | 13 | — | 0550-export.js |
| mapSnapshot | 37949 | 1 | — | 0550-export.js |
| fitFormOk | 37954 | 1 | — | 0550-export.js |
| histArith | 37955 | 1 | — | 0550-export.js |
| histValueOk | 37956 | 1 | — | 0550-export.js |
| saysExact | 37959 | 1 | — | 0550-export.js |
| keptValueOk | 37960 | 1 | — | 0550-export.js |
| histDec | 37968 | 1 | — | 0550-export.js |
| histKindCell | 37976 | 1 | — | 0550-export.js |
| histValueCell | 37984 | 1 | — | 0550-export.js |
| histSolFits | 37987 | 9 | — | 0550-export.js |
| histValueFits | 37999 | 21 | — | 0550-export.js |
| histToolFromFile | 38024 | 15 | — | 0550-export.js |
| exprForm | 38043 | 1 | — | 0550-export.js |
| histKeyExpr | 38044 | 1 | — | 0550-export.js |
| histFromComma | 38046 | 7 | — | 0550-export.js |
| histFromFile | 38057 | 6 | — | 0550-export.js |
| histExprFromFile | 38066 | 4 | — | 0550-export.js |
| histMinute | 38072 | 1 | — | 0550-export.js |
| histFileSame | 38085 | 23 | — | 0550-export.js |
| histAnswerKey | 38111 | 6 | — | 0550-export.js |
| histSameLine | 38120 | 2 | — | 0550-export.js |
| renumberRead | 38126 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38141 | 6 | — | 0550-export.js |
| parseHistoryFile | 38148 | 98 | — | 0550-export.js |
| histCsvKey | 38271 | 1 | — | 0550-export.js |
| readHistoryFile | 38280 | 85 | histPinned | 0550-export.js |
| historyFileText | 38369 | 1 | — | 0550-export.js |
| exportHistory | 38372 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38396 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38401 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38409 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38419 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38425 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38434 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38452 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38482 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38505 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38517 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38528 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38566 | 7 | — | 0570-back-pause.js |
| resetKeys | 38577 | 5 | — | 0570-back-pause.js |
| resetSheet | 38582 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38607 | 12 | — | 0570-back-pause.js |
| undoReady | 38621 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38625 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38627 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38630 | 7 | — | 0570-back-pause.js |
| resetAll | 38637 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38667 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38676 | 23 | — | 0570-back-pause.js |
| defsOf | 38699 | 1 | — | 0570-back-pause.js |
| namesGone | 38701 | 10 | — | 0570-back-pause.js |
| putBackLater | 38714 | 7 | — | 0570-back-pause.js |
| lostSheet | 38723 | 10 | — | 0570-back-pause.js |
| resetUndo | 38733 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38794 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38803 | 4 | — | 0570-back-pause.js |
| plainObj | 38807 | 1 | — | 0570-back-pause.js |
| keptInner | 38809 | 1 | — | 0570-back-pause.js |
| nameOk | 38811 | 1 | — | 0570-back-pause.js |
| textOk | 38812 | 1 | — | 0570-back-pause.js |
| defVarOk | 38813 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38814 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38817 | 2 | — | 0570-back-pause.js |
| backupValue | 38820 | 57 | — | 0570-back-pause.js |
| backupCheck | 38880 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38929 | 4 | — | 0570-back-pause.js |
| utf8Size | 38954 | 10 | — | 0570-back-pause.js |
| megabytes | 38964 | 1 | — | 0570-back-pause.js |
| groupedInt | 38965 | 1 | — | 0570-back-pause.js |
| backupOver | 38967 | 35 | — | 0570-back-pause.js |
| backupData | 39003 | 24 | — | 0570-back-pause.js |
| backupExport | 39027 | 31 | — | 0570-back-pause.js |
| backupSaved | 39059 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39073 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39091 | 13 | — | 0570-back-pause.js |
| backupArrived | 39105 | 7 | — | 0570-back-pause.js |
| backupSheet | 39113 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39143 | 1 | — | 0570-back-pause.js |
| defineEach | 39145 | 13 | — | 0570-back-pause.js |
| backupApply | 39158 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39209 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39210 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39243 | 3 | — | 0580-boot.js |
| activeSkin | 39246 | 1 | — | 0580-boot.js |
| skinFace | 39248 | 6 | — | 0580-boot.js |
| openSettingAt | 39255 | 8 | — | 0580-boot.js |
| openThemes | 39264 | 5 | — | 0580-boot.js |
| closeSkinTip | 39274 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39275 | 21 | skinTip | 0580-boot.js |
| tellBars | 39299 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39309 | 7 | — | 0580-boot.js |
| addKeyHint | 39317 | 4 | — | 0580-boot.js |
| syncKeyHints | 39321 | 6 | — | 0580-boot.js |
| fitKeyHints | 39329 | 13 | — | 0580-boot.js |
| applyTheme | 39343 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39374 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39399 | 19 | — | 0580-boot.js |
| chooseLanguage | 39421 | 5 | — | 0580-boot.js |
| langAutoLabel | 39427 | 5 | — | 0580-boot.js |
| langAutoNote | 39432 | 1 | — | 0580-boot.js |
| setLanguage | 39433 | 27 | — | 0580-boot.js |
| laterScript | 39489 | 23 | — | 0580-boot.js |
| holdTaps | 39514 | 18 | — | 0580-boot.js |
| readKatex | 39533 | 19 | — | 0580-boot.js |
| wordsMoved | 39556 | 7 | — | 0580-boot.js |
| afterStart | 39563 | 1 | — | 0580-boot.js |
| boot | 39564 | 34 | — | 0580-boot.js |
| startEngine | 39600 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39602 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39649 | 7 | — | 0580-boot.js |
