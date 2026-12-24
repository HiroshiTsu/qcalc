# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,921、ページの関数の一番上の関数 1,644、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22963 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30853 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29884 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24350 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5145 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22707 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25788 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27750 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34415 | 208 | settings | 0520-settings.js |
| openPlot | 13594 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31605 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16517 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25002 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21793 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32664 | 189 | tools | 0480-tools-1.js |
| openWhole | 8932 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19111 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20786 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19877 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16740 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21585 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11301 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29484 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32406 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16260 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17303 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26141 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4621 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16012 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14292 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11469 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1764 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2755 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27984 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1630 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10662 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1771 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2260 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2496 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26311 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8055 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2720 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26439 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29757 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1768 | 48 | 2 | keepLine, releaseKept |
| histSel | 1746 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1773 | 7 | 2 | liveCell, liveCellOff |
| page | 2055 | 7 | 2 | setPage, settingsChanged |
| sugData | 12418 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1748 | 5 | 2 | memAdd, memOp |
| backupTip | 36548 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1746 | 4 | 2 | closeNews, showNews |
| fromBand | 1774 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5111 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5111 | 3 | 2 | commit, commitWork |
| skinTip | 36613 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1746 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1773 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1844 | 2 | 2 | autoFold, foldKeys |
| refitT | 805 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 886 | 1 | 2 | openSettings, saveSettings |
| livePending | 1772 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5111 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11852 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12418 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35257 | 1 | 2 | clearHistImport, importHistory |
| S | 854 | 81 | 1 | openSettings |
| NF | 925 | 44 | 1 | applyNumFmt |
| commaMode | 925 | 34 | 1 | applyNumFmt |
| engineReady | 3398 | 11 | 1 | startEngine |
| ansNos | 1647 | 9 | 1 | setAnsNos |
| PRO | 1196 | 6 | 1 | proChanged |
| keysFolded | 2304 | 6 | 1 | foldKeys |
| dualKeys | 2260 | 5 | 1 | applyDualKeys |
| histTouching | 1787 | 4 | 1 | histTouchEnd |
| rpnKeys | 2215 | 4 | 1 | buildKeypad |
| digitsSeen | 27188 | 4 | 1 | digitsMark |
| histReveal | 1777 | 3 | 1 | revealHistLine |
| pinch | 1904 | 3 | 1 | bindPinch |
| engineName | 34770 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1772 | 2 | 1 | showPreview |
| progEl | 2432 | 2 | 1 | progBand |
| previewTimer | 3398 | 2 | 1 | exprChanged |
| busyTimer | 5111 | 2 | 1 | commitWork |
| flashTimer | 5431 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 805 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 783 | 1 | — | 0040-settings.js |
| clampText | 784 | 1 | — | 0040-settings.js |
| textFactor | 785 | 1 | — | 0040-settings.js |
| textScale | 786 | 1 | — | 0040-settings.js |
| histScale | 787 | 1 | — | 0040-settings.js |
| wrapMode | 795 | 1 | — | 0040-settings.js |
| wrapChars | 796 | 1 | — | 0040-settings.js |
| applyWrap | 797 | 5 | — | 0040-settings.js |
| applyTextSize | 806 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 822 | 5 | refitT | 0040-settings.js |
| setTextFactor | 829 | 8 | — | 0040-settings.js |
| saveSettings | 887 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 907 | 4 | — | 0050-number-format.js |
| localeFormat | 914 | 11 | — | 0050-number-format.js |
| groupLike | 932 | 14 | — | 0050-number-format.js |
| applyNumFmt | 947 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 979 | 14 | — | 0050-number-format.js |
| isDigit | 993 | 1 | — | 0050-number-format.js |
| ungroupDots | 999 | 5 | — | 0050-number-format.js |
| unApart | 1007 | 1 | — | 0050-number-format.js |
| toInternal | 1008 | 12 | — | 0050-number-format.js |
| basedPoint | 1021 | 1 | — | 0050-number-format.js |
| toDisplay | 1024 | 1 | — | 0050-number-format.js |
| answerDisplay | 1026 | 1 | — | 0050-number-format.js |
| withSigns | 1027 | 7 | — | 0050-number-format.js |
| displayed | 1034 | 8 | — | 0050-number-format.js |
| mathSource | 1059 | 13 | — | 0050-number-format.js |
| commaMath | 1073 | 17 | — | 0050-number-format.js |
| decSign | 1091 | 1 | — | 0050-number-format.js |
| digitSpaces | 1103 | 23 | — | 0050-number-format.js |
| groupedRun | 1129 | 11 | — | 0050-number-format.js |
| barsProblem | 1143 | 5 | — | 0050-number-format.js |
| formatProblem | 1149 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1197 | 8 | — | 0060-pro.js |
| proOffered | 1205 | 1 | — | 0060-pro.js |
| hasPro | 1206 | 1 | — | 0060-pro.js |
| proGate | 1277 | 6 | — | 0060-pro.js |
| maxPrecision | 1283 | 1 | — | 0060-pro.js |
| try3dLeft | 1293 | 4 | — | 0060-pro.js |
| can3d | 1297 | 1 | — | 0060-pro.js |
| may3d | 1299 | 1 | — | 0060-pro.js |
| open3dOk | 1301 | 6 | — | 0060-pro.js |
| startTry3d | 1307 | 6 | — | 0060-pro.js |
| endTry3d | 1314 | 7 | — | 0060-pro.js |
| showTry3d | 1321 | 1 | — | 0060-pro.js |
| trycadLeft | 1326 | 1 | — | 0060-pro.js |
| trycadMark | 1330 | 1 | — | 0060-pro.js |
| trycadWasOn | 1331 | 1 | — | 0060-pro.js |
| cadOk | 1332 | 12 | — | 0060-pro.js |
| endTrycad | 1344 | 6 | — | 0060-pro.js |
| left3d | 1352 | 6 | — | 0060-pro.js |
| reviewApi | 1382 | 4 | — | 0060-pro.js |
| reviewRec | 1386 | 1 | — | 0060-pro.js |
| installTime | 1394 | 6 | — | 0060-pro.js |
| reviewWhy | 1401 | 22 | — | 0060-pro.js |
| reviewMoment | 1424 | 6 | — | 0060-pro.js |
| askReview | 1430 | 6 | — | 0060-pro.js |
| reviewNote | 1436 | 1 | — | 0060-pro.js |
| noteUse | 1442 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1447 | 9 | — | 0060-pro.js |
| reviewDone | 1457 | 7 | — | 0060-pro.js |
| decimalsOnly | 1471 | 1 | — | 0060-pro.js |
| optsFor | 1472 | 4 | — | 0060-pro.js |
| addNotes | 1479 | 4 | — | 0060-pro.js |
| exactBeside | 1486 | 4 | — | 0060-pro.js |
| plainerForms | 1490 | 17 | — | 0060-pro.js |
| engineOpts | 1507 | 7 | — | 0060-pro.js |
| timeLimit | 1537 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1555 | 14 | — | 0070-history.js |
| histLineCheck | 1595 | 16 | — | 0070-history.js |
| validAnsNo | 1611 | 1 | — | 0070-history.js |
| histNoOf | 1629 | 1 | — | 0070-history.js |
| numberLines | 1632 | 6 | histNo | 0070-history.js |
| ansSkip | 1646 | 1 | — | 0070-history.js |
| setAnsNos | 1655 | 4 | ansNos | 0070-history.js |
| ansOf | 1661 | 13 | — | 0070-history.js |
| ansFollowHistory | 1676 | 13 | — | 0070-history.js |
| ansNowIndex | 1690 | 6 | — | 0070-history.js |
| ansNowAt | 1697 | 6 | — | 0070-history.js |
| toAsk | 1718 | 1 | — | 0070-history.js |
| askUses | 1719 | 16 | — | 0070-history.js |
| saveHistoryNow | 1736 | 1 | — | 0070-history.js |
| trimHistory | 1739 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1798 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1804 | 1 | — | 0080-elements-1.js |
| histUser | 1805 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1806 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1832 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1847 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1858 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1880 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1886 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1905 | 1 | — | 0080-elements-1.js |
| pinchApply | 1908 | 9 | — | 0080-elements-1.js |
| freezeLong | 1921 | 9 | — | 0080-elements-1.js |
| thawLong | 1930 | 1 | — | 0080-elements-1.js |
| bindPinch | 1931 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2041 | 1 | — | 0080-elements-1.js |
| makeKey | 2080 | 45 | — | 0080-elements-1.js |
| bindPress | 2128 | 26 | — | 0080-elements-1.js |
| openVarPop | 2157 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2171 | 1 | — | 0080-elements-1.js |
| symPage | 2175 | 23 | — | 0080-elements-1.js |
| symFields | 2199 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2216 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2262 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2285 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2286 | 12 | — | 0080-elements-1.js |
| foldKeys | 2305 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2321 | 35 | — | 0080-elements-1.js |
| setPage | 2356 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2369 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2382 | 9 | — | 0080-elements-1.js |
| progOn | 2402 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2403 | 4 | — | 0080-elements-1.js |
| progType | 2408 | 7 | — | 0080-elements-1.js |
| progInt | 2416 | 5 | — | 0080-elements-1.js |
| progParts | 2421 | 11 | — | 0080-elements-1.js |
| progBand | 2433 | 10 | progEl | 0080-elements-1.js |
| progSave | 2443 | 1 | — | 0080-elements-1.js |
| rpnClean | 2459 | 10 | — | 0080-elements-1.js |
| rpnItem | 2470 | 8 | — | 0080-elements-1.js |
| rpnLine | 2479 | 1 | — | 0080-elements-1.js |
| rpnFill | 2481 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2488 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2495 | 1 | — | 0080-elements-1.js |
| rpnSave | 2497 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2498 | 1 | — | 0080-elements-1.js |
| rpnKey | 2502 | 7 | — | 0080-elements-1.js |
| rpnArg | 2512 | 14 | — | 0080-elements-1.js |
| rpnWork | 2529 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2539 | 1 | — | 0080-elements-1.js |
| rpnTake | 2540 | 15 | — | 0080-elements-1.js |
| rpnOp | 2555 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2580 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2591 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2602 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2608 | 7 | — | 0080-elements-1.js |
| rpnShown | 2619 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2632 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2663 | 6 | — | 0080-elements-1.js |
| progRefresh | 2670 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2675 | 37 | — | 0080-elements-1.js |
| offerUndo | 2721 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2726 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2744 | 8 | — | 0080-elements-1.js |
| tgt | 2756 | 1 | — | 0080-elements-1.js |
| targetChanged | 2757 | 1 | — | 0080-elements-1.js |
| boxSelected | 2759 | 1 | — | 0080-elements-1.js |
| insert | 2760 | 32 | — | 0080-elements-1.js |
| naturalKey | 2797 | 17 | — | 0080-elements-1.js |
| naturalMove | 2816 | 11 | — | 0080-elements-1.js |
| mlOn | 2834 | 1 | — | 0080-elements-1.js |
| mlSetup | 2845 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2874 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2876 | 1 | — | 0080-elements-1.js |
| mlFromField | 2879 | 12 | — | 0080-elements-1.js |
| mlChanged | 2892 | 12 | — | 0080-elements-1.js |
| mlWords | 2905 | 5 | — | 0080-elements-1.js |
| mlTeX | 2915 | 15 | — | 0080-elements-1.js |
| mlInsert | 2931 | 11 | — | 0080-elements-1.js |
| mlAction | 2943 | 9 | — | 0080-elements-1.js |
| action | 2952 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3042 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3160 | 14 | — | 0080-elements-1.js |
| autosize | 3174 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3196 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3203 | 15 | — | 0080-elements-1.js |
| revealX | 3218 | 15 | — | 0080-elements-1.js |
| focusExpr | 3233 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3251 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3291 | 1 | — | 0086-key-modes.js |
| kmParen | 3293 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3299 | 5 | — | 0086-key-modes.js |
| kmPlace | 3306 | 4 | — | 0086-key-modes.js |
| kmBuild | 3310 | 15 | — | 0086-key-modes.js |
| kmSet | 3325 | 4 | — | 0086-key-modes.js |
| kmSync | 3330 | 18 | — | 0086-key-modes.js |
| kmLeave | 3349 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3353 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3371 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3382 | 6 | — | 0090-elements-2.js |
| normalizeField | 3388 | 7 | — | 0090-elements-2.js |
| noteField | 3405 | 9 | — | 0090-elements-2.js |
| stepField | 3414 | 13 | — | 0090-elements-2.js |
| syncTyping | 3429 | 1 | — | 0090-elements-2.js |
| exprChanged | 3430 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3451 | 1 | — | 0090-elements-2.js |
| asRead | 3452 | 1 | — | 0090-elements-2.js |
| treeProblem | 3454 | 16 | — | 0090-elements-2.js |
| isOpen | 3471 | 1 | — | 0090-elements-2.js |
| updateMathView | 3475 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3505 | 8 | — | 0090-elements-2.js |
| mathMarks | 3516 | 9 | — | 0090-elements-2.js |
| naturalSource | 3528 | 8 | — | 0090-elements-2.js |
| revealAt | 3536 | 10 | — | 0090-elements-2.js |
| revealIn | 3547 | 5 | — | 0090-elements-2.js |
| inputNotes | 3584 | 74 | — | 0090-elements-2.js |
| withNotes | 3660 | 10 | — | 0090-elements-2.js |
| previewFor | 3672 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3697 | 9 | — | 0090-elements-2.js |
| previewRefs | 3709 | 9 | — | 0090-elements-2.js |
| runPreview | 3718 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3755 | 16 | — | 0090-elements-2.js |
| shownText | 3772 | 6 | — | 0090-elements-2.js |
| displayResult | 3778 | 6 | — | 0090-elements-2.js |
| copyResultText | 3786 | 5 | — | 0090-elements-2.js |
| latexOf | 3794 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3828 | 20 | — | 0090-elements-2.js |
| ungroupText | 3850 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3856 | 4 | — | 0090-elements-2.js |
| resultText | 3860 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3871 | 40 | — | 0090-elements-2.js |
| supText | 3924 | 1 | — | 0090-elements-2.js |
| topApprox | 3926 | 13 | — | 0090-elements-2.js |
| resultLines | 3940 | 7 | — | 0090-elements-2.js |
| hasUnits | 3948 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3954 | 7 | — | 0090-elements-2.js |
| numberNodes | 3964 | 41 | — | 0090-elements-2.js |
| plainInto | 4006 | 14 | — | 0090-elements-2.js |
| groupText | 4026 | 14 | — | 0090-elements-2.js |
| mathWords | 4044 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4108 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4139 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4176 | 7 | — | 0090-elements-2.js |
| showResult | 4183 | 20 | — | 0090-elements-2.js |
| showReply | 4203 | 1 | — | 0090-elements-2.js |
| fitLines | 4206 | 33 | — | 0090-elements-2.js |
| isMathWord | 4242 | 1 | — | 0090-elements-2.js |
| mathResult | 4245 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4385 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4386 | 6 | — | 0090-elements-2.js |
| localMessage | 4392 | 13 | — | 0090-elements-2.js |
| sayable | 4413 | 1 | — | 0090-elements-2.js |
| POLE | 4414 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4415 | 1 | — | 0090-elements-2.js |
| typedCall | 4417 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4421 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4432 | 1 | — | 0100-giac-1.js |
| casKind | 4436 | 4 | — | 0100-giac-1.js |
| lateReply | 4440 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4442 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4453 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4454 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4464 | 7 | — | 0100-giac-1.js |
| casHint | 4472 | 13 | — | 0100-giac-1.js |
| casLoad | 4488 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4492 | 9 | — | 0100-giac-1.js |
| casFailText | 4503 | 1 | — | 0100-giac-1.js |
| casPlain | 4510 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4511 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4516 | 6 | — | 0100-giac-1.js |
| casChecks | 4525 | 1 | — | 0100-giac-1.js |
| casSame | 4526 | 1 | — | 0100-giac-1.js |
| casClose | 4526 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4527 | 1 | — | 0100-giac-1.js |
| casCheck | 4527 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4534 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4564 | 21 | — | 0100-giac-1.js |
| casAngled | 4590 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4596 | 12 | — | 0100-giac-1.js |
| casSigned | 4611 | 9 | — | 0100-giac-1.js |
| casTry | 4621 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4767 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4790 | 64 | — | 0100-giac-1.js |
| whyNone | 4855 | 6 | — | 0100-giac-1.js |
| topArgs | 4862 | 10 | — | 0100-giac-1.js |
| orderNote | 4874 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4877 | 1 | — | 0100-giac-1.js |
| engineForm | 4878 | 1 | — | 0100-giac-1.js |
| exactAgain | 4889 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4900 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4938 | 15 | — | 0100-giac-1.js |
| quantityName | 4953 | 1 | — | 0100-giac-1.js |
| dimText | 4955 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4967 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4972 | 25 | — | 0100-giac-1.js |
| showPreview | 5005 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5017 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5018 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5019 | 36 | — | 0100-giac-1.js |
| inchHint | 5058 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5069 | 1 | — | 0100-giac-1.js |
| symbolNote | 5072 | 20 | — | 0100-giac-1.js |
| inchNote | 5092 | 11 | — | 0100-giac-1.js |
| cutMessage | 5104 | 6 | — | 0100-giac-1.js |
| commit | 5126 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5142 | 3 | — | 0100-giac-1.js |
| commitWork | 5145 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5425 | 1 | — | 0100-giac-1.js |
| keptStale | 5426 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5428 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5432 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5439 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5485 | 19 | — | 0100-giac-1.js |
| releaseKept | 5506 | 31 | kept | 0100-giac-1.js |
| keptCut | 5543 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5594 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5619 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5629 | 16 | — | 0100-giac-1.js |
| definitionMade | 5645 | 24 | — | 0100-giac-1.js |
| setInput | 5669 | 11 | — | 0100-giac-1.js |
| hasAns | 5686 | 1 | — | 0110-giac-2.js |
| ansResolved | 5687 | 14 | — | 0110-giac-2.js |
| ansAgain | 5706 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5730 | 7 | — | 0110-giac-2.js |
| announce | 5762 | 7 | — | 0110-giac-2.js |
| formBoxes | 5795 | 1 | — | 0110-giac-2.js |
| cfRow | 5797 | 1 | — | 0110-giac-2.js |
| cfCol | 5798 | 1 | — | 0110-giac-2.js |
| cfOp | 5799 | 1 | — | 0110-giac-2.js |
| cfBig | 5800 | 1 | — | 0110-giac-2.js |
| cfT | 5801 | 1 | — | 0110-giac-2.js |
| cfLbl | 5802 | 1 | — | 0110-giac-2.js |
| textWidth | 5902 | 1 | — | 0110-giac-2.js |
| cfTeX | 5904 | 1 | — | 0110-giac-2.js |
| renderTeX | 5905 | 4 | — | 0110-giac-2.js |
| scanBox | 5913 | 11 | — | 0110-giac-2.js |
| boxText | 5925 | 5 | — | 0110-giac-2.js |
| isName | 5930 | 1 | — | 0110-giac-2.js |
| asUnknown | 5933 | 5 | — | 0110-giac-2.js |
| formUnknown | 5941 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5943 | 9 | — | 0110-giac-2.js |
| formVar | 5953 | 5 | — | 0110-giac-2.js |
| formValue | 5958 | 10 | — | 0110-giac-2.js |
| eqNames | 5969 | 4 | — | 0110-giac-2.js |
| countEq | 5973 | 1 | — | 0110-giac-2.js |
| formProblems | 5975 | 36 | — | 0110-giac-2.js |
| formMissing | 6012 | 9 | — | 0110-giac-2.js |
| openForm | 6022 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6145 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6207 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6231 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6281 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6285 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6320 | 7 | — | 0110-giac-2.js |
| showCellPos | 6327 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6332 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6360 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6370 | 1 | — | 0110-giac-2.js |
| buildEquations | 6371 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6405 | 2 | — | 0110-giac-2.js |
| removeEquation | 6407 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6418 | 6 | — | 0110-giac-2.js |
| eqSide | 6425 | 5 | — | 0110-giac-2.js |
| solveExpr | 6430 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6444 | 4 | — | 0110-giac-2.js |
| closeForm | 6448 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6460 | 4 | — | 0110-giac-2.js |
| focusBox | 6467 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6476 | 11 | — | 0110-giac-2.js |
| formEnter | 6490 | 17 | — | 0110-giac-2.js |
| formChanged | 6507 | 68 | — | 0110-giac-2.js |
| revealResult | 6579 | 14 | — | 0110-giac-2.js |
| formInsert | 6594 | 17 | — | 0110-giac-2.js |
| formCalculate | 6611 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6644 | 8 | — | 0110-giac-2.js |
| formRestore | 6652 | 8 | — | 0110-giac-2.js |
| formRemember | 6661 | 19 | — | 0110-giac-2.js |
| keepDraft | 6683 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6688 | 5 | — | 0110-giac-2.js |
| formStep | 6694 | 14 | — | 0110-giac-2.js |
| formClear | 6708 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6719 | 23 | — | 0110-giac-2.js |
| matrixCells | 6743 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6753 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6766 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6783 | 11 | — | 0110-giac-2.js |
| pasteValue | 6796 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6804 | 10 | — | 0110-giac-2.js |
| pastedValues | 6815 | 12 | — | 0110-giac-2.js |
| pasteText | 6829 | 6 | — | 0110-giac-2.js |
| clipApi | 6838 | 1 | — | 0110-giac-2.js |
| clipShow | 6841 | 4 | — | 0110-giac-2.js |
| clipLook | 6845 | 8 | — | 0110-giac-2.js |
| clipPaste | 6853 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6866 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6933 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6942 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6971 | 27 | — | 0110-giac-2.js |
| parseBlock | 6998 | 17 | — | 0110-giac-2.js |
| formPaste | 7015 | 42 | — | 0110-giac-2.js |
| splitTop | 7059 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7070 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7113 | 9 | — | 0110-giac-2.js |
| hasX | 7128 | 1 | — | 0110-giac-2.js |
| r6 | 7129 | 1 | — | 0110-giac-2.js |
| eqVars | 7130 | 4 | — | 0110-giac-2.js |
| formGraphable | 7134 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7154 | 12 | — | 0110-giac-2.js |
| around | 7166 | 1 | — | 0110-giac-2.js |
| pairText | 7167 | 1 | — | 0110-giac-2.js |
| formGraph | 7168 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7252 | 11 | — | 0120-giac-3.js |
| plotSystem | 7264 | 15 | — | 0120-giac-3.js |
| matrixRows | 7290 | 15 | — | 0120-giac-3.js |
| graphRoute | 7305 | 39 | — | 0120-giac-3.js |
| graphOf | 7344 | 23 | — | 0120-giac-3.js |
| graphLabel | 7368 | 2 | — | 0120-giac-3.js |
| plottable | 7375 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7384 | 1 | — | 0120-giac-3.js |
| beforeClose | 7386 | 4 | — | 0120-giac-3.js |
| selectBox | 7392 | 17 | — | 0120-giac-3.js |
| firstPart | 7411 | 1 | — | 0120-giac-3.js |
| referenceParts | 7425 | 1 | — | 0120-giac-3.js |
| referenceText | 7426 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7427 | 1 | — | 0120-giac-3.js |
| lineRefs | 7429 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7430 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7457 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7464 | 20 | — | 0120-giac-3.js |
| putAns | 7487 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7498 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7500 | 1 | — | 0120-giac-3.js |
| hasConstant | 7531 | 4 | — | 0120-giac-3.js |
| rowValue | 7536 | 9 | — | 0120-giac-3.js |
| insertText | 7548 | 1 | — | 0120-giac-3.js |
| wrapValue | 7549 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7552 | 7 | — | 0120-giac-3.js |
| roundHowText | 7560 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7566 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7572 | 1 | — | 0120-giac-3.js |
| sureZeros | 7577 | 5 | — | 0120-giac-3.js |
| farFrom | 7583 | 8 | — | 0120-giac-3.js |
| halfUlp | 7592 | 1 | — | 0120-giac-3.js |
| keptValue | 7600 | 8 | — | 0120-giac-3.js |
| applyUnc | 7610 | 1 | — | 0120-giac-3.js |
| settlePM | 7615 | 1 | — | 0120-giac-3.js |
| settleUnc | 7620 | 22 | — | 0120-giac-3.js |
| pmRight | 7659 | 1 | — | 0120-giac-3.js |
| lossKind | 7660 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7675 | 1 | — | 0120-giac-3.js |
| lossFound | 7679 | 18 | — | 0120-giac-3.js |
| settleLoss | 7699 | 35 | — | 0120-giac-3.js |
| lossPreview | 7736 | 6 | — | 0120-giac-3.js |
| decParts | 7744 | 1 | — | 0120-giac-3.js |
| sigDigits | 7746 | 1 | — | 0120-giac-3.js |
| roundSig | 7748 | 1 | — | 0120-giac-3.js |
| decAgree | 7750 | 1 | — | 0120-giac-3.js |
| curPrecision | 7752 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7756 | 1 | — | 0120-giac-3.js |
| ansBack | 7772 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7790 | 1 | — | 0120-giac-3.js |
| bigGet | 7796 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7799 | 1 | — | 0120-giac-3.js |
| bigTried | 7800 | 1 | — | 0120-giac-3.js |
| hpGet | 7801 | 1 | — | 0120-giac-3.js |
| selUnc | 7805 | 5 | — | 0120-giac-3.js |
| lineUsable | 7811 | 1 | — | 0120-giac-3.js |
| refApprox | 7813 | 6 | — | 0120-giac-3.js |
| refineRefs | 7823 | 36 | — | 0120-giac-3.js |
| askExact | 7865 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7873 | 10 | — | 0120-giac-3.js |
| knowSure | 7885 | 26 | — | 0120-giac-3.js |
| sureRefs | 7912 | 1 | — | 0120-giac-3.js |
| lineAgain | 7918 | 1 | — | 0120-giac-3.js |
| ungrouped | 7919 | 1 | — | 0120-giac-3.js |
| bigExact | 7920 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7961 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7973 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7979 | 4 | — | 0120-giac-3.js |
| insertResult | 7984 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8022 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8031 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8033 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8039 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8040 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8048 | 1 | — | 0120-giac-3.js |
| renderHistory | 8056 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8095 | 4 | — | 0120-giac-3.js |
| drawOlder | 8099 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8114 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8118 | 12 | — | 0120-giac-3.js |
| historyItem | 8131 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8194 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8220 | 16 | — | 0120-giac-3.js |
| oneItems | 8242 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8243 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8244 | 11 | — | 0120-giac-3.js |
| oneLines | 8255 | 14 | — | 0120-giac-3.js |
| edgeFade | 8271 | 6 | — | 0120-giac-3.js |
| fadeSel | 8281 | 1 | — | 0120-giac-3.js |
| fadesIn | 8282 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8295 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8304 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8334 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8385 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8386 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8394 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8429 | 1 | — | 0120-giac-3.js |
| historyMenu | 8430 | 93 | — | 0120-giac-3.js |
| functionOfX | 8526 | 8 | — | 0120-giac-3.js |
| outerParens | 8535 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8554 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8613 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8623 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8633 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8646 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8650 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8662 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8664 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8677 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8680 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8700 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8706 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8707 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8714 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8744 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8745 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8749 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8767 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8885 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8932 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9118 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9180 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9212 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9233 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10347 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10361 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10371 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10393 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10405 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10415 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10477 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10517 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10646 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10688 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10695 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10696 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10708 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10709 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10710 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10711 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10717 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10743 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10751 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10817 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10859 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10868 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10877 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10886 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10896 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10910 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10926 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10931 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10943 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10944 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10946 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10949 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10955 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10968 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10969 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10971 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10978 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10996 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11007 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11012 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11026 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11042 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11056 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11057 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11106 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11108 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11151 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11169 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11177 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11198 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11199 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11212 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11228 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11262 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11276 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11283 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11284 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11296 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11301 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11461 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11471 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11489 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11498 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11519 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11525 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11546 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11552 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11562 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11577 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11609 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11614 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11653 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11683 | 4 | — | 0150-a-line-of-the.js |
| layers | 11687 | 17 | — | 0150-a-line-of-the.js |
| panel | 11706 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11751 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11824 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11832 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11853 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11858 | 14 | — | 0160-examples.js |
| runStarter | 11872 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11882 | 1 | — | 0160-examples.js |
| useExample | 12024 | 5 | — | 0160-examples.js |
| openExamples | 12029 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12063 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12103 | 7 | — | 0170-catalogs.js |
| catName | 12147 | 1 | — | 0170-catalogs.js |
| openCatalog | 12266 | 73 | — | 0170-catalogs.js |
| localName | 12344 | 6 | — | 0170-catalogs.js |
| catalogRow | 12350 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12391 | 11 | — | 0170-catalogs.js |
| useItem | 12402 | 5 | — | 0170-catalogs.js |
| unitText | 12444 | 5 | — | 0170-catalogs.js |
| loadSugData | 12449 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12456 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12484 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12500 | 15 | — | 0170-catalogs.js |
| unitsIn | 12517 | 14 | — | 0170-catalogs.js |
| unitNote | 12531 | 1 | — | 0170-catalogs.js |
| conversionChips | 12566 | 13 | — | 0170-catalogs.js |
| nameChips | 12581 | 40 | — | 0170-catalogs.js |
| unitCategory | 12622 | 4 | — | 0170-catalogs.js |
| showSuggest | 12626 | 11 | — | 0170-catalogs.js |
| applySuggest | 12638 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12659 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12701 | 62 | — | 0170-catalogs.js |
| argContext | 12769 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12787 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12823 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12851 | 1 | — | 0180-plot.js |
| topParts | 12853 | 12 | — | 0180-plot.js |
| topEquals | 12866 | 9 | — | 0180-plot.js |
| polarText | 12876 | 1 | — | 0180-plot.js |
| lineItems | 12878 | 28 | — | 0180-plot.js |
| equal2dKey | 12910 | 1 | — | 0180-plot.js |
| equal2dFor | 12911 | 9 | — | 0180-plot.js |
| plotItems | 12920 | 7 | — | 0180-plot.js |
| itemDefines | 12930 | 1 | — | 0180-plot.js |
| boxKind | 12945 | 1 | — | 0180-plot.js |
| tRange | 12947 | 1 | — | 0180-plot.js |
| sampleCurve | 12949 | 27 | — | 0180-plot.js |
| marchCells | 12978 | 48 | — | 0180-plot.js |
| gridAxis | 13026 | 1 | — | 0180-plot.js |
| computeImplicit | 13028 | 50 | — | 0180-plot.js |
| implicitWindow | 13079 | 8 | — | 0180-plot.js |
| shownExpr | 13090 | 1 | — | 0180-plot.js |
| setItems | 13091 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13131 | 1 | — | 0190-sliders.js |
| sliderLetters | 13133 | 10 | — | 0190-sliders.js |
| withSliders | 13144 | 4 | — | 0190-sliders.js |
| sliderOf | 13151 | 9 | — | 0190-sliders.js |
| sliderSet | 13160 | 5 | — | 0190-sliders.js |
| sliderValues | 13165 | 5 | — | 0190-sliders.js |
| sliderShown | 13170 | 1 | — | 0190-sliders.js |
| sliderBox | 13173 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13301 | 22 | — | 0190-sliders.js |
| sliderGif | 13325 | 39 | — | 0190-sliders.js |
| frameWithBand | 13365 | 12 | — | 0190-sliders.js |
| closedCurve | 13379 | 6 | — | 0190-sliders.js |
| selfCrossings | 13391 | 35 | — | 0190-sliders.js |
| crossesItself | 13426 | 38 | — | 0190-sliders.js |
| overlapShare | 13467 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13503 | 1 | — | 0190-sliders.js |
| curveValue | 13504 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13520 | 23 | — | 0190-sliders.js |
| computeCurves | 13543 | 12 | — | 0190-sliders.js |
| curvesBox | 13556 | 8 | — | 0190-sliders.js |
| drawCurves | 13564 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13584 | 10 | — | 0190-sliders.js |
| openPlot | 13594 | 207 | — | 0190-sliders.js |
| openPlotWith | 13809 | 30 | — | 0190-sliders.js |
| askEngine | 13844 | 4 | — | 0190-sliders.js |
| askNumber | 13853 | 4 | — | 0190-sliders.js |
| askText | 13859 | 1 | — | 0190-sliders.js |
| withoutC | 13863 | 8 | — | 0190-sliders.js |
| applyPending | 13872 | 45 | — | 0190-sliders.js |
| compute | 13917 | 98 | — | 0190-sliders.js |
| autoView | 14015 | 50 | — | 0190-sliders.js |
| ctlRoom | 14066 | 4 | — | 0190-sliders.js |
| withoutRoom | 14071 | 5 | — | 0190-sliders.js |
| gifRoom | 14077 | 5 | — | 0190-sliders.js |
| niceStep | 14082 | 6 | — | 0190-sliders.js |
| fmt | 14089 | 7 | — | 0190-sliders.js |
| gridValues | 14098 | 8 | — | 0190-sliders.js |
| viewOk | 14107 | 4 | — | 0190-sliders.js |
| draw | 14111 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14222 | 27 | — | 0190-sliders.js |
| shortValue | 14251 | 10 | — | 0190-sliders.js |
| zoom | 14261 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14292 | 134 | — | 0190-sliders.js |
| showPoint | 14426 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14452 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14500 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14501 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14506 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14522 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14526 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14527 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14542 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14571 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14581 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14602 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14659 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14665 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14676 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14687 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14697 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14723 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14739 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14760 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14767 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14774 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14793 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14813 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14826 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14853 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14855 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14860 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14873 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14883 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14903 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14926 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14932 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14939 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14958 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14989 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15001 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15014 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15016 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15021 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15027 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15028 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15030 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15031 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15038 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15049 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15077 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15145 | 62 | — | 0230-area.js |
| syncAreaBox | 15208 | 8 | — | 0230-area.js |
| setAreaOpen | 15218 | 11 | — | 0230-area.js |
| revToggled | 15231 | 11 | — | 0230-area.js |
| revFailed | 15250 | 6 | — | 0230-area.js |
| revLit | 15256 | 1 | — | 0230-area.js |
| revTo3d | 15257 | 25 | — | 0230-area.js |
| revHint | 15284 | 13 | — | 0230-area.js |
| revReady | 15299 | 7 | — | 0230-area.js |
| buildShapes | 15310 | 27 | — | 0230-area.js |
| buildShapes2d | 15337 | 1 | — | 0230-area.js |
| drawShape2d | 15340 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15352 | 23 | — | 0230-area.js |
| areaG | 15375 | 1 | — | 0230-area.js |
| areaTyped | 15379 | 1 | — | 0230-area.js |
| areaPairChanged | 15380 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15452 | 16 | — | 0230-area.js |
| findCrossings | 15472 | 35 | — | 0230-area.js |
| crossingsOver | 15510 | 12 | — | 0230-area.js |
| niceNumber | 15524 | 14 | — | 0230-area.js |
| short | 15538 | 1 | — | 0230-area.js |
| splitRoots | 15540 | 8 | — | 0230-area.js |
| computeArea | 15551 | 11 | — | 0230-area.js |
| areaNotDrawn | 15563 | 10 | — | 0230-area.js |
| areaKey | 15574 | 4 | — | 0230-area.js |
| showAreaMode | 15578 | 7 | — | 0230-area.js |
| setAreaMode | 15585 | 11 | — | 0230-area.js |
| revealArea | 15597 | 9 | — | 0230-area.js |
| computeAreaOnly | 15607 | 75 | — | 0230-area.js |
| seriesY | 15684 | 11 | — | 0230-area.js |
| drawArea | 15695 | 88 | — | 0230-area.js |
| fmtK | 15784 | 5 | — | 0230-area.js |
| revState | 15790 | 4 | — | 0230-area.js |
| revUndoable | 15794 | 12 | — | 0230-area.js |
| revRestore | 15806 | 7 | — | 0230-area.js |
| revOpen | 15814 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15833 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15834 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15836 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15841 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15853 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15856 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15871 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15905 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15912 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15920 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15941 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15951 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15955 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16010 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16012 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16150 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16177 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16260 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16406 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16438 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16451 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16467 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16468 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16470 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16482 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16495 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16502 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16506 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16517 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16723 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16740 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16905 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16923 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16926 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16950 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16970 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16977 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17002 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17015 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17081 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17194 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17229 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17242 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17272 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17294 | 1 | — | 0260-volume.js |
| shapeTo3d | 17296 | 7 | — | 0260-volume.js |
| buildVolume3d | 17303 | 143 | — | 0260-volume.js |
| volumeAuto | 17448 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17460 | 6 | — | 0260-volume.js |
| drawSphere | 17468 | 26 | — | 0260-volume.js |
| clearVolume | 17495 | 8 | — | 0260-volume.js |
| setVolumeShade | 17505 | 15 | — | 0260-volume.js |
| solidNow | 17528 | 7 | — | 0260-volume.js |
| showSolidValues | 17535 | 17 | — | 0260-volume.js |
| solidRefresh | 17553 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17558 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17565 | 30 | — | 0260-volume.js |
| volumeSetup | 17596 | 10 | — | 0260-volume.js |
| realRegion | 17616 | 10 | — | 0260-volume.js |
| findRealRegion | 17626 | 58 | — | 0260-volume.js |
| signChanges | 17685 | 9 | — | 0260-volume.js |
| polar | 17694 | 1 | — | 0260-volume.js |
| regionExpr | 17697 | 6 | — | 0260-volume.js |
| regionNumeric | 17705 | 10 | — | 0260-volume.js |
| regionDigits | 17716 | 1 | — | 0260-volume.js |
| regionExact | 17722 | 1 | — | 0260-volume.js |
| regionIntegral | 17725 | 9 | — | 0260-volume.js |
| aboutValue | 17735 | 1 | — | 0260-volume.js |
| computeVolume | 17738 | 32 | — | 0260-volume.js |
| encOffer | 17773 | 9 | — | 0260-volume.js |
| computeSurface | 17784 | 64 | — | 0260-volume.js |
| encD | 17871 | 1 | — | 0260-volume.js |
| encGrid | 17873 | 5 | — | 0260-volume.js |
| encParts | 17879 | 22 | — | 0260-volume.js |
| encEdge | 17903 | 14 | — | 0260-volume.js |
| nearSimples | 17918 | 12 | — | 0260-volume.js |
| nearSimple | 17930 | 1 | — | 0260-volume.js |
| shiftSq | 17932 | 1 | — | 0260-volume.js |
| encValues | 17934 | 1 | — | 0260-volume.js |
| encRound | 17936 | 39 | — | 0260-volume.js |
| encRect | 17977 | 33 | — | 0260-volume.js |
| encSum | 18012 | 28 | — | 0260-volume.js |
| encNumeric | 18042 | 6 | — | 0260-volume.js |
| encText | 18049 | 12 | — | 0260-volume.js |
| encExpr | 18063 | 13 | — | 0260-volume.js |
| encIntegral | 18078 | 20 | — | 0260-volume.js |
| encRegion | 18101 | 34 | — | 0260-volume.js |
| computeEnclosed | 18136 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18226 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18227 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18240 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18252 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18275 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18375 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18448 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18465 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18465 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18467 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18474 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18489 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18497 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18503 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18537 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18547 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18559 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18643 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18649 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18658 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18730 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18732 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18741 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18766 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18797 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18863 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18883 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18896 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18907 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18908 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18914 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18964 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18965 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18971 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18995 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19004 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19035 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19042 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19045 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19052 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19070 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19074 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19098 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19105 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19110 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19111 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19295 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19308 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19358 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19366 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19382 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19416 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19434 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19435 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19442 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19448 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19460 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19465 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19480 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19499 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19520 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19570 | 10 | — | 0290-3d-plot-1.js |
| labText | 19581 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19584 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19585 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19596 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19611 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19616 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19635 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19650 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19679 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19681 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19683 | 1 | — | 0290-3d-plot-1.js |
| digits | 19685 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19695 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19699 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19706 | 29 | — | 0290-3d-plot-1.js |
| digText | 19736 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19745 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19747 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19749 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19753 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19765 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19845 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19854 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19870 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19877 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20050 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20077 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20106 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20127 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20139 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20152 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20165 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20223 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20226 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20255 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20333 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20364 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20405 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20450 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20457 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20463 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20472 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20477 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20483 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20484 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20485 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20489 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20490 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20491 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20499 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20551 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20575 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20632 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20662 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20693 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20717 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20724 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20779 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20786 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20997 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21016 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21059 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21062 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21063 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21065 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21069 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21075 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21190 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21239 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21259 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21394 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21407 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21464 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21585 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21750 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21793 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21993 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22014 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22016 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22027 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22046 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22077 | 1 | — | 0310-3d-plot-3.js |
| pp | 22079 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22082 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22089 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22099 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22106 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22144 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22184 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22192 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22199 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22229 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22231 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22238 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22255 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22269 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22344 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22459 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22529 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22558 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22611 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22636 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22695 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22707 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22959 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22963 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23746 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23759 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23780 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23811 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24031 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24032 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24034 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24043 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24044 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24046 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24049 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24050 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24056 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24067 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24068 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24081 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24114 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24128 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24148 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24171 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24195 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24216 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24231 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24251 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24277 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24287 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24311 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24324 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24350 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24887 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24893 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24895 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24914 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24972 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24976 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24982 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24990 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25002 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25208 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25211 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25214 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25215 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25216 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25242 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25249 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25261 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25270 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25290 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25313 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25319 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25323 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25342 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25380 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25424 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25458 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25460 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25461 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25467 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25469 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25481 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25494 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25506 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25517 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25536 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25549 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25571 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25578 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25590 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25595 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25640 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25668 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25683 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25720 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25788 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26008 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26033 | 14 | — | 0380-user-definitions.js |
| noteNames | 26048 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26067 | 8 | — | 0380-user-definitions.js |
| noArgument | 26076 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26077 | 27 | — | 0380-user-definitions.js |
| renameDef | 26108 | 9 | — | 0380-user-definitions.js |
| defsNow | 26118 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26124 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26140 | 1 | — | 0380-user-definitions.js |
| openDefs | 26141 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26285 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26293 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26312 | 9 | — | 0390-exchange-rates.js |
| openRates | 26321 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26355 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26365 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26366 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26375 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26386 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26396 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26440 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26461 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26473 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26486 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26499 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26500 | 28 | — | 0400-history-search-selection.js |
| selKey | 26533 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26534 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26558 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26583 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26591 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26620 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26628 | 12 | — | 0400-history-search-selection.js |
| selMore | 26640 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26713 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26718 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26730 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26731 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26747 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26756 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26781 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26806 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26820 | 7 | — | 0410-memory-keys.js |
| showMemory | 26827 | 10 | — | 0410-memory-keys.js |
| memOp | 26843 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26860 | 3 | — | 0410-memory-keys.js |
| memAdd | 26863 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26922 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26927 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26944 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26954 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26960 | 5 | — | 0420-what-is-new.js |
| closeNews | 26967 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26968 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27019 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27042 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27043 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27046 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27057 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27059 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27088 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27098 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27103 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27112 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27162 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27164 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27180 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27189 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27198 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27216 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27238 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27256 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27265 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27282 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27285 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27291 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27300 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27310 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27321 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27345 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27366 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27367 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27381 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27387 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27393 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27408 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27512 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27519 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27547 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27553 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27562 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27569 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27576 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27578 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27584 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27589 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27594 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27595 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27596 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27605 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27610 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27621 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27628 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27652 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27655 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27672 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27703 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27710 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27713 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27716 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27720 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27731 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27750 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27969 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27987 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27989 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27997 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28000 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28009 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28016 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28023 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28051 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28052 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28056 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28068 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28082 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28144 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28177 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28265 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28278 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28311 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28375 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28377 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28415 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28422 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28424 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28425 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28427 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28427 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28429 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28431 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28434 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28438 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28438 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28440 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28441 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28442 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28444 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28446 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28459 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28463 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28464 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28468 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28527 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28537 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28547 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28645 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28719 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28768 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28842 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28882 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28888 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28946 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28955 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28975 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28976 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28977 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28979 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28982 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28983 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29029 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29044 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29048 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29054 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29060 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29106 | 1 | — | 0450-conversion.js |
| fuelFrom | 29107 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29110 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29129 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29131 | 5 | — | 0460-statistics-1.js |
| statNum | 29137 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29152 | 5 | — | 0460-statistics-1.js |
| statVal | 29161 | 4 | — | 0460-statistics-1.js |
| statPlain | 29173 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29184 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29196 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29208 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29221 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29228 | 4 | — | 0460-statistics-1.js |
| statMedian | 29238 | 1 | — | 0460-statistics-1.js |
| statSum | 29242 | 5 | — | 0460-statistics-1.js |
| statOne | 29248 | 17 | — | 0460-statistics-1.js |
| allSame | 29268 | 1 | — | 0460-statistics-1.js |
| statLine | 29271 | 17 | — | 0460-statistics-1.js |
| statR2 | 29290 | 10 | — | 0460-statistics-1.js |
| statModels | 29301 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29420 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29433 | 21 | — | 0460-statistics-1.js |
| slipKey | 29482 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29484 | 155 | — | 0460-statistics-1.js |
| importDecode | 29654 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29671 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29692 | 7 | — | 0460-statistics-1.js |
| importParse | 29700 | 33 | — | 0460-statistics-1.js |
| importFailText | 29733 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29744 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29759 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29834 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29858 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29864 | 2 | — | 0460-statistics-1.js |
| noteWord | 29868 | 1 | — | 0460-statistics-1.js |
| noteUses | 29870 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29884 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30558 | 9 | — | 0460-statistics-1.js |
| DISTS | 30568 | 7 | — | 0460-statistics-1.js |
| distCheck | 30577 | 7 | — | 0460-statistics-1.js |
| distPdf | 30585 | 14 | — | 0460-statistics-1.js |
| distMoments | 30620 | 7 | — | 0470-statistics-2.js |
| distRange | 30627 | 8 | — | 0470-statistics-2.js |
| distExpr | 30641 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30658 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30701 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30729 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30745 | 8 | — | 0470-statistics-2.js |
| tickNum | 30753 | 1 | — | 0470-statistics-2.js |
| binStep | 30757 | 10 | — | 0470-statistics-2.js |
| statPoly | 30768 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30789 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30791 | 1 | — | 0470-statistics-2.js |
| statsNow | 30797 | 1 | — | 0470-statistics-2.js |
| statsWith | 30804 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30816 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30839 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30853 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31591 | 5 | — | 0470-statistics-2.js |
| convertPane | 31598 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31605 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32017 | 1 | — | 0480-tools-1.js |
| toolMatches | 32018 | 6 | — | 0480-tools-1.js |
| toolTexts | 32029 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32042 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32051 | 4 | — | 0480-tools-1.js |
| toolMoment | 32060 | 1 | — | 0480-tools-1.js |
| toolCopy | 32061 | 1 | — | 0480-tools-1.js |
| toolKeep | 32062 | 1 | — | 0480-tools-1.js |
| toolMemo | 32064 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32065 | 1 | — | 0480-tools-1.js |
| itApi | 32066 | 8 | — | 0480-tools-1.js |
| loadCAD | 32075 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32081 | 4 | — | 0480-tools-1.js |
| cadApi | 32085 | 12 | — | 0480-tools-1.js |
| openCAD | 32097 | 4 | — | 0480-tools-1.js |
| pickCad | 32103 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32128 | 8 | — | 0480-tools-1.js |
| cadArrived | 32136 | 26 | — | 0480-tools-1.js |
| loadAR | 32163 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32166 | 4 | — | 0480-tools-1.js |
| arApi | 32172 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32179 | 3 | — | 0480-tools-1.js |
| loadTech | 32185 | 4 | — | 0480-tools-1.js |
| jsonOf | 32189 | 1 | — | 0480-tools-1.js |
| techApi | 32190 | 23 | — | 0480-tools-1.js |
| openTech | 32213 | 3 | — | 0480-tools-1.js |
| addToolLine | 32218 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32232 | 1 | — | 0480-tools-1.js |
| itKindOf | 32237 | 15 | — | 0480-tools-1.js |
| itWork | 32252 | 4 | — | 0480-tools-1.js |
| itPreview | 32257 | 8 | — | 0480-tools-1.js |
| itCommit | 32266 | 8 | — | 0480-tools-1.js |
| updateItBand | 32277 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32293 | 3 | — | 0480-tools-1.js |
| useTool | 32296 | 11 | — | 0480-tools-1.js |
| toolRow | 32307 | 5 | — | 0480-tools-1.js |
| openTools | 32312 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32378 | 2 | — | 0480-tools-1.js |
| PV | 32381 | 23 | — | 0480-tools-1.js |
| PHYS | 32406 | 144 | — | 0480-tools-1.js |
| sigDigits | 32551 | 8 | — | 0480-tools-1.js |
| sigRound | 32561 | 13 | — | 0480-tools-1.js |
| unitShow | 32575 | 1 | — | 0480-tools-1.js |
| supNum | 32576 | 1 | — | 0480-tools-1.js |
| unitDim | 32579 | 8 | — | 0480-tools-1.js |
| ownPut | 32589 | 7 | — | 0480-tools-1.js |
| closedExpr | 32599 | 1 | — | 0480-tools-1.js |
| physValue | 32600 | 15 | — | 0480-tools-1.js |
| physParse | 32616 | 6 | — | 0480-tools-1.js |
| physSolve | 32623 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32664 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32861 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32862 | 1 | — | 0480-tools-1.js |
| prRng | 32865 | 5 | — | 0480-tools-1.js |
| prGcd | 32870 | 1 | — | 0480-tools-1.js |
| prQ | 32871 | 1 | — | 0480-tools-1.js |
| prQtext | 32872 | 1 | — | 0480-tools-1.js |
| prPoly | 32875 | 9 | — | 0480-tools-1.js |
| prMake | 32885 | 75 | — | 0480-tools-1.js |
| prSteps | 32961 | 1 | — | 0480-tools-1.js |
| prAsk | 32962 | 6 | — | 0480-tools-1.js |
| prAnswer | 32969 | 8 | — | 0480-tools-1.js |
| prParts | 32978 | 7 | — | 0480-tools-1.js |
| prJudge | 32986 | 23 | — | 0480-tools-1.js |
| prHint | 33010 | 11 | — | 0480-tools-1.js |
| prRedo | 33021 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33022 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33023 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33027 | 2 | — | 0480-tools-1.js |
| prIsIT | 33029 | 1 | — | 0480-tools-1.js |
| prSub | 33030 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33031 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33032 | 76 | — | 0480-tools-1.js |
| prAskIT | 33108 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33134 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33146 | 18 | — | 0480-tools-1.js |
| prHintIT | 33165 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33193 | 32 | — | 0480-tools-1.js |
| itGoName | 33341 | 6 | — | 0490-tools-2.js |
| itGo | 33347 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33352 | 23 | — | 0490-tools-2.js |
| openITIndex | 33375 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33389 | 13 | — | 0490-tools-2.js |
| prPrint | 33402 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33412 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33522 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33606 | 1 | — | 0490-tools-2.js |
| cardOf | 33615 | 1 | — | 0490-tools-2.js |
| levelName | 33616 | 1 | — | 0490-tools-2.js |
| openLearn | 33617 | 30 | — | 0490-tools-2.js |
| cardGraph | 33648 | 34 | — | 0490-tools-2.js |
| cardExample | 33686 | 18 | — | 0490-tools-2.js |
| cardSection | 33704 | 1 | — | 0490-tools-2.js |
| symLearned | 33721 | 1 | — | 0490-tools-2.js |
| symDictInto | 33722 | 26 | — | 0490-tools-2.js |
| symExample | 33752 | 7 | — | 0490-tools-2.js |
| symSlider | 33760 | 25 | — | 0490-tools-2.js |
| openSymCard | 33786 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33813 | 33 | — | 0490-tools-2.js |
| openCard | 33847 | 34 | — | 0490-tools-2.js |
| autoArgs | 33882 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33892 | 27 | — | 0490-tools-2.js |
| keyWhere | 33923 | 8 | — | 0490-tools-2.js |
| howShown | 33931 | 1 | — | 0490-tools-2.js |
| howGo | 33932 | 1 | — | 0490-tools-2.js |
| howRow | 33933 | 9 | — | 0490-tools-2.js |
| cardForLine | 33943 | 24 | — | 0490-tools-2.js |
| cardKeys | 33968 | 1 | — | 0490-tools-2.js |
| cardHow | 33973 | 7 | — | 0490-tools-2.js |
| lsE | 33981 | 1 | — | 0490-tools-2.js |
| lsS | 33982 | 1 | — | 0490-tools-2.js |
| ownText | 33984 | 1 | — | 0490-tools-2.js |
| lessonFill | 33995 | 10 | — | 0490-tools-2.js |
| prHow | 34007 | 1 | — | 0490-tools-2.js |
| unitSheet | 34010 | 10 | — | 0490-tools-2.js |
| newestLine | 34023 | 1 | — | 0490-tools-2.js |
| openToolId | 34024 | 1 | — | 0490-tools-2.js |
| open3dTry | 34025 | 7 | — | 0490-tools-2.js |
| needLine | 34032 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34033 | 36 | — | 0490-tools-2.js |
| openAppCard | 34069 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34088 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34093 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34101 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34113 | 8 | — | 0500-lists.js |
| openLists | 34121 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34131 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34198 | 2 | — | 0510-result-actions.js |
| copyActs | 34200 | 1 | — | 0510-result-actions.js |
| valueSheet | 34201 | 6 | — | 0510-result-actions.js |
| resultSheet | 34215 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34228 | 7 | — | 0510-result-actions.js |
| keepResult | 34242 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34415 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34623 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34663 | 1 | — | 0520-settings.js |
| updateChips | 34664 | 14 | — | 0520-settings.js |
| fitBar | 34684 | 8 | — | 0520-settings.js |
| fitEntry | 34706 | 12 | — | 0520-settings.js |
| fieldInSight | 34719 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34729 | 10 | — | 0520-settings.js |
| precisionSheet | 34740 | 14 | — | 0520-settings.js |
| cycle | 34754 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34780 | 5 | — | 0530-about.js |
| shareApp | 34786 | 6 | — | 0530-about.js |
| sendFeedback | 34794 | 9 | — | 0530-about.js |
| openAbout | 34803 | 51 | — | 0530-about.js |
| loadLicenses | 34855 | 10 | — | 0530-about.js |
| openLicenses | 34865 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34895 | 1 | — | 0540-pro.js |
| proPrompt | 34901 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34938 | 5 | — | 0540-pro.js |
| openTerms | 34946 | 1 | — | 0540-pro.js |
| cautionLine | 34952 | 4 | — | 0540-pro.js |
| joinSentences | 34957 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34962 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34974 | 1 | — | 0540-pro.js |
| PRO_LINE | 34976 | 24 | — | 0540-pro.js |
| PRO_INFO | 35001 | 32 | — | 0540-pro.js |
| proFeatures | 35037 | 7 | — | 0540-pro.js |
| proIco | 35067 | 6 | — | 0540-pro.js |
| freeFeatures | 35074 | 6 | — | 0540-pro.js |
| openPro | 35080 | 7 | — | 0540-pro.js |
| proStrip | 35091 | 18 | — | 0540-pro.js |
| fillPro | 35109 | 78 | — | 0540-pro.js |
| buyPro | 35187 | 4 | — | 0540-pro.js |
| restorePro | 35191 | 5 | — | 0540-pro.js |
| proChanged | 35197 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35213 | 30 | — | 0550-export.js |
| plainNumber | 35248 | 4 | — | 0550-export.js |
| clearHistImport | 35260 | 4 | histImport | 0550-export.js |
| importHistory | 35264 | 6 | histImport | 0550-export.js |
| csvContext | 35285 | 6 | — | 0550-export.js |
| readContext | 35291 | 13 | — | 0550-export.js |
| mapSnapshot | 35304 | 1 | — | 0550-export.js |
| fitFormOk | 35309 | 1 | — | 0550-export.js |
| histArith | 35310 | 1 | — | 0550-export.js |
| histValueOk | 35311 | 1 | — | 0550-export.js |
| saysExact | 35314 | 1 | — | 0550-export.js |
| keptValueOk | 35315 | 1 | — | 0550-export.js |
| histDec | 35323 | 1 | — | 0550-export.js |
| histKindCell | 35331 | 1 | — | 0550-export.js |
| histValueCell | 35338 | 1 | — | 0550-export.js |
| histSolFits | 35341 | 9 | — | 0550-export.js |
| histValueFits | 35353 | 21 | — | 0550-export.js |
| histToolFromFile | 35378 | 15 | — | 0550-export.js |
| exprForm | 35397 | 1 | — | 0550-export.js |
| histKeyExpr | 35398 | 1 | — | 0550-export.js |
| histFromComma | 35400 | 7 | — | 0550-export.js |
| histFromFile | 35411 | 6 | — | 0550-export.js |
| histExprFromFile | 35420 | 4 | — | 0550-export.js |
| histMinute | 35426 | 1 | — | 0550-export.js |
| histFileSame | 35439 | 23 | — | 0550-export.js |
| histAnswerKey | 35465 | 6 | — | 0550-export.js |
| histSameLine | 35474 | 2 | — | 0550-export.js |
| renumberRead | 35480 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35495 | 6 | — | 0550-export.js |
| parseHistoryFile | 35502 | 91 | — | 0550-export.js |
| histCsvKey | 35618 | 1 | — | 0550-export.js |
| readHistoryFile | 35627 | 85 | histPinned | 0550-export.js |
| historyFileText | 35716 | 1 | — | 0550-export.js |
| exportHistory | 35719 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35750 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35755 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35763 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35773 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35779 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35788 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35806 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35836 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35859 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35866 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35901 | 7 | — | 0570-back-pause.js |
| resetKeys | 35912 | 5 | — | 0570-back-pause.js |
| resetSheet | 35917 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35942 | 12 | — | 0570-back-pause.js |
| undoReady | 35956 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35960 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35962 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35965 | 7 | — | 0570-back-pause.js |
| resetAll | 35972 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36002 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36011 | 23 | — | 0570-back-pause.js |
| defsOf | 36034 | 1 | — | 0570-back-pause.js |
| namesGone | 36036 | 10 | — | 0570-back-pause.js |
| putBackLater | 36049 | 7 | — | 0570-back-pause.js |
| lostSheet | 36058 | 10 | — | 0570-back-pause.js |
| resetUndo | 36068 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36129 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36138 | 4 | — | 0570-back-pause.js |
| plainObj | 36142 | 1 | — | 0570-back-pause.js |
| keptInner | 36144 | 1 | — | 0570-back-pause.js |
| nameOk | 36146 | 1 | — | 0570-back-pause.js |
| textOk | 36147 | 1 | — | 0570-back-pause.js |
| defVarOk | 36148 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36149 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36152 | 2 | — | 0570-back-pause.js |
| backupValue | 36155 | 57 | — | 0570-back-pause.js |
| backupCheck | 36215 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36264 | 4 | — | 0570-back-pause.js |
| utf8Size | 36289 | 10 | — | 0570-back-pause.js |
| megabytes | 36299 | 1 | — | 0570-back-pause.js |
| groupedInt | 36300 | 1 | — | 0570-back-pause.js |
| backupOver | 36302 | 35 | — | 0570-back-pause.js |
| backupData | 36338 | 24 | — | 0570-back-pause.js |
| backupExport | 36362 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36399 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36413 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36431 | 13 | — | 0570-back-pause.js |
| backupArrived | 36445 | 7 | — | 0570-back-pause.js |
| backupSheet | 36453 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36483 | 1 | — | 0570-back-pause.js |
| defineEach | 36485 | 13 | — | 0570-back-pause.js |
| backupApply | 36498 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36549 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36550 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36583 | 3 | — | 0580-boot.js |
| activeSkin | 36586 | 1 | — | 0580-boot.js |
| skinFace | 36588 | 6 | — | 0580-boot.js |
| openSettingAt | 36595 | 8 | — | 0580-boot.js |
| openThemes | 36604 | 5 | — | 0580-boot.js |
| closeSkinTip | 36614 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36615 | 21 | skinTip | 0580-boot.js |
| tellBars | 36639 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36649 | 7 | — | 0580-boot.js |
| addKeyHint | 36657 | 4 | — | 0580-boot.js |
| syncKeyHints | 36661 | 6 | — | 0580-boot.js |
| fitKeyHints | 36669 | 13 | — | 0580-boot.js |
| applyTheme | 36683 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36714 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36738 | 20 | — | 0580-boot.js |
| chooseLanguage | 36761 | 5 | — | 0580-boot.js |
| langAutoLabel | 36767 | 5 | — | 0580-boot.js |
| langAutoNote | 36772 | 1 | — | 0580-boot.js |
| setLanguage | 36773 | 25 | — | 0580-boot.js |
| boot | 36822 | 29 | — | 0580-boot.js |
| startupMark | 36856 | 8 | — | 0580-boot.js |
| startEngine | 36864 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
