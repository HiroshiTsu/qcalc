# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,631、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24973 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33177 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32172 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26393 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5910 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34100 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24717 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27848 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29975 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15043 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36969 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18425 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27063 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23802 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9897 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21108 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35251 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22795 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21880 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18648 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12421 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23594 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31765 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28277 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19212 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34946 | 146 | tools | 0480-tools-1.js |
| revShells | 17904 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18168 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5206 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15747 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12591 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1935 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2930 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1756 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11639 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1942 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2435 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28458 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9005 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2897 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28571 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32044 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1939 | 61 | 2 | keepLine, releaseKept |
| histSel | 1916 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1944 | 8 | 2 | liveCell, liveCellOff |
| page | 2226 | 8 | 2 | setPage, settingsChanged |
| sugData | 13783 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1918 | 5 | 2 | memAdd, memOp |
| backupTip | 39169 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1916 | 4 | 2 | closeNews, showNews |
| fromBand | 1945 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5832 | 4 | 2 | commit, commitWork |
| stopping | 5832 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39234 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1916 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1944 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2015 | 2 | 2 | autoFold, foldKeys |
| refitT | 905 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 991 | 1 | 2 | openSettings, saveSettings |
| livePending | 1943 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3713 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5832 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13104 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13783 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37863 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38477 | 1 | 2 | fileSaved, saveText |
| S | 954 | 81 | 1 | openSettings |
| NF | 1023 | 46 | 1 | applyNumFmt |
| commaMode | 1023 | 30 | 1 | applyNumFmt |
| engineReady | 3713 | 13 | 1 | tryEngine |
| ansNos | 1774 | 10 | 1 | setAnsNos |
| PRO | 1314 | 6 | 1 | proChanged |
| dualKeys | 2435 | 6 | 1 | applyDualKeys |
| keysFolded | 2479 | 6 | 1 | foldKeys |
| rpnKeys | 2390 | 5 | 1 | buildKeypad |
| histTouching | 1958 | 4 | 1 | histTouchEnd |
| digitsSeen | 29391 | 4 | 1 | digitsMark |
| histReveal | 1948 | 3 | 1 | revealHistLine |
| pinch | 2075 | 3 | 1 | bindPinch |
| engineName | 37375 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1943 | 2 | 1 | showPreview |
| progEl | 2607 | 2 | 1 | progBand |
| rpnEl | 2807 | 2 | 1 | rpnPaint |
| previewTimer | 3713 | 2 | 1 | exprChanged |
| busyTimer | 5832 | 2 | 1 | commitWork |
| flashTimer | 6203 | 2 | 1 | flashRecorded |
| iRad | 16158 | 2 | 1 | computeCurveSolid |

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
| textMax | 883 | 1 | — | 0040-settings.js |
| clampText | 884 | 1 | — | 0040-settings.js |
| textFactor | 885 | 1 | — | 0040-settings.js |
| textScale | 886 | 1 | — | 0040-settings.js |
| histScale | 887 | 1 | — | 0040-settings.js |
| wrapMode | 895 | 1 | — | 0040-settings.js |
| wrapChars | 896 | 1 | — | 0040-settings.js |
| applyWrap | 897 | 5 | — | 0040-settings.js |
| applyTextSize | 906 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 922 | 5 | refitT | 0040-settings.js |
| setTextFactor | 929 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1005 | 4 | — | 0050-number-format.js |
| localeFormat | 1012 | 11 | — | 0050-number-format.js |
| groupLike | 1030 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1045 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1087 | 14 | — | 0050-number-format.js |
| isDigit | 1101 | 1 | — | 0050-number-format.js |
| dotInComma | 1103 | 1 | — | 0050-number-format.js |
| ungroupDots | 1109 | 5 | — | 0050-number-format.js |
| unApart | 1117 | 1 | — | 0050-number-format.js |
| toInternal | 1118 | 12 | — | 0050-number-format.js |
| basedPoint | 1131 | 1 | — | 0050-number-format.js |
| toDisplay | 1136 | 1 | — | 0050-number-format.js |
| answerDisplay | 1138 | 1 | — | 0050-number-format.js |
| withSigns | 1139 | 7 | — | 0050-number-format.js |
| displayed | 1146 | 8 | — | 0050-number-format.js |
| mathSource | 1171 | 13 | — | 0050-number-format.js |
| commaMath | 1185 | 17 | — | 0050-number-format.js |
| decSign | 1203 | 1 | — | 0050-number-format.js |
| digitSpaces | 1215 | 27 | — | 0050-number-format.js |
| groupedRun | 1245 | 11 | — | 0050-number-format.js |
| barsProblem | 1259 | 5 | — | 0050-number-format.js |
| formatProblem | 1265 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1315 | 8 | — | 0060-pro.js |
| proOffered | 1323 | 1 | — | 0060-pro.js |
| hasPro | 1324 | 1 | — | 0060-pro.js |
| proGate | 1395 | 6 | — | 0060-pro.js |
| maxPrecision | 1401 | 1 | — | 0060-pro.js |
| try3dLeft | 1411 | 4 | — | 0060-pro.js |
| can3d | 1415 | 1 | — | 0060-pro.js |
| may3d | 1417 | 1 | — | 0060-pro.js |
| open3dOk | 1419 | 6 | — | 0060-pro.js |
| startTry3d | 1425 | 6 | — | 0060-pro.js |
| endTry3d | 1432 | 7 | — | 0060-pro.js |
| showTry3d | 1439 | 1 | — | 0060-pro.js |
| trycadLeft | 1444 | 1 | — | 0060-pro.js |
| trycadMark | 1448 | 1 | — | 0060-pro.js |
| trycadWasOn | 1449 | 1 | — | 0060-pro.js |
| cadOk | 1450 | 12 | — | 0060-pro.js |
| endTrycad | 1462 | 6 | — | 0060-pro.js |
| left3d | 1470 | 6 | — | 0060-pro.js |
| reviewApi | 1500 | 4 | — | 0060-pro.js |
| reviewRec | 1504 | 1 | — | 0060-pro.js |
| installTime | 1512 | 6 | — | 0060-pro.js |
| reviewWhy | 1519 | 22 | — | 0060-pro.js |
| reviewMoment | 1542 | 6 | — | 0060-pro.js |
| askReview | 1548 | 6 | — | 0060-pro.js |
| reviewNote | 1554 | 1 | — | 0060-pro.js |
| noteUse | 1560 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1565 | 9 | — | 0060-pro.js |
| reviewDone | 1575 | 7 | — | 0060-pro.js |
| decimalsOnly | 1589 | 1 | — | 0060-pro.js |
| withFraction | 1591 | 1 | — | 0060-pro.js |
| optsFor | 1592 | 4 | — | 0060-pro.js |
| addNotes | 1599 | 4 | — | 0060-pro.js |
| exactBeside | 1606 | 4 | — | 0060-pro.js |
| plainerForms | 1610 | 19 | — | 0060-pro.js |
| engineOpts | 1629 | 7 | — | 0060-pro.js |
| timeLimit | 1661 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1679 | 14 | — | 0070-history.js |
| histLineCheck | 1721 | 16 | — | 0070-history.js |
| validAnsNo | 1737 | 1 | — | 0070-history.js |
| histNoOf | 1755 | 1 | — | 0070-history.js |
| numberLines | 1758 | 6 | histNo | 0070-history.js |
| ansSkip | 1773 | 1 | — | 0070-history.js |
| setAnsNos | 1782 | 4 | ansNos | 0070-history.js |
| ansOf | 1788 | 13 | — | 0070-history.js |
| ansFollowHistory | 1803 | 9 | — | 0070-history.js |
| ansOfNow | 1813 | 7 | — | 0070-history.js |
| keepAsAns | 1822 | 15 | — | 0070-history.js |
| ansAgain | 1837 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1860 | 6 | — | 0070-history.js |
| ansNowAt | 1867 | 6 | — | 0070-history.js |
| toAsk | 1888 | 1 | — | 0070-history.js |
| askUses | 1889 | 16 | — | 0070-history.js |
| saveHistoryNow | 1906 | 1 | — | 0070-history.js |
| trimHistory | 1909 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1969 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1975 | 1 | — | 0080-elements-1.js |
| histUser | 1976 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1977 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2003 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2018 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2029 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2051 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2057 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2076 | 1 | — | 0080-elements-1.js |
| pinchApply | 2079 | 9 | — | 0080-elements-1.js |
| freezeLong | 2092 | 9 | — | 0080-elements-1.js |
| thawLong | 2101 | 1 | — | 0080-elements-1.js |
| bindPinch | 2102 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2212 | 1 | — | 0080-elements-1.js |
| makeKey | 2251 | 46 | — | 0080-elements-1.js |
| bindPress | 2300 | 25 | — | 0080-elements-1.js |
| openVarPop | 2328 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2340 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2346 | 1 | — | 0080-elements-1.js |
| symPage | 2350 | 23 | — | 0080-elements-1.js |
| symFields | 2374 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2391 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2437 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2460 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2461 | 12 | — | 0080-elements-1.js |
| foldKeys | 2480 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2496 | 35 | — | 0080-elements-1.js |
| setPage | 2531 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2544 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2557 | 9 | — | 0080-elements-1.js |
| progOn | 2577 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2578 | 4 | — | 0080-elements-1.js |
| progType | 2583 | 7 | — | 0080-elements-1.js |
| progInt | 2591 | 5 | — | 0080-elements-1.js |
| progParts | 2596 | 11 | — | 0080-elements-1.js |
| progBand | 2608 | 10 | progEl | 0080-elements-1.js |
| progSave | 2618 | 1 | — | 0080-elements-1.js |
| rpnClean | 2634 | 10 | — | 0080-elements-1.js |
| rpnItem | 2645 | 8 | — | 0080-elements-1.js |
| rpnLine | 2654 | 1 | — | 0080-elements-1.js |
| rpnFill | 2656 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2663 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2670 | 1 | — | 0080-elements-1.js |
| rpnSave | 2672 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2673 | 1 | — | 0080-elements-1.js |
| rpnKey | 2677 | 7 | — | 0080-elements-1.js |
| rpnArg | 2687 | 14 | — | 0080-elements-1.js |
| rpnWork | 2704 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2714 | 1 | — | 0080-elements-1.js |
| rpnTake | 2715 | 16 | — | 0080-elements-1.js |
| rpnOp | 2731 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2756 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2767 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2778 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2784 | 7 | — | 0080-elements-1.js |
| rpnShown | 2795 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2808 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2837 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2840 | 6 | — | 0080-elements-1.js |
| progRefresh | 2847 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2852 | 37 | — | 0080-elements-1.js |
| offerUndo | 2898 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2903 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2921 | 6 | — | 0080-elements-1.js |
| nfOpts | 2931 | 1 | — | 0080-elements-1.js |
| tgt | 2935 | 1 | — | 0080-elements-1.js |
| boxed | 2935 | 1 | — | 0080-elements-1.js |
| targetChanged | 2938 | 1 | — | 0080-elements-1.js |
| boxSelected | 2940 | 1 | — | 0080-elements-1.js |
| stepOver | 2942 | 1 | — | 0080-elements-1.js |
| insert | 2943 | 34 | — | 0080-elements-1.js |
| naturalKey | 2982 | 17 | — | 0080-elements-1.js |
| naturalMove | 3001 | 11 | — | 0080-elements-1.js |
| mlOn | 3020 | 1 | — | 0080-elements-1.js |
| mlSetup | 3031 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3062 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3064 | 1 | — | 0080-elements-1.js |
| mlFromField | 3068 | 22 | — | 0080-elements-1.js |
| mlPlain | 3090 | 5 | — | 0080-elements-1.js |
| mlChanged | 3097 | 9 | — | 0080-elements-1.js |
| mlText | 3106 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3107 | 2 | — | 0080-elements-1.js |
| mlWords | 3110 | 5 | — | 0080-elements-1.js |
| mlInsert | 3116 | 14 | — | 0080-elements-1.js |
| mlAction | 3131 | 8 | — | 0080-elements-1.js |
| action | 3139 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3229 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3348 | 14 | — | 0080-elements-1.js |
| autosize | 3362 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3384 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3391 | 15 | — | 0080-elements-1.js |
| revealX | 3406 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3429 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3464 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3465 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3501 | 1 | — | 0086-key-modes.js |
| kmParen | 3503 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3509 | 5 | — | 0086-key-modes.js |
| kmBuild | 3514 | 12 | — | 0086-key-modes.js |
| firstModes | 3527 | 5 | — | 0086-key-modes.js |
| kmTitle | 3540 | 1 | — | 0086-key-modes.js |
| kmChoose | 3541 | 5 | — | 0086-key-modes.js |
| kmSet | 3546 | 4 | — | 0086-key-modes.js |
| kmSync | 3551 | 23 | — | 0086-key-modes.js |
| kmLeave | 3575 | 1 | — | 0086-key-modes.js |
| focusExpr | 3576 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3590 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3610 | 9 | — | 0090-elements-2.js |
| givenExpr | 3626 | 52 | — | 0090-elements-2.js |
| stopped | 3679 | 1 | — | 0090-elements-2.js |
| partOnly | 3681 | 14 | — | 0090-elements-2.js |
| leftOver | 3696 | 4 | — | 0090-elements-2.js |
| normalizeField | 3703 | 7 | — | 0090-elements-2.js |
| draftNow | 3715 | 1 | — | 0090-elements-2.js |
| noteField | 3720 | 9 | — | 0090-elements-2.js |
| stepField | 3729 | 13 | — | 0090-elements-2.js |
| syncTyping | 3765 | 1 | — | 0090-elements-2.js |
| exprChanged | 3766 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3789 | 1 | — | 0090-elements-2.js |
| asRead | 3790 | 1 | — | 0090-elements-2.js |
| treeProblem | 3798 | 28 | — | 0090-elements-2.js |
| isOpen | 3827 | 1 | — | 0090-elements-2.js |
| updateMathView | 3831 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3864 | 9 | — | 0090-elements-2.js |
| mathMarks | 3876 | 9 | — | 0090-elements-2.js |
| naturalSource | 3891 | 8 | — | 0090-elements-2.js |
| revealAt | 3899 | 10 | — | 0090-elements-2.js |
| revealIn | 3910 | 5 | — | 0090-elements-2.js |
| inputNotes | 3961 | 72 | — | 0090-elements-2.js |
| withNotes | 4035 | 10 | — | 0090-elements-2.js |
| previewFor | 4047 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4072 | 9 | — | 0090-elements-2.js |
| previewRefs | 4084 | 9 | — | 0090-elements-2.js |
| stopPreview | 4095 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4096 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4135 | 17 | — | 0090-elements-2.js |
| resultOf | 4154 | 1 | — | 0090-elements-2.js |
| shownText | 4155 | 6 | — | 0090-elements-2.js |
| displayResult | 4161 | 7 | — | 0090-elements-2.js |
| typedAgain | 4172 | 5 | — | 0090-elements-2.js |
| copyResultText | 4177 | 5 | — | 0090-elements-2.js |
| latexOf | 4185 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4219 | 20 | — | 0090-elements-2.js |
| ungroupText | 4241 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4247 | 4 | — | 0090-elements-2.js |
| resultText | 4251 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4262 | 40 | — | 0090-elements-2.js |
| supText | 4315 | 1 | — | 0090-elements-2.js |
| topApprox | 4317 | 13 | — | 0090-elements-2.js |
| answerWords | 4333 | 6 | — | 0090-elements-2.js |
| resultLines | 4340 | 7 | — | 0090-elements-2.js |
| hasUnits | 4348 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4356 | 7 | — | 0090-elements-2.js |
| numberNodes | 4366 | 41 | — | 0090-elements-2.js |
| plainInto | 4408 | 14 | — | 0090-elements-2.js |
| groupText | 4428 | 14 | — | 0090-elements-2.js |
| mathWords | 4446 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4510 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4541 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4578 | 7 | — | 0090-elements-2.js |
| showResult | 4585 | 20 | — | 0090-elements-2.js |
| showReply | 4605 | 1 | — | 0090-elements-2.js |
| fitLines | 4608 | 34 | — | 0090-elements-2.js |
| isMathWord | 4645 | 1 | — | 0090-elements-2.js |
| mathResult | 4648 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4863 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4864 | 6 | — | 0090-elements-2.js |
| argName | 4950 | 8 | — | 0090-elements-2.js |
| argNames | 4958 | 1 | — | 0090-elements-2.js |
| kindText | 4959 | 7 | — | 0090-elements-2.js |
| localMessage | 4968 | 16 | — | 0090-elements-2.js |
| sayable | 4992 | 1 | — | 0090-elements-2.js |
| POLE | 4993 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4994 | 1 | — | 0090-elements-2.js |
| typedCall | 4996 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5000 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5011 | 1 | — | 0100-giac-1.js |
| casKind | 5015 | 4 | — | 0100-giac-1.js |
| lateReply | 5019 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5021 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5034 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5035 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5045 | 7 | — | 0100-giac-1.js |
| casHint | 5053 | 13 | — | 0100-giac-1.js |
| casLoad | 5069 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5073 | 9 | — | 0100-giac-1.js |
| casFailText | 5084 | 1 | — | 0100-giac-1.js |
| casPlain | 5091 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5092 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5097 | 6 | — | 0100-giac-1.js |
| casChecks | 5106 | 1 | — | 0100-giac-1.js |
| casSame | 5107 | 1 | — | 0100-giac-1.js |
| casClose | 5107 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5108 | 1 | — | 0100-giac-1.js |
| casCheck | 5108 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5115 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5145 | 21 | — | 0100-giac-1.js |
| casAngled | 5171 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5177 | 16 | — | 0100-giac-1.js |
| casSigned | 5196 | 9 | — | 0100-giac-1.js |
| casTry | 5206 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5354 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5377 | 65 | — | 0100-giac-1.js |
| whyNone | 5443 | 6 | — | 0100-giac-1.js |
| topArgs | 5450 | 10 | — | 0100-giac-1.js |
| orderNote | 5462 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5465 | 1 | — | 0100-giac-1.js |
| engineForm | 5466 | 1 | — | 0100-giac-1.js |
| exactAgain | 5477 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5488 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5526 | 15 | — | 0100-giac-1.js |
| quantityName | 5541 | 1 | — | 0100-giac-1.js |
| dimText | 5543 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5555 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5565 | 11 | — | 0100-giac-1.js |
| targetOf | 5577 | 19 | — | 0100-giac-1.js |
| dimSum | 5597 | 1 | — | 0100-giac-1.js |
| powersOf | 5598 | 1 | — | 0100-giac-1.js |
| sourceOf | 5600 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5619 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5620 | 1 | — | 0100-giac-1.js |
| otherKind | 5621 | 1 | — | 0100-giac-1.js |
| nearKind | 5624 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5682 | 25 | — | 0100-giac-1.js |
| showPreview | 5715 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5727 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5728 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5729 | 39 | — | 0100-giac-1.js |
| inchHint | 5771 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5785 | 1 | — | 0100-giac-1.js |
| symbolNote | 5788 | 21 | — | 0100-giac-1.js |
| inNote | 5810 | 4 | — | 0100-giac-1.js |
| inchNote | 5814 | 10 | — | 0100-giac-1.js |
| cutMessage | 5825 | 6 | — | 0100-giac-1.js |
| STARTING | 5832 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5847 | 1 | — | 0100-giac-1.js |
| fieldStep | 5848 | 1 | — | 0100-giac-1.js |
| later | 5849 | 1 | — | 0100-giac-1.js |
| waits | 5850 | 1 | — | 0100-giac-1.js |
| commit | 5871 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5890 | 5 | — | 0100-giac-1.js |
| unanswered | 5897 | 7 | — | 0100-giac-1.js |
| exactCame | 5907 | 3 | — | 0100-giac-1.js |
| commitWork | 5910 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6195 | 1 | — | 0100-giac-1.js |
| keptStale | 6196 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6200 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6204 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6215 | 11 | — | 0100-giac-1.js |
| keepLine | 6226 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6267 | 20 | — | 0100-giac-1.js |
| releaseKept | 6289 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6321 | 1 | — | 0100-giac-1.js |
| keptCut | 6328 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6379 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6404 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6437 | 16 | — | 0100-giac-1.js |
| definitionKept | 6455 | 23 | — | 0100-giac-1.js |
| definitionMade | 6478 | 11 | — | 0100-giac-1.js |
| setInput | 6489 | 12 | — | 0100-giac-1.js |
| hasAns | 6507 | 1 | — | 0110-giac-2.js |
| ansResolved | 6508 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6529 | 7 | — | 0110-giac-2.js |
| announce | 6561 | 7 | — | 0110-giac-2.js |
| formBoxes | 6594 | 1 | — | 0110-giac-2.js |
| cfRow | 6596 | 1 | — | 0110-giac-2.js |
| cfCol | 6597 | 1 | — | 0110-giac-2.js |
| cfOp | 6598 | 1 | — | 0110-giac-2.js |
| cfBig | 6599 | 1 | — | 0110-giac-2.js |
| cfT | 6600 | 1 | — | 0110-giac-2.js |
| cfLbl | 6601 | 1 | — | 0110-giac-2.js |
| textWidth | 6701 | 1 | — | 0110-giac-2.js |
| cfTeX | 6703 | 1 | — | 0110-giac-2.js |
| renderTeX | 6704 | 4 | — | 0110-giac-2.js |
| scanBox | 6712 | 11 | — | 0110-giac-2.js |
| boxText | 6724 | 5 | — | 0110-giac-2.js |
| asUnknown | 6732 | 5 | — | 0110-giac-2.js |
| formUnknown | 6740 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6742 | 9 | — | 0110-giac-2.js |
| formVar | 6752 | 5 | — | 0110-giac-2.js |
| formValue | 6757 | 10 | — | 0110-giac-2.js |
| eqNames | 6768 | 4 | — | 0110-giac-2.js |
| countEq | 6772 | 1 | — | 0110-giac-2.js |
| formProblems | 6774 | 36 | — | 0110-giac-2.js |
| formMissing | 6811 | 9 | — | 0110-giac-2.js |
| openForm | 6821 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6944 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7006 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7030 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7080 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7084 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7119 | 7 | — | 0110-giac-2.js |
| showCellPos | 7126 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7131 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7160 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7170 | 1 | — | 0110-giac-2.js |
| buildEquations | 7171 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7205 | 2 | — | 0110-giac-2.js |
| removeEquation | 7207 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7218 | 6 | — | 0110-giac-2.js |
| eqSide | 7225 | 5 | — | 0110-giac-2.js |
| solveExpr | 7230 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7244 | 4 | — | 0110-giac-2.js |
| closeForm | 7248 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7260 | 4 | — | 0110-giac-2.js |
| focusBox | 7267 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7276 | 11 | — | 0110-giac-2.js |
| formEnter | 7290 | 17 | — | 0110-giac-2.js |
| formChanged | 7307 | 68 | — | 0110-giac-2.js |
| revealResult | 7379 | 14 | — | 0110-giac-2.js |
| formInsert | 7394 | 17 | — | 0110-giac-2.js |
| formCalculate | 7411 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7444 | 8 | — | 0110-giac-2.js |
| formRestore | 7452 | 8 | — | 0110-giac-2.js |
| formRemember | 7461 | 19 | — | 0110-giac-2.js |
| keepDraft | 7483 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7488 | 5 | — | 0110-giac-2.js |
| formStep | 7494 | 14 | — | 0110-giac-2.js |
| formClear | 7508 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7519 | 23 | — | 0110-giac-2.js |
| matrixCells | 7543 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7553 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7566 | 8 | — | 0110-giac-2.js |
| tableIn | 7583 | 18 | — | 0110-giac-2.js |
| splitRow | 7601 | 1 | — | 0110-giac-2.js |
| pasteValue | 7617 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7625 | 10 | — | 0110-giac-2.js |
| pastedValues | 7636 | 7 | — | 0110-giac-2.js |
| pastedCells | 7644 | 8 | — | 0110-giac-2.js |
| pasteText | 7654 | 6 | — | 0110-giac-2.js |
| clipApi | 7663 | 1 | — | 0110-giac-2.js |
| clipShow | 7666 | 4 | — | 0110-giac-2.js |
| clipLook | 7670 | 8 | — | 0110-giac-2.js |
| clipPaste | 7678 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7691 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7760 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7769 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7798 | 27 | — | 0110-giac-2.js |
| parseBlock | 7826 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7840 | 21 | — | 0110-giac-2.js |
| formPaste | 7861 | 28 | — | 0110-giac-2.js |
| splitTop | 7891 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7902 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7945 | 9 | — | 0110-giac-2.js |
| hasX | 7960 | 1 | — | 0110-giac-2.js |
| r6 | 7961 | 1 | — | 0110-giac-2.js |
| eqVars | 7962 | 4 | — | 0110-giac-2.js |
| formGraphable | 7966 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7986 | 12 | — | 0110-giac-2.js |
| around | 7998 | 1 | — | 0110-giac-2.js |
| pairText | 8000 | 1 | — | 0110-giac-2.js |
| formGraph | 8001 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8085 | 11 | — | 0120-giac-3.js |
| plotSystem | 8097 | 15 | — | 0120-giac-3.js |
| matrixRows | 8123 | 15 | — | 0120-giac-3.js |
| graphRoute | 8138 | 39 | — | 0120-giac-3.js |
| graphOf | 8177 | 23 | — | 0120-giac-3.js |
| graphLabel | 8201 | 2 | — | 0120-giac-3.js |
| plottable | 8208 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8217 | 1 | — | 0120-giac-3.js |
| beforeClose | 8219 | 4 | — | 0120-giac-3.js |
| selectBox | 8225 | 17 | — | 0120-giac-3.js |
| firstPart | 8244 | 1 | — | 0120-giac-3.js |
| referenceParts | 8258 | 1 | — | 0120-giac-3.js |
| referenceText | 8259 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8260 | 1 | — | 0120-giac-3.js |
| lineRefs | 8262 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8263 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8290 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8312 | 1 | — | 0120-giac-3.js |
| asValue | 8315 | 1 | — | 0120-giac-3.js |
| refsPut | 8317 | 23 | — | 0120-giac-3.js |
| putAns | 8346 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8357 | 1 | — | 0120-giac-3.js |
| isOwnName | 8368 | 1 | — | 0120-giac-3.js |
| ansApart | 8369 | 1 | — | 0120-giac-3.js |
| ansFixed | 8370 | 12 | — | 0120-giac-3.js |
| ansNot | 8382 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8396 | 1 | — | 0120-giac-3.js |
| hasConstant | 8429 | 4 | — | 0120-giac-3.js |
| rowValue | 8434 | 9 | — | 0120-giac-3.js |
| wrapValue | 8448 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8451 | 7 | — | 0120-giac-3.js |
| roundHowText | 8459 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8465 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8471 | 1 | — | 0120-giac-3.js |
| sureZeros | 8476 | 6 | — | 0120-giac-3.js |
| endsOf | 8483 | 4 | — | 0120-giac-3.js |
| farFrom | 8488 | 8 | — | 0120-giac-3.js |
| halfUlp | 8497 | 1 | — | 0120-giac-3.js |
| keptValue | 8505 | 11 | — | 0120-giac-3.js |
| applyUnc | 8518 | 1 | — | 0120-giac-3.js |
| settlePM | 8523 | 1 | — | 0120-giac-3.js |
| settleUnc | 8528 | 24 | — | 0120-giac-3.js |
| pmRight | 8569 | 1 | — | 0120-giac-3.js |
| lossKind | 8570 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8585 | 1 | — | 0120-giac-3.js |
| lossFound | 8589 | 18 | — | 0120-giac-3.js |
| settleLoss | 8609 | 35 | — | 0120-giac-3.js |
| lossPreview | 8646 | 6 | — | 0120-giac-3.js |
| decParts | 8654 | 1 | — | 0120-giac-3.js |
| sigDigits | 8656 | 1 | — | 0120-giac-3.js |
| roundSig | 8658 | 1 | — | 0120-giac-3.js |
| decAgree | 8660 | 1 | — | 0120-giac-3.js |
| curPrecision | 8662 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8666 | 1 | — | 0120-giac-3.js |
| ansBack | 8682 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8700 | 1 | — | 0120-giac-3.js |
| bigGet | 8706 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8709 | 1 | — | 0120-giac-3.js |
| bigTried | 8710 | 1 | — | 0120-giac-3.js |
| hpGet | 8711 | 1 | — | 0120-giac-3.js |
| selUnc | 8715 | 5 | — | 0120-giac-3.js |
| lineUsable | 8721 | 1 | — | 0120-giac-3.js |
| refApprox | 8723 | 7 | — | 0120-giac-3.js |
| refineRefs | 8734 | 36 | — | 0120-giac-3.js |
| askExact | 8780 | 8 | — | 0120-giac-3.js |
| askValue | 8788 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8804 | 23 | — | 0120-giac-3.js |
| knowSure | 8829 | 26 | — | 0120-giac-3.js |
| sureRefs | 8856 | 6 | — | 0120-giac-3.js |
| lineAgain | 8867 | 1 | — | 0120-giac-3.js |
| ungrouped | 8868 | 1 | — | 0120-giac-3.js |
| bigExact | 8869 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8910 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8922 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8928 | 4 | — | 0120-giac-3.js |
| insertResult | 8933 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8972 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8981 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8983 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8989 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8990 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8998 | 1 | — | 0120-giac-3.js |
| renderHistory | 9006 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9045 | 6 | — | 0120-giac-3.js |
| drawOlder | 9051 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9069 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9073 | 12 | — | 0120-giac-3.js |
| historyItem | 9086 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9149 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9175 | 16 | — | 0120-giac-3.js |
| oneItems | 9198 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9199 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9200 | 11 | — | 0120-giac-3.js |
| oneLines | 9211 | 14 | — | 0120-giac-3.js |
| edgeFade | 9227 | 6 | — | 0120-giac-3.js |
| fadeSel | 9237 | 1 | — | 0120-giac-3.js |
| fadesIn | 9238 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9251 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9264 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9295 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9347 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9348 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9356 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9391 | 1 | — | 0120-giac-3.js |
| historyMenu | 9392 | 93 | — | 0120-giac-3.js |
| functionOfX | 9487 | 8 | — | 0120-giac-3.js |
| outerParens | 9496 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9511 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9570 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9580 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9592 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9607 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9612 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9625 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9627 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9640 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9643 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9664 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9670 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9671 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9678 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9708 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9709 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9713 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9731 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9849 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9897 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10088 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10150 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10185 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10206 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11320 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11334 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11337 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11343 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11344 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11361 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11365 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11366 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11378 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11388 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11450 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11490 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11623 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11665 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11672 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11673 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11685 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11686 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11687 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11688 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11694 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11720 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11734 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11741 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11757 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11826 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11868 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11877 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11886 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11895 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11905 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11921 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11929 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11935 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11951 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11956 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11968 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11969 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11971 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11974 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11980 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11993 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11994 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11996 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12003 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12024 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12035 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12046 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12067 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12077 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12087 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12094 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12102 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12103 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12152 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12156 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12166 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12215 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12233 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12234 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12235 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12236 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12239 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12244 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12251 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12254 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12267 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12269 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12280 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12288 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12316 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12318 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12332 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12348 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12382 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12396 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12403 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12404 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12416 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12421 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12583 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12593 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12611 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12620 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12641 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12647 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12668 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12674 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12684 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12699 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12732 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12737 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12776 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12806 | 4 | — | 0150-a-line-of-the.js |
| layers | 12810 | 17 | — | 0150-a-line-of-the.js |
| panel | 12829 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12874 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12949 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12980 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12997 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13048 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13078 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13105 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13110 | 14 | — | 0160-examples.js |
| runStarter | 13124 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13134 | 1 | — | 0160-examples.js |
| useExample | 13276 | 4 | — | 0160-examples.js |
| openExamples | 13280 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13316 | 8 | — | 0170-catalogs.js |
| readCatalog | 13331 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13397 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13405 | 7 | — | 0170-catalogs.js |
| catName | 13453 | 1 | — | 0170-catalogs.js |
| openCatalog | 13623 | 67 | — | 0170-catalogs.js |
| localName | 13695 | 8 | — | 0170-catalogs.js |
| catalogRow | 13703 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13743 | 6 | — | 0170-catalogs.js |
| argSep | 13751 | 1 | — | 0170-catalogs.js |
| syntaxText | 13752 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13763 | 4 | — | 0170-catalogs.js |
| useItem | 13767 | 5 | — | 0170-catalogs.js |
| unitText | 13810 | 5 | — | 0170-catalogs.js |
| loadSugData | 13815 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13822 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13850 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13866 | 15 | — | 0170-catalogs.js |
| unitsIn | 13883 | 14 | — | 0170-catalogs.js |
| unitNote | 13897 | 1 | — | 0170-catalogs.js |
| conversionChips | 13937 | 13 | — | 0170-catalogs.js |
| nameChips | 13952 | 40 | — | 0170-catalogs.js |
| unitCategory | 13993 | 4 | — | 0170-catalogs.js |
| showSuggest | 13997 | 11 | — | 0170-catalogs.js |
| applySuggest | 14009 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14036 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14078 | 62 | — | 0170-catalogs.js |
| argContext | 14146 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14164 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14201 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14233 | 1 | — | 0180-plot.js |
| topParts | 14235 | 12 | — | 0180-plot.js |
| topEquals | 14248 | 9 | — | 0180-plot.js |
| polarText | 14258 | 1 | — | 0180-plot.js |
| lineItems | 14260 | 28 | — | 0180-plot.js |
| equal2dKey | 14292 | 1 | — | 0180-plot.js |
| equal2dFor | 14293 | 9 | — | 0180-plot.js |
| plotItems | 14302 | 7 | — | 0180-plot.js |
| itemDefines | 14312 | 1 | — | 0180-plot.js |
| boxKind | 14327 | 1 | — | 0180-plot.js |
| tRange | 14329 | 1 | — | 0180-plot.js |
| sampleCurve | 14331 | 28 | — | 0180-plot.js |
| marchCells | 14361 | 48 | — | 0180-plot.js |
| gridAxis | 14409 | 1 | — | 0180-plot.js |
| computeImplicit | 14411 | 50 | — | 0180-plot.js |
| implicitWindow | 14462 | 8 | — | 0180-plot.js |
| shownExpr | 14473 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14485 | 1 | — | 0190-sliders.js |
| fkLetters | 14488 | 4 | — | 0190-sliders.js |
| sliderLetters | 14492 | 10 | — | 0190-sliders.js |
| withSliders | 14503 | 4 | — | 0190-sliders.js |
| sliderOf | 14510 | 9 | — | 0190-sliders.js |
| sliderSet | 14519 | 5 | — | 0190-sliders.js |
| sliderValues | 14524 | 5 | — | 0190-sliders.js |
| sliderShown | 14529 | 1 | — | 0190-sliders.js |
| sliderBox | 14532 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14660 | 22 | — | 0190-sliders.js |
| sliderGif | 14684 | 39 | — | 0190-sliders.js |
| frameWithBand | 14724 | 12 | — | 0190-sliders.js |
| closedCurve | 14738 | 6 | — | 0190-sliders.js |
| selfCrossings | 14750 | 35 | — | 0190-sliders.js |
| crossesItself | 14785 | 40 | — | 0190-sliders.js |
| polarCover | 14834 | 42 | — | 0190-sliders.js |
| overlapShare | 14876 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14916 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14947 | 1 | — | 0190-sliders.js |
| curveValue | 14948 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14969 | 23 | — | 0190-sliders.js |
| computeCurves | 14992 | 12 | — | 0190-sliders.js |
| curvesBox | 15005 | 8 | — | 0190-sliders.js |
| drawCurves | 15013 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15033 | 10 | — | 0190-sliders.js |
| openPlot | 15043 | 213 | — | 0190-sliders.js |
| openPlotWith | 15264 | 30 | — | 0190-sliders.js |
| askEngine | 15299 | 4 | — | 0190-sliders.js |
| askNumber | 15308 | 4 | — | 0190-sliders.js |
| askText | 15314 | 1 | — | 0190-sliders.js |
| withoutC | 15318 | 8 | — | 0190-sliders.js |
| applyPending | 15327 | 45 | — | 0190-sliders.js |
| compute | 15372 | 98 | — | 0190-sliders.js |
| autoView | 15470 | 50 | — | 0190-sliders.js |
| ctlRoom | 15521 | 4 | — | 0190-sliders.js |
| withoutRoom | 15526 | 5 | — | 0190-sliders.js |
| gifRoom | 15532 | 5 | — | 0190-sliders.js |
| niceStep | 15537 | 6 | — | 0190-sliders.js |
| fmt | 15544 | 7 | — | 0190-sliders.js |
| gridValues | 15553 | 8 | — | 0190-sliders.js |
| viewOk | 15562 | 4 | — | 0190-sliders.js |
| draw | 15566 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15677 | 27 | — | 0190-sliders.js |
| shortValue | 15706 | 10 | — | 0190-sliders.js |
| zoom | 15716 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15747 | 134 | — | 0190-sliders.js |
| showPoint | 15881 | 22 | — | 0190-sliders.js |
| setItems | 15904 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15936 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15984 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15985 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15990 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16006 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16010 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16011 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16026 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16055 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16069 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16094 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16156 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16168 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16180 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16194 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16200 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16209 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16235 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16253 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16277 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16289 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16298 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16301 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16303 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16311 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16331 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16354 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16362 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16364 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16378 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16404 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16406 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16412 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16436 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16456 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16479 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16485 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16492 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16514 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16545 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16551 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16561 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16593 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16613 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16615 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16625 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16643 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16651 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16658 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16675 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16687 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16700 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16702 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16707 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16713 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16714 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16716 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16717 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16724 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16734 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16742 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16794 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16815 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16820 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16828 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16843 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16875 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16944 | 65 | — | 0230-area.js |
| syncAreaBox | 17010 | 8 | — | 0230-area.js |
| setAreaOpen | 17020 | 11 | — | 0230-area.js |
| revToggled | 17033 | 11 | — | 0230-area.js |
| revFailed | 17052 | 6 | — | 0230-area.js |
| revLit | 17058 | 1 | — | 0230-area.js |
| revTo3d | 17059 | 25 | — | 0230-area.js |
| revHint | 17086 | 13 | — | 0230-area.js |
| revReady | 17101 | 7 | — | 0230-area.js |
| buildShapes | 17112 | 27 | — | 0230-area.js |
| buildShapes2d | 17139 | 1 | — | 0230-area.js |
| drawShape2d | 17142 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17154 | 23 | — | 0230-area.js |
| areaG | 17177 | 1 | — | 0230-area.js |
| areaTyped | 17181 | 1 | — | 0230-area.js |
| areaPairChanged | 17182 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17254 | 16 | — | 0230-area.js |
| findCrossings | 17274 | 44 | — | 0230-area.js |
| crossingsOver | 17321 | 12 | — | 0230-area.js |
| short | 17334 | 1 | — | 0230-area.js |
| splitRoots | 17336 | 8 | — | 0230-area.js |
| computeArea | 17347 | 12 | — | 0230-area.js |
| areaNotDrawn | 17360 | 10 | — | 0230-area.js |
| areaKey | 17371 | 4 | — | 0230-area.js |
| showAreaMode | 17375 | 7 | — | 0230-area.js |
| setAreaMode | 17382 | 11 | — | 0230-area.js |
| revealArea | 17394 | 9 | — | 0230-area.js |
| computeAreaOnly | 17404 | 95 | — | 0230-area.js |
| seriesY | 17501 | 11 | — | 0230-area.js |
| drawArea | 17512 | 88 | — | 0230-area.js |
| fmtK | 17601 | 5 | — | 0230-area.js |
| revState | 17607 | 4 | — | 0230-area.js |
| revUndoable | 17611 | 12 | — | 0230-area.js |
| revRestore | 17623 | 7 | — | 0230-area.js |
| revOpen | 17631 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17650 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17651 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17653 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17658 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17670 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17673 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17686 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17701 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17750 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17757 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17764 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17775 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17798 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17819 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17833 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17843 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17847 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17902 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17904 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18050 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18077 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18168 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18314 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18346 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18359 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18375 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18376 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18378 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18390 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18403 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18410 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18414 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18425 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18631 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18648 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18814 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18832 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18835 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18859 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18879 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18886 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18911 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18924 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18990 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19103 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19138 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19151 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19181 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19203 | 1 | — | 0260-volume.js |
| shapeTo3d | 19205 | 7 | — | 0260-volume.js |
| buildVolume3d | 19212 | 146 | — | 0260-volume.js |
| volumeAuto | 19360 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19372 | 7 | — | 0260-volume.js |
| drawSphere | 19381 | 26 | — | 0260-volume.js |
| clearVolume | 19408 | 8 | — | 0260-volume.js |
| setVolumeShade | 19418 | 15 | — | 0260-volume.js |
| solidNow | 19441 | 7 | — | 0260-volume.js |
| showSolidValues | 19448 | 17 | — | 0260-volume.js |
| solidRefresh | 19466 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19471 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19478 | 30 | — | 0260-volume.js |
| volumeSetup | 19509 | 10 | — | 0260-volume.js |
| realRegion | 19529 | 10 | — | 0260-volume.js |
| findRealRegion | 19539 | 58 | — | 0260-volume.js |
| signChanges | 19598 | 9 | — | 0260-volume.js |
| polar | 19607 | 1 | — | 0260-volume.js |
| regionExpr | 19610 | 6 | — | 0260-volume.js |
| regionNumeric | 19618 | 10 | — | 0260-volume.js |
| regionDigits | 19629 | 1 | — | 0260-volume.js |
| regionExact | 19635 | 1 | — | 0260-volume.js |
| regionIntegral | 19638 | 8 | — | 0260-volume.js |
| aboutValue | 19647 | 1 | — | 0260-volume.js |
| computeVolume | 19650 | 32 | — | 0260-volume.js |
| encOffer | 19685 | 9 | — | 0260-volume.js |
| computeSurface | 19696 | 71 | — | 0260-volume.js |
| encD | 19790 | 1 | — | 0260-volume.js |
| encGrid | 19792 | 5 | — | 0260-volume.js |
| encParts | 19798 | 22 | — | 0260-volume.js |
| encEdge | 19822 | 14 | — | 0260-volume.js |
| nearSimples | 19837 | 12 | — | 0260-volume.js |
| nearSimple | 19849 | 1 | — | 0260-volume.js |
| shiftSq | 19851 | 1 | — | 0260-volume.js |
| encValues | 19853 | 1 | — | 0260-volume.js |
| encRound | 19855 | 39 | — | 0260-volume.js |
| encRect | 19896 | 33 | — | 0260-volume.js |
| encSum | 19931 | 28 | — | 0260-volume.js |
| encNumeric | 19961 | 6 | — | 0260-volume.js |
| encText | 19968 | 12 | — | 0260-volume.js |
| encExpr | 19982 | 13 | — | 0260-volume.js |
| encIntegral | 19997 | 20 | — | 0260-volume.js |
| encRegion | 20020 | 34 | — | 0260-volume.js |
| computeEnclosed | 20055 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20145 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20146 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20159 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20171 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20192 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20194 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20294 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20367 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20384 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20384 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20386 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20394 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20409 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20417 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20423 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20458 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20468 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20480 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20564 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20570 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20579 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20660 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20669 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20694 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20725 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20791 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20811 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20824 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20835 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20836 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20842 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20900 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20901 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20901 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20902 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20903 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20904 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20905 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20942 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20956 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20957 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20963 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20987 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20996 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21031 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21038 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21041 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21048 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21066 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21073 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21101 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21107 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21108 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21298 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21311 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21361 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21369 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21385 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21419 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21437 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21438 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21445 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21451 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21463 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21468 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21483 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21502 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21523 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21573 | 10 | — | 0290-3d-plot-1.js |
| labText | 21584 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21587 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21588 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21599 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21614 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21619 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21638 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21653 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21682 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21684 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21686 | 1 | — | 0290-3d-plot-1.js |
| digits | 21688 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21698 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21702 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21709 | 29 | — | 0290-3d-plot-1.js |
| digText | 21739 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21748 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21750 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21752 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21756 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21768 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21848 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21857 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21873 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21880 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22053 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22080 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22109 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22130 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22142 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22155 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22168 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22226 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22229 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22258 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22336 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22367 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22408 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22453 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22460 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22466 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22475 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22480 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22486 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22487 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22488 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22492 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22493 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22494 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22502 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22554 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22578 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22635 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22665 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22698 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22722 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22729 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22788 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22795 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23006 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23025 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23068 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23071 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23072 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23074 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23078 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23084 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23199 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23248 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23268 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23403 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23416 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23473 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23594 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23759 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23802 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24003 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24024 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24026 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24037 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24056 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24087 | 1 | — | 0310-3d-plot-3.js |
| pp | 24089 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24092 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24099 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24109 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24116 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24154 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24194 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24202 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24209 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24239 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24241 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24248 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24265 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24279 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24354 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24469 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24539 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24568 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24621 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24646 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24705 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24717 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24969 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24973 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25760 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25773 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25794 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25825 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26045 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26046 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26048 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26057 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26058 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26060 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26063 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26064 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26070 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26081 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26082 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26095 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26128 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26142 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26162 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26185 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26209 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26229 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26246 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26251 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26257 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26271 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26272 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26289 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26315 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26329 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26353 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26366 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26393 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26937 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26943 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26947 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26948 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26949 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26955 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26974 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27032 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27036 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27042 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27050 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27063 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27268 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27325 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27328 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27331 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27332 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27333 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27359 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27366 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27378 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27387 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27407 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27430 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27436 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27440 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27459 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27497 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27541 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27575 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27577 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27578 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27584 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27586 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27598 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27611 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27623 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27634 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27653 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27666 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27688 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27695 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27707 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27712 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27757 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27785 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27800 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27848 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28096 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28121 | 14 | — | 0380-user-definitions.js |
| noteNames | 28136 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28155 | 8 | — | 0380-user-definitions.js |
| noArgument | 28164 | 1 | — | 0380-user-definitions.js |
| savedForm | 28166 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28171 | 30 | — | 0380-user-definitions.js |
| renameDef | 28205 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28216 | 5 | — | 0380-user-definitions.js |
| defsNow | 28254 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28260 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28276 | 1 | — | 0380-user-definitions.js |
| openDefs | 28277 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28432 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28440 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28459 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28487 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28497 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28498 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28507 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28518 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28528 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28572 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28593 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28605 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28618 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28631 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28632 | 28 | — | 0400-history-search-selection.js |
| selKey | 28665 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28666 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28690 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28715 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28723 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28752 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28759 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28773 | 15 | — | 0400-history-search-selection.js |
| selMore | 28788 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28861 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28866 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28878 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28879 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28895 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28904 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28934 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28948 | 7 | — | 0410-memory-keys.js |
| showMemory | 28955 | 12 | — | 0410-memory-keys.js |
| memOp | 28973 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28993 | 1 | — | 0410-memory-keys.js |
| memRecall | 29002 | 3 | — | 0410-memory-keys.js |
| memAdd | 29007 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29077 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29092 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29109 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29114 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29131 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29141 | 5 | — | 0420-what-is-new.js |
| CARDS | 29148 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29156 | 5 | — | 0420-what-is-new.js |
| closeNews | 29163 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29164 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29208 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29231 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29232 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29235 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29246 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29248 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29276 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29282 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29290 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29295 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29304 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29354 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29356 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29372 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29382 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29392 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29400 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29402 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29423 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29445 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29463 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29472 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29489 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29492 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29498 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29507 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29517 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29528 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29553 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29557 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29564 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29585 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29586 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29600 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29606 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29612 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29627 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29731 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29738 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29766 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29772 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29781 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29788 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29795 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29801 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29806 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29811 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29812 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29813 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29822 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29827 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29838 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29845 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29869 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29872 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29889 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29920 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29930 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29935 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29938 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29941 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29945 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29956 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29975 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30197 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30214 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30216 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30224 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30228 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30235 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30244 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30251 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30258 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30281 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30282 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30286 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30298 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30312 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30374 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30407 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30494 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30507 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30544 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30546 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30548 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30551 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30558 | 1 | — | 0440-everyday-calculations.js |
| grown | 30561 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30563 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30642 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30644 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30683 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30690 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30692 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30699 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30712 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30714 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30731 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30736 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30795 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30805 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30815 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30913 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30987 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31036 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31113 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31157 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31167 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31227 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31234 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31236 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31256 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31257 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31258 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31260 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31263 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31264 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31310 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31325 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31329 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31335 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31341 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31388 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31404 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31406 | 5 | — | 0460-statistics-1.js |
| statNum | 31412 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31427 | 5 | — | 0460-statistics-1.js |
| statVal | 31436 | 4 | — | 0460-statistics-1.js |
| statPlain | 31448 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31459 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31471 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31483 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31496 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31503 | 4 | — | 0460-statistics-1.js |
| statMedian | 31513 | 1 | — | 0460-statistics-1.js |
| statSum | 31517 | 5 | — | 0460-statistics-1.js |
| statOne | 31523 | 17 | — | 0460-statistics-1.js |
| allSame | 31543 | 1 | — | 0460-statistics-1.js |
| statLine | 31546 | 17 | — | 0460-statistics-1.js |
| statR2 | 31565 | 10 | — | 0460-statistics-1.js |
| statModels | 31576 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31693 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31707 | 1 | — | 0460-statistics-1.js |
| notePut | 31708 | 1 | — | 0460-statistics-1.js |
| noteSum | 31709 | 1 | — | 0460-statistics-1.js |
| cellPut | 31712 | 1 | — | 0460-statistics-1.js |
| cellSum | 31713 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31714 | 21 | — | 0460-statistics-1.js |
| slipKey | 31763 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31765 | 155 | — | 0460-statistics-1.js |
| importDecode | 31937 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31955 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31976 | 7 | — | 0460-statistics-1.js |
| importParse | 31984 | 33 | — | 0460-statistics-1.js |
| importFailText | 32017 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32031 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32046 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32122 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32146 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32152 | 2 | — | 0460-statistics-1.js |
| noteWord | 32156 | 1 | — | 0460-statistics-1.js |
| noteUses | 32158 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32172 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32885 | 9 | — | 0470-statistics-2.js |
| DISTS | 32895 | 7 | — | 0470-statistics-2.js |
| distCheck | 32904 | 7 | — | 0470-statistics-2.js |
| distPdf | 32912 | 14 | — | 0470-statistics-2.js |
| distMoments | 32947 | 7 | — | 0470-statistics-2.js |
| distRange | 32954 | 8 | — | 0470-statistics-2.js |
| distExpr | 32968 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32983 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33003 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33046 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33074 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33090 | 8 | — | 0470-statistics-2.js |
| tickNum | 33098 | 1 | — | 0470-statistics-2.js |
| binStep | 33102 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33113 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33115 | 1 | — | 0470-statistics-2.js |
| statsNow | 33121 | 1 | — | 0470-statistics-2.js |
| statsWith | 33128 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33140 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33163 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33177 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33931 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33937 | 5 | — | 0470-statistics-2.js |
| unitKind | 33955 | 1 | — | 0470-statistics-2.js |
| convUnits | 33958 | 1 | — | 0470-statistics-2.js |
| unitShort | 33960 | 1 | — | 0470-statistics-2.js |
| unitName | 33962 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33964 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33965 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33967 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33969 | 4 | — | 0470-statistics-2.js |
| plainText | 33979 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33981 | 6 | — | 0470-statistics-2.js |
| currencySign | 33988 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33995 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34001 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34003 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34006 | 1 | — | 0470-statistics-2.js |
| unitParts | 34008 | 13 | — | 0470-statistics-2.js |
| unitWords | 34022 | 1 | — | 0470-statistics-2.js |
| unitFind | 34024 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34046 | 33 | — | 0470-statistics-2.js |
| openConverter | 34081 | 5 | — | 0470-statistics-2.js |
| convertPane | 34093 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34100 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34562 | 6 | — | 0480-tools-1.js |
| toolTexts | 34573 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34586 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34595 | 4 | — | 0480-tools-1.js |
| toolMoment | 34604 | 1 | — | 0480-tools-1.js |
| toolCopy | 34605 | 1 | — | 0480-tools-1.js |
| toolKeep | 34606 | 1 | — | 0480-tools-1.js |
| toolMemo | 34608 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34609 | 1 | — | 0480-tools-1.js |
| itApi | 34610 | 8 | — | 0480-tools-1.js |
| loadCAD | 34619 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34625 | 4 | — | 0480-tools-1.js |
| cadApi | 34629 | 12 | — | 0480-tools-1.js |
| openCAD | 34641 | 4 | — | 0480-tools-1.js |
| pickCad | 34647 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34672 | 8 | — | 0480-tools-1.js |
| cadArrived | 34680 | 26 | — | 0480-tools-1.js |
| loadAR | 34707 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34710 | 4 | — | 0480-tools-1.js |
| arApi | 34716 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34723 | 3 | — | 0480-tools-1.js |
| loadTech | 34729 | 4 | — | 0480-tools-1.js |
| jsonOf | 34733 | 1 | — | 0480-tools-1.js |
| techApi | 34734 | 23 | — | 0480-tools-1.js |
| openTech | 34757 | 3 | — | 0480-tools-1.js |
| openToolLine | 34761 | 1 | — | 0480-tools-1.js |
| itKindOf | 34766 | 17 | — | 0480-tools-1.js |
| itWork | 34783 | 4 | — | 0480-tools-1.js |
| itPreview | 34788 | 8 | — | 0480-tools-1.js |
| itCommit | 34797 | 13 | — | 0480-tools-1.js |
| updateItBand | 34813 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34829 | 3 | — | 0480-tools-1.js |
| useTool | 34832 | 12 | — | 0480-tools-1.js |
| toolRow | 34844 | 5 | — | 0480-tools-1.js |
| openTools | 34850 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34918 | 2 | — | 0480-tools-1.js |
| PV | 34921 | 23 | — | 0480-tools-1.js |
| PHYS | 34946 | 146 | — | 0480-tools-1.js |
| typedSig | 35094 | 8 | — | 0480-tools-1.js |
| sigRound | 35106 | 17 | — | 0480-tools-1.js |
| unitShow | 35124 | 1 | — | 0480-tools-1.js |
| supNum | 35125 | 1 | — | 0480-tools-1.js |
| unitDim | 35128 | 8 | — | 0480-tools-1.js |
| closedExpr | 35139 | 1 | — | 0480-tools-1.js |
| physValue | 35140 | 16 | — | 0480-tools-1.js |
| physParse | 35157 | 6 | — | 0480-tools-1.js |
| physAsk | 35176 | 1 | — | 0480-tools-1.js |
| physGate | 35178 | 21 | — | 0480-tools-1.js |
| physSolve | 35199 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35251 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35448 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35449 | 1 | — | 0480-tools-1.js |
| prRng | 35452 | 5 | — | 0480-tools-1.js |
| prGcd | 35457 | 1 | — | 0480-tools-1.js |
| prQ | 35458 | 1 | — | 0480-tools-1.js |
| prQtext | 35459 | 1 | — | 0480-tools-1.js |
| prPoly | 35462 | 9 | — | 0480-tools-1.js |
| prMake | 35472 | 75 | — | 0480-tools-1.js |
| prSteps | 35548 | 1 | — | 0480-tools-1.js |
| prAsk | 35549 | 6 | — | 0480-tools-1.js |
| prAnswer | 35556 | 8 | — | 0480-tools-1.js |
| prParts | 35565 | 7 | — | 0480-tools-1.js |
| prJudge | 35573 | 23 | — | 0480-tools-1.js |
| prHint | 35597 | 11 | — | 0480-tools-1.js |
| prRedo | 35608 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35609 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35610 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35614 | 2 | — | 0480-tools-1.js |
| prIsIT | 35616 | 1 | — | 0480-tools-1.js |
| prSub | 35617 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35618 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35619 | 76 | — | 0480-tools-1.js |
| prAskIT | 35695 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35721 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35733 | 18 | — | 0480-tools-1.js |
| prHintIT | 35752 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35780 | 32 | — | 0480-tools-1.js |
| itGoName | 35928 | 6 | — | 0490-tools-2.js |
| itGo | 35934 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35939 | 23 | — | 0490-tools-2.js |
| openITIndex | 35962 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35976 | 13 | — | 0490-tools-2.js |
| prPrint | 35989 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35999 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36109 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36193 | 1 | — | 0490-tools-2.js |
| cardOf | 36202 | 1 | — | 0490-tools-2.js |
| levelName | 36203 | 1 | — | 0490-tools-2.js |
| openLearn | 36204 | 31 | — | 0490-tools-2.js |
| cardGraph | 36236 | 37 | — | 0490-tools-2.js |
| cardExample | 36277 | 18 | — | 0490-tools-2.js |
| cardSection | 36295 | 1 | — | 0490-tools-2.js |
| symLearned | 36312 | 1 | — | 0490-tools-2.js |
| symDictInto | 36313 | 25 | — | 0490-tools-2.js |
| symExample | 36342 | 7 | — | 0490-tools-2.js |
| symSlider | 36350 | 28 | — | 0490-tools-2.js |
| openSymCard | 36379 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36406 | 33 | — | 0490-tools-2.js |
| openCard | 36440 | 35 | — | 0490-tools-2.js |
| autoArgs | 36476 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36477 | 27 | — | 0490-tools-2.js |
| keyWhere | 36508 | 8 | — | 0490-tools-2.js |
| howShown | 36516 | 1 | — | 0490-tools-2.js |
| howGo | 36517 | 1 | — | 0490-tools-2.js |
| howRow | 36518 | 9 | — | 0490-tools-2.js |
| cardForLine | 36528 | 24 | — | 0490-tools-2.js |
| cardKeys | 36553 | 1 | — | 0490-tools-2.js |
| cardHow | 36558 | 7 | — | 0490-tools-2.js |
| lsE | 36566 | 1 | — | 0490-tools-2.js |
| lsS | 36567 | 1 | — | 0490-tools-2.js |
| ownText | 36569 | 1 | — | 0490-tools-2.js |
| lessonFill | 36580 | 10 | — | 0490-tools-2.js |
| prHow | 36592 | 1 | — | 0490-tools-2.js |
| unitSheet | 36595 | 10 | — | 0490-tools-2.js |
| newestLine | 36608 | 1 | — | 0490-tools-2.js |
| openToolId | 36609 | 1 | — | 0490-tools-2.js |
| open3dTry | 36618 | 7 | — | 0490-tools-2.js |
| needLine | 36625 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36626 | 36 | — | 0490-tools-2.js |
| openAppCard | 36662 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36681 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36686 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36694 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36706 | 8 | — | 0500-lists.js |
| openLists | 36714 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36738 | 2 | — | 0510-result-actions.js |
| copyActs | 36740 | 1 | — | 0510-result-actions.js |
| valueSheet | 36741 | 6 | — | 0510-result-actions.js |
| resultSheet | 36755 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36768 | 7 | — | 0510-result-actions.js |
| keepResult | 36783 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36793 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36969 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37177 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37219 | 1 | — | 0520-settings.js |
| updateChips | 37220 | 12 | — | 0520-settings.js |
| fitBar | 37240 | 6 | — | 0520-settings.js |
| fitEntry | 37265 | 28 | — | 0520-settings.js |
| fieldInSight | 37295 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37305 | 10 | — | 0520-settings.js |
| precisionOther | 37316 | 6 | — | 0520-settings.js |
| cycle | 37322 | 7 | — | 0520-settings.js |
| quickNow | 37333 | 1 | — | 0520-settings.js |
| quickSheet | 37334 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37356 | 6 | — | 0520-settings.js |
| saveSettings | 37367 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37385 | 5 | — | 0530-about.js |
| shareApp | 37391 | 6 | — | 0530-about.js |
| sendFeedback | 37399 | 9 | — | 0530-about.js |
| openAbout | 37408 | 53 | — | 0530-about.js |
| loadLicenses | 37462 | 10 | — | 0530-about.js |
| openLicenses | 37472 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37501 | 1 | — | 0540-pro.js |
| proPrompt | 37507 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37544 | 5 | — | 0540-pro.js |
| openTerms | 37552 | 1 | — | 0540-pro.js |
| cautionLine | 37558 | 4 | — | 0540-pro.js |
| joinSentences | 37563 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37568 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37580 | 1 | — | 0540-pro.js |
| PRO_LINE | 37582 | 24 | — | 0540-pro.js |
| PRO_INFO | 37607 | 32 | — | 0540-pro.js |
| proFeatures | 37643 | 7 | — | 0540-pro.js |
| proIco | 37673 | 6 | — | 0540-pro.js |
| freeFeatures | 37680 | 6 | — | 0540-pro.js |
| openPro | 37686 | 7 | — | 0540-pro.js |
| proStrip | 37697 | 18 | — | 0540-pro.js |
| fillPro | 37715 | 78 | — | 0540-pro.js |
| buyPro | 37793 | 4 | — | 0540-pro.js |
| restorePro | 37797 | 5 | — | 0540-pro.js |
| proChanged | 37803 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37819 | 30 | — | 0550-export.js |
| plainNumber | 37854 | 4 | — | 0550-export.js |
| clearHistImport | 37866 | 4 | histImport | 0550-export.js |
| importHistory | 37870 | 6 | histImport | 0550-export.js |
| csvContext | 37891 | 6 | — | 0550-export.js |
| readContext | 37897 | 13 | — | 0550-export.js |
| mapSnapshot | 37910 | 1 | — | 0550-export.js |
| fitFormOk | 37915 | 1 | — | 0550-export.js |
| histArith | 37916 | 1 | — | 0550-export.js |
| histValueOk | 37917 | 1 | — | 0550-export.js |
| saysExact | 37920 | 1 | — | 0550-export.js |
| keptValueOk | 37921 | 1 | — | 0550-export.js |
| histDec | 37929 | 1 | — | 0550-export.js |
| histKindCell | 37937 | 1 | — | 0550-export.js |
| histValueCell | 37945 | 1 | — | 0550-export.js |
| histSolFits | 37948 | 9 | — | 0550-export.js |
| histValueFits | 37960 | 21 | — | 0550-export.js |
| histToolFromFile | 37985 | 15 | — | 0550-export.js |
| exprForm | 38004 | 1 | — | 0550-export.js |
| histKeyExpr | 38005 | 1 | — | 0550-export.js |
| histFromComma | 38007 | 7 | — | 0550-export.js |
| histFromFile | 38018 | 6 | — | 0550-export.js |
| histExprFromFile | 38027 | 4 | — | 0550-export.js |
| histMinute | 38033 | 1 | — | 0550-export.js |
| histFileSame | 38046 | 23 | — | 0550-export.js |
| histAnswerKey | 38072 | 6 | — | 0550-export.js |
| histSameLine | 38081 | 2 | — | 0550-export.js |
| renumberRead | 38087 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38102 | 6 | — | 0550-export.js |
| parseHistoryFile | 38109 | 98 | — | 0550-export.js |
| histCsvKey | 38232 | 1 | — | 0550-export.js |
| readHistoryFile | 38241 | 85 | histPinned | 0550-export.js |
| historyFileText | 38330 | 1 | — | 0550-export.js |
| exportHistory | 38333 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38357 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38362 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38370 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38380 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38386 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38395 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38413 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38443 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38466 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38478 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38489 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38527 | 7 | — | 0570-back-pause.js |
| resetKeys | 38538 | 5 | — | 0570-back-pause.js |
| resetSheet | 38543 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38568 | 12 | — | 0570-back-pause.js |
| undoReady | 38582 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38586 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38588 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38591 | 7 | — | 0570-back-pause.js |
| resetAll | 38598 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38628 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38637 | 23 | — | 0570-back-pause.js |
| defsOf | 38660 | 1 | — | 0570-back-pause.js |
| namesGone | 38662 | 10 | — | 0570-back-pause.js |
| putBackLater | 38675 | 7 | — | 0570-back-pause.js |
| lostSheet | 38684 | 10 | — | 0570-back-pause.js |
| resetUndo | 38694 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38755 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38764 | 4 | — | 0570-back-pause.js |
| plainObj | 38768 | 1 | — | 0570-back-pause.js |
| keptInner | 38770 | 1 | — | 0570-back-pause.js |
| nameOk | 38772 | 1 | — | 0570-back-pause.js |
| textOk | 38773 | 1 | — | 0570-back-pause.js |
| defVarOk | 38774 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38775 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38778 | 2 | — | 0570-back-pause.js |
| backupValue | 38781 | 57 | — | 0570-back-pause.js |
| backupCheck | 38841 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38890 | 4 | — | 0570-back-pause.js |
| utf8Size | 38915 | 10 | — | 0570-back-pause.js |
| megabytes | 38925 | 1 | — | 0570-back-pause.js |
| groupedInt | 38926 | 1 | — | 0570-back-pause.js |
| backupOver | 38928 | 35 | — | 0570-back-pause.js |
| backupData | 38964 | 24 | — | 0570-back-pause.js |
| backupExport | 38988 | 31 | — | 0570-back-pause.js |
| backupSaved | 39020 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39034 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39052 | 13 | — | 0570-back-pause.js |
| backupArrived | 39066 | 7 | — | 0570-back-pause.js |
| backupSheet | 39074 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39104 | 1 | — | 0570-back-pause.js |
| defineEach | 39106 | 13 | — | 0570-back-pause.js |
| backupApply | 39119 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39170 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39171 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39204 | 3 | — | 0580-boot.js |
| activeSkin | 39207 | 1 | — | 0580-boot.js |
| skinFace | 39209 | 6 | — | 0580-boot.js |
| openSettingAt | 39216 | 8 | — | 0580-boot.js |
| openThemes | 39225 | 5 | — | 0580-boot.js |
| closeSkinTip | 39235 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39236 | 21 | skinTip | 0580-boot.js |
| tellBars | 39260 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39270 | 7 | — | 0580-boot.js |
| addKeyHint | 39278 | 4 | — | 0580-boot.js |
| syncKeyHints | 39282 | 6 | — | 0580-boot.js |
| fitKeyHints | 39290 | 13 | — | 0580-boot.js |
| applyTheme | 39304 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39335 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39360 | 19 | — | 0580-boot.js |
| chooseLanguage | 39382 | 5 | — | 0580-boot.js |
| langAutoLabel | 39388 | 5 | — | 0580-boot.js |
| langAutoNote | 39393 | 1 | — | 0580-boot.js |
| setLanguage | 39394 | 27 | — | 0580-boot.js |
| laterScript | 39450 | 23 | — | 0580-boot.js |
| holdTaps | 39475 | 18 | — | 0580-boot.js |
| readKatex | 39494 | 19 | — | 0580-boot.js |
| afterStart | 39514 | 1 | — | 0580-boot.js |
| boot | 39515 | 34 | — | 0580-boot.js |
| startEngine | 39551 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39553 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39598 | 7 | — | 0580-boot.js |
