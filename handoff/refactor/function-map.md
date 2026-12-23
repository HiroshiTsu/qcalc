# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,769、ページの関数の一番上の関数 1,634、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22870 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30727 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29761 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24257 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5093 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22614 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25693 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27637 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13498 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31479 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34282 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16424 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24909 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21700 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32527 | 193 | tools | 0480-tools-1.js |
| openWhole | 8858 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19018 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20693 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19784 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16647 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21492 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11218 | 157 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29361 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32280 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16167 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17210 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26033 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4572 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15920 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14200 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11384 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1728 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2718 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27871 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1595 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10588 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1735 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2223 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2459 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26203 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7987 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2683 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26331 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29634 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1732 | 48 | 2 | keepLine, releaseKept |
| histSel | 1710 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1737 | 7 | 2 | liveCell, liveCellOff |
| page | 2019 | 7 | 2 | setPage, settingsChanged |
| sugData | 12319 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1712 | 5 | 2 | memAdd, memOp |
| backupTip | 36396 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1710 | 4 | 2 | closeNews, showNews |
| fromBand | 1738 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5062 | 4 | 2 | commit, commitWork |
| ansLater | 554 | 3 | 2 | ansAgain, ansBack |
| committing | 5062 | 3 | 2 | commit, commitWork |
| skinTip | 36461 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1710 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1737 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1808 | 2 | 2 | autoFold, foldKeys |
| refitT | 772 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 853 | 1 | 2 | openSettings, saveSettings |
| livePending | 1736 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5062 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11761 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12319 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35108 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27075 | 4 | 1 | digitsMark |
| histReveal | 1741 | 3 | 1 | revealHistLine |
| pinch | 1868 | 3 | 1 | bindPinch |
| engineName | 34621 | 3 | 1 | startEngine |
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
| lineItems | 12779 | 28 | — | 0180-plot.js |
| equal2dKey | 12811 | 1 | — | 0180-plot.js |
| equal2dFor | 12812 | 9 | — | 0180-plot.js |
| plotItems | 12821 | 7 | — | 0180-plot.js |
| itemDefines | 12831 | 1 | — | 0180-plot.js |
| boxKind | 12846 | 1 | — | 0180-plot.js |
| tRange | 12848 | 1 | — | 0180-plot.js |
| sampleCurve | 12850 | 27 | — | 0180-plot.js |
| marchCells | 12879 | 48 | — | 0180-plot.js |
| gridAxis | 12927 | 1 | — | 0180-plot.js |
| computeImplicit | 12929 | 50 | — | 0180-plot.js |
| implicitWindow | 12980 | 8 | — | 0180-plot.js |
| shownExpr | 12991 | 1 | — | 0180-plot.js |
| setItems | 12992 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13032 | 1 | — | 0190-sliders.js |
| sliderLetters | 13034 | 10 | — | 0190-sliders.js |
| withSliders | 13045 | 7 | — | 0190-sliders.js |
| sliderOf | 13055 | 9 | — | 0190-sliders.js |
| sliderSet | 13064 | 5 | — | 0190-sliders.js |
| sliderValues | 13069 | 5 | — | 0190-sliders.js |
| sliderShown | 13074 | 1 | — | 0190-sliders.js |
| sliderBox | 13077 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13205 | 22 | — | 0190-sliders.js |
| sliderGif | 13229 | 39 | — | 0190-sliders.js |
| frameWithBand | 13269 | 12 | — | 0190-sliders.js |
| closedCurve | 13283 | 6 | — | 0190-sliders.js |
| selfCrossings | 13295 | 35 | — | 0190-sliders.js |
| crossesItself | 13330 | 38 | — | 0190-sliders.js |
| overlapShare | 13371 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13407 | 1 | — | 0190-sliders.js |
| curveValue | 13408 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13424 | 23 | — | 0190-sliders.js |
| computeCurves | 13447 | 12 | — | 0190-sliders.js |
| curvesBox | 13460 | 8 | — | 0190-sliders.js |
| drawCurves | 13468 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13488 | 10 | — | 0190-sliders.js |
| openPlot | 13498 | 207 | — | 0190-sliders.js |
| openPlotWith | 13713 | 30 | — | 0190-sliders.js |
| askEngine | 13748 | 4 | — | 0190-sliders.js |
| askNumber | 13757 | 4 | — | 0190-sliders.js |
| askText | 13763 | 1 | — | 0190-sliders.js |
| withoutC | 13767 | 8 | — | 0190-sliders.js |
| applyPending | 13776 | 45 | — | 0190-sliders.js |
| compute | 13821 | 98 | — | 0190-sliders.js |
| autoView | 13919 | 50 | — | 0190-sliders.js |
| ctlRoom | 13970 | 4 | — | 0190-sliders.js |
| withoutRoom | 13975 | 5 | — | 0190-sliders.js |
| gifRoom | 13981 | 5 | — | 0190-sliders.js |
| niceStep | 13986 | 6 | — | 0190-sliders.js |
| engineNum | 13993 | 3 | — | 0190-sliders.js |
| fmt | 13997 | 7 | — | 0190-sliders.js |
| gridValues | 14006 | 8 | — | 0190-sliders.js |
| viewOk | 14015 | 4 | — | 0190-sliders.js |
| draw | 14019 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14130 | 27 | — | 0190-sliders.js |
| shortValue | 14159 | 10 | — | 0190-sliders.js |
| zoom | 14169 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14200 | 134 | — | 0190-sliders.js |
| showPoint | 14334 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14360 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14408 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14409 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14414 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14430 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14434 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14435 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14450 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14479 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14489 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14510 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14562 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14573 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14584 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14595 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14605 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14631 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14647 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14668 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14682 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14701 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14721 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14734 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14761 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14763 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14768 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14781 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14791 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14811 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14834 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14840 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14847 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14866 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14897 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14909 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14922 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14924 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14929 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14935 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14936 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14938 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14939 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14946 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14957 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14985 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15053 | 62 | — | 0230-area.js |
| syncAreaBox | 15116 | 8 | — | 0230-area.js |
| setAreaOpen | 15126 | 11 | — | 0230-area.js |
| revToggled | 15139 | 11 | — | 0230-area.js |
| revFailed | 15158 | 6 | — | 0230-area.js |
| revLit | 15164 | 1 | — | 0230-area.js |
| revTo3d | 15165 | 25 | — | 0230-area.js |
| revHint | 15192 | 13 | — | 0230-area.js |
| revReady | 15207 | 7 | — | 0230-area.js |
| buildShapes | 15218 | 27 | — | 0230-area.js |
| buildShapes2d | 15245 | 1 | — | 0230-area.js |
| drawShape2d | 15248 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15260 | 23 | — | 0230-area.js |
| areaG | 15283 | 1 | — | 0230-area.js |
| areaTyped | 15287 | 1 | — | 0230-area.js |
| areaPairChanged | 15288 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15360 | 16 | — | 0230-area.js |
| findCrossings | 15380 | 35 | — | 0230-area.js |
| crossingsOver | 15418 | 12 | — | 0230-area.js |
| niceNumber | 15432 | 14 | — | 0230-area.js |
| short | 15446 | 1 | — | 0230-area.js |
| splitRoots | 15448 | 8 | — | 0230-area.js |
| computeArea | 15459 | 11 | — | 0230-area.js |
| areaNotDrawn | 15471 | 10 | — | 0230-area.js |
| areaKey | 15482 | 4 | — | 0230-area.js |
| showAreaMode | 15486 | 7 | — | 0230-area.js |
| setAreaMode | 15493 | 11 | — | 0230-area.js |
| revealArea | 15505 | 9 | — | 0230-area.js |
| computeAreaOnly | 15515 | 75 | — | 0230-area.js |
| seriesY | 15592 | 11 | — | 0230-area.js |
| drawArea | 15603 | 88 | — | 0230-area.js |
| fmtK | 15692 | 5 | — | 0230-area.js |
| revState | 15698 | 4 | — | 0230-area.js |
| revUndoable | 15702 | 12 | — | 0230-area.js |
| revRestore | 15714 | 7 | — | 0230-area.js |
| revOpen | 15722 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15741 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15742 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15744 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15749 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15761 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15764 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15779 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15813 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15820 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15828 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15849 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15859 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15863 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15918 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15920 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16058 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16085 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16167 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16313 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16345 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16358 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16374 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16375 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16377 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16389 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16402 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16409 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16413 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16424 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16630 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16647 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16812 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16830 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16833 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16857 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16877 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16884 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16909 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16922 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16988 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17101 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17136 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17149 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17179 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17201 | 1 | — | 0260-volume.js |
| shapeTo3d | 17203 | 7 | — | 0260-volume.js |
| buildVolume3d | 17210 | 143 | — | 0260-volume.js |
| volumeAuto | 17355 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17367 | 6 | — | 0260-volume.js |
| drawSphere | 17375 | 26 | — | 0260-volume.js |
| clearVolume | 17402 | 8 | — | 0260-volume.js |
| setVolumeShade | 17412 | 15 | — | 0260-volume.js |
| solidNow | 17435 | 7 | — | 0260-volume.js |
| showSolidValues | 17442 | 17 | — | 0260-volume.js |
| solidRefresh | 17460 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17465 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17472 | 30 | — | 0260-volume.js |
| volumeSetup | 17503 | 10 | — | 0260-volume.js |
| realRegion | 17523 | 10 | — | 0260-volume.js |
| findRealRegion | 17533 | 58 | — | 0260-volume.js |
| signChanges | 17592 | 9 | — | 0260-volume.js |
| polar | 17601 | 1 | — | 0260-volume.js |
| regionExpr | 17604 | 6 | — | 0260-volume.js |
| regionNumeric | 17612 | 10 | — | 0260-volume.js |
| regionDigits | 17623 | 1 | — | 0260-volume.js |
| regionExact | 17629 | 1 | — | 0260-volume.js |
| regionIntegral | 17632 | 9 | — | 0260-volume.js |
| aboutValue | 17642 | 1 | — | 0260-volume.js |
| computeVolume | 17645 | 32 | — | 0260-volume.js |
| encOffer | 17680 | 9 | — | 0260-volume.js |
| computeSurface | 17691 | 64 | — | 0260-volume.js |
| encD | 17778 | 1 | — | 0260-volume.js |
| encGrid | 17780 | 5 | — | 0260-volume.js |
| encParts | 17786 | 22 | — | 0260-volume.js |
| encEdge | 17810 | 14 | — | 0260-volume.js |
| nearSimples | 17825 | 12 | — | 0260-volume.js |
| nearSimple | 17837 | 1 | — | 0260-volume.js |
| shiftSq | 17839 | 1 | — | 0260-volume.js |
| encValues | 17841 | 1 | — | 0260-volume.js |
| encRound | 17843 | 39 | — | 0260-volume.js |
| encRect | 17884 | 33 | — | 0260-volume.js |
| encSum | 17919 | 28 | — | 0260-volume.js |
| encNumeric | 17949 | 6 | — | 0260-volume.js |
| encText | 17956 | 12 | — | 0260-volume.js |
| encExpr | 17970 | 13 | — | 0260-volume.js |
| encIntegral | 17985 | 20 | — | 0260-volume.js |
| encRegion | 18008 | 34 | — | 0260-volume.js |
| computeEnclosed | 18043 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18133 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18134 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18147 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18159 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18180 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18182 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18282 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18355 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18372 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18372 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18374 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18381 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18396 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18404 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18410 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18444 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18454 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18466 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18550 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18556 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18565 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18637 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18639 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18648 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18673 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18704 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18770 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18790 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18803 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18814 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18815 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18821 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18871 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18872 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18878 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18902 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18911 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18942 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18949 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18952 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18959 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18977 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18981 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19005 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19012 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19017 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19018 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19202 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19215 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19265 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19273 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19289 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19323 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19341 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19342 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19349 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19355 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19367 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19372 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19387 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19406 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19427 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19477 | 10 | — | 0290-3d-plot-1.js |
| labText | 19488 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19491 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19492 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19503 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19518 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19523 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19542 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19557 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19586 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19588 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19590 | 1 | — | 0290-3d-plot-1.js |
| digits | 19592 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19602 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19606 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19613 | 29 | — | 0290-3d-plot-1.js |
| digText | 19643 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19652 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19654 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19656 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19660 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19672 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19752 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19761 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19777 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19784 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19957 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19984 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20013 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20034 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20046 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20059 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20072 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20130 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20133 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20162 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20240 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20271 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20312 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20357 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20364 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20370 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20379 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20384 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20390 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20391 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20392 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20396 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20397 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20398 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20406 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20458 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20482 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20539 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20569 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20600 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20624 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20631 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20686 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20693 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20904 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20923 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20966 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20969 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20970 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20972 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20976 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20982 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21097 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21146 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21166 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21301 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21314 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21371 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21492 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21657 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21700 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21900 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21921 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21923 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21934 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21953 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21984 | 1 | — | 0310-3d-plot-3.js |
| pp | 21986 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21989 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21996 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22006 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22013 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22051 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22091 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22099 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22106 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22136 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22138 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22145 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22162 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22176 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22251 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22366 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22436 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22465 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22518 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22543 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22602 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22614 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22866 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22870 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23653 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23666 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23687 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23718 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23941 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23950 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23951 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23953 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23956 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23957 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23963 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23975 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23988 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24021 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24035 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24055 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24078 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24102 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24123 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24138 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24158 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24184 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24194 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24218 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24231 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24257 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24794 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24800 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24802 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24821 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24879 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24883 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24889 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24897 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24909 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25113 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25116 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25119 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25120 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25121 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25147 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25154 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25166 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25175 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25195 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25218 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25224 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25228 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25247 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25285 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25329 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25363 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25365 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25366 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25372 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25374 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25386 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25399 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25411 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25422 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25441 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25454 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25476 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25483 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25495 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25500 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25545 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25573 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25588 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25625 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25693 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25913 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25938 | 14 | — | 0380-user-definitions.js |
| noteNames | 25953 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25969 | 27 | — | 0380-user-definitions.js |
| renameDef | 26000 | 9 | — | 0380-user-definitions.js |
| defsNow | 26010 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26016 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26032 | 1 | — | 0380-user-definitions.js |
| openDefs | 26033 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26177 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26185 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26204 | 9 | — | 0390-exchange-rates.js |
| openRates | 26213 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26247 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26257 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26258 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26267 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26278 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26288 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26332 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26353 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26365 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26378 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26391 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26392 | 28 | — | 0400-history-search-selection.js |
| selKey | 26425 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26426 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26450 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26475 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26483 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26512 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26520 | 12 | — | 0400-history-search-selection.js |
| selMore | 26532 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26605 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26610 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26622 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26623 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26639 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26648 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26673 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26698 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26712 | 7 | — | 0410-memory-keys.js |
| showMemory | 26719 | 9 | — | 0410-memory-keys.js |
| memOp | 26734 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26751 | 3 | — | 0410-memory-keys.js |
| memAdd | 26754 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26809 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26814 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26831 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26841 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26847 | 5 | — | 0420-what-is-new.js |
| closeNews | 26854 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26855 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26906 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26929 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26930 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26933 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26944 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26946 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26975 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26985 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26990 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26999 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27049 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27051 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27067 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27076 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27085 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27103 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27125 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27143 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27152 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27169 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27172 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27178 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27187 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27197 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27208 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27232 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27253 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27254 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27268 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27274 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27280 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27295 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27399 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27406 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27434 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27440 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27449 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27456 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27463 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27465 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27471 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27476 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27481 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27482 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27483 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27492 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27497 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27508 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27515 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27539 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27542 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27559 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27590 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27597 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27600 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27603 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27607 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27618 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27637 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27856 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27874 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27876 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27884 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27887 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27896 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27903 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27910 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27938 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27939 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27943 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27955 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27969 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28031 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28064 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28152 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28165 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28198 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28262 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28264 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28302 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28309 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28321 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28329 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28331 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28333 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28346 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28350 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28351 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28355 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28414 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28424 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28434 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28532 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28606 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28655 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28729 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28769 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28775 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28833 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28840 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28842 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28862 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28863 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28864 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28869 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28870 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28916 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28931 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28935 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28941 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28947 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28993 | 1 | — | 0450-conversion.js |
| fuelFrom | 28994 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28997 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29016 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29018 | 5 | — | 0460-statistics-1.js |
| statNum | 29024 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29039 | 5 | — | 0460-statistics-1.js |
| statVal | 29048 | 4 | — | 0460-statistics-1.js |
| statPlain | 29060 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29071 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29083 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29095 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29108 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29115 | 4 | — | 0460-statistics-1.js |
| statMedian | 29125 | 1 | — | 0460-statistics-1.js |
| statSum | 29129 | 5 | — | 0460-statistics-1.js |
| statOne | 29135 | 17 | — | 0460-statistics-1.js |
| allSame | 29155 | 1 | — | 0460-statistics-1.js |
| statLine | 29158 | 17 | — | 0460-statistics-1.js |
| statR2 | 29177 | 10 | — | 0460-statistics-1.js |
| statModels | 29188 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29307 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29317 | 14 | — | 0460-statistics-1.js |
| slipKey | 29359 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29361 | 155 | — | 0460-statistics-1.js |
| importDecode | 29531 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29548 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29569 | 7 | — | 0460-statistics-1.js |
| importParse | 29577 | 33 | — | 0460-statistics-1.js |
| importFailText | 29610 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29621 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29636 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29711 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29735 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29741 | 2 | — | 0460-statistics-1.js |
| noteWord | 29745 | 1 | — | 0460-statistics-1.js |
| noteUses | 29747 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29761 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30432 | 9 | — | 0460-statistics-1.js |
| DISTS | 30442 | 7 | — | 0460-statistics-1.js |
| distCheck | 30451 | 7 | — | 0460-statistics-1.js |
| distPdf | 30459 | 14 | — | 0460-statistics-1.js |
| distMoments | 30494 | 7 | — | 0470-statistics-2.js |
| distRange | 30501 | 8 | — | 0470-statistics-2.js |
| distExpr | 30515 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30532 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30575 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30603 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30619 | 8 | — | 0470-statistics-2.js |
| tickNum | 30627 | 1 | — | 0470-statistics-2.js |
| binStep | 30631 | 10 | — | 0470-statistics-2.js |
| statPoly | 30642 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30663 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30665 | 1 | — | 0470-statistics-2.js |
| statsNow | 30671 | 1 | — | 0470-statistics-2.js |
| statsWith | 30678 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30690 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30713 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30727 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31465 | 5 | — | 0470-statistics-2.js |
| convertPane | 31472 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31479 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31891 | 1 | — | 0480-tools-1.js |
| toolMatches | 31892 | 6 | — | 0480-tools-1.js |
| toolTexts | 31903 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31916 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31925 | 4 | — | 0480-tools-1.js |
| toolMoment | 31934 | 1 | — | 0480-tools-1.js |
| toolCopy | 31935 | 1 | — | 0480-tools-1.js |
| toolKeep | 31936 | 1 | — | 0480-tools-1.js |
| toolMemo | 31938 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31939 | 1 | — | 0480-tools-1.js |
| itApi | 31940 | 8 | — | 0480-tools-1.js |
| loadCAD | 31949 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31955 | 4 | — | 0480-tools-1.js |
| cadApi | 31959 | 12 | — | 0480-tools-1.js |
| openCAD | 31971 | 4 | — | 0480-tools-1.js |
| pickCad | 31977 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32002 | 8 | — | 0480-tools-1.js |
| cadArrived | 32010 | 26 | — | 0480-tools-1.js |
| loadAR | 32037 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32040 | 4 | — | 0480-tools-1.js |
| arApi | 32046 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32053 | 3 | — | 0480-tools-1.js |
| loadTech | 32059 | 4 | — | 0480-tools-1.js |
| jsonOf | 32063 | 1 | — | 0480-tools-1.js |
| techApi | 32064 | 23 | — | 0480-tools-1.js |
| openTech | 32087 | 3 | — | 0480-tools-1.js |
| addToolLine | 32092 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32106 | 1 | — | 0480-tools-1.js |
| itKindOf | 32111 | 15 | — | 0480-tools-1.js |
| itWork | 32126 | 4 | — | 0480-tools-1.js |
| itPreview | 32131 | 8 | — | 0480-tools-1.js |
| itCommit | 32140 | 8 | — | 0480-tools-1.js |
| updateItBand | 32151 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32167 | 3 | — | 0480-tools-1.js |
| useTool | 32170 | 11 | — | 0480-tools-1.js |
| toolRow | 32181 | 5 | — | 0480-tools-1.js |
| openTools | 32186 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32252 | 2 | — | 0480-tools-1.js |
| PV | 32255 | 23 | — | 0480-tools-1.js |
| PHYS | 32280 | 144 | — | 0480-tools-1.js |
| sigDigits | 32425 | 8 | — | 0480-tools-1.js |
| sigRound | 32435 | 13 | — | 0480-tools-1.js |
| unitShow | 32449 | 1 | — | 0480-tools-1.js |
| supNum | 32450 | 1 | — | 0480-tools-1.js |
| unitDim | 32453 | 8 | — | 0480-tools-1.js |
| physValue | 32463 | 15 | — | 0480-tools-1.js |
| physParse | 32479 | 6 | — | 0480-tools-1.js |
| physSolve | 32486 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32527 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32728 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32729 | 1 | — | 0480-tools-1.js |
| prRng | 32732 | 5 | — | 0480-tools-1.js |
| prGcd | 32737 | 1 | — | 0480-tools-1.js |
| prQ | 32738 | 1 | — | 0480-tools-1.js |
| prQtext | 32739 | 1 | — | 0480-tools-1.js |
| prPoly | 32742 | 9 | — | 0480-tools-1.js |
| prMake | 32752 | 75 | — | 0480-tools-1.js |
| prSteps | 32828 | 1 | — | 0480-tools-1.js |
| prAsk | 32829 | 6 | — | 0480-tools-1.js |
| prAnswer | 32836 | 8 | — | 0480-tools-1.js |
| prParts | 32845 | 7 | — | 0480-tools-1.js |
| prJudge | 32853 | 23 | — | 0480-tools-1.js |
| prHint | 32877 | 11 | — | 0480-tools-1.js |
| prRedo | 32888 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32889 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32890 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32894 | 2 | — | 0480-tools-1.js |
| prIsIT | 32896 | 1 | — | 0480-tools-1.js |
| prSub | 32897 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32898 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32899 | 76 | — | 0480-tools-1.js |
| prAskIT | 32975 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33001 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33013 | 18 | — | 0480-tools-1.js |
| prHintIT | 33032 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33060 | 32 | — | 0480-tools-1.js |
| itGoName | 33208 | 6 | — | 0490-tools-2.js |
| itGo | 33214 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33219 | 23 | — | 0490-tools-2.js |
| openITIndex | 33242 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33256 | 13 | — | 0490-tools-2.js |
| prPrint | 33269 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33279 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33389 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33473 | 1 | — | 0490-tools-2.js |
| cardOf | 33482 | 1 | — | 0490-tools-2.js |
| levelName | 33483 | 1 | — | 0490-tools-2.js |
| openLearn | 33484 | 30 | — | 0490-tools-2.js |
| cardGraph | 33515 | 34 | — | 0490-tools-2.js |
| cardExample | 33553 | 18 | — | 0490-tools-2.js |
| cardSection | 33571 | 1 | — | 0490-tools-2.js |
| symLearned | 33588 | 1 | — | 0490-tools-2.js |
| symDictInto | 33589 | 26 | — | 0490-tools-2.js |
| symExample | 33619 | 7 | — | 0490-tools-2.js |
| symSlider | 33627 | 25 | — | 0490-tools-2.js |
| openSymCard | 33653 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33680 | 33 | — | 0490-tools-2.js |
| openCard | 33714 | 34 | — | 0490-tools-2.js |
| autoArgs | 33749 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33759 | 27 | — | 0490-tools-2.js |
| keyWhere | 33790 | 8 | — | 0490-tools-2.js |
| howShown | 33798 | 1 | — | 0490-tools-2.js |
| howGo | 33799 | 1 | — | 0490-tools-2.js |
| howRow | 33800 | 9 | — | 0490-tools-2.js |
| cardForLine | 33810 | 24 | — | 0490-tools-2.js |
| cardKeys | 33835 | 1 | — | 0490-tools-2.js |
| cardHow | 33840 | 7 | — | 0490-tools-2.js |
| lsE | 33848 | 1 | — | 0490-tools-2.js |
| lsS | 33849 | 1 | — | 0490-tools-2.js |
| ownText | 33851 | 1 | — | 0490-tools-2.js |
| lessonFill | 33862 | 10 | — | 0490-tools-2.js |
| prHow | 33874 | 1 | — | 0490-tools-2.js |
| unitSheet | 33877 | 10 | — | 0490-tools-2.js |
| newestLine | 33890 | 1 | — | 0490-tools-2.js |
| openToolId | 33891 | 1 | — | 0490-tools-2.js |
| open3dTry | 33892 | 7 | — | 0490-tools-2.js |
| needLine | 33899 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33900 | 36 | — | 0490-tools-2.js |
| openAppCard | 33936 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33955 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33960 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33968 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33980 | 8 | — | 0500-lists.js |
| openLists | 33988 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33998 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34065 | 2 | — | 0510-result-actions.js |
| copyActs | 34067 | 1 | — | 0510-result-actions.js |
| valueSheet | 34068 | 6 | — | 0510-result-actions.js |
| resultSheet | 34082 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34095 | 7 | — | 0510-result-actions.js |
| keepResult | 34109 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34282 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34487 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34527 | 1 | — | 0520-settings.js |
| updateChips | 34528 | 12 | — | 0520-settings.js |
| fitBar | 34546 | 8 | — | 0520-settings.js |
| fitEntry | 34564 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34580 | 10 | — | 0520-settings.js |
| precisionSheet | 34591 | 14 | — | 0520-settings.js |
| cycle | 34605 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34631 | 5 | — | 0530-about.js |
| shareApp | 34637 | 6 | — | 0530-about.js |
| sendFeedback | 34645 | 9 | — | 0530-about.js |
| openAbout | 34654 | 51 | — | 0530-about.js |
| loadLicenses | 34706 | 10 | — | 0530-about.js |
| openLicenses | 34716 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34746 | 1 | — | 0540-pro.js |
| proPrompt | 34752 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34789 | 5 | — | 0540-pro.js |
| openTerms | 34797 | 1 | — | 0540-pro.js |
| cautionLine | 34803 | 4 | — | 0540-pro.js |
| joinSentences | 34808 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34813 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34825 | 1 | — | 0540-pro.js |
| PRO_LINE | 34827 | 24 | — | 0540-pro.js |
| PRO_INFO | 34852 | 32 | — | 0540-pro.js |
| proFeatures | 34888 | 7 | — | 0540-pro.js |
| proIco | 34918 | 6 | — | 0540-pro.js |
| freeFeatures | 34925 | 6 | — | 0540-pro.js |
| openPro | 34931 | 7 | — | 0540-pro.js |
| proStrip | 34942 | 18 | — | 0540-pro.js |
| fillPro | 34960 | 78 | — | 0540-pro.js |
| buyPro | 35038 | 4 | — | 0540-pro.js |
| restorePro | 35042 | 5 | — | 0540-pro.js |
| proChanged | 35048 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35064 | 30 | — | 0550-export.js |
| plainNumber | 35099 | 4 | — | 0550-export.js |
| clearHistImport | 35111 | 4 | histImport | 0550-export.js |
| importHistory | 35115 | 6 | histImport | 0550-export.js |
| csvContext | 35136 | 6 | — | 0550-export.js |
| readContext | 35142 | 13 | — | 0550-export.js |
| mapSnapshot | 35155 | 1 | — | 0550-export.js |
| fitFormOk | 35160 | 1 | — | 0550-export.js |
| histArith | 35161 | 1 | — | 0550-export.js |
| histValueOk | 35162 | 1 | — | 0550-export.js |
| saysExact | 35165 | 1 | — | 0550-export.js |
| keptValueOk | 35166 | 1 | — | 0550-export.js |
| histDec | 35174 | 1 | — | 0550-export.js |
| histKindCell | 35182 | 1 | — | 0550-export.js |
| histValueCell | 35189 | 1 | — | 0550-export.js |
| histSolFits | 35192 | 9 | — | 0550-export.js |
| histValueFits | 35204 | 21 | — | 0550-export.js |
| histToolFromFile | 35229 | 15 | — | 0550-export.js |
| withZeros | 35246 | 1 | — | 0550-export.js |
| histKeyExpr | 35247 | 1 | — | 0550-export.js |
| histFromComma | 35249 | 7 | — | 0550-export.js |
| histFromFile | 35260 | 6 | — | 0550-export.js |
| histExprFromFile | 35269 | 4 | — | 0550-export.js |
| histMinute | 35275 | 1 | — | 0550-export.js |
| histFileSame | 35288 | 23 | — | 0550-export.js |
| histAnswerKey | 35314 | 6 | — | 0550-export.js |
| histSameLine | 35323 | 2 | — | 0550-export.js |
| renumberRead | 35329 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35344 | 6 | — | 0550-export.js |
| parseHistoryFile | 35351 | 91 | — | 0550-export.js |
| histCsvKey | 35467 | 1 | — | 0550-export.js |
| readHistoryFile | 35476 | 85 | histPinned | 0550-export.js |
| historyFileText | 35565 | 1 | — | 0550-export.js |
| exportHistory | 35568 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35599 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35604 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35612 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35622 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35628 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35637 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35655 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35685 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35708 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35715 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35750 | 7 | — | 0570-back-pause.js |
| resetKeys | 35761 | 5 | — | 0570-back-pause.js |
| resetSheet | 35766 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35791 | 12 | — | 0570-back-pause.js |
| undoReady | 35805 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35809 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35811 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35814 | 7 | — | 0570-back-pause.js |
| resetAll | 35821 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35851 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35860 | 23 | — | 0570-back-pause.js |
| defsOf | 35883 | 1 | — | 0570-back-pause.js |
| namesGone | 35885 | 10 | — | 0570-back-pause.js |
| putBackLater | 35898 | 7 | — | 0570-back-pause.js |
| lostSheet | 35907 | 10 | — | 0570-back-pause.js |
| resetUndo | 35917 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35978 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35987 | 4 | — | 0570-back-pause.js |
| plainObj | 35991 | 1 | — | 0570-back-pause.js |
| keptInner | 35993 | 1 | — | 0570-back-pause.js |
| nameOk | 35995 | 1 | — | 0570-back-pause.js |
| textOk | 35996 | 1 | — | 0570-back-pause.js |
| defVarOk | 35997 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35998 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36001 | 2 | — | 0570-back-pause.js |
| backupValue | 36004 | 57 | — | 0570-back-pause.js |
| backupCheck | 36064 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36113 | 4 | — | 0570-back-pause.js |
| utf8Size | 36138 | 10 | — | 0570-back-pause.js |
| megabytes | 36148 | 1 | — | 0570-back-pause.js |
| groupedInt | 36149 | 1 | — | 0570-back-pause.js |
| backupOver | 36151 | 35 | — | 0570-back-pause.js |
| backupData | 36187 | 24 | — | 0570-back-pause.js |
| backupExport | 36211 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36248 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36262 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36280 | 13 | — | 0570-back-pause.js |
| backupArrived | 36294 | 7 | — | 0570-back-pause.js |
| backupSheet | 36302 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36332 | 1 | — | 0570-back-pause.js |
| defineEach | 36334 | 12 | — | 0570-back-pause.js |
| backupApply | 36346 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36397 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36398 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36431 | 3 | — | 0580-boot.js |
| activeSkin | 36434 | 1 | — | 0580-boot.js |
| skinFace | 36436 | 6 | — | 0580-boot.js |
| openSettingAt | 36443 | 8 | — | 0580-boot.js |
| openThemes | 36452 | 5 | — | 0580-boot.js |
| closeSkinTip | 36462 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36463 | 21 | skinTip | 0580-boot.js |
| tellBars | 36487 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36497 | 7 | — | 0580-boot.js |
| addKeyHint | 36505 | 4 | — | 0580-boot.js |
| syncKeyHints | 36509 | 6 | — | 0580-boot.js |
| fitKeyHints | 36517 | 13 | — | 0580-boot.js |
| applyTheme | 36531 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36562 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36586 | 20 | — | 0580-boot.js |
| chooseLanguage | 36609 | 5 | — | 0580-boot.js |
| langAutoLabel | 36615 | 5 | — | 0580-boot.js |
| langAutoNote | 36620 | 1 | — | 0580-boot.js |
| setLanguage | 36621 | 25 | — | 0580-boot.js |
| boot | 36670 | 29 | — | 0580-boot.js |
| startupMark | 36704 | 8 | — | 0580-boot.js |
| startEngine | 36712 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
