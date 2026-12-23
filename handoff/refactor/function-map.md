# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,671、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22846 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30655 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29684 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24232 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5142 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22590 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27542 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25660 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34164 | 205 | settings | 0520-settings.js |
| openPlot | 13478 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16396 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24877 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21676 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32413 | 193 | tools | 0480-tools-1.js |
| openWhole | 8913 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18990 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31393 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20669 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19756 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16619 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21468 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29284 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11227 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25969 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32167 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17184 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16141 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15895 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14180 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21142 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11389 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1683 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2674 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27776 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1557 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10649 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1690 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2180 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2415 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26142 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8047 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2639 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26270 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29557 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1687 | 46 | 2 | keepLine, releaseKept |
| histSel | 1665 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1692 | 7 | 2 | liveCell, liveCellOff |
| page | 1974 | 7 | 2 | setPage, settingsChanged |
| sugData | 12303 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36299 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1665 | 4 | 2 | closeNews, showNews |
| memory | 1667 | 4 | 2 | memAdd, memOp |
| fromBand | 1693 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 535 | 3 | 2 | ansAgain, ansBack |
| committing | 5119 | 3 | 2 | commit, commitWork |
| stopping | 5119 | 3 | 2 | commit, commitWork |
| skinTip | 36364 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1665 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1692 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1763 | 2 | 2 | autoFold, foldKeys |
| refitT | 753 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 834 | 1 | 2 | openSettings, saveSettings |
| livePending | 1691 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5119 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11762 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12303 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34985 | 1 | 2 | clearHistImport, importHistory |
| S | 802 | 80 | 1 | openSettings |
| NF | 873 | 45 | 1 | applyNumFmt |
| commaMode | 873 | 35 | 1 | applyNumFmt |
| engineReady | 3234 | 11 | 1 | startEngine |
| ansNos | 1574 | 8 | 1 | setAnsNos |
| PRO | 1124 | 6 | 1 | proChanged |
| keysFolded | 2224 | 6 | 1 | foldKeys |
| dualKeys | 2180 | 5 | 1 | applyDualKeys |
| histTouching | 1706 | 4 | 1 | histTouchEnd |
| rpnKeys | 2133 | 4 | 1 | buildKeypad |
| digitsSeen | 26986 | 4 | 1 | digitsMark |
| histReveal | 1696 | 3 | 1 | revealHistLine |
| pinch | 1823 | 3 | 1 | bindPinch |
| engineName | 34498 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 545 | 2 | 1 | setAnsFromPage |
| liveRes | 1691 | 2 | 1 | showPreview |
| progEl | 2352 | 2 | 1 | progBand |
| previewTimer | 3234 | 2 | 1 | exprChanged |
| busyTimer | 5119 | 2 | 1 | commitWork |
| flashTimer | 5416 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 753 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 551 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 731 | 1 | — | 0040-settings.js |
| clampText | 732 | 1 | — | 0040-settings.js |
| textFactor | 733 | 1 | — | 0040-settings.js |
| textScale | 734 | 1 | — | 0040-settings.js |
| histScale | 735 | 1 | — | 0040-settings.js |
| wrapMode | 743 | 1 | — | 0040-settings.js |
| wrapChars | 744 | 1 | — | 0040-settings.js |
| applyWrap | 745 | 5 | — | 0040-settings.js |
| applyTextSize | 754 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 770 | 5 | refitT | 0040-settings.js |
| setTextFactor | 777 | 8 | — | 0040-settings.js |
| saveSettings | 835 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 855 | 4 | — | 0050-number-format.js |
| localeFormat | 862 | 11 | — | 0050-number-format.js |
| groupLike | 880 | 14 | — | 0050-number-format.js |
| applyNumFmt | 895 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 927 | 14 | — | 0050-number-format.js |
| isDigit | 941 | 1 | — | 0050-number-format.js |
| ungroupDots | 947 | 5 | — | 0050-number-format.js |
| toInternal | 952 | 10 | — | 0050-number-format.js |
| basedPoint | 963 | 1 | — | 0050-number-format.js |
| toDisplay | 965 | 8 | — | 0050-number-format.js |
| mathSource | 990 | 13 | — | 0050-number-format.js |
| commaMath | 1004 | 17 | — | 0050-number-format.js |
| decSign | 1022 | 1 | — | 0050-number-format.js |
| digitSpaces | 1034 | 22 | — | 0050-number-format.js |
| groupedRun | 1059 | 11 | — | 0050-number-format.js |
| barsProblem | 1073 | 5 | — | 0050-number-format.js |
| formatProblem | 1079 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1125 | 8 | — | 0060-pro.js |
| proOffered | 1133 | 1 | — | 0060-pro.js |
| hasPro | 1134 | 1 | — | 0060-pro.js |
| proGate | 1205 | 6 | — | 0060-pro.js |
| maxPrecision | 1211 | 1 | — | 0060-pro.js |
| try3dLeft | 1221 | 4 | — | 0060-pro.js |
| can3d | 1225 | 1 | — | 0060-pro.js |
| may3d | 1227 | 1 | — | 0060-pro.js |
| open3dOk | 1229 | 6 | — | 0060-pro.js |
| startTry3d | 1235 | 6 | — | 0060-pro.js |
| endTry3d | 1242 | 7 | — | 0060-pro.js |
| showTry3d | 1249 | 1 | — | 0060-pro.js |
| trycadLeft | 1254 | 1 | — | 0060-pro.js |
| trycadMark | 1258 | 1 | — | 0060-pro.js |
| trycadWasOn | 1259 | 1 | — | 0060-pro.js |
| cadOk | 1260 | 12 | — | 0060-pro.js |
| endTrycad | 1272 | 6 | — | 0060-pro.js |
| left3d | 1280 | 6 | — | 0060-pro.js |
| reviewApi | 1310 | 4 | — | 0060-pro.js |
| reviewRec | 1314 | 1 | — | 0060-pro.js |
| installTime | 1322 | 6 | — | 0060-pro.js |
| reviewWhy | 1329 | 22 | — | 0060-pro.js |
| reviewMoment | 1352 | 6 | — | 0060-pro.js |
| askReview | 1358 | 6 | — | 0060-pro.js |
| reviewNote | 1364 | 1 | — | 0060-pro.js |
| noteUse | 1370 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1375 | 9 | — | 0060-pro.js |
| reviewDone | 1385 | 7 | — | 0060-pro.js |
| decimalsOnly | 1399 | 1 | — | 0060-pro.js |
| optsFor | 1400 | 4 | — | 0060-pro.js |
| addNotes | 1407 | 4 | — | 0060-pro.js |
| exactBeside | 1414 | 4 | — | 0060-pro.js |
| plainerForms | 1418 | 16 | — | 0060-pro.js |
| engineOpts | 1434 | 7 | — | 0060-pro.js |
| timeLimit | 1464 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1482 | 14 | — | 0070-history.js |
| histLineCheck | 1522 | 16 | — | 0070-history.js |
| validAnsNo | 1538 | 1 | — | 0070-history.js |
| histNoOf | 1556 | 1 | — | 0070-history.js |
| numberLines | 1559 | 6 | histNo | 0070-history.js |
| ansSkip | 1573 | 1 | — | 0070-history.js |
| setAnsNos | 1582 | 4 | ansNos | 0070-history.js |
| ansOf | 1588 | 13 | — | 0070-history.js |
| ansFollowHistory | 1603 | 12 | — | 0070-history.js |
| ansNowIndex | 1616 | 6 | — | 0070-history.js |
| toAsk | 1637 | 1 | — | 0070-history.js |
| askUses | 1638 | 16 | — | 0070-history.js |
| saveHistoryNow | 1655 | 1 | — | 0070-history.js |
| trimHistory | 1658 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1717 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1723 | 1 | — | 0080-elements-1.js |
| histUser | 1724 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1725 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1751 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1766 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1777 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1799 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1805 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1824 | 1 | — | 0080-elements-1.js |
| pinchApply | 1827 | 9 | — | 0080-elements-1.js |
| freezeLong | 1840 | 9 | — | 0080-elements-1.js |
| thawLong | 1849 | 1 | — | 0080-elements-1.js |
| bindPinch | 1850 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1960 | 1 | — | 0080-elements-1.js |
| makeKey | 1999 | 44 | — | 0080-elements-1.js |
| bindPress | 2046 | 26 | — | 0080-elements-1.js |
| openVarPop | 2075 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2089 | 1 | — | 0080-elements-1.js |
| symPage | 2093 | 23 | — | 0080-elements-1.js |
| symFields | 2117 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2134 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2182 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2205 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2206 | 12 | — | 0080-elements-1.js |
| foldKeys | 2225 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2241 | 35 | — | 0080-elements-1.js |
| setPage | 2276 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2289 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2302 | 9 | — | 0080-elements-1.js |
| progOn | 2322 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2323 | 4 | — | 0080-elements-1.js |
| progType | 2328 | 7 | — | 0080-elements-1.js |
| progInt | 2336 | 5 | — | 0080-elements-1.js |
| progParts | 2341 | 11 | — | 0080-elements-1.js |
| progBand | 2353 | 10 | progEl | 0080-elements-1.js |
| progSave | 2363 | 1 | — | 0080-elements-1.js |
| rpnClean | 2379 | 9 | — | 0080-elements-1.js |
| rpnItem | 2389 | 8 | — | 0080-elements-1.js |
| rpnLine | 2398 | 1 | — | 0080-elements-1.js |
| rpnFill | 2400 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2407 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2414 | 1 | — | 0080-elements-1.js |
| rpnSave | 2416 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2417 | 1 | — | 0080-elements-1.js |
| rpnKey | 2421 | 7 | — | 0080-elements-1.js |
| rpnArg | 2431 | 14 | — | 0080-elements-1.js |
| rpnWork | 2448 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2458 | 1 | — | 0080-elements-1.js |
| rpnTake | 2459 | 15 | — | 0080-elements-1.js |
| rpnOp | 2474 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2499 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2510 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2521 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2527 | 7 | — | 0080-elements-1.js |
| rpnShown | 2538 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2551 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2582 | 6 | — | 0080-elements-1.js |
| progRefresh | 2589 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2594 | 37 | — | 0080-elements-1.js |
| offerUndo | 2640 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2645 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2663 | 8 | — | 0080-elements-1.js |
| tgt | 2675 | 1 | — | 0080-elements-1.js |
| targetChanged | 2676 | 1 | — | 0080-elements-1.js |
| boxSelected | 2678 | 1 | — | 0080-elements-1.js |
| insert | 2679 | 32 | — | 0080-elements-1.js |
| naturalKey | 2716 | 17 | — | 0080-elements-1.js |
| naturalMove | 2735 | 11 | — | 0080-elements-1.js |
| mlOn | 2753 | 1 | — | 0080-elements-1.js |
| mlSetup | 2764 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2793 | 1 | — | 0080-elements-1.js |
| mlFromField | 2796 | 12 | — | 0080-elements-1.js |
| mlChanged | 2809 | 12 | — | 0080-elements-1.js |
| mlWords | 2822 | 5 | — | 0080-elements-1.js |
| mlTeX | 2832 | 15 | — | 0080-elements-1.js |
| mlInsert | 2848 | 11 | — | 0080-elements-1.js |
| mlAction | 2860 | 9 | — | 0080-elements-1.js |
| action | 2869 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2959 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3077 | 14 | — | 0080-elements-1.js |
| autosize | 3091 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3113 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3120 | 15 | — | 0080-elements-1.js |
| revealX | 3135 | 15 | — | 0080-elements-1.js |
| focusExpr | 3150 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3168 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3201 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3217 | 7 | — | 0090-elements-2.js |
| normalizeField | 3224 | 7 | — | 0090-elements-2.js |
| noteField | 3241 | 9 | — | 0090-elements-2.js |
| stepField | 3250 | 13 | — | 0090-elements-2.js |
| syncTyping | 3265 | 1 | — | 0090-elements-2.js |
| exprChanged | 3266 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3287 | 1 | — | 0090-elements-2.js |
| asRead | 3288 | 1 | — | 0090-elements-2.js |
| treeProblem | 3290 | 16 | — | 0090-elements-2.js |
| isOpen | 3307 | 1 | — | 0090-elements-2.js |
| updateMathView | 3311 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3341 | 8 | — | 0090-elements-2.js |
| mathMarks | 3352 | 9 | — | 0090-elements-2.js |
| naturalSource | 3364 | 8 | — | 0090-elements-2.js |
| revealAt | 3372 | 10 | — | 0090-elements-2.js |
| revealIn | 3383 | 5 | — | 0090-elements-2.js |
| inputNotes | 3420 | 74 | — | 0090-elements-2.js |
| withNotes | 3496 | 10 | — | 0090-elements-2.js |
| previewFor | 3508 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3535 | 9 | — | 0090-elements-2.js |
| previewRefs | 3547 | 9 | — | 0090-elements-2.js |
| runPreview | 3556 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3593 | 16 | — | 0090-elements-2.js |
| shownText | 3610 | 6 | — | 0090-elements-2.js |
| displayResult | 3616 | 6 | — | 0090-elements-2.js |
| copyResultText | 3624 | 5 | — | 0090-elements-2.js |
| latexOf | 3632 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3666 | 20 | — | 0090-elements-2.js |
| ungroupText | 3688 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3694 | 4 | — | 0090-elements-2.js |
| resultText | 3698 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3709 | 40 | — | 0090-elements-2.js |
| supText | 3762 | 1 | — | 0090-elements-2.js |
| topApprox | 3764 | 13 | — | 0090-elements-2.js |
| resultLines | 3778 | 7 | — | 0090-elements-2.js |
| hasUnits | 3786 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3792 | 7 | — | 0090-elements-2.js |
| numberNodes | 3802 | 41 | — | 0090-elements-2.js |
| plainInto | 3844 | 14 | — | 0090-elements-2.js |
| groupText | 3864 | 14 | — | 0090-elements-2.js |
| mathWords | 3882 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3946 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3977 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4014 | 7 | — | 0090-elements-2.js |
| showResult | 4021 | 20 | — | 0090-elements-2.js |
| showReply | 4041 | 1 | — | 0090-elements-2.js |
| fitLines | 4044 | 27 | — | 0090-elements-2.js |
| isMathWord | 4074 | 1 | — | 0090-elements-2.js |
| mathResult | 4077 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4218 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4219 | 6 | — | 0090-elements-2.js |
| localMessage | 4225 | 13 | — | 0090-elements-2.js |
| sayable | 4246 | 1 | — | 0090-elements-2.js |
| POLE | 4247 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4248 | 1 | — | 0090-elements-2.js |
| typedCall | 4250 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4254 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4265 | 1 | — | 0100-giac-1.js |
| casKind | 4269 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4274 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4284 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4285 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4294 | 7 | — | 0100-giac-1.js |
| casHint | 4302 | 13 | — | 0100-giac-1.js |
| casLoad | 4318 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4322 | 9 | — | 0100-giac-1.js |
| casFailText | 4333 | 1 | — | 0100-giac-1.js |
| casPlain | 4340 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4341 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4346 | 6 | — | 0100-giac-1.js |
| casSame | 4354 | 5 | — | 0100-giac-1.js |
| casNum | 4375 | 6 | — | 0100-giac-1.js |
| casClose | 4383 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4388 | 1 | — | 0100-giac-1.js |
| listOf | 4389 | 1 | — | 0100-giac-1.js |
| casCheck | 4390 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4497 | 5 | — | 0100-giac-1.js |
| casDefinite | 4507 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4559 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4589 | 21 | — | 0100-giac-1.js |
| topSplit | 4611 | 9 | — | 0100-giac-1.js |
| casAngled | 4625 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4631 | 12 | — | 0100-giac-1.js |
| casSigned | 4646 | 9 | — | 0100-giac-1.js |
| casTry | 4655 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4790 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4811 | 57 | — | 0100-giac-1.js |
| topArgs | 4869 | 10 | — | 0100-giac-1.js |
| orderNote | 4883 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4886 | 1 | — | 0100-giac-1.js |
| engineForm | 4887 | 1 | — | 0100-giac-1.js |
| exactAgain | 4898 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4909 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4946 | 15 | — | 0100-giac-1.js |
| quantityName | 4961 | 1 | — | 0100-giac-1.js |
| dimText | 4963 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4975 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4980 | 25 | — | 0100-giac-1.js |
| showPreview | 5013 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5025 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5026 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5027 | 36 | — | 0100-giac-1.js |
| inchHint | 5066 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5077 | 1 | — | 0100-giac-1.js |
| symbolNote | 5080 | 20 | — | 0100-giac-1.js |
| inchNote | 5100 | 11 | — | 0100-giac-1.js |
| cutMessage | 5112 | 6 | — | 0100-giac-1.js |
| commit | 5130 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5142 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5410 | 1 | — | 0100-giac-1.js |
| keptStale | 5411 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5413 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5417 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5424 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5468 | 19 | — | 0100-giac-1.js |
| releaseKept | 5489 | 31 | kept | 0100-giac-1.js |
| keptCut | 5526 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5574 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5598 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5608 | 16 | — | 0100-giac-1.js |
| definitionMade | 5624 | 30 | — | 0100-giac-1.js |
| setInput | 5654 | 9 | — | 0100-giac-1.js |
| hasAns | 5669 | 1 | — | 0110-giac-2.js |
| ansResolved | 5670 | 13 | — | 0110-giac-2.js |
| ansAgain | 5688 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5712 | 7 | — | 0110-giac-2.js |
| announce | 5744 | 7 | — | 0110-giac-2.js |
| formBoxes | 5777 | 1 | — | 0110-giac-2.js |
| cfRow | 5779 | 1 | — | 0110-giac-2.js |
| cfCol | 5780 | 1 | — | 0110-giac-2.js |
| cfOp | 5781 | 1 | — | 0110-giac-2.js |
| cfBig | 5782 | 1 | — | 0110-giac-2.js |
| cfT | 5783 | 1 | — | 0110-giac-2.js |
| cfLbl | 5784 | 1 | — | 0110-giac-2.js |
| textWidth | 5884 | 1 | — | 0110-giac-2.js |
| cfTeX | 5886 | 1 | — | 0110-giac-2.js |
| renderTeX | 5887 | 4 | — | 0110-giac-2.js |
| scanBox | 5895 | 11 | — | 0110-giac-2.js |
| boxText | 5907 | 5 | — | 0110-giac-2.js |
| isName | 5912 | 1 | — | 0110-giac-2.js |
| asUnknown | 5915 | 5 | — | 0110-giac-2.js |
| formUnknown | 5923 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5925 | 9 | — | 0110-giac-2.js |
| formVar | 5935 | 5 | — | 0110-giac-2.js |
| formValue | 5940 | 10 | — | 0110-giac-2.js |
| eqNames | 5951 | 4 | — | 0110-giac-2.js |
| countEq | 5955 | 1 | — | 0110-giac-2.js |
| formProblems | 5957 | 36 | — | 0110-giac-2.js |
| formMissing | 5994 | 9 | — | 0110-giac-2.js |
| openForm | 6004 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6127 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6189 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6213 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6263 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6267 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6302 | 7 | — | 0110-giac-2.js |
| showCellPos | 6309 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6314 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6342 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6352 | 1 | — | 0110-giac-2.js |
| buildEquations | 6353 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6387 | 2 | — | 0110-giac-2.js |
| removeEquation | 6389 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6400 | 6 | — | 0110-giac-2.js |
| eqSide | 6407 | 5 | — | 0110-giac-2.js |
| solveExpr | 6412 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6426 | 4 | — | 0110-giac-2.js |
| closeForm | 6430 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6442 | 4 | — | 0110-giac-2.js |
| focusBox | 6449 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6458 | 11 | — | 0110-giac-2.js |
| formEnter | 6472 | 17 | — | 0110-giac-2.js |
| formChanged | 6489 | 67 | — | 0110-giac-2.js |
| revealResult | 6560 | 14 | — | 0110-giac-2.js |
| formInsert | 6575 | 17 | — | 0110-giac-2.js |
| formCalculate | 6592 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6625 | 8 | — | 0110-giac-2.js |
| formRestore | 6633 | 8 | — | 0110-giac-2.js |
| formRemember | 6642 | 19 | — | 0110-giac-2.js |
| keepDraft | 6664 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6669 | 5 | — | 0110-giac-2.js |
| formStep | 6675 | 14 | — | 0110-giac-2.js |
| formClear | 6689 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6700 | 23 | — | 0110-giac-2.js |
| matrixCells | 6724 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6734 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6747 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6764 | 11 | — | 0110-giac-2.js |
| pasteValue | 6777 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6785 | 10 | — | 0110-giac-2.js |
| pastedValues | 6796 | 12 | — | 0110-giac-2.js |
| pasteText | 6810 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6816 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6883 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6892 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6921 | 27 | — | 0110-giac-2.js |
| parseBlock | 6948 | 17 | — | 0110-giac-2.js |
| formPaste | 6965 | 42 | — | 0110-giac-2.js |
| splitTop | 7009 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7020 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7063 | 8 | — | 0110-giac-2.js |
| hasX | 7077 | 1 | — | 0110-giac-2.js |
| r6 | 7078 | 1 | — | 0110-giac-2.js |
| eqVars | 7079 | 4 | — | 0110-giac-2.js |
| formGraphable | 7083 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7103 | 11 | — | 0110-giac-2.js |
| around | 7114 | 1 | — | 0110-giac-2.js |
| pairText | 7115 | 1 | — | 0110-giac-2.js |
| formGraph | 7116 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7200 | 11 | — | 0120-giac-3.js |
| plotSystem | 7212 | 15 | — | 0120-giac-3.js |
| matrixRows | 7238 | 15 | — | 0120-giac-3.js |
| graphRoute | 7253 | 32 | — | 0120-giac-3.js |
| graphOf | 7285 | 23 | — | 0120-giac-3.js |
| graphLabel | 7309 | 2 | — | 0120-giac-3.js |
| plottable | 7316 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7325 | 1 | — | 0120-giac-3.js |
| beforeClose | 7327 | 4 | — | 0120-giac-3.js |
| selectBox | 7333 | 17 | — | 0120-giac-3.js |
| firstPart | 7352 | 5 | — | 0120-giac-3.js |
| referenceParts | 7370 | 1 | — | 0120-giac-3.js |
| referenceText | 7371 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7372 | 1 | — | 0120-giac-3.js |
| lineRefs | 7374 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7375 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7397 | 16 | — | 0120-giac-3.js |
| rowValue | 7443 | 7 | — | 0120-giac-3.js |
| insertText | 7453 | 8 | — | 0120-giac-3.js |
| wrapValue | 7461 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7475 | 7 | — | 0120-giac-3.js |
| roundHowText | 7483 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7489 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7514 | 4 | — | 0120-giac-3.js |
| wideDec | 7521 | 1 | — | 0120-giac-3.js |
| withZeros | 7523 | 5 | — | 0120-giac-3.js |
| sureZeros | 7529 | 11 | — | 0120-giac-3.js |
| halfUlp | 7541 | 6 | — | 0120-giac-3.js |
| keptValue | 7554 | 7 | — | 0120-giac-3.js |
| applyUnc | 7563 | 12 | — | 0120-giac-3.js |
| settlePM | 7579 | 1 | — | 0120-giac-3.js |
| settleUnc | 7584 | 22 | — | 0120-giac-3.js |
| pmRight | 7623 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7624 | 1 | — | 0120-giac-3.js |
| lossKind | 7625 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7640 | 1 | — | 0120-giac-3.js |
| lossFound | 7643 | 17 | — | 0120-giac-3.js |
| settleLoss | 7662 | 31 | — | 0120-giac-3.js |
| lossPreview | 7695 | 6 | — | 0120-giac-3.js |
| decParts | 7703 | 6 | — | 0120-giac-3.js |
| sigDigits | 7710 | 1 | — | 0120-giac-3.js |
| roundSig | 7712 | 12 | — | 0120-giac-3.js |
| decAgree | 7725 | 7 | — | 0120-giac-3.js |
| curPrecision | 7733 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7737 | 1 | — | 0120-giac-3.js |
| ansBack | 7753 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7771 | 1 | — | 0120-giac-3.js |
| bigGet | 7777 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7780 | 1 | — | 0120-giac-3.js |
| bigTried | 7781 | 1 | — | 0120-giac-3.js |
| hpGet | 7782 | 1 | — | 0120-giac-3.js |
| selUnc | 7786 | 5 | — | 0120-giac-3.js |
| lineUsable | 7792 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7794 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7798 | 5 | — | 0120-giac-3.js |
| refApprox | 7804 | 12 | — | 0120-giac-3.js |
| refineRefs | 7820 | 31 | — | 0120-giac-3.js |
| askExact | 7857 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7865 | 10 | — | 0120-giac-3.js |
| knowSure | 7877 | 26 | — | 0120-giac-3.js |
| sureRefs | 7904 | 1 | — | 0120-giac-3.js |
| lineAgain | 7910 | 1 | — | 0120-giac-3.js |
| bigExact | 7911 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7953 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7965 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7971 | 4 | — | 0120-giac-3.js |
| insertResult | 7976 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8014 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8023 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8025 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8031 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8032 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8040 | 1 | — | 0120-giac-3.js |
| renderHistory | 8048 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8087 | 4 | — | 0120-giac-3.js |
| drawOlder | 8091 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8106 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8110 | 12 | — | 0120-giac-3.js |
| historyItem | 8123 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8186 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8212 | 16 | — | 0120-giac-3.js |
| oneItems | 8234 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8235 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8236 | 11 | — | 0120-giac-3.js |
| oneLines | 8247 | 14 | — | 0120-giac-3.js |
| edgeFade | 8263 | 6 | — | 0120-giac-3.js |
| fadeSel | 8273 | 1 | — | 0120-giac-3.js |
| fadesIn | 8274 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8287 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8296 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8322 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8373 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8374 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8382 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8416 | 92 | — | 0120-giac-3.js |
| functionOfX | 8511 | 8 | — | 0120-giac-3.js |
| outerParens | 8520 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8539 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8598 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8608 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8618 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8631 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8635 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8647 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8660 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8663 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8683 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8689 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8690 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8697 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8726 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8727 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8731 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8751 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8866 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8913 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9102 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9167 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9199 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9220 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10334 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10348 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10358 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10379 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10380 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10392 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10403 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10465 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10504 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10633 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10675 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10682 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10683 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10695 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10696 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10697 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10698 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10704 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10730 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10738 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10804 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10846 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10855 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10864 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10873 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10883 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10897 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10913 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10918 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10930 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10931 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10933 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10936 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10943 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10955 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10956 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10958 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10967 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10982 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10993 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10994 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11011 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11027 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11042 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11056 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11057 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11059 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11107 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11125 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11133 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11154 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11155 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11166 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11179 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11213 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11227 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11381 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11390 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11408 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11417 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11438 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11444 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11465 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11471 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11481 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11496 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11528 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11533 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11572 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11601 | 17 | — | 0150-a-line-of-the.js |
| panel | 11620 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11665 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11734 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11742 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11763 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11768 | 14 | — | 0160-examples.js |
| runStarter | 11782 | 6 | nextOpts | 0160-examples.js |
| useExample | 11932 | 5 | — | 0160-examples.js |
| openExamples | 11937 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11971 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12006 | 7 | — | 0170-catalogs.js |
| catName | 12050 | 1 | — | 0170-catalogs.js |
| openCatalog | 12169 | 73 | — | 0170-catalogs.js |
| catalogRow | 12242 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12276 | 11 | — | 0170-catalogs.js |
| useItem | 12287 | 5 | — | 0170-catalogs.js |
| unitText | 12329 | 5 | — | 0170-catalogs.js |
| loadSugData | 12334 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12341 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12369 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12385 | 15 | — | 0170-catalogs.js |
| unitsIn | 12402 | 14 | — | 0170-catalogs.js |
| unitNote | 12416 | 1 | — | 0170-catalogs.js |
| conversionChips | 12451 | 13 | — | 0170-catalogs.js |
| nameChips | 12466 | 40 | — | 0170-catalogs.js |
| unitCategory | 12507 | 4 | — | 0170-catalogs.js |
| showSuggest | 12511 | 11 | — | 0170-catalogs.js |
| applySuggest | 12523 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12544 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12586 | 62 | — | 0170-catalogs.js |
| argContext | 12653 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12671 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12707 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12735 | 1 | — | 0180-plot.js |
| topParts | 12737 | 12 | — | 0180-plot.js |
| topEquals | 12750 | 9 | — | 0180-plot.js |
| lineItems | 12762 | 28 | — | 0180-plot.js |
| equal2dKey | 12794 | 1 | — | 0180-plot.js |
| equal2dFor | 12795 | 9 | — | 0180-plot.js |
| plotItems | 12804 | 7 | — | 0180-plot.js |
| itemDefines | 12814 | 1 | — | 0180-plot.js |
| boxKind | 12828 | 1 | — | 0180-plot.js |
| tRange | 12830 | 1 | — | 0180-plot.js |
| sampleCurve | 12832 | 27 | — | 0180-plot.js |
| marchCells | 12861 | 48 | — | 0180-plot.js |
| gridAxis | 12909 | 1 | — | 0180-plot.js |
| computeImplicit | 12911 | 50 | — | 0180-plot.js |
| implicitWindow | 12962 | 8 | — | 0180-plot.js |
| shownExpr | 12973 | 1 | — | 0180-plot.js |
| setItems | 12974 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13014 | 1 | — | 0190-sliders.js |
| sliderLetters | 13016 | 10 | — | 0190-sliders.js |
| withSliders | 13027 | 7 | — | 0190-sliders.js |
| sliderOf | 13037 | 9 | — | 0190-sliders.js |
| sliderSet | 13046 | 5 | — | 0190-sliders.js |
| sliderValues | 13051 | 5 | — | 0190-sliders.js |
| sliderShown | 13056 | 1 | — | 0190-sliders.js |
| sliderBox | 13059 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13185 | 22 | — | 0190-sliders.js |
| sliderGif | 13209 | 39 | — | 0190-sliders.js |
| frameWithBand | 13249 | 12 | — | 0190-sliders.js |
| closedCurve | 13263 | 6 | — | 0190-sliders.js |
| selfCrossings | 13275 | 35 | — | 0190-sliders.js |
| crossesItself | 13310 | 38 | — | 0190-sliders.js |
| overlapShare | 13351 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13387 | 1 | — | 0190-sliders.js |
| curveValue | 13388 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13404 | 23 | — | 0190-sliders.js |
| computeCurves | 13427 | 12 | — | 0190-sliders.js |
| curvesBox | 13440 | 8 | — | 0190-sliders.js |
| drawCurves | 13448 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13468 | 10 | — | 0190-sliders.js |
| openPlot | 13478 | 204 | — | 0190-sliders.js |
| openPlotWith | 13690 | 30 | — | 0190-sliders.js |
| askEngine | 13726 | 4 | — | 0190-sliders.js |
| numValue | 13734 | 5 | — | 0190-sliders.js |
| exactText | 13740 | 4 | — | 0190-sliders.js |
| withoutC | 13747 | 8 | — | 0190-sliders.js |
| applyPending | 13756 | 45 | — | 0190-sliders.js |
| compute | 13801 | 98 | — | 0190-sliders.js |
| autoView | 13899 | 50 | — | 0190-sliders.js |
| ctlRoom | 13950 | 4 | — | 0190-sliders.js |
| withoutRoom | 13955 | 5 | — | 0190-sliders.js |
| gifRoom | 13961 | 5 | — | 0190-sliders.js |
| niceStep | 13966 | 6 | — | 0190-sliders.js |
| engineNum | 13973 | 3 | — | 0190-sliders.js |
| fmt | 13977 | 7 | — | 0190-sliders.js |
| gridValues | 13986 | 8 | — | 0190-sliders.js |
| viewOk | 13995 | 4 | — | 0190-sliders.js |
| draw | 13999 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14110 | 27 | — | 0190-sliders.js |
| shortValue | 14139 | 10 | — | 0190-sliders.js |
| zoom | 14149 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14180 | 134 | — | 0190-sliders.js |
| showPoint | 14314 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14340 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14388 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14389 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14394 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14410 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14414 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14415 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14430 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14459 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14469 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14490 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14542 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14546 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14547 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14553 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14564 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14575 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14586 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14611 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14626 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14647 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14661 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14680 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14698 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14700 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14713 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14742 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14747 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14770 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14789 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14812 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14818 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14826 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14845 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14876 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14888 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14901 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14903 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14908 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14914 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14915 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14917 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14918 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14925 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14943 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14970 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15038 | 62 | — | 0230-area.js |
| syncAreaBox | 15101 | 8 | — | 0230-area.js |
| setAreaOpen | 15111 | 11 | — | 0230-area.js |
| revToggled | 15124 | 11 | — | 0230-area.js |
| revFailed | 15143 | 6 | — | 0230-area.js |
| revLit | 15149 | 1 | — | 0230-area.js |
| revTo3d | 15150 | 25 | — | 0230-area.js |
| revHint | 15177 | 13 | — | 0230-area.js |
| revReady | 15192 | 7 | — | 0230-area.js |
| buildShapes | 15203 | 27 | — | 0230-area.js |
| buildShapes2d | 15230 | 1 | — | 0230-area.js |
| drawShape2d | 15233 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15244 | 23 | — | 0230-area.js |
| areaG | 15267 | 1 | — | 0230-area.js |
| areaTyped | 15271 | 1 | — | 0230-area.js |
| areaPairChanged | 15272 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15344 | 16 | — | 0230-area.js |
| findCrossings | 15364 | 34 | — | 0230-area.js |
| crossingsOver | 15401 | 12 | — | 0230-area.js |
| niceNumber | 15415 | 14 | — | 0230-area.js |
| short | 15429 | 1 | — | 0230-area.js |
| numberPart | 15431 | 4 | — | 0230-area.js |
| splitRoots | 15436 | 8 | — | 0230-area.js |
| computeArea | 15447 | 11 | — | 0230-area.js |
| areaKey | 15459 | 4 | — | 0230-area.js |
| showAreaMode | 15463 | 7 | — | 0230-area.js |
| setAreaMode | 15470 | 11 | — | 0230-area.js |
| revealArea | 15482 | 9 | — | 0230-area.js |
| computeAreaOnly | 15492 | 75 | — | 0230-area.js |
| seriesY | 15569 | 11 | — | 0230-area.js |
| drawArea | 15580 | 88 | — | 0230-area.js |
| fmtK | 15669 | 5 | — | 0230-area.js |
| revState | 15675 | 4 | — | 0230-area.js |
| revUndoable | 15679 | 12 | — | 0230-area.js |
| revRestore | 15691 | 7 | — | 0230-area.js |
| revOpen | 15699 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15718 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15719 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15721 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15726 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15738 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15741 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15755 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15789 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15796 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15804 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15824 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15834 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15838 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15893 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15895 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16033 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16060 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16141 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16285 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16317 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16330 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16346 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16347 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16349 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16361 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16374 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16381 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16385 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16396 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16602 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16619 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16785 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16803 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16806 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16830 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16850 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16857 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16882 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16895 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16961 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17075 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17110 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17123 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17153 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17175 | 1 | — | 0260-volume.js |
| shapeTo3d | 17177 | 7 | — | 0260-volume.js |
| buildVolume3d | 17184 | 143 | — | 0260-volume.js |
| volumeAuto | 17329 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17341 | 6 | — | 0260-volume.js |
| drawSphere | 17349 | 25 | — | 0260-volume.js |
| clearVolume | 17375 | 8 | — | 0260-volume.js |
| setVolumeShade | 17385 | 15 | — | 0260-volume.js |
| solidNow | 17408 | 7 | — | 0260-volume.js |
| showSolidValues | 17415 | 17 | — | 0260-volume.js |
| solidRefresh | 17433 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17438 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17445 | 30 | — | 0260-volume.js |
| volumeSetup | 17476 | 10 | — | 0260-volume.js |
| realRegion | 17496 | 10 | — | 0260-volume.js |
| findRealRegion | 17506 | 58 | — | 0260-volume.js |
| signChanges | 17565 | 9 | — | 0260-volume.js |
| polar | 17574 | 1 | — | 0260-volume.js |
| regionExpr | 17577 | 6 | — | 0260-volume.js |
| regionNumeric | 17585 | 10 | — | 0260-volume.js |
| regionDigits | 17596 | 1 | — | 0260-volume.js |
| regionExact | 17602 | 1 | — | 0260-volume.js |
| regionIntegral | 17605 | 9 | — | 0260-volume.js |
| aboutValue | 17615 | 1 | — | 0260-volume.js |
| computeVolume | 17618 | 32 | — | 0260-volume.js |
| encOffer | 17653 | 9 | — | 0260-volume.js |
| computeSurface | 17664 | 64 | — | 0260-volume.js |
| encD | 17751 | 1 | — | 0260-volume.js |
| encGrid | 17753 | 5 | — | 0260-volume.js |
| encParts | 17759 | 22 | — | 0260-volume.js |
| encEdge | 17783 | 14 | — | 0260-volume.js |
| nearSimples | 17798 | 12 | — | 0260-volume.js |
| nearSimple | 17810 | 1 | — | 0260-volume.js |
| shiftSq | 17812 | 1 | — | 0260-volume.js |
| encValues | 17814 | 1 | — | 0260-volume.js |
| encRound | 17816 | 39 | — | 0260-volume.js |
| encRect | 17857 | 33 | — | 0260-volume.js |
| encSum | 17892 | 28 | — | 0260-volume.js |
| encNumeric | 17922 | 6 | — | 0260-volume.js |
| encText | 17929 | 12 | — | 0260-volume.js |
| encExpr | 17943 | 13 | — | 0260-volume.js |
| encIntegral | 17958 | 20 | — | 0260-volume.js |
| encRegion | 17981 | 34 | — | 0260-volume.js |
| computeEnclosed | 18016 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18106 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18107 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18120 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18132 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18153 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18155 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18254 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18326 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18343 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18343 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18345 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18352 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18367 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18375 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18381 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18415 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18425 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18437 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18521 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18527 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18536 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18609 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18611 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18620 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18645 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18676 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18742 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18762 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18775 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18786 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18787 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18793 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18843 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18844 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18850 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18874 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18883 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18914 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18921 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18924 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18931 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18949 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18953 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18977 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18984 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18989 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18990 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19174 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19187 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19237 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19245 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19261 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19295 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19313 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19314 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19321 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19327 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19339 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19344 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19359 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19378 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19399 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19449 | 10 | — | 0290-3d-plot-1.js |
| labText | 19460 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19463 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19464 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19475 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19490 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19495 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19514 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19529 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19558 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19560 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19562 | 1 | — | 0290-3d-plot-1.js |
| digits | 19564 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19574 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19578 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19585 | 29 | — | 0290-3d-plot-1.js |
| digText | 19615 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19624 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19626 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19628 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19632 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19644 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19724 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19733 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19749 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19756 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19929 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19956 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19985 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20006 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20018 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20031 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20044 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20104 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20107 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20136 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20214 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20245 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20287 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20333 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20340 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20346 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20355 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20360 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20366 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20367 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20368 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20372 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20373 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20374 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20382 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20434 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20458 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20515 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20545 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20576 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20600 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20607 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20662 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20669 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20880 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20899 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20942 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20945 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20946 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20948 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20952 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20958 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21073 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21122 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21142 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21277 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21290 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21347 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21468 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21633 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21676 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21876 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21897 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21899 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21910 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21929 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21960 | 1 | — | 0310-3d-plot-3.js |
| pp | 21962 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21965 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21972 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21982 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21989 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22027 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22067 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22075 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22082 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22112 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22114 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22121 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22138 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22152 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22227 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22342 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22412 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22441 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22494 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22519 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22578 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22590 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22842 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22846 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23629 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23642 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23663 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23694 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23914 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23915 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23917 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23926 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23929 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23933 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23939 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23950 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23951 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23964 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23997 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24011 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24031 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24054 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24078 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24099 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24114 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24134 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24160 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24170 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24193 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24206 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24232 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24762 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24768 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24770 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24789 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24847 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24851 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24857 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24865 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24877 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25080 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25083 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25086 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25087 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25088 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25114 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25121 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25133 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25142 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25162 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25185 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25191 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25195 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25214 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25252 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25296 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25330 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25332 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25333 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25339 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25341 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25353 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25366 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25378 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25389 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25408 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25421 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25443 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25450 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25462 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25467 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25512 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25540 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25555 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25592 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25660 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25873 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25898 | 14 | — | 0380-user-definitions.js |
| noteNames | 25913 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25929 | 26 | — | 0380-user-definitions.js |
| renameDef | 25959 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25968 | 1 | — | 0380-user-definitions.js |
| openDefs | 25969 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26116 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26124 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26143 | 9 | — | 0390-exchange-rates.js |
| openRates | 26152 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26186 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26196 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26197 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26206 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26217 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26227 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26271 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26292 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26304 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26317 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26330 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26331 | 28 | — | 0400-history-search-selection.js |
| selKey | 26364 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26365 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26389 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26414 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26422 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26450 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26458 | 12 | — | 0400-history-search-selection.js |
| selMore | 26470 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26543 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26548 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26560 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26561 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26577 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26586 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26611 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26636 | 12 | — | 0410-memory-keys.js |
| showMemory | 26648 | 6 | — | 0410-memory-keys.js |
| memOp | 26660 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26677 | 3 | — | 0410-memory-keys.js |
| memAdd | 26680 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26731 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26748 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26758 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26764 | 5 | — | 0420-what-is-new.js |
| closeNews | 26771 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26772 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26817 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26840 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26841 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26844 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26855 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26857 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26886 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26896 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26901 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26910 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26960 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26962 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26978 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26987 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26996 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27014 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27036 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27054 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27063 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27080 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27083 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27089 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27098 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27108 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27119 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27143 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27164 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27165 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27179 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27185 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27191 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27206 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27310 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27317 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27345 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27351 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27360 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27367 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27376 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27381 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27386 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27387 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27388 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27397 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27402 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27413 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27420 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27444 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27447 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27464 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27495 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27502 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27505 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27508 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27512 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27523 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27542 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27761 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27779 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27781 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27789 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27792 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27801 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27808 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27815 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27843 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27844 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27848 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27860 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27874 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27936 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27969 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28058 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28071 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28104 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28167 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28169 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28205 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28238 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28251 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28265 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28326 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28336 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28346 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28449 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28524 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28574 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28647 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28687 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28692 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28698 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28756 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28765 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28789 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28793 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28839 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28854 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28858 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28864 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28870 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28916 | 1 | — | 0450-conversion.js |
| fuelFrom | 28917 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28920 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28939 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28941 | 5 | — | 0460-statistics-1.js |
| statNum | 28947 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28962 | 5 | — | 0460-statistics-1.js |
| statVal | 28971 | 4 | — | 0460-statistics-1.js |
| statPlain | 28983 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28994 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29006 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29018 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29031 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29038 | 4 | — | 0460-statistics-1.js |
| statMedian | 29048 | 1 | — | 0460-statistics-1.js |
| statSum | 29052 | 5 | — | 0460-statistics-1.js |
| statOne | 29058 | 17 | — | 0460-statistics-1.js |
| allSame | 29078 | 1 | — | 0460-statistics-1.js |
| statLine | 29081 | 17 | — | 0460-statistics-1.js |
| statR2 | 29100 | 10 | — | 0460-statistics-1.js |
| statModels | 29111 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29230 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29240 | 14 | — | 0460-statistics-1.js |
| slipKey | 29282 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29284 | 155 | — | 0460-statistics-1.js |
| importDecode | 29454 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29471 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29492 | 7 | — | 0460-statistics-1.js |
| importParse | 29500 | 33 | — | 0460-statistics-1.js |
| importFailText | 29533 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29544 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29559 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29634 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29658 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29664 | 2 | — | 0460-statistics-1.js |
| noteWord | 29668 | 1 | — | 0460-statistics-1.js |
| noteUses | 29670 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29684 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30360 | 9 | — | 0460-statistics-1.js |
| DISTS | 30370 | 7 | — | 0460-statistics-1.js |
| distCheck | 30379 | 7 | — | 0460-statistics-1.js |
| distPdf | 30387 | 14 | — | 0460-statistics-1.js |
| distMoments | 30422 | 7 | — | 0470-statistics-2.js |
| distRange | 30429 | 8 | — | 0470-statistics-2.js |
| distExpr | 30443 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30460 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30503 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30531 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30547 | 8 | — | 0470-statistics-2.js |
| tickNum | 30555 | 1 | — | 0470-statistics-2.js |
| binStep | 30559 | 10 | — | 0470-statistics-2.js |
| statPoly | 30570 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30591 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30593 | 1 | — | 0470-statistics-2.js |
| statsNow | 30599 | 1 | — | 0470-statistics-2.js |
| statsWith | 30606 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30618 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30641 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30655 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31393 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31778 | 1 | — | 0480-tools-1.js |
| toolMatches | 31779 | 6 | — | 0480-tools-1.js |
| toolTexts | 31790 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31803 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31812 | 4 | — | 0480-tools-1.js |
| toolMoment | 31821 | 1 | — | 0480-tools-1.js |
| toolCopy | 31822 | 1 | — | 0480-tools-1.js |
| toolKeep | 31823 | 1 | — | 0480-tools-1.js |
| toolMemo | 31825 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31826 | 1 | — | 0480-tools-1.js |
| itApi | 31827 | 8 | — | 0480-tools-1.js |
| loadCAD | 31836 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31842 | 4 | — | 0480-tools-1.js |
| cadApi | 31846 | 12 | — | 0480-tools-1.js |
| openCAD | 31858 | 4 | — | 0480-tools-1.js |
| pickCad | 31864 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31889 | 8 | — | 0480-tools-1.js |
| cadArrived | 31897 | 26 | — | 0480-tools-1.js |
| loadAR | 31924 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31927 | 4 | — | 0480-tools-1.js |
| arApi | 31933 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31940 | 3 | — | 0480-tools-1.js |
| loadTech | 31946 | 4 | — | 0480-tools-1.js |
| jsonOf | 31950 | 1 | — | 0480-tools-1.js |
| techApi | 31951 | 23 | — | 0480-tools-1.js |
| openTech | 31974 | 3 | — | 0480-tools-1.js |
| addToolLine | 31979 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31993 | 1 | — | 0480-tools-1.js |
| itKindOf | 31998 | 15 | — | 0480-tools-1.js |
| itWork | 32013 | 4 | — | 0480-tools-1.js |
| itPreview | 32018 | 8 | — | 0480-tools-1.js |
| itCommit | 32027 | 8 | — | 0480-tools-1.js |
| updateItBand | 32038 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32054 | 3 | — | 0480-tools-1.js |
| useTool | 32057 | 11 | — | 0480-tools-1.js |
| toolRow | 32068 | 5 | — | 0480-tools-1.js |
| openTools | 32073 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32139 | 2 | — | 0480-tools-1.js |
| PV | 32142 | 23 | — | 0480-tools-1.js |
| PHYS | 32167 | 144 | — | 0480-tools-1.js |
| sigDigits | 32312 | 8 | — | 0480-tools-1.js |
| sigRound | 32322 | 13 | — | 0480-tools-1.js |
| unitShow | 32336 | 1 | — | 0480-tools-1.js |
| supNum | 32337 | 1 | — | 0480-tools-1.js |
| unitDim | 32340 | 8 | — | 0480-tools-1.js |
| physValue | 32350 | 14 | — | 0480-tools-1.js |
| physParse | 32365 | 6 | — | 0480-tools-1.js |
| physSolve | 32372 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32413 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32614 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32615 | 1 | — | 0480-tools-1.js |
| prRng | 32618 | 5 | — | 0480-tools-1.js |
| prGcd | 32623 | 1 | — | 0480-tools-1.js |
| prQ | 32624 | 1 | — | 0480-tools-1.js |
| prQtext | 32625 | 1 | — | 0480-tools-1.js |
| prPoly | 32628 | 9 | — | 0480-tools-1.js |
| prMake | 32638 | 75 | — | 0480-tools-1.js |
| prSteps | 32714 | 1 | — | 0480-tools-1.js |
| prAsk | 32715 | 6 | — | 0480-tools-1.js |
| prAnswer | 32722 | 8 | — | 0480-tools-1.js |
| prParts | 32731 | 7 | — | 0480-tools-1.js |
| prJudge | 32739 | 23 | — | 0480-tools-1.js |
| prHint | 32763 | 11 | — | 0480-tools-1.js |
| prRedo | 32774 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32775 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32776 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32780 | 2 | — | 0480-tools-1.js |
| prIsIT | 32782 | 1 | — | 0480-tools-1.js |
| prSub | 32783 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32784 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32785 | 76 | — | 0480-tools-1.js |
| prAskIT | 32861 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32887 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32899 | 18 | — | 0480-tools-1.js |
| prHintIT | 32918 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32946 | 32 | — | 0480-tools-1.js |
| itGoName | 33094 | 6 | — | 0490-tools-2.js |
| itGo | 33100 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33105 | 23 | — | 0490-tools-2.js |
| openITIndex | 33128 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33142 | 13 | — | 0490-tools-2.js |
| prPrint | 33155 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33165 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33275 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33359 | 1 | — | 0490-tools-2.js |
| cardOf | 33368 | 1 | — | 0490-tools-2.js |
| levelName | 33369 | 1 | — | 0490-tools-2.js |
| openLearn | 33370 | 30 | — | 0490-tools-2.js |
| cardGraph | 33401 | 34 | — | 0490-tools-2.js |
| cardExample | 33439 | 18 | — | 0490-tools-2.js |
| cardSection | 33457 | 1 | — | 0490-tools-2.js |
| symLearned | 33474 | 1 | — | 0490-tools-2.js |
| symDictInto | 33475 | 26 | — | 0490-tools-2.js |
| symExample | 33505 | 7 | — | 0490-tools-2.js |
| symSlider | 33513 | 25 | — | 0490-tools-2.js |
| openSymCard | 33539 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33566 | 33 | — | 0490-tools-2.js |
| openCard | 33600 | 34 | — | 0490-tools-2.js |
| autoArgs | 33635 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33645 | 27 | — | 0490-tools-2.js |
| keyWhere | 33676 | 8 | — | 0490-tools-2.js |
| howShown | 33684 | 1 | — | 0490-tools-2.js |
| howGo | 33685 | 1 | — | 0490-tools-2.js |
| howRow | 33686 | 9 | — | 0490-tools-2.js |
| cardForLine | 33696 | 24 | — | 0490-tools-2.js |
| cardKeys | 33721 | 1 | — | 0490-tools-2.js |
| cardHow | 33726 | 7 | — | 0490-tools-2.js |
| lsE | 33734 | 1 | — | 0490-tools-2.js |
| lsS | 33735 | 1 | — | 0490-tools-2.js |
| lessonFill | 33746 | 10 | — | 0490-tools-2.js |
| prHow | 33757 | 1 | — | 0490-tools-2.js |
| unitSheet | 33760 | 10 | — | 0490-tools-2.js |
| newestLine | 33773 | 1 | — | 0490-tools-2.js |
| openToolId | 33774 | 1 | — | 0490-tools-2.js |
| open3dTry | 33775 | 7 | — | 0490-tools-2.js |
| needLine | 33782 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33783 | 36 | — | 0490-tools-2.js |
| openAppCard | 33819 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33838 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33843 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33851 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33863 | 8 | — | 0500-lists.js |
| openLists | 33871 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33881 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33947 | 2 | — | 0510-result-actions.js |
| copyActs | 33949 | 1 | — | 0510-result-actions.js |
| valueSheet | 33950 | 6 | — | 0510-result-actions.js |
| resultSheet | 33964 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33977 | 7 | — | 0510-result-actions.js |
| keepResult | 33991 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34164 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34369 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34406 | 11 | — | 0520-settings.js |
| fitBar | 34423 | 8 | — | 0520-settings.js |
| fitEntry | 34441 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34457 | 10 | — | 0520-settings.js |
| precisionSheet | 34468 | 14 | — | 0520-settings.js |
| cycle | 34482 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34508 | 5 | — | 0530-about.js |
| shareApp | 34514 | 6 | — | 0530-about.js |
| sendFeedback | 34522 | 9 | — | 0530-about.js |
| openAbout | 34531 | 51 | — | 0530-about.js |
| loadLicenses | 34583 | 10 | — | 0530-about.js |
| openLicenses | 34593 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34623 | 1 | — | 0540-pro.js |
| proPrompt | 34629 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34666 | 5 | — | 0540-pro.js |
| openTerms | 34674 | 1 | — | 0540-pro.js |
| cautionLine | 34680 | 4 | — | 0540-pro.js |
| joinSentences | 34685 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34690 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34702 | 1 | — | 0540-pro.js |
| PRO_LINE | 34704 | 24 | — | 0540-pro.js |
| PRO_INFO | 34729 | 32 | — | 0540-pro.js |
| proFeatures | 34765 | 7 | — | 0540-pro.js |
| proIco | 34795 | 6 | — | 0540-pro.js |
| freeFeatures | 34802 | 6 | — | 0540-pro.js |
| openPro | 34808 | 7 | — | 0540-pro.js |
| proStrip | 34819 | 18 | — | 0540-pro.js |
| fillPro | 34837 | 78 | — | 0540-pro.js |
| buyPro | 34915 | 4 | — | 0540-pro.js |
| restorePro | 34919 | 5 | — | 0540-pro.js |
| proChanged | 34925 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34941 | 30 | — | 0550-export.js |
| plainNumber | 34976 | 4 | — | 0550-export.js |
| clearHistImport | 34988 | 4 | histImport | 0550-export.js |
| importHistory | 34992 | 6 | histImport | 0550-export.js |
| csvContext | 35013 | 6 | — | 0550-export.js |
| readContext | 35019 | 13 | — | 0550-export.js |
| mapSnapshot | 35032 | 1 | — | 0550-export.js |
| fitFormOk | 35037 | 1 | — | 0550-export.js |
| histArith | 35043 | 28 | — | 0550-export.js |
| histValueOk | 35071 | 1 | — | 0550-export.js |
| histDec | 35079 | 1 | — | 0550-export.js |
| histKindCell | 35087 | 1 | — | 0550-export.js |
| histValueCell | 35094 | 1 | — | 0550-export.js |
| histSolFits | 35097 | 9 | — | 0550-export.js |
| histValueFits | 35109 | 21 | — | 0550-export.js |
| histToolFromFile | 35134 | 15 | — | 0550-export.js |
| histKeyExpr | 35150 | 1 | — | 0550-export.js |
| histFromComma | 35152 | 7 | — | 0550-export.js |
| histFromFile | 35163 | 6 | — | 0550-export.js |
| histExprFromFile | 35172 | 4 | — | 0550-export.js |
| histMinute | 35178 | 1 | — | 0550-export.js |
| histFileSame | 35191 | 23 | — | 0550-export.js |
| histAnswerKey | 35217 | 6 | — | 0550-export.js |
| histSameLine | 35226 | 2 | — | 0550-export.js |
| renumberRead | 35232 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35247 | 6 | — | 0550-export.js |
| parseHistoryFile | 35254 | 91 | — | 0550-export.js |
| histCsvKey | 35370 | 1 | — | 0550-export.js |
| readHistoryFile | 35379 | 85 | histPinned | 0550-export.js |
| historyFileText | 35468 | 1 | — | 0550-export.js |
| exportHistory | 35471 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35502 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35507 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35515 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35525 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35531 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35540 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35558 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35588 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35611 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35618 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35653 | 7 | — | 0570-back-pause.js |
| resetKeys | 35664 | 5 | — | 0570-back-pause.js |
| resetSheet | 35669 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35694 | 12 | — | 0570-back-pause.js |
| undoReady | 35708 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35712 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35714 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35717 | 7 | — | 0570-back-pause.js |
| resetAll | 35724 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35754 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35763 | 23 | — | 0570-back-pause.js |
| defsOf | 35786 | 1 | — | 0570-back-pause.js |
| namesGone | 35788 | 10 | — | 0570-back-pause.js |
| putBackLater | 35801 | 7 | — | 0570-back-pause.js |
| lostSheet | 35810 | 10 | — | 0570-back-pause.js |
| resetUndo | 35820 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35881 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35890 | 4 | — | 0570-back-pause.js |
| plainObj | 35894 | 1 | — | 0570-back-pause.js |
| keptInner | 35896 | 1 | — | 0570-back-pause.js |
| nameOk | 35898 | 1 | — | 0570-back-pause.js |
| textOk | 35899 | 1 | — | 0570-back-pause.js |
| defVarOk | 35900 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35901 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35904 | 2 | — | 0570-back-pause.js |
| backupValue | 35907 | 57 | — | 0570-back-pause.js |
| backupCheck | 35967 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36016 | 4 | — | 0570-back-pause.js |
| utf8Size | 36041 | 10 | — | 0570-back-pause.js |
| megabytes | 36051 | 1 | — | 0570-back-pause.js |
| groupedInt | 36052 | 1 | — | 0570-back-pause.js |
| backupOver | 36054 | 35 | — | 0570-back-pause.js |
| backupData | 36090 | 24 | — | 0570-back-pause.js |
| backupExport | 36114 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36151 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36165 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36183 | 13 | — | 0570-back-pause.js |
| backupArrived | 36197 | 7 | — | 0570-back-pause.js |
| backupSheet | 36205 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36235 | 1 | — | 0570-back-pause.js |
| defineEach | 36237 | 12 | — | 0570-back-pause.js |
| backupApply | 36249 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36300 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36301 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36334 | 3 | — | 0580-boot.js |
| activeSkin | 36337 | 1 | — | 0580-boot.js |
| skinFace | 36339 | 6 | — | 0580-boot.js |
| openSettingAt | 36346 | 8 | — | 0580-boot.js |
| openThemes | 36355 | 5 | — | 0580-boot.js |
| closeSkinTip | 36365 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36366 | 21 | skinTip | 0580-boot.js |
| tellBars | 36390 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36400 | 7 | — | 0580-boot.js |
| addKeyHint | 36408 | 4 | — | 0580-boot.js |
| syncKeyHints | 36412 | 6 | — | 0580-boot.js |
| fitKeyHints | 36420 | 13 | — | 0580-boot.js |
| applyTheme | 36434 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36465 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36489 | 20 | — | 0580-boot.js |
| chooseLanguage | 36512 | 5 | — | 0580-boot.js |
| langAutoLabel | 36518 | 5 | — | 0580-boot.js |
| langAutoNote | 36523 | 1 | — | 0580-boot.js |
| setLanguage | 36524 | 25 | — | 0580-boot.js |
| boot | 36573 | 28 | — | 0580-boot.js |
| startupMark | 36606 | 8 | — | 0580-boot.js |
| startEngine | 36614 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
