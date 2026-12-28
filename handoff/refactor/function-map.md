# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,732、ページの関数の一番上の関数 1,824、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25067 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33273 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32291 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26487 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6001 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34196 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24811 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27942 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30076 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15134 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37058 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18519 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27157 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23896 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9988 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21202 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35347 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22889 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21974 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18742 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12512 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23688 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31884 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28378 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19306 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35042 | 146 | tools | 0480-tools-1.js |
| revShells | 17998 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18262 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5297 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15838 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12682 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1945 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2940 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1766 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11730 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1952 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28559 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9096 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2907 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28672 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32163 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1949 | 61 | 2 | keepLine, releaseKept |
| histSel | 1926 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1954 | 8 | 2 | liveCell, liveCellOff |
| page | 2236 | 8 | 2 | setPage, settingsChanged |
| sugData | 13874 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1928 | 5 | 2 | memAdd, memOp |
| backupTip | 39258 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1926 | 4 | 2 | closeNews, showNews |
| fromBand | 1955 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5923 | 4 | 2 | commit, commitWork |
| stopping | 5923 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39323 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1926 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1954 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2025 | 2 | 2 | autoFold, foldKeys |
| refitT | 915 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1001 | 1 | 2 | openSettings, saveSettings |
| livePending | 1953 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3739 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5923 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13195 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13874 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37952 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38566 | 1 | 2 | fileSaved, saveText |
| S | 964 | 81 | 1 | openSettings |
| NF | 1033 | 46 | 1 | applyNumFmt |
| commaMode | 1033 | 31 | 1 | applyNumFmt |
| engineReady | 3739 | 13 | 1 | tryEngine |
| ansNos | 1784 | 10 | 1 | setAnsNos |
| PRO | 1324 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| keysFolded | 2489 | 6 | 1 | foldKeys |
| rpnKeys | 2400 | 5 | 1 | buildKeypad |
| histTouching | 1968 | 4 | 1 | histTouchEnd |
| digitsSeen | 29492 | 4 | 1 | digitsMark |
| histReveal | 1958 | 3 | 1 | revealHistLine |
| pinch | 2085 | 3 | 1 | bindPinch |
| engineName | 37464 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1953 | 2 | 1 | showPreview |
| progEl | 2617 | 2 | 1 | progBand |
| rpnEl | 2817 | 2 | 1 | rpnPaint |
| previewTimer | 3739 | 2 | 1 | exprChanged |
| busyTimer | 5923 | 2 | 1 | commitWork |
| flashTimer | 6294 | 2 | 1 | flashRecorded |
| iRad | 16252 | 2 | 1 | computeCurveSolid |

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
| firstModes | 3545 | 5 | — | 0086-key-modes.js |
| kmTitle | 3558 | 1 | — | 0086-key-modes.js |
| kmChoose | 3559 | 5 | — | 0086-key-modes.js |
| kmSet | 3564 | 4 | — | 0086-key-modes.js |
| kmSync | 3569 | 23 | — | 0086-key-modes.js |
| kmLeave | 3593 | 1 | — | 0086-key-modes.js |
| focusExpr | 3594 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3608 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3628 | 9 | — | 0090-elements-2.js |
| givenExpr | 3644 | 60 | — | 0090-elements-2.js |
| stopped | 3705 | 1 | — | 0090-elements-2.js |
| partOnly | 3707 | 14 | — | 0090-elements-2.js |
| leftOver | 3722 | 4 | — | 0090-elements-2.js |
| normalizeField | 3729 | 7 | — | 0090-elements-2.js |
| draftNow | 3741 | 1 | — | 0090-elements-2.js |
| noteField | 3746 | 9 | — | 0090-elements-2.js |
| stepField | 3755 | 13 | — | 0090-elements-2.js |
| syncTyping | 3807 | 1 | — | 0090-elements-2.js |
| widthsNow | 3811 | 1 | — | 0090-elements-2.js |
| exprChanged | 3814 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3838 | 1 | — | 0090-elements-2.js |
| asRead | 3839 | 1 | — | 0090-elements-2.js |
| treeProblem | 3847 | 28 | — | 0090-elements-2.js |
| isOpen | 3876 | 1 | — | 0090-elements-2.js |
| updateMathView | 3880 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3913 | 9 | — | 0090-elements-2.js |
| mathMarks | 3925 | 9 | — | 0090-elements-2.js |
| naturalSource | 3940 | 8 | — | 0090-elements-2.js |
| revealAt | 3948 | 10 | — | 0090-elements-2.js |
| revealIn | 3959 | 5 | — | 0090-elements-2.js |
| inputNotes | 4010 | 72 | — | 0090-elements-2.js |
| withNotes | 4084 | 10 | — | 0090-elements-2.js |
| previewFor | 4096 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4121 | 9 | — | 0090-elements-2.js |
| previewRefs | 4133 | 9 | — | 0090-elements-2.js |
| stopPreview | 4144 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4145 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4184 | 17 | — | 0090-elements-2.js |
| resultOf | 4203 | 1 | — | 0090-elements-2.js |
| shownText | 4204 | 6 | — | 0090-elements-2.js |
| displayResult | 4210 | 7 | — | 0090-elements-2.js |
| typedAgain | 4221 | 5 | — | 0090-elements-2.js |
| copyResultText | 4226 | 5 | — | 0090-elements-2.js |
| latexOf | 4234 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4268 | 20 | — | 0090-elements-2.js |
| ungroupText | 4290 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4296 | 4 | — | 0090-elements-2.js |
| resultText | 4300 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4311 | 40 | — | 0090-elements-2.js |
| supText | 4364 | 1 | — | 0090-elements-2.js |
| topApprox | 4366 | 13 | — | 0090-elements-2.js |
| answerWords | 4382 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4390 | 1 | — | 0090-elements-2.js |
| solved | 4391 | 1 | — | 0090-elements-2.js |
| resultLines | 4400 | 7 | — | 0090-elements-2.js |
| hasUnits | 4408 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4416 | 7 | — | 0090-elements-2.js |
| numberNodes | 4426 | 41 | — | 0090-elements-2.js |
| plainInto | 4468 | 14 | — | 0090-elements-2.js |
| groupText | 4488 | 14 | — | 0090-elements-2.js |
| mathWords | 4506 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4570 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4601 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4638 | 13 | — | 0090-elements-2.js |
| showResult | 4652 | 9 | — | 0090-elements-2.js |
| nearFit | 4661 | 12 | — | 0090-elements-2.js |
| showOnly | 4673 | 20 | — | 0090-elements-2.js |
| showReply | 4693 | 1 | — | 0090-elements-2.js |
| fitLines | 4696 | 37 | — | 0090-elements-2.js |
| isMathWord | 4736 | 1 | — | 0090-elements-2.js |
| mathResult | 4739 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4954 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4955 | 6 | — | 0090-elements-2.js |
| argName | 5041 | 8 | — | 0090-elements-2.js |
| argNames | 5049 | 1 | — | 0090-elements-2.js |
| kindText | 5050 | 7 | — | 0090-elements-2.js |
| localMessage | 5059 | 16 | — | 0090-elements-2.js |
| sayable | 5083 | 1 | — | 0090-elements-2.js |
| POLE | 5084 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5085 | 1 | — | 0090-elements-2.js |
| typedCall | 5087 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5091 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5102 | 1 | — | 0100-giac-1.js |
| casKind | 5106 | 4 | — | 0100-giac-1.js |
| lateReply | 5110 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5112 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5125 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5126 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5136 | 7 | — | 0100-giac-1.js |
| casHint | 5144 | 13 | — | 0100-giac-1.js |
| casLoad | 5160 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5164 | 9 | — | 0100-giac-1.js |
| casFailText | 5175 | 1 | — | 0100-giac-1.js |
| casPlain | 5182 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5183 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5188 | 6 | — | 0100-giac-1.js |
| casChecks | 5197 | 1 | — | 0100-giac-1.js |
| casSame | 5198 | 1 | — | 0100-giac-1.js |
| casClose | 5198 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5199 | 1 | — | 0100-giac-1.js |
| casCheck | 5199 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5206 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5236 | 21 | — | 0100-giac-1.js |
| casAngled | 5262 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5268 | 16 | — | 0100-giac-1.js |
| casSigned | 5287 | 9 | — | 0100-giac-1.js |
| casTry | 5297 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5445 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5468 | 65 | — | 0100-giac-1.js |
| whyNone | 5534 | 6 | — | 0100-giac-1.js |
| topArgs | 5541 | 10 | — | 0100-giac-1.js |
| orderNote | 5553 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5556 | 1 | — | 0100-giac-1.js |
| engineForm | 5557 | 1 | — | 0100-giac-1.js |
| exactAgain | 5568 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5579 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5617 | 15 | — | 0100-giac-1.js |
| quantityName | 5632 | 1 | — | 0100-giac-1.js |
| dimText | 5634 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5646 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5656 | 11 | — | 0100-giac-1.js |
| targetOf | 5668 | 19 | — | 0100-giac-1.js |
| dimSum | 5688 | 1 | — | 0100-giac-1.js |
| powersOf | 5689 | 1 | — | 0100-giac-1.js |
| sourceOf | 5691 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5710 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5711 | 1 | — | 0100-giac-1.js |
| otherKind | 5712 | 1 | — | 0100-giac-1.js |
| nearKind | 5715 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5773 | 25 | — | 0100-giac-1.js |
| showPreview | 5806 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5818 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5819 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5820 | 39 | — | 0100-giac-1.js |
| inchHint | 5862 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5876 | 1 | — | 0100-giac-1.js |
| symbolNote | 5879 | 21 | — | 0100-giac-1.js |
| inNote | 5901 | 4 | — | 0100-giac-1.js |
| inchNote | 5905 | 10 | — | 0100-giac-1.js |
| cutMessage | 5916 | 6 | — | 0100-giac-1.js |
| STARTING | 5923 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5938 | 1 | — | 0100-giac-1.js |
| fieldStep | 5939 | 1 | — | 0100-giac-1.js |
| later | 5940 | 1 | — | 0100-giac-1.js |
| waits | 5941 | 1 | — | 0100-giac-1.js |
| commit | 5962 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5981 | 5 | — | 0100-giac-1.js |
| unanswered | 5988 | 7 | — | 0100-giac-1.js |
| exactCame | 5998 | 3 | — | 0100-giac-1.js |
| commitWork | 6001 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6286 | 1 | — | 0100-giac-1.js |
| keptStale | 6287 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6291 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6295 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6306 | 11 | — | 0100-giac-1.js |
| keepLine | 6317 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6358 | 20 | — | 0100-giac-1.js |
| releaseKept | 6380 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6412 | 1 | — | 0100-giac-1.js |
| keptCut | 6419 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6470 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6495 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6528 | 16 | — | 0100-giac-1.js |
| definitionKept | 6546 | 23 | — | 0100-giac-1.js |
| definitionMade | 6569 | 11 | — | 0100-giac-1.js |
| setInput | 6580 | 12 | — | 0100-giac-1.js |
| hasAns | 6598 | 1 | — | 0110-giac-2.js |
| ansResolved | 6599 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6620 | 7 | — | 0110-giac-2.js |
| announce | 6652 | 7 | — | 0110-giac-2.js |
| formBoxes | 6685 | 1 | — | 0110-giac-2.js |
| cfRow | 6687 | 1 | — | 0110-giac-2.js |
| cfCol | 6688 | 1 | — | 0110-giac-2.js |
| cfOp | 6689 | 1 | — | 0110-giac-2.js |
| cfBig | 6690 | 1 | — | 0110-giac-2.js |
| cfT | 6691 | 1 | — | 0110-giac-2.js |
| cfLbl | 6692 | 1 | — | 0110-giac-2.js |
| textWidth | 6792 | 1 | — | 0110-giac-2.js |
| cfTeX | 6794 | 1 | — | 0110-giac-2.js |
| renderTeX | 6795 | 4 | — | 0110-giac-2.js |
| scanBox | 6803 | 11 | — | 0110-giac-2.js |
| boxText | 6815 | 5 | — | 0110-giac-2.js |
| asUnknown | 6823 | 5 | — | 0110-giac-2.js |
| formUnknown | 6831 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6833 | 9 | — | 0110-giac-2.js |
| formVar | 6843 | 5 | — | 0110-giac-2.js |
| formValue | 6848 | 10 | — | 0110-giac-2.js |
| eqNames | 6859 | 4 | — | 0110-giac-2.js |
| countEq | 6863 | 1 | — | 0110-giac-2.js |
| formProblems | 6865 | 36 | — | 0110-giac-2.js |
| formMissing | 6902 | 9 | — | 0110-giac-2.js |
| openForm | 6912 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7035 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7097 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7121 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7171 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7175 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7210 | 7 | — | 0110-giac-2.js |
| showCellPos | 7217 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7222 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7251 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7261 | 1 | — | 0110-giac-2.js |
| buildEquations | 7262 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7296 | 2 | — | 0110-giac-2.js |
| removeEquation | 7298 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7309 | 6 | — | 0110-giac-2.js |
| eqSide | 7316 | 5 | — | 0110-giac-2.js |
| solveExpr | 7321 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7335 | 4 | — | 0110-giac-2.js |
| closeForm | 7339 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7351 | 4 | — | 0110-giac-2.js |
| focusBox | 7358 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7367 | 11 | — | 0110-giac-2.js |
| formEnter | 7381 | 17 | — | 0110-giac-2.js |
| formChanged | 7398 | 68 | — | 0110-giac-2.js |
| revealResult | 7470 | 14 | — | 0110-giac-2.js |
| formInsert | 7485 | 17 | — | 0110-giac-2.js |
| formCalculate | 7502 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7535 | 8 | — | 0110-giac-2.js |
| formRestore | 7543 | 8 | — | 0110-giac-2.js |
| formRemember | 7552 | 19 | — | 0110-giac-2.js |
| keepDraft | 7574 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7579 | 5 | — | 0110-giac-2.js |
| formStep | 7585 | 14 | — | 0110-giac-2.js |
| formClear | 7599 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7610 | 23 | — | 0110-giac-2.js |
| matrixCells | 7634 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7644 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7657 | 8 | — | 0110-giac-2.js |
| tableIn | 7674 | 18 | — | 0110-giac-2.js |
| splitRow | 7692 | 1 | — | 0110-giac-2.js |
| pasteValue | 7708 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7716 | 10 | — | 0110-giac-2.js |
| pastedValues | 7727 | 7 | — | 0110-giac-2.js |
| pastedCells | 7735 | 8 | — | 0110-giac-2.js |
| pasteText | 7745 | 6 | — | 0110-giac-2.js |
| clipApi | 7754 | 1 | — | 0110-giac-2.js |
| clipShow | 7757 | 4 | — | 0110-giac-2.js |
| clipLook | 7761 | 8 | — | 0110-giac-2.js |
| clipPaste | 7769 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7782 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7851 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7860 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7889 | 27 | — | 0110-giac-2.js |
| parseBlock | 7917 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7931 | 21 | — | 0110-giac-2.js |
| formPaste | 7952 | 28 | — | 0110-giac-2.js |
| splitTop | 7982 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7993 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8036 | 9 | — | 0110-giac-2.js |
| hasX | 8051 | 1 | — | 0110-giac-2.js |
| r6 | 8052 | 1 | — | 0110-giac-2.js |
| eqVars | 8053 | 4 | — | 0110-giac-2.js |
| formGraphable | 8057 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8077 | 12 | — | 0110-giac-2.js |
| around | 8089 | 1 | — | 0110-giac-2.js |
| pairText | 8091 | 1 | — | 0110-giac-2.js |
| formGraph | 8092 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8176 | 11 | — | 0120-giac-3.js |
| plotSystem | 8188 | 15 | — | 0120-giac-3.js |
| matrixRows | 8214 | 15 | — | 0120-giac-3.js |
| graphRoute | 8229 | 39 | — | 0120-giac-3.js |
| graphOf | 8268 | 23 | — | 0120-giac-3.js |
| graphLabel | 8292 | 2 | — | 0120-giac-3.js |
| plottable | 8299 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8308 | 1 | — | 0120-giac-3.js |
| beforeClose | 8310 | 4 | — | 0120-giac-3.js |
| selectBox | 8316 | 17 | — | 0120-giac-3.js |
| firstPart | 8335 | 1 | — | 0120-giac-3.js |
| referenceParts | 8349 | 1 | — | 0120-giac-3.js |
| referenceText | 8350 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8351 | 1 | — | 0120-giac-3.js |
| lineRefs | 8353 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8354 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8381 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8403 | 1 | — | 0120-giac-3.js |
| asValue | 8406 | 1 | — | 0120-giac-3.js |
| refsPut | 8408 | 23 | — | 0120-giac-3.js |
| putAns | 8437 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8448 | 1 | — | 0120-giac-3.js |
| isOwnName | 8459 | 1 | — | 0120-giac-3.js |
| ansApart | 8460 | 1 | — | 0120-giac-3.js |
| ansFixed | 8461 | 12 | — | 0120-giac-3.js |
| ansNot | 8473 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8487 | 1 | — | 0120-giac-3.js |
| hasConstant | 8520 | 4 | — | 0120-giac-3.js |
| rowValue | 8525 | 9 | — | 0120-giac-3.js |
| wrapValue | 8539 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8542 | 7 | — | 0120-giac-3.js |
| roundHowText | 8550 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8556 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8562 | 1 | — | 0120-giac-3.js |
| sureZeros | 8567 | 6 | — | 0120-giac-3.js |
| endsOf | 8574 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8578 | 1 | — | 0120-giac-3.js |
| farFrom | 8580 | 8 | — | 0120-giac-3.js |
| halfUlp | 8589 | 1 | — | 0120-giac-3.js |
| keptValue | 8597 | 11 | — | 0120-giac-3.js |
| applyUnc | 8610 | 1 | — | 0120-giac-3.js |
| settlePM | 8615 | 1 | — | 0120-giac-3.js |
| settleUnc | 8620 | 24 | — | 0120-giac-3.js |
| pmRight | 8661 | 1 | — | 0120-giac-3.js |
| lossKind | 8662 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8677 | 1 | — | 0120-giac-3.js |
| lossFound | 8681 | 18 | — | 0120-giac-3.js |
| settleLoss | 8701 | 35 | — | 0120-giac-3.js |
| lossPreview | 8738 | 6 | — | 0120-giac-3.js |
| decParts | 8746 | 1 | — | 0120-giac-3.js |
| sigDigits | 8748 | 1 | — | 0120-giac-3.js |
| roundSig | 8750 | 1 | — | 0120-giac-3.js |
| decAgree | 8752 | 1 | — | 0120-giac-3.js |
| curPrecision | 8754 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8758 | 1 | — | 0120-giac-3.js |
| ansBack | 8774 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8791 | 1 | — | 0120-giac-3.js |
| bigGet | 8797 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8800 | 1 | — | 0120-giac-3.js |
| bigTried | 8801 | 1 | — | 0120-giac-3.js |
| hpGet | 8802 | 1 | — | 0120-giac-3.js |
| selUnc | 8806 | 5 | — | 0120-giac-3.js |
| lineUsable | 8812 | 1 | — | 0120-giac-3.js |
| refApprox | 8814 | 7 | — | 0120-giac-3.js |
| refineRefs | 8825 | 36 | — | 0120-giac-3.js |
| askExact | 8871 | 8 | — | 0120-giac-3.js |
| askValue | 8879 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8895 | 23 | — | 0120-giac-3.js |
| knowSure | 8920 | 26 | — | 0120-giac-3.js |
| sureRefs | 8947 | 6 | — | 0120-giac-3.js |
| lineAgain | 8958 | 1 | — | 0120-giac-3.js |
| ungrouped | 8959 | 1 | — | 0120-giac-3.js |
| bigExact | 8960 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9001 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9013 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9019 | 4 | — | 0120-giac-3.js |
| insertResult | 9024 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9063 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9072 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9074 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9080 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9081 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9089 | 1 | — | 0120-giac-3.js |
| renderHistory | 9097 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9136 | 6 | — | 0120-giac-3.js |
| drawOlder | 9142 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9160 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9164 | 12 | — | 0120-giac-3.js |
| historyItem | 9177 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9240 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9266 | 16 | — | 0120-giac-3.js |
| oneItems | 9289 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9290 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9291 | 11 | — | 0120-giac-3.js |
| oneLines | 9302 | 14 | — | 0120-giac-3.js |
| edgeFade | 9318 | 6 | — | 0120-giac-3.js |
| fadeSel | 9328 | 1 | — | 0120-giac-3.js |
| fadesIn | 9329 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9342 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9355 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9386 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9438 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9439 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9447 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9482 | 1 | — | 0120-giac-3.js |
| historyMenu | 9483 | 93 | — | 0120-giac-3.js |
| functionOfX | 9578 | 8 | — | 0120-giac-3.js |
| outerParens | 9587 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9602 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9661 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9671 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9683 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9698 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9703 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9716 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9718 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9731 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9734 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9755 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9761 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9762 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9769 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9799 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9800 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9804 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9822 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9940 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9988 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10179 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10241 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10276 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10297 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11411 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11425 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11428 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11434 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11435 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11452 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11456 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11457 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11469 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11479 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11541 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11581 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11714 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11756 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11763 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11764 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11776 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11777 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11778 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11779 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11785 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11811 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11825 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11832 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11848 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11917 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11959 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11968 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11977 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11986 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11996 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12012 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12020 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12026 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12042 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12047 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12059 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12060 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12062 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12065 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12071 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12084 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12085 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12087 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12094 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12115 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12126 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12137 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12158 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12168 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12178 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12185 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12193 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12194 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12243 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12247 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12257 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12306 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12324 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12325 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12326 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12327 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12330 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12335 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12342 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12345 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12358 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12360 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12371 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12379 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12407 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12409 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12423 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12439 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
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
| remapRefsOutside | 12867 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12897 | 4 | — | 0150-a-line-of-the.js |
| layers | 12901 | 17 | — | 0150-a-line-of-the.js |
| panel | 12920 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12965 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13040 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13071 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13088 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13139 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13169 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13196 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13201 | 14 | — | 0160-examples.js |
| runStarter | 13215 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13225 | 1 | — | 0160-examples.js |
| useExample | 13367 | 4 | — | 0160-examples.js |
| openExamples | 13371 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13407 | 8 | — | 0170-catalogs.js |
| readCatalog | 13422 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13488 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13496 | 7 | — | 0170-catalogs.js |
| catName | 13544 | 1 | — | 0170-catalogs.js |
| openCatalog | 13714 | 67 | — | 0170-catalogs.js |
| localName | 13786 | 8 | — | 0170-catalogs.js |
| catalogRow | 13794 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13834 | 6 | — | 0170-catalogs.js |
| argSep | 13842 | 1 | — | 0170-catalogs.js |
| syntaxText | 13843 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13854 | 4 | — | 0170-catalogs.js |
| useItem | 13858 | 5 | — | 0170-catalogs.js |
| unitText | 13901 | 5 | — | 0170-catalogs.js |
| loadSugData | 13906 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13913 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13941 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13957 | 15 | — | 0170-catalogs.js |
| unitsIn | 13974 | 14 | — | 0170-catalogs.js |
| unitNote | 13988 | 1 | — | 0170-catalogs.js |
| conversionChips | 14028 | 13 | — | 0170-catalogs.js |
| nameChips | 14043 | 40 | — | 0170-catalogs.js |
| unitCategory | 14084 | 4 | — | 0170-catalogs.js |
| showSuggest | 14088 | 11 | — | 0170-catalogs.js |
| applySuggest | 14100 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14127 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14169 | 62 | — | 0170-catalogs.js |
| argContext | 14237 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14255 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14292 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14324 | 1 | — | 0180-plot.js |
| topParts | 14326 | 12 | — | 0180-plot.js |
| topEquals | 14339 | 9 | — | 0180-plot.js |
| polarText | 14349 | 1 | — | 0180-plot.js |
| lineItems | 14351 | 28 | — | 0180-plot.js |
| equal2dKey | 14383 | 1 | — | 0180-plot.js |
| equal2dFor | 14384 | 9 | — | 0180-plot.js |
| plotItems | 14393 | 7 | — | 0180-plot.js |
| itemDefines | 14403 | 1 | — | 0180-plot.js |
| boxKind | 14418 | 1 | — | 0180-plot.js |
| tRange | 14420 | 1 | — | 0180-plot.js |
| sampleCurve | 14422 | 28 | — | 0180-plot.js |
| marchCells | 14452 | 48 | — | 0180-plot.js |
| gridAxis | 14500 | 1 | — | 0180-plot.js |
| computeImplicit | 14502 | 50 | — | 0180-plot.js |
| implicitWindow | 14553 | 8 | — | 0180-plot.js |
| shownExpr | 14564 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14576 | 1 | — | 0190-sliders.js |
| fkLetters | 14579 | 4 | — | 0190-sliders.js |
| sliderLetters | 14583 | 10 | — | 0190-sliders.js |
| withSliders | 14594 | 4 | — | 0190-sliders.js |
| sliderOf | 14601 | 9 | — | 0190-sliders.js |
| sliderSet | 14610 | 5 | — | 0190-sliders.js |
| sliderValues | 14615 | 5 | — | 0190-sliders.js |
| sliderShown | 14620 | 1 | — | 0190-sliders.js |
| sliderBox | 14623 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14751 | 22 | — | 0190-sliders.js |
| sliderGif | 14775 | 39 | — | 0190-sliders.js |
| frameWithBand | 14815 | 12 | — | 0190-sliders.js |
| closedCurve | 14829 | 6 | — | 0190-sliders.js |
| selfCrossings | 14841 | 35 | — | 0190-sliders.js |
| crossesItself | 14876 | 40 | — | 0190-sliders.js |
| polarCover | 14925 | 42 | — | 0190-sliders.js |
| overlapShare | 14967 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15007 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15038 | 1 | — | 0190-sliders.js |
| curveValue | 15039 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15060 | 23 | — | 0190-sliders.js |
| computeCurves | 15083 | 12 | — | 0190-sliders.js |
| curvesBox | 15096 | 8 | — | 0190-sliders.js |
| drawCurves | 15104 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15124 | 10 | — | 0190-sliders.js |
| openPlot | 15134 | 213 | — | 0190-sliders.js |
| openPlotWith | 15355 | 30 | — | 0190-sliders.js |
| askEngine | 15390 | 4 | — | 0190-sliders.js |
| askNumber | 15399 | 4 | — | 0190-sliders.js |
| askText | 15405 | 1 | — | 0190-sliders.js |
| withoutC | 15409 | 8 | — | 0190-sliders.js |
| applyPending | 15418 | 45 | — | 0190-sliders.js |
| compute | 15463 | 98 | — | 0190-sliders.js |
| autoView | 15561 | 50 | — | 0190-sliders.js |
| ctlRoom | 15612 | 4 | — | 0190-sliders.js |
| withoutRoom | 15617 | 5 | — | 0190-sliders.js |
| gifRoom | 15623 | 5 | — | 0190-sliders.js |
| niceStep | 15628 | 6 | — | 0190-sliders.js |
| fmt | 15635 | 7 | — | 0190-sliders.js |
| gridValues | 15644 | 8 | — | 0190-sliders.js |
| viewOk | 15653 | 4 | — | 0190-sliders.js |
| draw | 15657 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15768 | 27 | — | 0190-sliders.js |
| shortValue | 15797 | 10 | — | 0190-sliders.js |
| zoom | 15807 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15838 | 134 | — | 0190-sliders.js |
| showPoint | 15972 | 22 | — | 0190-sliders.js |
| setItems | 15995 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16027 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16075 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16076 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16081 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16100 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16104 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16105 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16120 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16149 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16163 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16188 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16250 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16256 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16258 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16262 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16274 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16288 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16294 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16303 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16329 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16347 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16371 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16383 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16405 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16425 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16448 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16458 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16472 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16500 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16506 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16530 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16550 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16573 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16579 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16586 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16608 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16639 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16645 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16655 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16687 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16707 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16709 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16719 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16737 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16745 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16752 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16769 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16781 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16794 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16796 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16801 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16807 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16808 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16810 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16811 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16818 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16828 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16836 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16888 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16909 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16914 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16922 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16937 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16969 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17038 | 65 | — | 0230-area.js |
| syncAreaBox | 17104 | 8 | — | 0230-area.js |
| setAreaOpen | 17114 | 11 | — | 0230-area.js |
| revToggled | 17127 | 11 | — | 0230-area.js |
| revFailed | 17146 | 6 | — | 0230-area.js |
| revLit | 17152 | 1 | — | 0230-area.js |
| revTo3d | 17153 | 25 | — | 0230-area.js |
| revHint | 17180 | 13 | — | 0230-area.js |
| revReady | 17195 | 7 | — | 0230-area.js |
| buildShapes | 17206 | 27 | — | 0230-area.js |
| buildShapes2d | 17233 | 1 | — | 0230-area.js |
| drawShape2d | 17236 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17248 | 23 | — | 0230-area.js |
| areaG | 17271 | 1 | — | 0230-area.js |
| areaTyped | 17275 | 1 | — | 0230-area.js |
| areaPairChanged | 17276 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17348 | 16 | — | 0230-area.js |
| findCrossings | 17368 | 44 | — | 0230-area.js |
| crossingsOver | 17415 | 12 | — | 0230-area.js |
| short | 17428 | 1 | — | 0230-area.js |
| splitRoots | 17430 | 8 | — | 0230-area.js |
| computeArea | 17441 | 12 | — | 0230-area.js |
| areaNotDrawn | 17454 | 10 | — | 0230-area.js |
| areaKey | 17465 | 4 | — | 0230-area.js |
| showAreaMode | 17469 | 7 | — | 0230-area.js |
| setAreaMode | 17476 | 11 | — | 0230-area.js |
| revealArea | 17488 | 9 | — | 0230-area.js |
| computeAreaOnly | 17498 | 95 | — | 0230-area.js |
| seriesY | 17595 | 11 | — | 0230-area.js |
| drawArea | 17606 | 88 | — | 0230-area.js |
| fmtK | 17695 | 5 | — | 0230-area.js |
| revState | 17701 | 4 | — | 0230-area.js |
| revUndoable | 17705 | 12 | — | 0230-area.js |
| revRestore | 17717 | 7 | — | 0230-area.js |
| revOpen | 17725 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17744 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17745 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17747 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17752 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17764 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17767 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17780 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17795 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17844 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17851 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17858 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17869 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17892 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17913 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17927 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17937 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17941 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17996 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17998 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18144 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18171 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18262 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18408 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18440 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18453 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18469 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18470 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18472 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18484 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18497 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18504 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18508 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18519 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18725 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18742 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18908 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18926 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18929 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18953 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18973 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18980 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19005 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19018 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19084 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19197 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19232 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19245 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19275 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19297 | 1 | — | 0260-volume.js |
| shapeTo3d | 19299 | 7 | — | 0260-volume.js |
| buildVolume3d | 19306 | 146 | — | 0260-volume.js |
| volumeAuto | 19454 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19466 | 7 | — | 0260-volume.js |
| drawSphere | 19475 | 26 | — | 0260-volume.js |
| clearVolume | 19502 | 8 | — | 0260-volume.js |
| setVolumeShade | 19512 | 15 | — | 0260-volume.js |
| solidNow | 19535 | 7 | — | 0260-volume.js |
| showSolidValues | 19542 | 17 | — | 0260-volume.js |
| solidRefresh | 19560 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19565 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19572 | 30 | — | 0260-volume.js |
| volumeSetup | 19603 | 10 | — | 0260-volume.js |
| realRegion | 19623 | 10 | — | 0260-volume.js |
| findRealRegion | 19633 | 58 | — | 0260-volume.js |
| signChanges | 19692 | 9 | — | 0260-volume.js |
| polar | 19701 | 1 | — | 0260-volume.js |
| regionExpr | 19704 | 6 | — | 0260-volume.js |
| regionNumeric | 19712 | 10 | — | 0260-volume.js |
| regionDigits | 19723 | 1 | — | 0260-volume.js |
| regionExact | 19729 | 1 | — | 0260-volume.js |
| regionIntegral | 19732 | 8 | — | 0260-volume.js |
| aboutValue | 19741 | 1 | — | 0260-volume.js |
| computeVolume | 19744 | 32 | — | 0260-volume.js |
| encOffer | 19779 | 9 | — | 0260-volume.js |
| computeSurface | 19790 | 71 | — | 0260-volume.js |
| encD | 19884 | 1 | — | 0260-volume.js |
| encGrid | 19886 | 5 | — | 0260-volume.js |
| encParts | 19892 | 22 | — | 0260-volume.js |
| encEdge | 19916 | 14 | — | 0260-volume.js |
| nearSimples | 19931 | 12 | — | 0260-volume.js |
| nearSimple | 19943 | 1 | — | 0260-volume.js |
| shiftSq | 19945 | 1 | — | 0260-volume.js |
| encValues | 19947 | 1 | — | 0260-volume.js |
| encRound | 19949 | 39 | — | 0260-volume.js |
| encRect | 19990 | 33 | — | 0260-volume.js |
| encSum | 20025 | 28 | — | 0260-volume.js |
| encNumeric | 20055 | 6 | — | 0260-volume.js |
| encText | 20062 | 12 | — | 0260-volume.js |
| encExpr | 20076 | 13 | — | 0260-volume.js |
| encIntegral | 20091 | 20 | — | 0260-volume.js |
| encRegion | 20114 | 34 | — | 0260-volume.js |
| computeEnclosed | 20149 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20239 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20240 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20253 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20265 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20286 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20288 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20388 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20461 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20478 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20478 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20480 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20488 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20503 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20511 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20517 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20552 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20562 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20574 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20658 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20664 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20673 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20754 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20763 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20788 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20819 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20885 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20905 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20918 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20930 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20936 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20994 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21036 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21051 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21057 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21081 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21090 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21125 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21132 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21135 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21142 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21160 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21167 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21195 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21201 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21202 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21392 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21405 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21455 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21463 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21479 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21513 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21531 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21532 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21539 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21545 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21557 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21562 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21577 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21596 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21617 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21667 | 10 | — | 0290-3d-plot-1.js |
| labText | 21678 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21681 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21682 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21693 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21708 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21713 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21732 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21747 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21776 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21778 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21780 | 1 | — | 0290-3d-plot-1.js |
| digits | 21782 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21792 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21796 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21803 | 29 | — | 0290-3d-plot-1.js |
| digText | 21833 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21842 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21844 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21846 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21850 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21862 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21942 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21951 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21967 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21974 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22147 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22174 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22203 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22224 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22236 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22249 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22262 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22320 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22323 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22352 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22430 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22461 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22502 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22547 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22554 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22560 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22569 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22574 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22580 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22581 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22582 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22586 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22587 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22588 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22596 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22648 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22672 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22729 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22759 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22792 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22816 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22823 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22882 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22889 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23100 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23119 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23162 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23165 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23166 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23168 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23172 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23178 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23293 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23342 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23362 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23497 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23510 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23567 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23688 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23853 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23896 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24097 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24118 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24120 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24131 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24150 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24181 | 1 | — | 0310-3d-plot-3.js |
| pp | 24183 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24186 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24193 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24203 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24210 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24248 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24288 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24296 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24303 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24333 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24335 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24342 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24359 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24373 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24448 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24563 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24633 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24662 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24715 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24740 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24799 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24811 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25063 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25067 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25854 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25867 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25888 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25919 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26139 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26140 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26142 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26152 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26157 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26158 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26164 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26175 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26176 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26222 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26236 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26256 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26279 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26303 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26323 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26340 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26345 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26351 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26365 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26366 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26383 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26409 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26423 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26447 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26460 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26487 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27031 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27037 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27041 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27042 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27043 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27049 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27068 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27126 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27130 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27136 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27144 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27157 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27362 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27419 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27422 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27425 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27426 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27427 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27453 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27460 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27472 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27481 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27501 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27524 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27530 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27534 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27553 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27591 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27635 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27669 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27671 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27672 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27678 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27680 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27692 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27705 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27717 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27728 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27747 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27760 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27782 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27789 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27801 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27806 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27851 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27879 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27894 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27942 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28190 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28215 | 14 | — | 0380-user-definitions.js |
| noteNames | 28230 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28249 | 8 | — | 0380-user-definitions.js |
| noArgument | 28258 | 1 | — | 0380-user-definitions.js |
| savedForm | 28260 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28265 | 30 | — | 0380-user-definitions.js |
| renameDef | 28299 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28310 | 5 | — | 0380-user-definitions.js |
| defsNow | 28355 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28361 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28377 | 1 | — | 0380-user-definitions.js |
| openDefs | 28378 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28533 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28541 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28560 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28588 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28598 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28599 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28608 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28619 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28629 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28673 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28694 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28706 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28719 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28732 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28733 | 28 | — | 0400-history-search-selection.js |
| selKey | 28766 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28767 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28791 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28816 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28824 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28853 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28860 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28874 | 15 | — | 0400-history-search-selection.js |
| selMore | 28889 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28962 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28967 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28979 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28980 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28996 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29005 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29035 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29049 | 7 | — | 0410-memory-keys.js |
| showMemory | 29056 | 12 | — | 0410-memory-keys.js |
| memOp | 29074 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29094 | 1 | — | 0410-memory-keys.js |
| memRecall | 29103 | 3 | — | 0410-memory-keys.js |
| memAdd | 29108 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29178 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29193 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29210 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29215 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29232 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29242 | 5 | — | 0420-what-is-new.js |
| CARDS | 29249 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29257 | 5 | — | 0420-what-is-new.js |
| closeNews | 29264 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29265 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29309 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29332 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29333 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29336 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29349 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29377 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29383 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29396 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29405 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29455 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29457 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29473 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29483 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29493 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29501 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29503 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29524 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29546 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29564 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29573 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29590 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29593 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29599 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29608 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29618 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29629 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29654 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29658 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29665 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29686 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29687 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29701 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29707 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29713 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29728 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29832 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29839 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29867 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29873 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29882 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29889 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29896 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29902 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29907 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29912 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29913 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29914 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29923 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29928 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29939 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29946 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29970 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29973 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29990 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30021 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30031 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30036 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30039 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30042 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30046 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30057 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30076 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30298 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30315 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30317 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30325 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30329 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30336 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30345 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30352 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30359 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30382 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30383 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30387 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30399 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30413 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30475 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30508 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30595 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30612 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30617 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30623 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30661 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30663 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30665 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30668 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30675 | 1 | — | 0440-everyday-calculations.js |
| grown | 30678 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30680 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30760 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30762 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30802 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30809 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30811 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30812 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30814 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30814 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30816 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30818 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30827 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30829 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30831 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30833 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30846 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30850 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30851 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30855 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30914 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30924 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30934 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31032 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31106 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31155 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31232 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31276 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31286 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31346 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31353 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31355 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31375 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31376 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31379 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31383 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31429 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31444 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31448 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31454 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31460 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31507 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31523 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31525 | 5 | — | 0460-statistics-1.js |
| statNum | 31531 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31546 | 5 | — | 0460-statistics-1.js |
| statVal | 31555 | 4 | — | 0460-statistics-1.js |
| statPlain | 31567 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31578 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31590 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31602 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31615 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31622 | 4 | — | 0460-statistics-1.js |
| statMedian | 31632 | 1 | — | 0460-statistics-1.js |
| statSum | 31636 | 5 | — | 0460-statistics-1.js |
| statOne | 31642 | 17 | — | 0460-statistics-1.js |
| allSame | 31662 | 1 | — | 0460-statistics-1.js |
| statLine | 31665 | 17 | — | 0460-statistics-1.js |
| statR2 | 31684 | 10 | — | 0460-statistics-1.js |
| statModels | 31695 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31812 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31826 | 1 | — | 0460-statistics-1.js |
| notePut | 31827 | 1 | — | 0460-statistics-1.js |
| noteSum | 31828 | 1 | — | 0460-statistics-1.js |
| cellPut | 31831 | 1 | — | 0460-statistics-1.js |
| cellSum | 31832 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31833 | 21 | — | 0460-statistics-1.js |
| slipKey | 31882 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31884 | 155 | — | 0460-statistics-1.js |
| importDecode | 32056 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32074 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32095 | 7 | — | 0460-statistics-1.js |
| importParse | 32103 | 33 | — | 0460-statistics-1.js |
| importFailText | 32136 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32150 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32165 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32241 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32265 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32271 | 2 | — | 0460-statistics-1.js |
| noteWord | 32275 | 1 | — | 0460-statistics-1.js |
| noteUses | 32277 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32291 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32981 | 9 | — | 0470-statistics-2.js |
| DISTS | 32991 | 7 | — | 0470-statistics-2.js |
| distCheck | 33000 | 7 | — | 0470-statistics-2.js |
| distPdf | 33008 | 14 | — | 0470-statistics-2.js |
| distMoments | 33043 | 7 | — | 0470-statistics-2.js |
| distRange | 33050 | 8 | — | 0470-statistics-2.js |
| distExpr | 33064 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33079 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33099 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33142 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33170 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33186 | 8 | — | 0470-statistics-2.js |
| tickNum | 33194 | 1 | — | 0470-statistics-2.js |
| binStep | 33198 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33209 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33211 | 1 | — | 0470-statistics-2.js |
| statsNow | 33217 | 1 | — | 0470-statistics-2.js |
| statsWith | 33224 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33236 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33259 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33273 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34027 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34033 | 5 | — | 0470-statistics-2.js |
| unitKind | 34051 | 1 | — | 0470-statistics-2.js |
| convUnits | 34054 | 1 | — | 0470-statistics-2.js |
| unitShort | 34056 | 1 | — | 0470-statistics-2.js |
| unitName | 34058 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34060 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34061 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34063 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34065 | 4 | — | 0470-statistics-2.js |
| plainText | 34075 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34077 | 6 | — | 0470-statistics-2.js |
| currencySign | 34084 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34091 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34097 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34099 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34102 | 1 | — | 0470-statistics-2.js |
| unitParts | 34104 | 13 | — | 0470-statistics-2.js |
| unitWords | 34118 | 1 | — | 0470-statistics-2.js |
| unitFind | 34120 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34142 | 33 | — | 0470-statistics-2.js |
| openConverter | 34177 | 5 | — | 0470-statistics-2.js |
| convertPane | 34189 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34196 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34658 | 6 | — | 0480-tools-1.js |
| toolTexts | 34669 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34682 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34691 | 4 | — | 0480-tools-1.js |
| toolMoment | 34700 | 1 | — | 0480-tools-1.js |
| toolCopy | 34701 | 1 | — | 0480-tools-1.js |
| toolKeep | 34702 | 1 | — | 0480-tools-1.js |
| toolMemo | 34704 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34705 | 1 | — | 0480-tools-1.js |
| itApi | 34706 | 8 | — | 0480-tools-1.js |
| loadCAD | 34715 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34721 | 4 | — | 0480-tools-1.js |
| cadApi | 34725 | 12 | — | 0480-tools-1.js |
| openCAD | 34737 | 4 | — | 0480-tools-1.js |
| pickCad | 34743 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34768 | 8 | — | 0480-tools-1.js |
| cadArrived | 34776 | 26 | — | 0480-tools-1.js |
| loadAR | 34803 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34806 | 4 | — | 0480-tools-1.js |
| arApi | 34812 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34819 | 3 | — | 0480-tools-1.js |
| loadTech | 34825 | 4 | — | 0480-tools-1.js |
| jsonOf | 34829 | 1 | — | 0480-tools-1.js |
| techApi | 34830 | 23 | — | 0480-tools-1.js |
| openTech | 34853 | 3 | — | 0480-tools-1.js |
| openToolLine | 34857 | 1 | — | 0480-tools-1.js |
| itKindOf | 34862 | 17 | — | 0480-tools-1.js |
| itWork | 34879 | 4 | — | 0480-tools-1.js |
| itPreview | 34884 | 8 | — | 0480-tools-1.js |
| itCommit | 34893 | 13 | — | 0480-tools-1.js |
| updateItBand | 34909 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34925 | 3 | — | 0480-tools-1.js |
| useTool | 34928 | 12 | — | 0480-tools-1.js |
| toolRow | 34940 | 5 | — | 0480-tools-1.js |
| openTools | 34946 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35014 | 2 | — | 0480-tools-1.js |
| PV | 35017 | 23 | — | 0480-tools-1.js |
| PHYS | 35042 | 146 | — | 0480-tools-1.js |
| typedSig | 35190 | 8 | — | 0480-tools-1.js |
| sigRound | 35202 | 17 | — | 0480-tools-1.js |
| unitShow | 35220 | 1 | — | 0480-tools-1.js |
| supNum | 35221 | 1 | — | 0480-tools-1.js |
| unitDim | 35224 | 8 | — | 0480-tools-1.js |
| closedExpr | 35235 | 1 | — | 0480-tools-1.js |
| physValue | 35236 | 16 | — | 0480-tools-1.js |
| physParse | 35253 | 6 | — | 0480-tools-1.js |
| physAsk | 35272 | 1 | — | 0480-tools-1.js |
| physGate | 35274 | 21 | — | 0480-tools-1.js |
| physSolve | 35295 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35347 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35544 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35545 | 1 | — | 0480-tools-1.js |
| prRng | 35548 | 5 | — | 0480-tools-1.js |
| prGcd | 35553 | 1 | — | 0480-tools-1.js |
| prQ | 35554 | 1 | — | 0480-tools-1.js |
| prQtext | 35555 | 1 | — | 0480-tools-1.js |
| prPoly | 35558 | 9 | — | 0480-tools-1.js |
| prMake | 35568 | 75 | — | 0480-tools-1.js |
| prSteps | 35644 | 1 | — | 0480-tools-1.js |
| prAsk | 35645 | 6 | — | 0480-tools-1.js |
| prAnswer | 35652 | 8 | — | 0480-tools-1.js |
| prParts | 35661 | 7 | — | 0480-tools-1.js |
| prJudge | 35669 | 23 | — | 0480-tools-1.js |
| prHint | 35693 | 11 | — | 0480-tools-1.js |
| prRedo | 35704 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35705 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35706 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35710 | 2 | — | 0480-tools-1.js |
| prIsIT | 35712 | 1 | — | 0480-tools-1.js |
| prSub | 35713 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35714 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35715 | 76 | — | 0480-tools-1.js |
| prAskIT | 35791 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35817 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35829 | 18 | — | 0480-tools-1.js |
| prHintIT | 35848 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35876 | 32 | — | 0480-tools-1.js |
| itGoName | 36024 | 6 | — | 0490-tools-2.js |
| itGo | 36030 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36035 | 23 | — | 0490-tools-2.js |
| openITIndex | 36058 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36072 | 13 | — | 0490-tools-2.js |
| prPrint | 36085 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36095 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36205 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36289 | 1 | — | 0490-tools-2.js |
| cardOf | 36298 | 1 | — | 0490-tools-2.js |
| levelName | 36299 | 1 | — | 0490-tools-2.js |
| openLearn | 36300 | 31 | — | 0490-tools-2.js |
| cardGraph | 36332 | 37 | — | 0490-tools-2.js |
| cardExample | 36373 | 18 | — | 0490-tools-2.js |
| cardSection | 36391 | 1 | — | 0490-tools-2.js |
| symLearned | 36408 | 1 | — | 0490-tools-2.js |
| symDictInto | 36409 | 25 | — | 0490-tools-2.js |
| symExample | 36438 | 7 | — | 0490-tools-2.js |
| symSlider | 36446 | 28 | — | 0490-tools-2.js |
| openSymCard | 36475 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36502 | 33 | — | 0490-tools-2.js |
| openCard | 36536 | 35 | — | 0490-tools-2.js |
| autoArgs | 36572 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36573 | 27 | — | 0490-tools-2.js |
| keyWhere | 36604 | 8 | — | 0490-tools-2.js |
| howShown | 36612 | 1 | — | 0490-tools-2.js |
| howGo | 36613 | 1 | — | 0490-tools-2.js |
| howRow | 36614 | 9 | — | 0490-tools-2.js |
| cardForLine | 36624 | 24 | — | 0490-tools-2.js |
| cardKeys | 36649 | 1 | — | 0490-tools-2.js |
| cardHow | 36654 | 7 | — | 0490-tools-2.js |
| lsE | 36662 | 1 | — | 0490-tools-2.js |
| lsS | 36663 | 1 | — | 0490-tools-2.js |
| ownText | 36665 | 1 | — | 0490-tools-2.js |
| lessonFill | 36676 | 10 | — | 0490-tools-2.js |
| prHow | 36688 | 1 | — | 0490-tools-2.js |
| unitSheet | 36691 | 10 | — | 0490-tools-2.js |
| newestLine | 36704 | 1 | — | 0490-tools-2.js |
| openToolId | 36705 | 1 | — | 0490-tools-2.js |
| open3dTry | 36707 | 7 | — | 0490-tools-2.js |
| needLine | 36714 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36715 | 36 | — | 0490-tools-2.js |
| openAppCard | 36751 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36770 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36775 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36783 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36795 | 8 | — | 0500-lists.js |
| openLists | 36803 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36827 | 2 | — | 0510-result-actions.js |
| copyActs | 36829 | 1 | — | 0510-result-actions.js |
| valueSheet | 36830 | 6 | — | 0510-result-actions.js |
| resultSheet | 36844 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36857 | 7 | — | 0510-result-actions.js |
| keepResult | 36872 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36882 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37058 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37266 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37308 | 1 | — | 0520-settings.js |
| updateChips | 37309 | 12 | — | 0520-settings.js |
| fitBar | 37329 | 6 | — | 0520-settings.js |
| fitEntry | 37354 | 28 | — | 0520-settings.js |
| fieldInSight | 37384 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37394 | 10 | — | 0520-settings.js |
| precisionOther | 37405 | 6 | — | 0520-settings.js |
| cycle | 37411 | 7 | — | 0520-settings.js |
| quickNow | 37422 | 1 | — | 0520-settings.js |
| quickSheet | 37423 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37445 | 6 | — | 0520-settings.js |
| saveSettings | 37456 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37474 | 5 | — | 0530-about.js |
| shareApp | 37480 | 6 | — | 0530-about.js |
| sendFeedback | 37488 | 9 | — | 0530-about.js |
| openAbout | 37497 | 53 | — | 0530-about.js |
| loadLicenses | 37551 | 10 | — | 0530-about.js |
| openLicenses | 37561 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37590 | 1 | — | 0540-pro.js |
| proPrompt | 37596 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37633 | 5 | — | 0540-pro.js |
| openTerms | 37641 | 1 | — | 0540-pro.js |
| cautionLine | 37647 | 4 | — | 0540-pro.js |
| joinSentences | 37652 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37657 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37669 | 1 | — | 0540-pro.js |
| PRO_LINE | 37671 | 24 | — | 0540-pro.js |
| PRO_INFO | 37696 | 32 | — | 0540-pro.js |
| proFeatures | 37732 | 7 | — | 0540-pro.js |
| proIco | 37762 | 6 | — | 0540-pro.js |
| freeFeatures | 37769 | 6 | — | 0540-pro.js |
| openPro | 37775 | 7 | — | 0540-pro.js |
| proStrip | 37786 | 18 | — | 0540-pro.js |
| fillPro | 37804 | 78 | — | 0540-pro.js |
| buyPro | 37882 | 4 | — | 0540-pro.js |
| restorePro | 37886 | 5 | — | 0540-pro.js |
| proChanged | 37892 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37908 | 30 | — | 0550-export.js |
| plainNumber | 37943 | 4 | — | 0550-export.js |
| clearHistImport | 37955 | 4 | histImport | 0550-export.js |
| importHistory | 37959 | 6 | histImport | 0550-export.js |
| csvContext | 37980 | 6 | — | 0550-export.js |
| readContext | 37986 | 13 | — | 0550-export.js |
| mapSnapshot | 37999 | 1 | — | 0550-export.js |
| fitFormOk | 38004 | 1 | — | 0550-export.js |
| histArith | 38005 | 1 | — | 0550-export.js |
| histValueOk | 38006 | 1 | — | 0550-export.js |
| saysExact | 38009 | 1 | — | 0550-export.js |
| keptValueOk | 38010 | 1 | — | 0550-export.js |
| histDec | 38018 | 1 | — | 0550-export.js |
| histKindCell | 38026 | 1 | — | 0550-export.js |
| histValueCell | 38034 | 1 | — | 0550-export.js |
| histSolFits | 38037 | 9 | — | 0550-export.js |
| histValueFits | 38049 | 21 | — | 0550-export.js |
| histToolFromFile | 38074 | 15 | — | 0550-export.js |
| exprForm | 38093 | 1 | — | 0550-export.js |
| histKeyExpr | 38094 | 1 | — | 0550-export.js |
| histFromComma | 38096 | 7 | — | 0550-export.js |
| histFromFile | 38107 | 6 | — | 0550-export.js |
| histExprFromFile | 38116 | 4 | — | 0550-export.js |
| histMinute | 38122 | 1 | — | 0550-export.js |
| histFileSame | 38135 | 23 | — | 0550-export.js |
| histAnswerKey | 38161 | 6 | — | 0550-export.js |
| histSameLine | 38170 | 2 | — | 0550-export.js |
| renumberRead | 38176 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38191 | 6 | — | 0550-export.js |
| parseHistoryFile | 38198 | 98 | — | 0550-export.js |
| histCsvKey | 38321 | 1 | — | 0550-export.js |
| readHistoryFile | 38330 | 85 | histPinned | 0550-export.js |
| historyFileText | 38419 | 1 | — | 0550-export.js |
| exportHistory | 38422 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38446 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38451 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38459 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38469 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38475 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38484 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38502 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38532 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38555 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38567 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38578 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38616 | 7 | — | 0570-back-pause.js |
| resetKeys | 38627 | 5 | — | 0570-back-pause.js |
| resetSheet | 38632 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38657 | 12 | — | 0570-back-pause.js |
| undoReady | 38671 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38675 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38677 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38680 | 7 | — | 0570-back-pause.js |
| resetAll | 38687 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38717 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38726 | 23 | — | 0570-back-pause.js |
| defsOf | 38749 | 1 | — | 0570-back-pause.js |
| namesGone | 38751 | 10 | — | 0570-back-pause.js |
| putBackLater | 38764 | 7 | — | 0570-back-pause.js |
| lostSheet | 38773 | 10 | — | 0570-back-pause.js |
| resetUndo | 38783 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38844 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38853 | 4 | — | 0570-back-pause.js |
| plainObj | 38857 | 1 | — | 0570-back-pause.js |
| keptInner | 38859 | 1 | — | 0570-back-pause.js |
| nameOk | 38861 | 1 | — | 0570-back-pause.js |
| textOk | 38862 | 1 | — | 0570-back-pause.js |
| defVarOk | 38863 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38864 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38867 | 2 | — | 0570-back-pause.js |
| backupValue | 38870 | 57 | — | 0570-back-pause.js |
| backupCheck | 38930 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38979 | 4 | — | 0570-back-pause.js |
| utf8Size | 39004 | 10 | — | 0570-back-pause.js |
| megabytes | 39014 | 1 | — | 0570-back-pause.js |
| groupedInt | 39015 | 1 | — | 0570-back-pause.js |
| backupOver | 39017 | 35 | — | 0570-back-pause.js |
| backupData | 39053 | 24 | — | 0570-back-pause.js |
| backupExport | 39077 | 31 | — | 0570-back-pause.js |
| backupSaved | 39109 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39123 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39141 | 13 | — | 0570-back-pause.js |
| backupArrived | 39155 | 7 | — | 0570-back-pause.js |
| backupSheet | 39163 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39193 | 1 | — | 0570-back-pause.js |
| defineEach | 39195 | 13 | — | 0570-back-pause.js |
| backupApply | 39208 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39259 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39260 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39293 | 3 | — | 0580-boot.js |
| activeSkin | 39296 | 1 | — | 0580-boot.js |
| skinFace | 39298 | 6 | — | 0580-boot.js |
| openSettingAt | 39305 | 8 | — | 0580-boot.js |
| openThemes | 39314 | 5 | — | 0580-boot.js |
| closeSkinTip | 39324 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39325 | 21 | skinTip | 0580-boot.js |
| tellBars | 39349 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39359 | 7 | — | 0580-boot.js |
| addKeyHint | 39367 | 4 | — | 0580-boot.js |
| syncKeyHints | 39371 | 6 | — | 0580-boot.js |
| fitKeyHints | 39379 | 13 | — | 0580-boot.js |
| applyTheme | 39393 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39424 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39449 | 19 | — | 0580-boot.js |
| chooseLanguage | 39471 | 5 | — | 0580-boot.js |
| langAutoLabel | 39477 | 5 | — | 0580-boot.js |
| langAutoNote | 39482 | 1 | — | 0580-boot.js |
| setLanguage | 39483 | 27 | — | 0580-boot.js |
| laterScript | 39539 | 23 | — | 0580-boot.js |
| holdTaps | 39564 | 18 | — | 0580-boot.js |
| readKatex | 39583 | 19 | — | 0580-boot.js |
| wordsMoved | 39606 | 7 | — | 0580-boot.js |
| afterStart | 39613 | 1 | — | 0580-boot.js |
| boot | 39614 | 34 | — | 0580-boot.js |
| startEngine | 39650 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39652 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39699 | 7 | — | 0580-boot.js |
