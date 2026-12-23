# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,774、ページの関数の一番上の関数 1,634、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22868 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30730 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29764 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24255 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5093 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22612 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25691 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27635 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13500 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31482 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34285 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16422 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24907 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21698 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32530 | 193 | tools | 0480-tools-1.js |
| openWhole | 8858 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19016 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20691 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19782 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16645 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21490 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11218 | 157 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29364 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32283 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16165 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17208 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26031 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4572 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15918 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14198 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11384 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1728 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2718 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27869 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1595 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10588 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1735 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2223 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2459 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26201 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7987 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2683 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26329 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29637 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1732 | 48 | 2 | keepLine, releaseKept |
| histSel | 1710 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1737 | 7 | 2 | liveCell, liveCellOff |
| page | 2019 | 7 | 2 | setPage, settingsChanged |
| sugData | 12319 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1712 | 5 | 2 | memAdd, memOp |
| backupTip | 36401 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1710 | 4 | 2 | closeNews, showNews |
| fromBand | 1738 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5062 | 4 | 2 | commit, commitWork |
| ansLater | 554 | 3 | 2 | ansAgain, ansBack |
| committing | 5062 | 3 | 2 | commit, commitWork |
| skinTip | 36466 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1710 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1737 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1808 | 2 | 2 | autoFold, foldKeys |
| refitT | 772 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 853 | 1 | 2 | openSettings, saveSettings |
| livePending | 1736 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5062 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11761 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12319 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35111 | 1 | 2 | clearHistImport, importHistory |
| S | 821 | 81 | 1 | openSettings |
| NF | 892 | 44 | 1 | applyNumFmt |
| commaMode | 892 | 35 | 1 | applyNumFmt |
| engineReady | 3349 | 11 | 1 | startEngine |
| ansNos | 1612 | 9 | 1 | setAnsNos |
| PRO | 1161 | 6 | 1 | proChanged |
| keysFolded | 2267 | 6 | 1 | foldKeys |
| dualKeys | 2223 | 5 | 1 | applyDualKeys |
| histTouching | 1751 | 4 | 1 | histTouchEnd |
| rpnKeys | 2178 | 4 | 1 | buildKeypad |
| digitsSeen | 27073 | 4 | 1 | digitsMark |
| histReveal | 1741 | 3 | 1 | revealHistLine |
| pinch | 1868 | 3 | 1 | bindPinch |
| engineName | 34624 | 3 | 1 | startEngine |
| toastTimer | 344 | 2 | 1 | toast |
| ansFromPage | 564 | 2 | 1 | setAnsFromPage |
| liveRes | 1736 | 2 | 1 | showPreview |
| progEl | 2395 | 2 | 1 | progBand |
| previewTimer | 3349 | 2 | 1 | exprChanged |
| busyTimer | 5062 | 2 | 1 | commitWork |
| flashTimer | 5378 | 2 | 1 | flashRecorded |
| heldTimer | 375 | 1 | 1 | heldNote |
| fitScales | 772 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 334 | 1 | — | 0020-helpers.js |
| trf | 337 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| toast | 347 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 376 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 381 | 4 | — | 0020-helpers.js |
| copyText | 387 | 4 | — | 0020-helpers.js |
| openUrl | 391 | 4 | — | 0020-helpers.js |
| manualLang | 405 | 1 | — | 0020-helpers.js |
| manualUrl | 406 | 1 | — | 0020-helpers.js |
| manualPdf | 407 | 1 | — | 0020-helpers.js |
| loadManual | 408 | 11 | — | 0020-helpers.js |
| openManualWeb | 420 | 4 | — | 0020-helpers.js |
| openManual | 425 | 13 | — | 0020-helpers.js |
| renderManual | 438 | 32 | — | 0020-helpers.js |
| manualGo | 470 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 570 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 750 | 1 | — | 0040-settings.js |
| clampText | 751 | 1 | — | 0040-settings.js |
| textFactor | 752 | 1 | — | 0040-settings.js |
| textScale | 753 | 1 | — | 0040-settings.js |
| histScale | 754 | 1 | — | 0040-settings.js |
| wrapMode | 762 | 1 | — | 0040-settings.js |
| wrapChars | 763 | 1 | — | 0040-settings.js |
| applyWrap | 764 | 5 | — | 0040-settings.js |
| applyTextSize | 773 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 789 | 5 | refitT | 0040-settings.js |
| setTextFactor | 796 | 8 | — | 0040-settings.js |
| saveSettings | 854 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 874 | 4 | — | 0050-number-format.js |
| localeFormat | 881 | 11 | — | 0050-number-format.js |
| groupLike | 899 | 14 | — | 0050-number-format.js |
| applyNumFmt | 914 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 946 | 14 | — | 0050-number-format.js |
| isDigit | 960 | 1 | — | 0050-number-format.js |
| ungroupDots | 966 | 5 | — | 0050-number-format.js |
| unApart | 974 | 1 | — | 0050-number-format.js |
| toInternal | 975 | 12 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 991 | 1 | — | 0050-number-format.js |
| answerDisplay | 993 | 1 | — | 0050-number-format.js |
| withSigns | 994 | 7 | — | 0050-number-format.js |
| displayed | 1001 | 8 | — | 0050-number-format.js |
| mathSource | 1026 | 13 | — | 0050-number-format.js |
| commaMath | 1040 | 17 | — | 0050-number-format.js |
| decSign | 1058 | 1 | — | 0050-number-format.js |
| digitSpaces | 1070 | 23 | — | 0050-number-format.js |
| groupedRun | 1096 | 11 | — | 0050-number-format.js |
| barsProblem | 1110 | 5 | — | 0050-number-format.js |
| formatProblem | 1116 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1162 | 8 | — | 0060-pro.js |
| proOffered | 1170 | 1 | — | 0060-pro.js |
| hasPro | 1171 | 1 | — | 0060-pro.js |
| proGate | 1242 | 6 | — | 0060-pro.js |
| maxPrecision | 1248 | 1 | — | 0060-pro.js |
| try3dLeft | 1258 | 4 | — | 0060-pro.js |
| can3d | 1262 | 1 | — | 0060-pro.js |
| may3d | 1264 | 1 | — | 0060-pro.js |
| open3dOk | 1266 | 6 | — | 0060-pro.js |
| startTry3d | 1272 | 6 | — | 0060-pro.js |
| endTry3d | 1279 | 7 | — | 0060-pro.js |
| showTry3d | 1286 | 1 | — | 0060-pro.js |
| trycadLeft | 1291 | 1 | — | 0060-pro.js |
| trycadMark | 1295 | 1 | — | 0060-pro.js |
| trycadWasOn | 1296 | 1 | — | 0060-pro.js |
| cadOk | 1297 | 12 | — | 0060-pro.js |
| endTrycad | 1309 | 6 | — | 0060-pro.js |
| left3d | 1317 | 6 | — | 0060-pro.js |
| reviewApi | 1347 | 4 | — | 0060-pro.js |
| reviewRec | 1351 | 1 | — | 0060-pro.js |
| installTime | 1359 | 6 | — | 0060-pro.js |
| reviewWhy | 1366 | 22 | — | 0060-pro.js |
| reviewMoment | 1389 | 6 | — | 0060-pro.js |
| askReview | 1395 | 6 | — | 0060-pro.js |
| reviewNote | 1401 | 1 | — | 0060-pro.js |
| noteUse | 1407 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1412 | 9 | — | 0060-pro.js |
| reviewDone | 1422 | 7 | — | 0060-pro.js |
| decimalsOnly | 1436 | 1 | — | 0060-pro.js |
| optsFor | 1437 | 4 | — | 0060-pro.js |
| addNotes | 1444 | 4 | — | 0060-pro.js |
| exactBeside | 1451 | 4 | — | 0060-pro.js |
| plainerForms | 1455 | 17 | — | 0060-pro.js |
| engineOpts | 1472 | 7 | — | 0060-pro.js |
| timeLimit | 1502 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1520 | 14 | — | 0070-history.js |
| histLineCheck | 1560 | 16 | — | 0070-history.js |
| validAnsNo | 1576 | 1 | — | 0070-history.js |
| histNoOf | 1594 | 1 | — | 0070-history.js |
| numberLines | 1597 | 6 | histNo | 0070-history.js |
| ansSkip | 1611 | 1 | — | 0070-history.js |
| setAnsNos | 1620 | 4 | ansNos | 0070-history.js |
| ansOf | 1626 | 13 | — | 0070-history.js |
| ansFollowHistory | 1641 | 12 | — | 0070-history.js |
| ansNowIndex | 1654 | 6 | — | 0070-history.js |
| ansNowAt | 1661 | 6 | — | 0070-history.js |
| toAsk | 1682 | 1 | — | 0070-history.js |
| askUses | 1683 | 16 | — | 0070-history.js |
| saveHistoryNow | 1700 | 1 | — | 0070-history.js |
| trimHistory | 1703 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1762 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1768 | 1 | — | 0080-elements-1.js |
| histUser | 1769 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1770 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1796 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1811 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1822 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1844 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1850 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1869 | 1 | — | 0080-elements-1.js |
| pinchApply | 1872 | 9 | — | 0080-elements-1.js |
| freezeLong | 1885 | 9 | — | 0080-elements-1.js |
| thawLong | 1894 | 1 | — | 0080-elements-1.js |
| bindPinch | 1895 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2005 | 1 | — | 0080-elements-1.js |
| makeKey | 2044 | 44 | — | 0080-elements-1.js |
| bindPress | 2091 | 26 | — | 0080-elements-1.js |
| openVarPop | 2120 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2134 | 1 | — | 0080-elements-1.js |
| symPage | 2138 | 23 | — | 0080-elements-1.js |
| symFields | 2162 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2179 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2225 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2248 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2249 | 12 | — | 0080-elements-1.js |
| foldKeys | 2268 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2284 | 35 | — | 0080-elements-1.js |
| setPage | 2319 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2332 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2345 | 9 | — | 0080-elements-1.js |
| progOn | 2365 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2366 | 4 | — | 0080-elements-1.js |
| progType | 2371 | 7 | — | 0080-elements-1.js |
| progInt | 2379 | 5 | — | 0080-elements-1.js |
| progParts | 2384 | 11 | — | 0080-elements-1.js |
| progBand | 2396 | 10 | progEl | 0080-elements-1.js |
| progSave | 2406 | 1 | — | 0080-elements-1.js |
| rpnClean | 2422 | 10 | — | 0080-elements-1.js |
| rpnItem | 2433 | 8 | — | 0080-elements-1.js |
| rpnLine | 2442 | 1 | — | 0080-elements-1.js |
| rpnFill | 2444 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2451 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2458 | 1 | — | 0080-elements-1.js |
| rpnSave | 2460 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2461 | 1 | — | 0080-elements-1.js |
| rpnKey | 2465 | 7 | — | 0080-elements-1.js |
| rpnArg | 2475 | 14 | — | 0080-elements-1.js |
| rpnWork | 2492 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2502 | 1 | — | 0080-elements-1.js |
| rpnTake | 2503 | 15 | — | 0080-elements-1.js |
| rpnOp | 2518 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2543 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2554 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2565 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2571 | 7 | — | 0080-elements-1.js |
| rpnShown | 2582 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2595 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2626 | 6 | — | 0080-elements-1.js |
| progRefresh | 2633 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2638 | 37 | — | 0080-elements-1.js |
| offerUndo | 2684 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2689 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2707 | 8 | — | 0080-elements-1.js |
| tgt | 2719 | 1 | — | 0080-elements-1.js |
| targetChanged | 2720 | 1 | — | 0080-elements-1.js |
| boxSelected | 2722 | 1 | — | 0080-elements-1.js |
| insert | 2723 | 32 | — | 0080-elements-1.js |
| naturalKey | 2760 | 17 | — | 0080-elements-1.js |
| naturalMove | 2779 | 11 | — | 0080-elements-1.js |
| mlOn | 2797 | 1 | — | 0080-elements-1.js |
| mlSetup | 2808 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2837 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2839 | 1 | — | 0080-elements-1.js |
| mlFromField | 2842 | 12 | — | 0080-elements-1.js |
| mlChanged | 2855 | 12 | — | 0080-elements-1.js |
| mlWords | 2868 | 5 | — | 0080-elements-1.js |
| mlTeX | 2878 | 15 | — | 0080-elements-1.js |
| mlInsert | 2894 | 11 | — | 0080-elements-1.js |
| mlAction | 2906 | 9 | — | 0080-elements-1.js |
| action | 2915 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3005 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3123 | 14 | — | 0080-elements-1.js |
| autosize | 3137 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3159 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3166 | 15 | — | 0080-elements-1.js |
| revealX | 3181 | 15 | — | 0080-elements-1.js |
| focusExpr | 3196 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3214 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3254 | 1 | — | 0086-key-modes.js |
| kmParen | 3256 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3262 | 5 | — | 0086-key-modes.js |
| kmPlace | 3269 | 4 | — | 0086-key-modes.js |
| kmBuild | 3273 | 15 | — | 0086-key-modes.js |
| kmSet | 3288 | 4 | — | 0086-key-modes.js |
| kmSync | 3293 | 18 | — | 0086-key-modes.js |
| kmLeave | 3312 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3316 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3332 | 7 | — | 0090-elements-2.js |
| normalizeField | 3339 | 7 | — | 0090-elements-2.js |
| noteField | 3356 | 9 | — | 0090-elements-2.js |
| stepField | 3365 | 13 | — | 0090-elements-2.js |
| syncTyping | 3380 | 1 | — | 0090-elements-2.js |
| exprChanged | 3381 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3402 | 1 | — | 0090-elements-2.js |
| asRead | 3403 | 1 | — | 0090-elements-2.js |
| treeProblem | 3405 | 16 | — | 0090-elements-2.js |
| isOpen | 3422 | 1 | — | 0090-elements-2.js |
| updateMathView | 3426 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3456 | 8 | — | 0090-elements-2.js |
| mathMarks | 3467 | 9 | — | 0090-elements-2.js |
| naturalSource | 3479 | 8 | — | 0090-elements-2.js |
| revealAt | 3487 | 10 | — | 0090-elements-2.js |
| revealIn | 3498 | 5 | — | 0090-elements-2.js |
| inputNotes | 3535 | 74 | — | 0090-elements-2.js |
| withNotes | 3611 | 10 | — | 0090-elements-2.js |
| previewFor | 3623 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3648 | 9 | — | 0090-elements-2.js |
| previewRefs | 3660 | 9 | — | 0090-elements-2.js |
| runPreview | 3669 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3706 | 16 | — | 0090-elements-2.js |
| shownText | 3723 | 6 | — | 0090-elements-2.js |
| displayResult | 3729 | 6 | — | 0090-elements-2.js |
| copyResultText | 3737 | 5 | — | 0090-elements-2.js |
| latexOf | 3745 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3779 | 20 | — | 0090-elements-2.js |
| ungroupText | 3801 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3807 | 4 | — | 0090-elements-2.js |
| resultText | 3811 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3822 | 40 | — | 0090-elements-2.js |
| supText | 3875 | 1 | — | 0090-elements-2.js |
| topApprox | 3877 | 13 | — | 0090-elements-2.js |
| resultLines | 3891 | 7 | — | 0090-elements-2.js |
| hasUnits | 3899 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3905 | 7 | — | 0090-elements-2.js |
| numberNodes | 3915 | 41 | — | 0090-elements-2.js |
| plainInto | 3957 | 14 | — | 0090-elements-2.js |
| groupText | 3977 | 14 | — | 0090-elements-2.js |
| mathWords | 3995 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4059 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4090 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4127 | 7 | — | 0090-elements-2.js |
| showResult | 4134 | 20 | — | 0090-elements-2.js |
| showReply | 4154 | 1 | — | 0090-elements-2.js |
| fitLines | 4157 | 33 | — | 0090-elements-2.js |
| isMathWord | 4193 | 1 | — | 0090-elements-2.js |
| mathResult | 4196 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4336 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4337 | 6 | — | 0090-elements-2.js |
| localMessage | 4343 | 13 | — | 0090-elements-2.js |
| sayable | 4364 | 1 | — | 0090-elements-2.js |
| POLE | 4365 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4366 | 1 | — | 0090-elements-2.js |
| typedCall | 4368 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4372 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4383 | 1 | — | 0100-giac-1.js |
| casKind | 4387 | 4 | — | 0100-giac-1.js |
| lateReply | 4391 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4393 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4404 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4405 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4415 | 7 | — | 0100-giac-1.js |
| casHint | 4423 | 13 | — | 0100-giac-1.js |
| casLoad | 4439 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4443 | 9 | — | 0100-giac-1.js |
| casFailText | 4454 | 1 | — | 0100-giac-1.js |
| casPlain | 4461 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4462 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4467 | 6 | — | 0100-giac-1.js |
| casChecks | 4476 | 1 | — | 0100-giac-1.js |
| casSame | 4477 | 1 | — | 0100-giac-1.js |
| casClose | 4477 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4478 | 1 | — | 0100-giac-1.js |
| casCheck | 4478 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4485 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4515 | 21 | — | 0100-giac-1.js |
| casAngled | 4541 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4547 | 12 | — | 0100-giac-1.js |
| casSigned | 4562 | 9 | — | 0100-giac-1.js |
| casTry | 4572 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4718 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4741 | 64 | — | 0100-giac-1.js |
| whyNone | 4806 | 6 | — | 0100-giac-1.js |
| topArgs | 4813 | 10 | — | 0100-giac-1.js |
| orderNote | 4825 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4828 | 1 | — | 0100-giac-1.js |
| engineForm | 4829 | 1 | — | 0100-giac-1.js |
| exactAgain | 4840 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4851 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4889 | 15 | — | 0100-giac-1.js |
| quantityName | 4904 | 1 | — | 0100-giac-1.js |
| dimText | 4906 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4918 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4923 | 25 | — | 0100-giac-1.js |
| showPreview | 4956 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4968 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4969 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4970 | 36 | — | 0100-giac-1.js |
| inchHint | 5009 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5020 | 1 | — | 0100-giac-1.js |
| symbolNote | 5023 | 20 | — | 0100-giac-1.js |
| inchNote | 5043 | 11 | — | 0100-giac-1.js |
| cutMessage | 5055 | 6 | — | 0100-giac-1.js |
| commit | 5074 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5090 | 3 | — | 0100-giac-1.js |
| commitWork | 5093 | 264 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5372 | 1 | — | 0100-giac-1.js |
| keptStale | 5373 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5375 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5379 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5386 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5432 | 19 | — | 0100-giac-1.js |
| releaseKept | 5453 | 31 | kept | 0100-giac-1.js |
| keptCut | 5490 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5541 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5565 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5575 | 16 | — | 0100-giac-1.js |
| definitionMade | 5591 | 24 | — | 0100-giac-1.js |
| setInput | 5615 | 11 | — | 0100-giac-1.js |
| hasAns | 5632 | 1 | — | 0110-giac-2.js |
| ansResolved | 5633 | 14 | — | 0110-giac-2.js |
| ansAgain | 5652 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5676 | 7 | — | 0110-giac-2.js |
| announce | 5708 | 7 | — | 0110-giac-2.js |
| formBoxes | 5741 | 1 | — | 0110-giac-2.js |
| cfRow | 5743 | 1 | — | 0110-giac-2.js |
| cfCol | 5744 | 1 | — | 0110-giac-2.js |
| cfOp | 5745 | 1 | — | 0110-giac-2.js |
| cfBig | 5746 | 1 | — | 0110-giac-2.js |
| cfT | 5747 | 1 | — | 0110-giac-2.js |
| cfLbl | 5748 | 1 | — | 0110-giac-2.js |
| textWidth | 5848 | 1 | — | 0110-giac-2.js |
| cfTeX | 5850 | 1 | — | 0110-giac-2.js |
| renderTeX | 5851 | 4 | — | 0110-giac-2.js |
| scanBox | 5859 | 11 | — | 0110-giac-2.js |
| boxText | 5871 | 5 | — | 0110-giac-2.js |
| isName | 5876 | 1 | — | 0110-giac-2.js |
| asUnknown | 5879 | 5 | — | 0110-giac-2.js |
| formUnknown | 5887 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5889 | 9 | — | 0110-giac-2.js |
| formVar | 5899 | 5 | — | 0110-giac-2.js |
| formValue | 5904 | 10 | — | 0110-giac-2.js |
| eqNames | 5915 | 4 | — | 0110-giac-2.js |
| countEq | 5919 | 1 | — | 0110-giac-2.js |
| formProblems | 5921 | 36 | — | 0110-giac-2.js |
| formMissing | 5958 | 9 | — | 0110-giac-2.js |
| openForm | 5968 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6091 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6153 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6177 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6227 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6231 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6266 | 7 | — | 0110-giac-2.js |
| showCellPos | 6273 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6278 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6306 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6316 | 1 | — | 0110-giac-2.js |
| buildEquations | 6317 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6351 | 2 | — | 0110-giac-2.js |
| removeEquation | 6353 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6364 | 6 | — | 0110-giac-2.js |
| eqSide | 6371 | 5 | — | 0110-giac-2.js |
| solveExpr | 6376 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6390 | 4 | — | 0110-giac-2.js |
| closeForm | 6394 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6406 | 4 | — | 0110-giac-2.js |
| focusBox | 6413 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6422 | 11 | — | 0110-giac-2.js |
| formEnter | 6436 | 17 | — | 0110-giac-2.js |
| formChanged | 6453 | 68 | — | 0110-giac-2.js |
| revealResult | 6525 | 14 | — | 0110-giac-2.js |
| formInsert | 6540 | 17 | — | 0110-giac-2.js |
| formCalculate | 6557 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6590 | 8 | — | 0110-giac-2.js |
| formRestore | 6598 | 8 | — | 0110-giac-2.js |
| formRemember | 6607 | 19 | — | 0110-giac-2.js |
| keepDraft | 6629 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6634 | 5 | — | 0110-giac-2.js |
| formStep | 6640 | 14 | — | 0110-giac-2.js |
| formClear | 6654 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6665 | 23 | — | 0110-giac-2.js |
| matrixCells | 6689 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6699 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6712 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6729 | 11 | — | 0110-giac-2.js |
| pasteValue | 6742 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6750 | 10 | — | 0110-giac-2.js |
| pastedValues | 6761 | 12 | — | 0110-giac-2.js |
| pasteText | 6775 | 6 | — | 0110-giac-2.js |
| clipApi | 6784 | 1 | — | 0110-giac-2.js |
| clipShow | 6787 | 4 | — | 0110-giac-2.js |
| clipLook | 6791 | 8 | — | 0110-giac-2.js |
| clipPaste | 6799 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6812 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6879 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6888 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6917 | 27 | — | 0110-giac-2.js |
| parseBlock | 6944 | 17 | — | 0110-giac-2.js |
| formPaste | 6961 | 42 | — | 0110-giac-2.js |
| splitTop | 7005 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7016 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7059 | 9 | — | 0110-giac-2.js |
| hasX | 7074 | 1 | — | 0110-giac-2.js |
| r6 | 7075 | 1 | — | 0110-giac-2.js |
| eqVars | 7076 | 4 | — | 0110-giac-2.js |
| formGraphable | 7080 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7100 | 12 | — | 0110-giac-2.js |
| around | 7112 | 1 | — | 0110-giac-2.js |
| pairText | 7113 | 1 | — | 0110-giac-2.js |
| formGraph | 7114 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7198 | 11 | — | 0120-giac-3.js |
| plotSystem | 7210 | 15 | — | 0120-giac-3.js |
| matrixRows | 7236 | 15 | — | 0120-giac-3.js |
| graphRoute | 7251 | 39 | — | 0120-giac-3.js |
| graphOf | 7290 | 23 | — | 0120-giac-3.js |
| graphLabel | 7314 | 2 | — | 0120-giac-3.js |
| plottable | 7321 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7330 | 1 | — | 0120-giac-3.js |
| beforeClose | 7332 | 4 | — | 0120-giac-3.js |
| selectBox | 7338 | 17 | — | 0120-giac-3.js |
| firstPart | 7357 | 1 | — | 0120-giac-3.js |
| referenceParts | 7371 | 1 | — | 0120-giac-3.js |
| referenceText | 7372 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7373 | 1 | — | 0120-giac-3.js |
| lineRefs | 7375 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7376 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7403 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7405 | 20 | — | 0120-giac-3.js |
| putAns | 7428 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7439 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7441 | 1 | — | 0120-giac-3.js |
| rowValue | 7472 | 8 | — | 0120-giac-3.js |
| insertText | 7483 | 1 | — | 0120-giac-3.js |
| wrapValue | 7484 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7487 | 7 | — | 0120-giac-3.js |
| roundHowText | 7495 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7501 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7507 | 1 | — | 0120-giac-3.js |
| sureZeros | 7512 | 5 | — | 0120-giac-3.js |
| farFrom | 7518 | 8 | — | 0120-giac-3.js |
| halfUlp | 7527 | 1 | — | 0120-giac-3.js |
| keptValue | 7535 | 7 | — | 0120-giac-3.js |
| applyUnc | 7544 | 1 | — | 0120-giac-3.js |
| settlePM | 7549 | 1 | — | 0120-giac-3.js |
| settleUnc | 7554 | 22 | — | 0120-giac-3.js |
| pmRight | 7593 | 1 | — | 0120-giac-3.js |
| lossKind | 7594 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7609 | 1 | — | 0120-giac-3.js |
| lossFound | 7612 | 18 | — | 0120-giac-3.js |
| settleLoss | 7632 | 34 | — | 0120-giac-3.js |
| lossPreview | 7668 | 6 | — | 0120-giac-3.js |
| decParts | 7676 | 1 | — | 0120-giac-3.js |
| sigDigits | 7678 | 1 | — | 0120-giac-3.js |
| roundSig | 7680 | 1 | — | 0120-giac-3.js |
| decAgree | 7682 | 1 | — | 0120-giac-3.js |
| curPrecision | 7684 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7688 | 1 | — | 0120-giac-3.js |
| ansBack | 7704 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7722 | 1 | — | 0120-giac-3.js |
| bigGet | 7728 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7731 | 1 | — | 0120-giac-3.js |
| bigTried | 7732 | 1 | — | 0120-giac-3.js |
| hpGet | 7733 | 1 | — | 0120-giac-3.js |
| selUnc | 7737 | 5 | — | 0120-giac-3.js |
| lineUsable | 7743 | 1 | — | 0120-giac-3.js |
| refApprox | 7745 | 6 | — | 0120-giac-3.js |
| refineRefs | 7755 | 36 | — | 0120-giac-3.js |
| askExact | 7797 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7805 | 10 | — | 0120-giac-3.js |
| knowSure | 7817 | 26 | — | 0120-giac-3.js |
| sureRefs | 7844 | 1 | — | 0120-giac-3.js |
| lineAgain | 7850 | 1 | — | 0120-giac-3.js |
| ungrouped | 7851 | 1 | — | 0120-giac-3.js |
| bigExact | 7852 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7893 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7905 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7911 | 4 | — | 0120-giac-3.js |
| insertResult | 7916 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7954 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7963 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7965 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7971 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7972 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7980 | 1 | — | 0120-giac-3.js |
| renderHistory | 7988 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8027 | 4 | — | 0120-giac-3.js |
| drawOlder | 8031 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8046 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8050 | 12 | — | 0120-giac-3.js |
| historyItem | 8063 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8126 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8152 | 16 | — | 0120-giac-3.js |
| oneItems | 8174 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8175 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8176 | 11 | — | 0120-giac-3.js |
| oneLines | 8187 | 14 | — | 0120-giac-3.js |
| edgeFade | 8203 | 6 | — | 0120-giac-3.js |
| fadeSel | 8213 | 1 | — | 0120-giac-3.js |
| fadesIn | 8214 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8227 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8236 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8262 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8313 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8314 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8322 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8356 | 93 | — | 0120-giac-3.js |
| functionOfX | 8452 | 8 | — | 0120-giac-3.js |
| outerParens | 8461 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8480 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8539 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8549 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8559 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8572 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8576 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8588 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8590 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8603 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8606 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8626 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8632 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8633 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8640 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8670 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8671 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8675 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8693 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8811 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8858 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9044 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9106 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9138 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9159 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10273 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10287 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10290 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10296 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10297 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10314 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10318 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10319 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10331 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10341 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10403 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10443 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10572 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10614 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10621 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10622 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10634 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10635 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10636 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10637 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10643 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10669 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10677 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10743 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10785 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10794 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10803 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10812 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10822 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10836 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10852 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10857 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10869 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10870 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10872 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10875 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10881 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10894 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10895 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10897 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10904 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10922 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10933 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10938 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10952 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10967 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10981 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10982 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11031 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11033 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11076 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11094 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11102 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11123 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11124 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11136 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11152 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11186 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11200 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11207 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11208 | 7 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11218 | 157 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11376 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11385 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11403 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11412 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11433 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11439 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11460 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11466 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11476 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11491 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11523 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11528 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11567 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11596 | 17 | — | 0150-a-line-of-the.js |
| panel | 11615 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11660 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11733 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11741 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11762 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11767 | 14 | — | 0160-examples.js |
| runStarter | 11781 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11791 | 1 | — | 0160-examples.js |
| useExample | 11933 | 5 | — | 0160-examples.js |
| openExamples | 11938 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11972 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 12008 | 7 | — | 0170-catalogs.js |
| catName | 12052 | 1 | — | 0170-catalogs.js |
| openCatalog | 12171 | 73 | — | 0170-catalogs.js |
| localName | 12249 | 6 | — | 0170-catalogs.js |
| catalogRow | 12255 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12292 | 11 | — | 0170-catalogs.js |
| useItem | 12303 | 5 | — | 0170-catalogs.js |
| unitText | 12345 | 5 | — | 0170-catalogs.js |
| loadSugData | 12350 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12357 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12385 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12401 | 15 | — | 0170-catalogs.js |
| unitsIn | 12418 | 14 | — | 0170-catalogs.js |
| unitNote | 12432 | 1 | — | 0170-catalogs.js |
| conversionChips | 12467 | 13 | — | 0170-catalogs.js |
| nameChips | 12482 | 40 | — | 0170-catalogs.js |
| unitCategory | 12523 | 4 | — | 0170-catalogs.js |
| showSuggest | 12527 | 11 | — | 0170-catalogs.js |
| applySuggest | 12539 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12560 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12602 | 62 | — | 0170-catalogs.js |
| argContext | 12670 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12688 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12724 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12752 | 1 | — | 0180-plot.js |
| topParts | 12754 | 12 | — | 0180-plot.js |
| topEquals | 12767 | 9 | — | 0180-plot.js |
| polarText | 12779 | 1 | — | 0180-plot.js |
| lineItems | 12781 | 28 | — | 0180-plot.js |
| equal2dKey | 12813 | 1 | — | 0180-plot.js |
| equal2dFor | 12814 | 9 | — | 0180-plot.js |
| plotItems | 12823 | 7 | — | 0180-plot.js |
| itemDefines | 12833 | 1 | — | 0180-plot.js |
| boxKind | 12848 | 1 | — | 0180-plot.js |
| tRange | 12850 | 1 | — | 0180-plot.js |
| sampleCurve | 12852 | 27 | — | 0180-plot.js |
| marchCells | 12881 | 48 | — | 0180-plot.js |
| gridAxis | 12929 | 1 | — | 0180-plot.js |
| computeImplicit | 12931 | 50 | — | 0180-plot.js |
| implicitWindow | 12982 | 8 | — | 0180-plot.js |
| shownExpr | 12993 | 1 | — | 0180-plot.js |
| setItems | 12994 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13034 | 1 | — | 0190-sliders.js |
| sliderLetters | 13036 | 10 | — | 0190-sliders.js |
| withSliders | 13047 | 7 | — | 0190-sliders.js |
| sliderOf | 13057 | 9 | — | 0190-sliders.js |
| sliderSet | 13066 | 5 | — | 0190-sliders.js |
| sliderValues | 13071 | 5 | — | 0190-sliders.js |
| sliderShown | 13076 | 1 | — | 0190-sliders.js |
| sliderBox | 13079 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13207 | 22 | — | 0190-sliders.js |
| sliderGif | 13231 | 39 | — | 0190-sliders.js |
| frameWithBand | 13271 | 12 | — | 0190-sliders.js |
| closedCurve | 13285 | 6 | — | 0190-sliders.js |
| selfCrossings | 13297 | 35 | — | 0190-sliders.js |
| crossesItself | 13332 | 38 | — | 0190-sliders.js |
| overlapShare | 13373 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13409 | 1 | — | 0190-sliders.js |
| curveValue | 13410 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13426 | 23 | — | 0190-sliders.js |
| computeCurves | 13449 | 12 | — | 0190-sliders.js |
| curvesBox | 13462 | 8 | — | 0190-sliders.js |
| drawCurves | 13470 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13490 | 10 | — | 0190-sliders.js |
| openPlot | 13500 | 207 | — | 0190-sliders.js |
| openPlotWith | 13715 | 30 | — | 0190-sliders.js |
| askEngine | 13750 | 4 | — | 0190-sliders.js |
| askNumber | 13759 | 4 | — | 0190-sliders.js |
| askText | 13765 | 1 | — | 0190-sliders.js |
| withoutC | 13769 | 8 | — | 0190-sliders.js |
| applyPending | 13778 | 45 | — | 0190-sliders.js |
| compute | 13823 | 98 | — | 0190-sliders.js |
| autoView | 13921 | 50 | — | 0190-sliders.js |
| ctlRoom | 13972 | 4 | — | 0190-sliders.js |
| withoutRoom | 13977 | 5 | — | 0190-sliders.js |
| gifRoom | 13983 | 5 | — | 0190-sliders.js |
| niceStep | 13988 | 6 | — | 0190-sliders.js |
| fmt | 13995 | 7 | — | 0190-sliders.js |
| gridValues | 14004 | 8 | — | 0190-sliders.js |
| viewOk | 14013 | 4 | — | 0190-sliders.js |
| draw | 14017 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14128 | 27 | — | 0190-sliders.js |
| shortValue | 14157 | 10 | — | 0190-sliders.js |
| zoom | 14167 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14198 | 134 | — | 0190-sliders.js |
| showPoint | 14332 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14358 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14406 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14407 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14412 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14428 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14432 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14433 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14448 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14477 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14487 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14508 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14565 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14571 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14582 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14593 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14603 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14629 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14645 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14666 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14680 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14699 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14719 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14732 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14759 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14761 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14766 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14789 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14809 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14832 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14838 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14845 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14864 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14895 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14907 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14920 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14922 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14927 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14933 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14934 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14936 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14937 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14944 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14955 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14983 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15051 | 62 | — | 0230-area.js |
| syncAreaBox | 15114 | 8 | — | 0230-area.js |
| setAreaOpen | 15124 | 11 | — | 0230-area.js |
| revToggled | 15137 | 11 | — | 0230-area.js |
| revFailed | 15156 | 6 | — | 0230-area.js |
| revLit | 15162 | 1 | — | 0230-area.js |
| revTo3d | 15163 | 25 | — | 0230-area.js |
| revHint | 15190 | 13 | — | 0230-area.js |
| revReady | 15205 | 7 | — | 0230-area.js |
| buildShapes | 15216 | 27 | — | 0230-area.js |
| buildShapes2d | 15243 | 1 | — | 0230-area.js |
| drawShape2d | 15246 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15258 | 23 | — | 0230-area.js |
| areaG | 15281 | 1 | — | 0230-area.js |
| areaTyped | 15285 | 1 | — | 0230-area.js |
| areaPairChanged | 15286 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15358 | 16 | — | 0230-area.js |
| findCrossings | 15378 | 35 | — | 0230-area.js |
| crossingsOver | 15416 | 12 | — | 0230-area.js |
| niceNumber | 15430 | 14 | — | 0230-area.js |
| short | 15444 | 1 | — | 0230-area.js |
| splitRoots | 15446 | 8 | — | 0230-area.js |
| computeArea | 15457 | 11 | — | 0230-area.js |
| areaNotDrawn | 15469 | 10 | — | 0230-area.js |
| areaKey | 15480 | 4 | — | 0230-area.js |
| showAreaMode | 15484 | 7 | — | 0230-area.js |
| setAreaMode | 15491 | 11 | — | 0230-area.js |
| revealArea | 15503 | 9 | — | 0230-area.js |
| computeAreaOnly | 15513 | 75 | — | 0230-area.js |
| seriesY | 15590 | 11 | — | 0230-area.js |
| drawArea | 15601 | 88 | — | 0230-area.js |
| fmtK | 15690 | 5 | — | 0230-area.js |
| revState | 15696 | 4 | — | 0230-area.js |
| revUndoable | 15700 | 12 | — | 0230-area.js |
| revRestore | 15712 | 7 | — | 0230-area.js |
| revOpen | 15720 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15739 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15740 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15742 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15747 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15759 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15762 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15777 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15811 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15818 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15826 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15847 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15857 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15861 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15916 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15918 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16056 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16083 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16165 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16311 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16343 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16356 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16372 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16373 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16375 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16387 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16400 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16407 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16411 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16422 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16628 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16645 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16810 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16828 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16831 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16855 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16875 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16882 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16907 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16920 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16986 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17099 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17134 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17147 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17177 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17199 | 1 | — | 0260-volume.js |
| shapeTo3d | 17201 | 7 | — | 0260-volume.js |
| buildVolume3d | 17208 | 143 | — | 0260-volume.js |
| volumeAuto | 17353 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17365 | 6 | — | 0260-volume.js |
| drawSphere | 17373 | 26 | — | 0260-volume.js |
| clearVolume | 17400 | 8 | — | 0260-volume.js |
| setVolumeShade | 17410 | 15 | — | 0260-volume.js |
| solidNow | 17433 | 7 | — | 0260-volume.js |
| showSolidValues | 17440 | 17 | — | 0260-volume.js |
| solidRefresh | 17458 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17463 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17470 | 30 | — | 0260-volume.js |
| volumeSetup | 17501 | 10 | — | 0260-volume.js |
| realRegion | 17521 | 10 | — | 0260-volume.js |
| findRealRegion | 17531 | 58 | — | 0260-volume.js |
| signChanges | 17590 | 9 | — | 0260-volume.js |
| polar | 17599 | 1 | — | 0260-volume.js |
| regionExpr | 17602 | 6 | — | 0260-volume.js |
| regionNumeric | 17610 | 10 | — | 0260-volume.js |
| regionDigits | 17621 | 1 | — | 0260-volume.js |
| regionExact | 17627 | 1 | — | 0260-volume.js |
| regionIntegral | 17630 | 9 | — | 0260-volume.js |
| aboutValue | 17640 | 1 | — | 0260-volume.js |
| computeVolume | 17643 | 32 | — | 0260-volume.js |
| encOffer | 17678 | 9 | — | 0260-volume.js |
| computeSurface | 17689 | 64 | — | 0260-volume.js |
| encD | 17776 | 1 | — | 0260-volume.js |
| encGrid | 17778 | 5 | — | 0260-volume.js |
| encParts | 17784 | 22 | — | 0260-volume.js |
| encEdge | 17808 | 14 | — | 0260-volume.js |
| nearSimples | 17823 | 12 | — | 0260-volume.js |
| nearSimple | 17835 | 1 | — | 0260-volume.js |
| shiftSq | 17837 | 1 | — | 0260-volume.js |
| encValues | 17839 | 1 | — | 0260-volume.js |
| encRound | 17841 | 39 | — | 0260-volume.js |
| encRect | 17882 | 33 | — | 0260-volume.js |
| encSum | 17917 | 28 | — | 0260-volume.js |
| encNumeric | 17947 | 6 | — | 0260-volume.js |
| encText | 17954 | 12 | — | 0260-volume.js |
| encExpr | 17968 | 13 | — | 0260-volume.js |
| encIntegral | 17983 | 20 | — | 0260-volume.js |
| encRegion | 18006 | 34 | — | 0260-volume.js |
| computeEnclosed | 18041 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18131 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18132 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18145 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18157 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18178 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18180 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18280 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18353 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18370 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18370 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18372 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18379 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18394 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18402 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18408 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18442 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18452 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18464 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18548 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18554 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18563 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18635 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18637 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18646 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18671 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18702 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18768 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18788 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18801 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18812 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18813 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18819 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18869 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18870 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18876 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18900 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18909 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18940 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18947 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18950 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18957 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18975 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18979 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19003 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19010 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19015 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19016 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19200 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19213 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19263 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19271 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19287 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19321 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19339 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19340 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19347 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19353 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19365 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19370 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19385 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19404 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19425 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19475 | 10 | — | 0290-3d-plot-1.js |
| labText | 19486 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19489 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19490 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19501 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19516 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19521 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19540 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19555 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19584 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19586 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19588 | 1 | — | 0290-3d-plot-1.js |
| digits | 19590 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19600 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19604 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19611 | 29 | — | 0290-3d-plot-1.js |
| digText | 19641 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19650 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19652 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19654 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19658 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19670 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19750 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19759 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19775 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19782 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19955 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19982 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20011 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20032 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20044 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20057 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20070 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20128 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20131 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20160 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20238 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20269 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20310 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20355 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20362 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20368 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20377 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20382 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20388 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20389 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20390 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20394 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20395 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20396 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20404 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20456 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20480 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20537 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20567 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20598 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20622 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20629 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20684 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20691 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20902 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20921 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20964 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20967 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20968 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20970 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20974 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20980 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21095 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21144 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21164 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21299 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21312 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21369 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21490 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21655 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21698 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21898 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21919 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21921 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21932 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21951 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21982 | 1 | — | 0310-3d-plot-3.js |
| pp | 21984 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21987 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21994 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22004 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22011 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22049 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22089 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22097 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22104 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22134 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22136 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22143 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22160 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22174 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22249 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22364 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22434 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22463 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22516 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22541 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22600 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22612 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22864 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22868 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23651 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23664 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23685 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23716 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23936 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23939 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23948 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23949 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23951 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23955 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23961 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23972 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23973 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23986 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24019 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24033 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24053 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24076 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24100 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24121 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24136 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24156 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24182 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24192 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24216 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24229 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24255 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24792 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24798 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24800 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24819 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24877 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24881 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24887 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24895 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24907 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25111 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25114 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25117 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25118 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25119 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25145 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25152 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25164 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25173 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25193 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25216 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25222 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25226 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25245 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25283 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25327 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25361 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25363 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25364 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25370 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25372 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25384 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25397 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25409 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25420 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25439 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25452 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25474 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25481 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25493 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25498 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25543 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25571 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25586 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25623 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25691 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25911 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25936 | 14 | — | 0380-user-definitions.js |
| noteNames | 25951 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25967 | 27 | — | 0380-user-definitions.js |
| renameDef | 25998 | 9 | — | 0380-user-definitions.js |
| defsNow | 26008 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26014 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26030 | 1 | — | 0380-user-definitions.js |
| openDefs | 26031 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26175 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26183 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26202 | 9 | — | 0390-exchange-rates.js |
| openRates | 26211 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26245 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26255 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26256 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26265 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26276 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26286 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26330 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26351 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26363 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26376 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26389 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26390 | 28 | — | 0400-history-search-selection.js |
| selKey | 26423 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26424 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26448 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26473 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26481 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26510 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26518 | 12 | — | 0400-history-search-selection.js |
| selMore | 26530 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26603 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26608 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26620 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26621 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26637 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26646 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26671 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26696 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26710 | 7 | — | 0410-memory-keys.js |
| showMemory | 26717 | 9 | — | 0410-memory-keys.js |
| memOp | 26732 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26749 | 3 | — | 0410-memory-keys.js |
| memAdd | 26752 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26807 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26812 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26829 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26839 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26845 | 5 | — | 0420-what-is-new.js |
| closeNews | 26852 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26853 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26904 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26927 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26928 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26931 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26942 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26944 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26973 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26983 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26988 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26997 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27047 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27049 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27065 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27074 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27083 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27101 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27123 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27141 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27150 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27167 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27170 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27176 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27185 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27195 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27206 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27230 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27251 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27252 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27266 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27272 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27278 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27293 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27397 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27404 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27432 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27438 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27447 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27454 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27461 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27463 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27469 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27474 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27479 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27480 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27481 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27490 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27495 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27506 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27513 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27537 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27540 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27557 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27588 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27595 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27598 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27601 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27605 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27616 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27635 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27854 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27872 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27874 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27882 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27885 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27894 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27901 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27908 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27936 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27937 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27941 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27953 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27967 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28029 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28062 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28150 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28163 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28196 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28260 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28262 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28300 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28309 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28310 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28326 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28329 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28331 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28344 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28348 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28349 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28353 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28412 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28422 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28432 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28530 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28604 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28653 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28727 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28767 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28773 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28831 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28838 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28840 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28860 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28861 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28862 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28864 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28868 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28914 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28929 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28933 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28939 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28945 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28991 | 1 | — | 0450-conversion.js |
| fuelFrom | 28992 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28995 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29014 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29016 | 5 | — | 0460-statistics-1.js |
| statNum | 29022 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29037 | 5 | — | 0460-statistics-1.js |
| statVal | 29046 | 4 | — | 0460-statistics-1.js |
| statPlain | 29058 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29069 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29081 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29093 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29106 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29113 | 4 | — | 0460-statistics-1.js |
| statMedian | 29123 | 1 | — | 0460-statistics-1.js |
| statSum | 29127 | 5 | — | 0460-statistics-1.js |
| statOne | 29133 | 17 | — | 0460-statistics-1.js |
| allSame | 29153 | 1 | — | 0460-statistics-1.js |
| statLine | 29156 | 17 | — | 0460-statistics-1.js |
| statR2 | 29175 | 10 | — | 0460-statistics-1.js |
| statModels | 29186 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29305 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29315 | 19 | — | 0460-statistics-1.js |
| slipKey | 29362 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29364 | 155 | — | 0460-statistics-1.js |
| importDecode | 29534 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29551 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29572 | 7 | — | 0460-statistics-1.js |
| importParse | 29580 | 33 | — | 0460-statistics-1.js |
| importFailText | 29613 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29624 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29639 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29714 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29738 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29744 | 2 | — | 0460-statistics-1.js |
| noteWord | 29748 | 1 | — | 0460-statistics-1.js |
| noteUses | 29750 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29764 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30435 | 9 | — | 0460-statistics-1.js |
| DISTS | 30445 | 7 | — | 0460-statistics-1.js |
| distCheck | 30454 | 7 | — | 0460-statistics-1.js |
| distPdf | 30462 | 14 | — | 0460-statistics-1.js |
| distMoments | 30497 | 7 | — | 0470-statistics-2.js |
| distRange | 30504 | 8 | — | 0470-statistics-2.js |
| distExpr | 30518 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30535 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30578 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30606 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30622 | 8 | — | 0470-statistics-2.js |
| tickNum | 30630 | 1 | — | 0470-statistics-2.js |
| binStep | 30634 | 10 | — | 0470-statistics-2.js |
| statPoly | 30645 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30666 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30668 | 1 | — | 0470-statistics-2.js |
| statsNow | 30674 | 1 | — | 0470-statistics-2.js |
| statsWith | 30681 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30693 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30716 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30730 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31468 | 5 | — | 0470-statistics-2.js |
| convertPane | 31475 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31482 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31894 | 1 | — | 0480-tools-1.js |
| toolMatches | 31895 | 6 | — | 0480-tools-1.js |
| toolTexts | 31906 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31919 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31928 | 4 | — | 0480-tools-1.js |
| toolMoment | 31937 | 1 | — | 0480-tools-1.js |
| toolCopy | 31938 | 1 | — | 0480-tools-1.js |
| toolKeep | 31939 | 1 | — | 0480-tools-1.js |
| toolMemo | 31941 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31942 | 1 | — | 0480-tools-1.js |
| itApi | 31943 | 8 | — | 0480-tools-1.js |
| loadCAD | 31952 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31958 | 4 | — | 0480-tools-1.js |
| cadApi | 31962 | 12 | — | 0480-tools-1.js |
| openCAD | 31974 | 4 | — | 0480-tools-1.js |
| pickCad | 31980 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32005 | 8 | — | 0480-tools-1.js |
| cadArrived | 32013 | 26 | — | 0480-tools-1.js |
| loadAR | 32040 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32043 | 4 | — | 0480-tools-1.js |
| arApi | 32049 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32056 | 3 | — | 0480-tools-1.js |
| loadTech | 32062 | 4 | — | 0480-tools-1.js |
| jsonOf | 32066 | 1 | — | 0480-tools-1.js |
| techApi | 32067 | 23 | — | 0480-tools-1.js |
| openTech | 32090 | 3 | — | 0480-tools-1.js |
| addToolLine | 32095 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32109 | 1 | — | 0480-tools-1.js |
| itKindOf | 32114 | 15 | — | 0480-tools-1.js |
| itWork | 32129 | 4 | — | 0480-tools-1.js |
| itPreview | 32134 | 8 | — | 0480-tools-1.js |
| itCommit | 32143 | 8 | — | 0480-tools-1.js |
| updateItBand | 32154 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32170 | 3 | — | 0480-tools-1.js |
| useTool | 32173 | 11 | — | 0480-tools-1.js |
| toolRow | 32184 | 5 | — | 0480-tools-1.js |
| openTools | 32189 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32255 | 2 | — | 0480-tools-1.js |
| PV | 32258 | 23 | — | 0480-tools-1.js |
| PHYS | 32283 | 144 | — | 0480-tools-1.js |
| sigDigits | 32428 | 8 | — | 0480-tools-1.js |
| sigRound | 32438 | 13 | — | 0480-tools-1.js |
| unitShow | 32452 | 1 | — | 0480-tools-1.js |
| supNum | 32453 | 1 | — | 0480-tools-1.js |
| unitDim | 32456 | 8 | — | 0480-tools-1.js |
| physValue | 32466 | 15 | — | 0480-tools-1.js |
| physParse | 32482 | 6 | — | 0480-tools-1.js |
| physSolve | 32489 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32530 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32731 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32732 | 1 | — | 0480-tools-1.js |
| prRng | 32735 | 5 | — | 0480-tools-1.js |
| prGcd | 32740 | 1 | — | 0480-tools-1.js |
| prQ | 32741 | 1 | — | 0480-tools-1.js |
| prQtext | 32742 | 1 | — | 0480-tools-1.js |
| prPoly | 32745 | 9 | — | 0480-tools-1.js |
| prMake | 32755 | 75 | — | 0480-tools-1.js |
| prSteps | 32831 | 1 | — | 0480-tools-1.js |
| prAsk | 32832 | 6 | — | 0480-tools-1.js |
| prAnswer | 32839 | 8 | — | 0480-tools-1.js |
| prParts | 32848 | 7 | — | 0480-tools-1.js |
| prJudge | 32856 | 23 | — | 0480-tools-1.js |
| prHint | 32880 | 11 | — | 0480-tools-1.js |
| prRedo | 32891 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32892 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32893 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32897 | 2 | — | 0480-tools-1.js |
| prIsIT | 32899 | 1 | — | 0480-tools-1.js |
| prSub | 32900 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32901 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32902 | 76 | — | 0480-tools-1.js |
| prAskIT | 32978 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33004 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33016 | 18 | — | 0480-tools-1.js |
| prHintIT | 33035 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33063 | 32 | — | 0480-tools-1.js |
| itGoName | 33211 | 6 | — | 0490-tools-2.js |
| itGo | 33217 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33222 | 23 | — | 0490-tools-2.js |
| openITIndex | 33245 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33259 | 13 | — | 0490-tools-2.js |
| prPrint | 33272 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33282 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33392 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33476 | 1 | — | 0490-tools-2.js |
| cardOf | 33485 | 1 | — | 0490-tools-2.js |
| levelName | 33486 | 1 | — | 0490-tools-2.js |
| openLearn | 33487 | 30 | — | 0490-tools-2.js |
| cardGraph | 33518 | 34 | — | 0490-tools-2.js |
| cardExample | 33556 | 18 | — | 0490-tools-2.js |
| cardSection | 33574 | 1 | — | 0490-tools-2.js |
| symLearned | 33591 | 1 | — | 0490-tools-2.js |
| symDictInto | 33592 | 26 | — | 0490-tools-2.js |
| symExample | 33622 | 7 | — | 0490-tools-2.js |
| symSlider | 33630 | 25 | — | 0490-tools-2.js |
| openSymCard | 33656 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33683 | 33 | — | 0490-tools-2.js |
| openCard | 33717 | 34 | — | 0490-tools-2.js |
| autoArgs | 33752 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33762 | 27 | — | 0490-tools-2.js |
| keyWhere | 33793 | 8 | — | 0490-tools-2.js |
| howShown | 33801 | 1 | — | 0490-tools-2.js |
| howGo | 33802 | 1 | — | 0490-tools-2.js |
| howRow | 33803 | 9 | — | 0490-tools-2.js |
| cardForLine | 33813 | 24 | — | 0490-tools-2.js |
| cardKeys | 33838 | 1 | — | 0490-tools-2.js |
| cardHow | 33843 | 7 | — | 0490-tools-2.js |
| lsE | 33851 | 1 | — | 0490-tools-2.js |
| lsS | 33852 | 1 | — | 0490-tools-2.js |
| ownText | 33854 | 1 | — | 0490-tools-2.js |
| lessonFill | 33865 | 10 | — | 0490-tools-2.js |
| prHow | 33877 | 1 | — | 0490-tools-2.js |
| unitSheet | 33880 | 10 | — | 0490-tools-2.js |
| newestLine | 33893 | 1 | — | 0490-tools-2.js |
| openToolId | 33894 | 1 | — | 0490-tools-2.js |
| open3dTry | 33895 | 7 | — | 0490-tools-2.js |
| needLine | 33902 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33903 | 36 | — | 0490-tools-2.js |
| openAppCard | 33939 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33958 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33963 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33971 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33983 | 8 | — | 0500-lists.js |
| openLists | 33991 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34001 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34068 | 2 | — | 0510-result-actions.js |
| copyActs | 34070 | 1 | — | 0510-result-actions.js |
| valueSheet | 34071 | 6 | — | 0510-result-actions.js |
| resultSheet | 34085 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34098 | 7 | — | 0510-result-actions.js |
| keepResult | 34112 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34285 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34490 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34530 | 1 | — | 0520-settings.js |
| updateChips | 34531 | 12 | — | 0520-settings.js |
| fitBar | 34549 | 8 | — | 0520-settings.js |
| fitEntry | 34567 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34583 | 10 | — | 0520-settings.js |
| precisionSheet | 34594 | 14 | — | 0520-settings.js |
| cycle | 34608 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34634 | 5 | — | 0530-about.js |
| shareApp | 34640 | 6 | — | 0530-about.js |
| sendFeedback | 34648 | 9 | — | 0530-about.js |
| openAbout | 34657 | 51 | — | 0530-about.js |
| loadLicenses | 34709 | 10 | — | 0530-about.js |
| openLicenses | 34719 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34749 | 1 | — | 0540-pro.js |
| proPrompt | 34755 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34792 | 5 | — | 0540-pro.js |
| openTerms | 34800 | 1 | — | 0540-pro.js |
| cautionLine | 34806 | 4 | — | 0540-pro.js |
| joinSentences | 34811 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34816 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34828 | 1 | — | 0540-pro.js |
| PRO_LINE | 34830 | 24 | — | 0540-pro.js |
| PRO_INFO | 34855 | 32 | — | 0540-pro.js |
| proFeatures | 34891 | 7 | — | 0540-pro.js |
| proIco | 34921 | 6 | — | 0540-pro.js |
| freeFeatures | 34928 | 6 | — | 0540-pro.js |
| openPro | 34934 | 7 | — | 0540-pro.js |
| proStrip | 34945 | 18 | — | 0540-pro.js |
| fillPro | 34963 | 78 | — | 0540-pro.js |
| buyPro | 35041 | 4 | — | 0540-pro.js |
| restorePro | 35045 | 5 | — | 0540-pro.js |
| proChanged | 35051 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35067 | 30 | — | 0550-export.js |
| plainNumber | 35102 | 4 | — | 0550-export.js |
| clearHistImport | 35114 | 4 | histImport | 0550-export.js |
| importHistory | 35118 | 6 | histImport | 0550-export.js |
| csvContext | 35139 | 6 | — | 0550-export.js |
| readContext | 35145 | 13 | — | 0550-export.js |
| mapSnapshot | 35158 | 1 | — | 0550-export.js |
| fitFormOk | 35163 | 1 | — | 0550-export.js |
| histArith | 35164 | 1 | — | 0550-export.js |
| histValueOk | 35165 | 1 | — | 0550-export.js |
| saysExact | 35168 | 1 | — | 0550-export.js |
| keptValueOk | 35169 | 1 | — | 0550-export.js |
| histDec | 35177 | 1 | — | 0550-export.js |
| histKindCell | 35185 | 1 | — | 0550-export.js |
| histValueCell | 35192 | 1 | — | 0550-export.js |
| histSolFits | 35195 | 9 | — | 0550-export.js |
| histValueFits | 35207 | 21 | — | 0550-export.js |
| histToolFromFile | 35232 | 15 | — | 0550-export.js |
| exprForm | 35251 | 1 | — | 0550-export.js |
| histKeyExpr | 35252 | 1 | — | 0550-export.js |
| histFromComma | 35254 | 7 | — | 0550-export.js |
| histFromFile | 35265 | 6 | — | 0550-export.js |
| histExprFromFile | 35274 | 4 | — | 0550-export.js |
| histMinute | 35280 | 1 | — | 0550-export.js |
| histFileSame | 35293 | 23 | — | 0550-export.js |
| histAnswerKey | 35319 | 6 | — | 0550-export.js |
| histSameLine | 35328 | 2 | — | 0550-export.js |
| renumberRead | 35334 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35349 | 6 | — | 0550-export.js |
| parseHistoryFile | 35356 | 91 | — | 0550-export.js |
| histCsvKey | 35472 | 1 | — | 0550-export.js |
| readHistoryFile | 35481 | 85 | histPinned | 0550-export.js |
| historyFileText | 35570 | 1 | — | 0550-export.js |
| exportHistory | 35573 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35604 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35609 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35617 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35627 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35633 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35642 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35660 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35690 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35713 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35720 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35755 | 7 | — | 0570-back-pause.js |
| resetKeys | 35766 | 5 | — | 0570-back-pause.js |
| resetSheet | 35771 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35796 | 12 | — | 0570-back-pause.js |
| undoReady | 35810 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35814 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35816 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35819 | 7 | — | 0570-back-pause.js |
| resetAll | 35826 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35856 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35865 | 23 | — | 0570-back-pause.js |
| defsOf | 35888 | 1 | — | 0570-back-pause.js |
| namesGone | 35890 | 10 | — | 0570-back-pause.js |
| putBackLater | 35903 | 7 | — | 0570-back-pause.js |
| lostSheet | 35912 | 10 | — | 0570-back-pause.js |
| resetUndo | 35922 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35983 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35992 | 4 | — | 0570-back-pause.js |
| plainObj | 35996 | 1 | — | 0570-back-pause.js |
| keptInner | 35998 | 1 | — | 0570-back-pause.js |
| nameOk | 36000 | 1 | — | 0570-back-pause.js |
| textOk | 36001 | 1 | — | 0570-back-pause.js |
| defVarOk | 36002 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36003 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36006 | 2 | — | 0570-back-pause.js |
| backupValue | 36009 | 57 | — | 0570-back-pause.js |
| backupCheck | 36069 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36118 | 4 | — | 0570-back-pause.js |
| utf8Size | 36143 | 10 | — | 0570-back-pause.js |
| megabytes | 36153 | 1 | — | 0570-back-pause.js |
| groupedInt | 36154 | 1 | — | 0570-back-pause.js |
| backupOver | 36156 | 35 | — | 0570-back-pause.js |
| backupData | 36192 | 24 | — | 0570-back-pause.js |
| backupExport | 36216 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36253 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36267 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36285 | 13 | — | 0570-back-pause.js |
| backupArrived | 36299 | 7 | — | 0570-back-pause.js |
| backupSheet | 36307 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36337 | 1 | — | 0570-back-pause.js |
| defineEach | 36339 | 12 | — | 0570-back-pause.js |
| backupApply | 36351 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36402 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36403 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36436 | 3 | — | 0580-boot.js |
| activeSkin | 36439 | 1 | — | 0580-boot.js |
| skinFace | 36441 | 6 | — | 0580-boot.js |
| openSettingAt | 36448 | 8 | — | 0580-boot.js |
| openThemes | 36457 | 5 | — | 0580-boot.js |
| closeSkinTip | 36467 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36468 | 21 | skinTip | 0580-boot.js |
| tellBars | 36492 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36502 | 7 | — | 0580-boot.js |
| addKeyHint | 36510 | 4 | — | 0580-boot.js |
| syncKeyHints | 36514 | 6 | — | 0580-boot.js |
| fitKeyHints | 36522 | 13 | — | 0580-boot.js |
| applyTheme | 36536 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36567 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36591 | 20 | — | 0580-boot.js |
| chooseLanguage | 36614 | 5 | — | 0580-boot.js |
| langAutoLabel | 36620 | 5 | — | 0580-boot.js |
| langAutoNote | 36625 | 1 | — | 0580-boot.js |
| setLanguage | 36626 | 25 | — | 0580-boot.js |
| boot | 36675 | 29 | — | 0580-boot.js |
| startupMark | 36709 | 8 | — | 0580-boot.js |
| startEngine | 36717 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
