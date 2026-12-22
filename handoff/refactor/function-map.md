# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,614、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22792 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30600 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29629 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24178 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22536 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5135 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27487 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25606 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34109 | 205 | settings | 0520-settings.js |
| openPlot | 13424 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16342 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24823 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21622 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32358 | 193 | tools | 0480-tools-1.js |
| openWhole | 8862 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18936 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31338 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20615 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19702 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16565 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21414 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29229 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11191 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25915 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32112 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17130 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16087 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15841 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14126 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21088 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11353 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1607 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2598 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27721 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1481 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10614 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1614 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2104 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2339 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26088 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7996 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2563 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26216 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29502 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1611 | 46 | 2 | keepLine, releaseKept |
| histSel | 1589 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1616 | 7 | 2 | liveCell, liveCellOff |
| page | 1898 | 7 | 2 | setPage, settingsChanged |
| sugData | 12267 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36242 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1589 | 4 | 2 | closeNews, showNews |
| memory | 1591 | 4 | 2 | memAdd, memOp |
| fromBand | 1617 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5112 | 3 | 2 | commit, commitWork |
| stopping | 5112 | 3 | 2 | commit, commitWork |
| skinTip | 36307 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1589 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1616 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1687 | 2 | 2 | autoFold, foldKeys |
| refitT | 683 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 764 | 1 | 2 | openSettings, saveSettings |
| livePending | 1615 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5112 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11726 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12267 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34929 | 1 | 2 | clearHistImport, importHistory |
| S | 732 | 79 | 1 | openSettings |
| NF | 803 | 45 | 1 | applyNumFmt |
| commaMode | 803 | 35 | 1 | applyNumFmt |
| engineReady | 3158 | 11 | 1 | startEngine |
| ansNos | 1498 | 8 | 1 | setAnsNos |
| PRO | 1048 | 6 | 1 | proChanged |
| keysFolded | 2148 | 6 | 1 | foldKeys |
| dualKeys | 2104 | 5 | 1 | applyDualKeys |
| histTouching | 1630 | 4 | 1 | histTouchEnd |
| rpnKeys | 2057 | 4 | 1 | buildKeypad |
| digitsSeen | 26931 | 4 | 1 | digitsMark |
| histReveal | 1620 | 3 | 1 | revealHistLine |
| pinch | 1747 | 3 | 1 | bindPinch |
| engineName | 34442 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1615 | 2 | 1 | showPreview |
| progEl | 2276 | 2 | 1 | progBand |
| previewTimer | 3158 | 2 | 1 | exprChanged |
| busyTimer | 5112 | 2 | 1 | commitWork |
| flashTimer | 5406 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 683 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 524 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 661 | 1 | — | 0040-settings.js |
| clampText | 662 | 1 | — | 0040-settings.js |
| textFactor | 663 | 1 | — | 0040-settings.js |
| textScale | 664 | 1 | — | 0040-settings.js |
| histScale | 665 | 1 | — | 0040-settings.js |
| wrapMode | 673 | 1 | — | 0040-settings.js |
| wrapChars | 674 | 1 | — | 0040-settings.js |
| applyWrap | 675 | 5 | — | 0040-settings.js |
| applyTextSize | 684 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 700 | 5 | refitT | 0040-settings.js |
| setTextFactor | 707 | 8 | — | 0040-settings.js |
| saveSettings | 765 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 785 | 4 | — | 0050-number-format.js |
| localeFormat | 792 | 11 | — | 0050-number-format.js |
| groupLike | 810 | 14 | — | 0050-number-format.js |
| applyNumFmt | 825 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 855 | 13 | — | 0050-number-format.js |
| isDigit | 868 | 1 | — | 0050-number-format.js |
| ungroupDots | 874 | 4 | — | 0050-number-format.js |
| toInternal | 878 | 10 | — | 0050-number-format.js |
| toDisplay | 889 | 8 | — | 0050-number-format.js |
| mathSource | 913 | 13 | — | 0050-number-format.js |
| commaMath | 927 | 17 | — | 0050-number-format.js |
| decSign | 945 | 1 | — | 0050-number-format.js |
| digitSpaces | 957 | 22 | — | 0050-number-format.js |
| groupedRun | 982 | 11 | — | 0050-number-format.js |
| inverseProblem | 996 | 7 | — | 0050-number-format.js |
| formatProblem | 1004 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1049 | 8 | — | 0060-pro.js |
| proOffered | 1057 | 1 | — | 0060-pro.js |
| hasPro | 1058 | 1 | — | 0060-pro.js |
| proGate | 1129 | 6 | — | 0060-pro.js |
| maxPrecision | 1135 | 1 | — | 0060-pro.js |
| try3dLeft | 1145 | 4 | — | 0060-pro.js |
| can3d | 1149 | 1 | — | 0060-pro.js |
| may3d | 1151 | 1 | — | 0060-pro.js |
| open3dOk | 1153 | 6 | — | 0060-pro.js |
| startTry3d | 1159 | 6 | — | 0060-pro.js |
| endTry3d | 1166 | 7 | — | 0060-pro.js |
| showTry3d | 1173 | 1 | — | 0060-pro.js |
| trycadLeft | 1178 | 1 | — | 0060-pro.js |
| trycadMark | 1182 | 1 | — | 0060-pro.js |
| trycadWasOn | 1183 | 1 | — | 0060-pro.js |
| cadOk | 1184 | 12 | — | 0060-pro.js |
| endTrycad | 1196 | 6 | — | 0060-pro.js |
| left3d | 1204 | 6 | — | 0060-pro.js |
| reviewApi | 1234 | 4 | — | 0060-pro.js |
| reviewRec | 1238 | 1 | — | 0060-pro.js |
| installTime | 1246 | 6 | — | 0060-pro.js |
| reviewWhy | 1253 | 22 | — | 0060-pro.js |
| reviewMoment | 1276 | 6 | — | 0060-pro.js |
| askReview | 1282 | 6 | — | 0060-pro.js |
| reviewNote | 1288 | 1 | — | 0060-pro.js |
| noteUse | 1294 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1299 | 9 | — | 0060-pro.js |
| reviewDone | 1309 | 7 | — | 0060-pro.js |
| decimalsOnly | 1323 | 1 | — | 0060-pro.js |
| optsFor | 1324 | 4 | — | 0060-pro.js |
| addNotes | 1331 | 4 | — | 0060-pro.js |
| exactBeside | 1338 | 4 | — | 0060-pro.js |
| plainerForms | 1342 | 16 | — | 0060-pro.js |
| engineOpts | 1358 | 7 | — | 0060-pro.js |
| timeLimit | 1388 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1406 | 14 | — | 0070-history.js |
| histLineCheck | 1446 | 16 | — | 0070-history.js |
| validAnsNo | 1462 | 1 | — | 0070-history.js |
| histNoOf | 1480 | 1 | — | 0070-history.js |
| numberLines | 1483 | 6 | histNo | 0070-history.js |
| ansSkip | 1497 | 1 | — | 0070-history.js |
| setAnsNos | 1506 | 4 | ansNos | 0070-history.js |
| ansOf | 1512 | 13 | — | 0070-history.js |
| ansFollowHistory | 1527 | 12 | — | 0070-history.js |
| ansNowIndex | 1540 | 6 | — | 0070-history.js |
| toAsk | 1561 | 1 | — | 0070-history.js |
| askUses | 1562 | 16 | — | 0070-history.js |
| saveHistoryNow | 1579 | 1 | — | 0070-history.js |
| trimHistory | 1582 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1641 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1647 | 1 | — | 0080-elements-1.js |
| histUser | 1648 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1649 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1675 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1690 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1701 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1723 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1729 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1748 | 1 | — | 0080-elements-1.js |
| pinchApply | 1751 | 9 | — | 0080-elements-1.js |
| freezeLong | 1764 | 9 | — | 0080-elements-1.js |
| thawLong | 1773 | 1 | — | 0080-elements-1.js |
| bindPinch | 1774 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1884 | 1 | — | 0080-elements-1.js |
| makeKey | 1923 | 44 | — | 0080-elements-1.js |
| bindPress | 1970 | 26 | — | 0080-elements-1.js |
| openVarPop | 1999 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2013 | 1 | — | 0080-elements-1.js |
| symPage | 2017 | 23 | — | 0080-elements-1.js |
| symFields | 2041 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2058 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2106 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2129 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2130 | 12 | — | 0080-elements-1.js |
| foldKeys | 2149 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2165 | 35 | — | 0080-elements-1.js |
| setPage | 2200 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2213 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2226 | 9 | — | 0080-elements-1.js |
| progOn | 2246 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2247 | 4 | — | 0080-elements-1.js |
| progType | 2252 | 7 | — | 0080-elements-1.js |
| progInt | 2260 | 5 | — | 0080-elements-1.js |
| progParts | 2265 | 11 | — | 0080-elements-1.js |
| progBand | 2277 | 10 | progEl | 0080-elements-1.js |
| progSave | 2287 | 1 | — | 0080-elements-1.js |
| rpnClean | 2303 | 9 | — | 0080-elements-1.js |
| rpnItem | 2313 | 8 | — | 0080-elements-1.js |
| rpnLine | 2322 | 1 | — | 0080-elements-1.js |
| rpnFill | 2324 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2331 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2338 | 1 | — | 0080-elements-1.js |
| rpnSave | 2340 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2341 | 1 | — | 0080-elements-1.js |
| rpnKey | 2345 | 7 | — | 0080-elements-1.js |
| rpnArg | 2355 | 14 | — | 0080-elements-1.js |
| rpnWork | 2372 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2382 | 1 | — | 0080-elements-1.js |
| rpnTake | 2383 | 15 | — | 0080-elements-1.js |
| rpnOp | 2398 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2423 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2434 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2445 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2451 | 7 | — | 0080-elements-1.js |
| rpnShown | 2462 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2475 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2506 | 6 | — | 0080-elements-1.js |
| progRefresh | 2513 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2518 | 37 | — | 0080-elements-1.js |
| offerUndo | 2564 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2569 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2587 | 8 | — | 0080-elements-1.js |
| tgt | 2599 | 1 | — | 0080-elements-1.js |
| targetChanged | 2600 | 1 | — | 0080-elements-1.js |
| boxSelected | 2602 | 1 | — | 0080-elements-1.js |
| insert | 2603 | 32 | — | 0080-elements-1.js |
| naturalKey | 2640 | 17 | — | 0080-elements-1.js |
| naturalMove | 2659 | 11 | — | 0080-elements-1.js |
| mlOn | 2677 | 1 | — | 0080-elements-1.js |
| mlSetup | 2688 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2717 | 1 | — | 0080-elements-1.js |
| mlFromField | 2720 | 12 | — | 0080-elements-1.js |
| mlChanged | 2733 | 12 | — | 0080-elements-1.js |
| mlWords | 2746 | 5 | — | 0080-elements-1.js |
| mlTeX | 2756 | 15 | — | 0080-elements-1.js |
| mlInsert | 2772 | 11 | — | 0080-elements-1.js |
| mlAction | 2784 | 9 | — | 0080-elements-1.js |
| action | 2793 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2883 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3001 | 14 | — | 0080-elements-1.js |
| autosize | 3015 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3037 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3044 | 15 | — | 0080-elements-1.js |
| revealX | 3059 | 15 | — | 0080-elements-1.js |
| focusExpr | 3074 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3092 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3125 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3141 | 7 | — | 0090-elements-2.js |
| normalizeField | 3148 | 7 | — | 0090-elements-2.js |
| noteField | 3165 | 9 | — | 0090-elements-2.js |
| stepField | 3174 | 13 | — | 0090-elements-2.js |
| syncTyping | 3189 | 1 | — | 0090-elements-2.js |
| exprChanged | 3190 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3211 | 1 | — | 0090-elements-2.js |
| updateMathView | 3215 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3245 | 8 | — | 0090-elements-2.js |
| mathMarks | 3256 | 9 | — | 0090-elements-2.js |
| naturalSource | 3268 | 8 | — | 0090-elements-2.js |
| revealAt | 3276 | 10 | — | 0090-elements-2.js |
| revealIn | 3287 | 5 | — | 0090-elements-2.js |
| inputNotes | 3327 | 82 | — | 0090-elements-2.js |
| withNotes | 3410 | 10 | — | 0090-elements-2.js |
| previewFor | 3422 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3449 | 9 | — | 0090-elements-2.js |
| previewRefs | 3461 | 9 | — | 0090-elements-2.js |
| runPreview | 3470 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3506 | 16 | — | 0090-elements-2.js |
| shownText | 3523 | 6 | — | 0090-elements-2.js |
| displayResult | 3529 | 6 | — | 0090-elements-2.js |
| copyResultText | 3537 | 5 | — | 0090-elements-2.js |
| latexOf | 3545 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3579 | 20 | — | 0090-elements-2.js |
| ungroupText | 3601 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3607 | 4 | — | 0090-elements-2.js |
| resultText | 3611 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3622 | 40 | — | 0090-elements-2.js |
| supText | 3675 | 1 | — | 0090-elements-2.js |
| topApprox | 3677 | 13 | — | 0090-elements-2.js |
| resultLines | 3691 | 7 | — | 0090-elements-2.js |
| hasUnits | 3699 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3705 | 7 | — | 0090-elements-2.js |
| numberNodes | 3715 | 41 | — | 0090-elements-2.js |
| plainInto | 3757 | 14 | — | 0090-elements-2.js |
| groupText | 3777 | 14 | — | 0090-elements-2.js |
| mathWords | 3795 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3859 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3890 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3927 | 7 | — | 0090-elements-2.js |
| showResult | 3934 | 20 | — | 0090-elements-2.js |
| showReply | 3954 | 1 | — | 0090-elements-2.js |
| fitLines | 3957 | 27 | — | 0090-elements-2.js |
| isMathWord | 3987 | 1 | — | 0090-elements-2.js |
| mathResult | 3990 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4131 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4132 | 6 | — | 0090-elements-2.js |
| endsOpen | 4139 | 1 | — | 0090-elements-2.js |
| localMessage | 4140 | 13 | — | 0090-elements-2.js |
| sayable | 4161 | 1 | — | 0090-elements-2.js |
| POLE | 4162 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4163 | 1 | — | 0090-elements-2.js |
| typedCall | 4165 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4176 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4189 | 1 | — | 0100-giac-1.js |
| casKind | 4190 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4209 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4221 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4231 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4241 | 10 | — | 0100-giac-1.js |
| casHint | 4252 | 13 | — | 0100-giac-1.js |
| casLoad | 4268 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4272 | 9 | — | 0100-giac-1.js |
| casFailText | 4283 | 1 | — | 0100-giac-1.js |
| casPlain | 4290 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4291 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4296 | 6 | — | 0100-giac-1.js |
| casSame | 4304 | 5 | — | 0100-giac-1.js |
| casNum | 4325 | 6 | — | 0100-giac-1.js |
| casClose | 4333 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4338 | 1 | — | 0100-giac-1.js |
| listOf | 4339 | 1 | — | 0100-giac-1.js |
| casCheck | 4340 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4448 | 5 | — | 0100-giac-1.js |
| casDefinite | 4458 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4510 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4542 | 23 | — | 0100-giac-1.js |
| topSplit | 4566 | 9 | — | 0100-giac-1.js |
| casAngled | 4581 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4587 | 12 | — | 0100-giac-1.js |
| casTry | 4599 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4734 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4753 | 65 | — | 0100-giac-1.js |
| topArgs | 4819 | 10 | — | 0100-giac-1.js |
| engineForm | 4833 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4834 | 46 | — | 0100-giac-1.js |
| exactAgain | 4891 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4902 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4939 | 15 | — | 0100-giac-1.js |
| quantityName | 4954 | 1 | — | 0100-giac-1.js |
| dimText | 4956 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4968 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4973 | 25 | — | 0100-giac-1.js |
| showPreview | 5006 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5018 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5019 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5020 | 36 | — | 0100-giac-1.js |
| inchHint | 5059 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5070 | 1 | — | 0100-giac-1.js |
| symbolNote | 5073 | 20 | — | 0100-giac-1.js |
| inchNote | 5093 | 11 | — | 0100-giac-1.js |
| cutMessage | 5105 | 6 | — | 0100-giac-1.js |
| commit | 5123 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5135 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5400 | 1 | — | 0100-giac-1.js |
| keptStale | 5401 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5403 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5407 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5414 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5458 | 19 | — | 0100-giac-1.js |
| releaseKept | 5479 | 31 | kept | 0100-giac-1.js |
| keptCut | 5516 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5564 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5588 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5598 | 16 | — | 0100-giac-1.js |
| definitionMade | 5614 | 27 | — | 0100-giac-1.js |
| setInput | 5641 | 8 | — | 0100-giac-1.js |
| hasAns | 5655 | 1 | — | 0110-giac-2.js |
| ansResolved | 5656 | 13 | — | 0110-giac-2.js |
| ansAgain | 5674 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5698 | 7 | — | 0110-giac-2.js |
| announce | 5729 | 7 | — | 0110-giac-2.js |
| formBoxes | 5762 | 1 | — | 0110-giac-2.js |
| cfRow | 5764 | 1 | — | 0110-giac-2.js |
| cfCol | 5765 | 1 | — | 0110-giac-2.js |
| cfOp | 5766 | 1 | — | 0110-giac-2.js |
| cfBig | 5767 | 1 | — | 0110-giac-2.js |
| cfT | 5768 | 1 | — | 0110-giac-2.js |
| cfLbl | 5769 | 1 | — | 0110-giac-2.js |
| textWidth | 5869 | 1 | — | 0110-giac-2.js |
| cfTeX | 5871 | 1 | — | 0110-giac-2.js |
| renderTeX | 5872 | 4 | — | 0110-giac-2.js |
| scanBox | 5880 | 11 | — | 0110-giac-2.js |
| boxText | 5892 | 5 | — | 0110-giac-2.js |
| isName | 5897 | 1 | — | 0110-giac-2.js |
| asUnknown | 5900 | 5 | — | 0110-giac-2.js |
| formUnknown | 5908 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5910 | 9 | — | 0110-giac-2.js |
| formVar | 5920 | 5 | — | 0110-giac-2.js |
| formValue | 5925 | 10 | — | 0110-giac-2.js |
| eqNames | 5936 | 4 | — | 0110-giac-2.js |
| countEq | 5940 | 1 | — | 0110-giac-2.js |
| formProblems | 5942 | 36 | — | 0110-giac-2.js |
| formMissing | 5979 | 9 | — | 0110-giac-2.js |
| openForm | 5989 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6112 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6174 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6198 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6248 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6252 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6287 | 7 | — | 0110-giac-2.js |
| showCellPos | 6294 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6299 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6327 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6337 | 1 | — | 0110-giac-2.js |
| buildEquations | 6338 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6372 | 2 | — | 0110-giac-2.js |
| removeEquation | 6374 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6385 | 6 | — | 0110-giac-2.js |
| eqSide | 6392 | 5 | — | 0110-giac-2.js |
| solveExpr | 6397 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6411 | 4 | — | 0110-giac-2.js |
| closeForm | 6415 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6427 | 4 | — | 0110-giac-2.js |
| focusBox | 6434 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6443 | 11 | — | 0110-giac-2.js |
| formEnter | 6457 | 17 | — | 0110-giac-2.js |
| formChanged | 6474 | 67 | — | 0110-giac-2.js |
| revealResult | 6545 | 14 | — | 0110-giac-2.js |
| formInsert | 6560 | 17 | — | 0110-giac-2.js |
| formCalculate | 6577 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6610 | 8 | — | 0110-giac-2.js |
| formRestore | 6618 | 8 | — | 0110-giac-2.js |
| formRemember | 6627 | 19 | — | 0110-giac-2.js |
| keepDraft | 6649 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6654 | 5 | — | 0110-giac-2.js |
| formStep | 6660 | 14 | — | 0110-giac-2.js |
| formClear | 6674 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6685 | 23 | — | 0110-giac-2.js |
| matrixCells | 6709 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6719 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6732 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6749 | 11 | — | 0110-giac-2.js |
| pasteValue | 6762 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6770 | 10 | — | 0110-giac-2.js |
| pastedValues | 6781 | 12 | — | 0110-giac-2.js |
| pasteText | 6795 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6801 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6868 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6877 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6906 | 27 | — | 0110-giac-2.js |
| parseBlock | 6933 | 17 | — | 0110-giac-2.js |
| formPaste | 6950 | 42 | — | 0110-giac-2.js |
| splitTop | 6994 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7005 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7048 | 8 | — | 0110-giac-2.js |
| hasX | 7062 | 1 | — | 0110-giac-2.js |
| r6 | 7063 | 1 | — | 0110-giac-2.js |
| eqVars | 7064 | 4 | — | 0110-giac-2.js |
| formGraphable | 7068 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7088 | 11 | — | 0110-giac-2.js |
| around | 7099 | 1 | — | 0110-giac-2.js |
| pairText | 7100 | 1 | — | 0110-giac-2.js |
| formGraph | 7101 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7185 | 11 | — | 0120-giac-3.js |
| plotSystem | 7197 | 15 | — | 0120-giac-3.js |
| matrixRows | 7223 | 15 | — | 0120-giac-3.js |
| graphRoute | 7238 | 32 | — | 0120-giac-3.js |
| graphOf | 7270 | 23 | — | 0120-giac-3.js |
| graphLabel | 7294 | 2 | — | 0120-giac-3.js |
| plottable | 7301 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7310 | 1 | — | 0120-giac-3.js |
| beforeClose | 7312 | 4 | — | 0120-giac-3.js |
| selectBox | 7318 | 17 | — | 0120-giac-3.js |
| firstPart | 7337 | 5 | — | 0120-giac-3.js |
| referenceParts | 7355 | 1 | — | 0120-giac-3.js |
| referenceText | 7356 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7357 | 1 | — | 0120-giac-3.js |
| lineRefs | 7359 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7360 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7382 | 16 | — | 0120-giac-3.js |
| rowValue | 7428 | 7 | — | 0120-giac-3.js |
| insertText | 7438 | 7 | — | 0120-giac-3.js |
| wrapValue | 7445 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7459 | 7 | — | 0120-giac-3.js |
| roundHowText | 7467 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7473 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7498 | 4 | — | 0120-giac-3.js |
| halfUlp | 7503 | 5 | — | 0120-giac-3.js |
| keptValue | 7515 | 7 | — | 0120-giac-3.js |
| applyUnc | 7524 | 10 | — | 0120-giac-3.js |
| settlePM | 7538 | 1 | — | 0120-giac-3.js |
| settleUnc | 7543 | 21 | — | 0120-giac-3.js |
| pmRight | 7582 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7583 | 1 | — | 0120-giac-3.js |
| lossKind | 7584 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7599 | 1 | — | 0120-giac-3.js |
| lossFound | 7602 | 17 | — | 0120-giac-3.js |
| settleLoss | 7621 | 31 | — | 0120-giac-3.js |
| lossPreview | 7654 | 6 | — | 0120-giac-3.js |
| decParts | 7662 | 6 | — | 0120-giac-3.js |
| sigDigits | 7669 | 1 | — | 0120-giac-3.js |
| roundSig | 7671 | 12 | — | 0120-giac-3.js |
| decAgree | 7684 | 7 | — | 0120-giac-3.js |
| curPrecision | 7692 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7696 | 1 | — | 0120-giac-3.js |
| ansBack | 7712 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7730 | 1 | — | 0120-giac-3.js |
| bigGet | 7736 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7739 | 1 | — | 0120-giac-3.js |
| bigTried | 7740 | 1 | — | 0120-giac-3.js |
| hpGet | 7741 | 1 | — | 0120-giac-3.js |
| selUnc | 7745 | 5 | — | 0120-giac-3.js |
| lineUsable | 7751 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7753 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7757 | 5 | — | 0120-giac-3.js |
| refApprox | 7763 | 12 | — | 0120-giac-3.js |
| refineRefs | 7779 | 31 | — | 0120-giac-3.js |
| askExact | 7816 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7823 | 10 | — | 0120-giac-3.js |
| knowSure | 7835 | 17 | — | 0120-giac-3.js |
| sureRefs | 7853 | 1 | — | 0120-giac-3.js |
| lineAgain | 7859 | 1 | — | 0120-giac-3.js |
| bigExact | 7860 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7902 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7914 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7920 | 4 | — | 0120-giac-3.js |
| insertResult | 7925 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7963 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7972 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7974 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7980 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7981 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7989 | 1 | — | 0120-giac-3.js |
| renderHistory | 7997 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8036 | 4 | — | 0120-giac-3.js |
| drawOlder | 8040 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8055 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8059 | 12 | — | 0120-giac-3.js |
| historyItem | 8072 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8135 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8161 | 16 | — | 0120-giac-3.js |
| oneItems | 8183 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8184 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8185 | 11 | — | 0120-giac-3.js |
| oneLines | 8196 | 14 | — | 0120-giac-3.js |
| edgeFade | 8212 | 6 | — | 0120-giac-3.js |
| fadeSel | 8222 | 1 | — | 0120-giac-3.js |
| fadesIn | 8223 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8236 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8245 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8271 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8322 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8323 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8331 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8365 | 92 | — | 0120-giac-3.js |
| functionOfX | 8460 | 8 | — | 0120-giac-3.js |
| outerParens | 8469 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8488 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8547 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8557 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8567 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8580 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8584 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8596 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8609 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8612 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8632 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8638 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8639 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8646 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8675 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8676 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8680 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8700 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8815 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8862 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9051 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9116 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9148 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9169 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10281 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10293 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10316 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10319 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10323 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10344 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10345 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10357 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10368 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10430 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10469 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10598 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10640 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10647 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10648 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10661 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10662 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10663 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10669 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10695 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10703 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10769 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10811 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10820 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10829 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10838 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10848 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10862 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10878 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10883 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10895 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10896 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10898 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10901 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10908 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10920 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10921 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10923 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10932 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10947 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10958 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10959 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10976 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10992 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11007 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11021 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11022 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11024 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11071 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11089 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11097 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11118 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11119 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11130 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11143 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11177 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11191 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11345 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11354 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11372 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11381 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11402 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11408 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11429 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11435 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11445 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11460 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11492 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11497 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11536 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11565 | 17 | — | 0150-a-line-of-the.js |
| panel | 11584 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11629 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11698 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11706 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11727 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11732 | 14 | — | 0160-examples.js |
| runStarter | 11746 | 6 | nextOpts | 0160-examples.js |
| useExample | 11896 | 5 | — | 0160-examples.js |
| openExamples | 11901 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11935 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11970 | 7 | — | 0170-catalogs.js |
| catName | 12014 | 1 | — | 0170-catalogs.js |
| openCatalog | 12133 | 73 | — | 0170-catalogs.js |
| catalogRow | 12206 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12240 | 11 | — | 0170-catalogs.js |
| useItem | 12251 | 5 | — | 0170-catalogs.js |
| unitText | 12293 | 5 | — | 0170-catalogs.js |
| loadSugData | 12298 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12305 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12333 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12349 | 15 | — | 0170-catalogs.js |
| unitsIn | 12366 | 14 | — | 0170-catalogs.js |
| unitNote | 12380 | 1 | — | 0170-catalogs.js |
| conversionChips | 12396 | 13 | — | 0170-catalogs.js |
| nameChips | 12411 | 40 | — | 0170-catalogs.js |
| unitCategory | 12452 | 4 | — | 0170-catalogs.js |
| showSuggest | 12456 | 11 | — | 0170-catalogs.js |
| applySuggest | 12468 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12489 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12531 | 62 | — | 0170-catalogs.js |
| argContext | 12598 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12616 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12652 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12680 | 1 | — | 0180-plot.js |
| topParts | 12682 | 12 | — | 0180-plot.js |
| topEquals | 12695 | 9 | — | 0180-plot.js |
| lineItems | 12707 | 28 | — | 0180-plot.js |
| equal2dKey | 12739 | 1 | — | 0180-plot.js |
| equal2dFor | 12740 | 9 | — | 0180-plot.js |
| plotItems | 12749 | 7 | — | 0180-plot.js |
| itemDefines | 12759 | 1 | — | 0180-plot.js |
| boxKind | 12773 | 1 | — | 0180-plot.js |
| tRange | 12775 | 1 | — | 0180-plot.js |
| sampleCurve | 12777 | 27 | — | 0180-plot.js |
| marchCells | 12806 | 48 | — | 0180-plot.js |
| gridAxis | 12854 | 1 | — | 0180-plot.js |
| computeImplicit | 12856 | 50 | — | 0180-plot.js |
| implicitWindow | 12907 | 8 | — | 0180-plot.js |
| shownExpr | 12918 | 1 | — | 0180-plot.js |
| setItems | 12919 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12960 | 1 | — | 0190-sliders.js |
| sliderLetters | 12962 | 13 | — | 0190-sliders.js |
| withSliders | 12976 | 4 | — | 0190-sliders.js |
| sliderOf | 12983 | 9 | — | 0190-sliders.js |
| sliderSet | 12992 | 5 | — | 0190-sliders.js |
| sliderValues | 12997 | 5 | — | 0190-sliders.js |
| sliderShown | 13002 | 1 | — | 0190-sliders.js |
| sliderBox | 13005 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13131 | 22 | — | 0190-sliders.js |
| sliderGif | 13155 | 39 | — | 0190-sliders.js |
| frameWithBand | 13195 | 12 | — | 0190-sliders.js |
| closedCurve | 13209 | 6 | — | 0190-sliders.js |
| selfCrossings | 13221 | 35 | — | 0190-sliders.js |
| crossesItself | 13256 | 38 | — | 0190-sliders.js |
| overlapShare | 13297 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13333 | 1 | — | 0190-sliders.js |
| curveValue | 13334 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13350 | 23 | — | 0190-sliders.js |
| computeCurves | 13373 | 12 | — | 0190-sliders.js |
| curvesBox | 13386 | 8 | — | 0190-sliders.js |
| drawCurves | 13394 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13414 | 10 | — | 0190-sliders.js |
| openPlot | 13424 | 204 | — | 0190-sliders.js |
| openPlotWith | 13636 | 30 | — | 0190-sliders.js |
| askEngine | 13672 | 4 | — | 0190-sliders.js |
| numValue | 13680 | 5 | — | 0190-sliders.js |
| exactText | 13686 | 4 | — | 0190-sliders.js |
| withoutC | 13693 | 8 | — | 0190-sliders.js |
| applyPending | 13702 | 45 | — | 0190-sliders.js |
| compute | 13747 | 98 | — | 0190-sliders.js |
| autoView | 13845 | 50 | — | 0190-sliders.js |
| ctlRoom | 13896 | 4 | — | 0190-sliders.js |
| withoutRoom | 13901 | 5 | — | 0190-sliders.js |
| gifRoom | 13907 | 5 | — | 0190-sliders.js |
| niceStep | 13912 | 6 | — | 0190-sliders.js |
| engineNum | 13919 | 3 | — | 0190-sliders.js |
| fmt | 13923 | 7 | — | 0190-sliders.js |
| gridValues | 13932 | 8 | — | 0190-sliders.js |
| viewOk | 13941 | 4 | — | 0190-sliders.js |
| draw | 13945 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14056 | 27 | — | 0190-sliders.js |
| shortValue | 14085 | 10 | — | 0190-sliders.js |
| zoom | 14095 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14126 | 134 | — | 0190-sliders.js |
| showPoint | 14260 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14286 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14334 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14335 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14340 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14356 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14360 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14361 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14376 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14405 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14415 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14436 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14499 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14510 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14521 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14532 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14557 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14572 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14593 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14607 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14626 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14644 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14646 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14659 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14688 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14693 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14706 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14716 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14735 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14758 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14764 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14772 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14791 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14822 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14834 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14847 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14849 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14854 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14860 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14861 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14863 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14864 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14871 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14889 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14916 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14984 | 62 | — | 0230-area.js |
| syncAreaBox | 15047 | 8 | — | 0230-area.js |
| setAreaOpen | 15057 | 11 | — | 0230-area.js |
| revToggled | 15070 | 11 | — | 0230-area.js |
| revFailed | 15089 | 6 | — | 0230-area.js |
| revLit | 15095 | 1 | — | 0230-area.js |
| revTo3d | 15096 | 25 | — | 0230-area.js |
| revHint | 15123 | 13 | — | 0230-area.js |
| revReady | 15138 | 7 | — | 0230-area.js |
| buildShapes | 15149 | 27 | — | 0230-area.js |
| buildShapes2d | 15176 | 1 | — | 0230-area.js |
| drawShape2d | 15179 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15190 | 23 | — | 0230-area.js |
| areaG | 15213 | 1 | — | 0230-area.js |
| areaTyped | 15217 | 1 | — | 0230-area.js |
| areaPairChanged | 15218 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15290 | 16 | — | 0230-area.js |
| findCrossings | 15310 | 34 | — | 0230-area.js |
| crossingsOver | 15347 | 12 | — | 0230-area.js |
| niceNumber | 15361 | 14 | — | 0230-area.js |
| short | 15375 | 1 | — | 0230-area.js |
| numberPart | 15377 | 4 | — | 0230-area.js |
| splitRoots | 15382 | 8 | — | 0230-area.js |
| computeArea | 15393 | 11 | — | 0230-area.js |
| areaKey | 15405 | 4 | — | 0230-area.js |
| showAreaMode | 15409 | 7 | — | 0230-area.js |
| setAreaMode | 15416 | 11 | — | 0230-area.js |
| revealArea | 15428 | 9 | — | 0230-area.js |
| computeAreaOnly | 15438 | 75 | — | 0230-area.js |
| seriesY | 15515 | 11 | — | 0230-area.js |
| drawArea | 15526 | 88 | — | 0230-area.js |
| fmtK | 15615 | 5 | — | 0230-area.js |
| revState | 15621 | 4 | — | 0230-area.js |
| revUndoable | 15625 | 12 | — | 0230-area.js |
| revRestore | 15637 | 7 | — | 0230-area.js |
| revOpen | 15645 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15664 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15665 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15667 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15672 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15684 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15687 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15701 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15735 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15742 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15750 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15770 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15780 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15784 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15839 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15841 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15979 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16006 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16087 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16231 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16263 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16276 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16292 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16293 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16295 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16307 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16320 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16327 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16331 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16342 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16548 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16565 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16731 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16749 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16752 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16776 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16796 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16803 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16828 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16841 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16907 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17021 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17056 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17069 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17099 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17121 | 1 | — | 0260-volume.js |
| shapeTo3d | 17123 | 7 | — | 0260-volume.js |
| buildVolume3d | 17130 | 143 | — | 0260-volume.js |
| volumeAuto | 17275 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17287 | 6 | — | 0260-volume.js |
| drawSphere | 17295 | 25 | — | 0260-volume.js |
| clearVolume | 17321 | 8 | — | 0260-volume.js |
| setVolumeShade | 17331 | 15 | — | 0260-volume.js |
| solidNow | 17354 | 7 | — | 0260-volume.js |
| showSolidValues | 17361 | 17 | — | 0260-volume.js |
| solidRefresh | 17379 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17384 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17391 | 30 | — | 0260-volume.js |
| volumeSetup | 17422 | 10 | — | 0260-volume.js |
| realRegion | 17442 | 10 | — | 0260-volume.js |
| findRealRegion | 17452 | 58 | — | 0260-volume.js |
| signChanges | 17511 | 9 | — | 0260-volume.js |
| polar | 17520 | 1 | — | 0260-volume.js |
| regionExpr | 17523 | 6 | — | 0260-volume.js |
| regionNumeric | 17531 | 10 | — | 0260-volume.js |
| regionDigits | 17542 | 1 | — | 0260-volume.js |
| regionExact | 17548 | 1 | — | 0260-volume.js |
| regionIntegral | 17551 | 9 | — | 0260-volume.js |
| aboutValue | 17561 | 1 | — | 0260-volume.js |
| computeVolume | 17564 | 32 | — | 0260-volume.js |
| encOffer | 17599 | 9 | — | 0260-volume.js |
| computeSurface | 17610 | 64 | — | 0260-volume.js |
| encD | 17697 | 1 | — | 0260-volume.js |
| encGrid | 17699 | 5 | — | 0260-volume.js |
| encParts | 17705 | 22 | — | 0260-volume.js |
| encEdge | 17729 | 14 | — | 0260-volume.js |
| nearSimples | 17744 | 12 | — | 0260-volume.js |
| nearSimple | 17756 | 1 | — | 0260-volume.js |
| shiftSq | 17758 | 1 | — | 0260-volume.js |
| encValues | 17760 | 1 | — | 0260-volume.js |
| encRound | 17762 | 39 | — | 0260-volume.js |
| encRect | 17803 | 33 | — | 0260-volume.js |
| encSum | 17838 | 28 | — | 0260-volume.js |
| encNumeric | 17868 | 6 | — | 0260-volume.js |
| encText | 17875 | 12 | — | 0260-volume.js |
| encExpr | 17889 | 13 | — | 0260-volume.js |
| encIntegral | 17904 | 20 | — | 0260-volume.js |
| encRegion | 17927 | 34 | — | 0260-volume.js |
| computeEnclosed | 17962 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18052 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18053 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18066 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18078 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18099 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18101 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18200 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18272 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18289 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18289 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18291 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18298 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18313 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18321 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18327 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18361 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18371 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18383 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18467 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18473 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18482 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18555 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18557 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18566 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18591 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18622 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18688 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18708 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18721 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18732 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18733 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18739 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18789 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18790 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18796 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18820 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18829 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18860 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18867 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18870 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18877 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18895 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18899 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18923 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18930 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18935 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18936 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19120 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19133 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19183 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19191 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19207 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19241 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19259 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19260 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19267 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19273 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19285 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19290 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19305 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19324 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19345 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19395 | 10 | — | 0290-3d-plot-1.js |
| labText | 19406 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19409 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19410 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19421 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19436 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19441 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19460 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19475 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19504 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19506 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19508 | 1 | — | 0290-3d-plot-1.js |
| digits | 19510 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19520 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19524 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19531 | 29 | — | 0290-3d-plot-1.js |
| digText | 19561 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19570 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19572 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19574 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19578 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19590 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19670 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19679 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19695 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19702 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19875 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19902 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19931 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19952 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19964 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19977 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19990 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20050 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20053 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20082 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20160 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20191 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20233 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20279 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20286 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20292 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20301 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20306 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20312 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20313 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20314 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20318 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20319 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20320 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20328 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20380 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20404 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20461 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20491 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20522 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20546 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20553 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20608 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20615 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20826 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20845 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20888 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20891 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20892 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20894 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20898 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20904 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21019 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21068 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21088 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21223 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21236 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21293 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21414 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21579 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21622 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21822 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21843 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21845 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21856 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21875 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21906 | 1 | — | 0310-3d-plot-3.js |
| pp | 21908 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21911 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21918 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21928 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21935 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21973 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22013 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22021 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22028 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22058 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22060 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22067 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22084 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22098 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22173 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22288 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22358 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22387 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22440 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22465 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22524 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22536 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22788 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22792 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23575 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23588 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23609 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23640 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23863 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23879 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23885 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23896 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23897 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23943 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23957 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23977 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24000 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24024 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24045 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24060 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24080 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24106 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24116 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24139 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24152 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24178 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24708 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24714 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24716 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24735 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24793 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24797 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24803 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24811 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24823 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25026 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25032 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25033 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25034 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25060 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25067 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25079 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25088 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25108 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25131 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25137 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25141 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25160 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25198 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25242 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25276 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25278 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25279 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25285 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25287 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25299 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25312 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25324 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25335 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25354 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25367 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25389 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25396 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25408 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25413 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25458 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25486 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25501 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25538 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25606 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25819 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25844 | 14 | — | 0380-user-definitions.js |
| noteNames | 25859 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25875 | 26 | — | 0380-user-definitions.js |
| renameDef | 25905 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25914 | 1 | — | 0380-user-definitions.js |
| openDefs | 25915 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26062 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26070 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26089 | 9 | — | 0390-exchange-rates.js |
| openRates | 26098 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26132 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26142 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26143 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26152 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26163 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26173 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26217 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26238 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26250 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26263 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26276 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26277 | 28 | — | 0400-history-search-selection.js |
| selKey | 26310 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26311 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26335 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26360 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26368 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26396 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26404 | 12 | — | 0400-history-search-selection.js |
| selMore | 26416 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26489 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26494 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26506 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26507 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26523 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26532 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26557 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26582 | 12 | — | 0410-memory-keys.js |
| showMemory | 26594 | 6 | — | 0410-memory-keys.js |
| memOp | 26606 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26623 | 3 | — | 0410-memory-keys.js |
| memAdd | 26626 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26676 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26693 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26703 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26709 | 5 | — | 0420-what-is-new.js |
| closeNews | 26716 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26717 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26762 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26785 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26786 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26789 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26800 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26802 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26831 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26841 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26846 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26855 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26905 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26907 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26923 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26932 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26941 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26959 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26981 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26999 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27008 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27025 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27028 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27034 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27043 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27053 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27064 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27088 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27109 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27110 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27124 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27130 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27136 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27151 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27255 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27262 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27290 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27296 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27305 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27312 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27321 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27326 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27331 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27332 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27333 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27342 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27347 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27358 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27365 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27389 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27392 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27409 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27440 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27447 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27450 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27453 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27457 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27468 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27487 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27706 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27724 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27726 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27734 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27737 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27746 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27753 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27760 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27788 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27789 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27793 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27805 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27819 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27881 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27914 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28003 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28016 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28049 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28112 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28114 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28150 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28183 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28196 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28210 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28271 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28281 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28291 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28394 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28469 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28519 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28592 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28632 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28637 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28643 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28701 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28708 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28710 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28730 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28731 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28732 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28738 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28784 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28803 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28809 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28815 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28861 | 1 | — | 0450-conversion.js |
| fuelFrom | 28862 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28865 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28884 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28886 | 5 | — | 0460-statistics-1.js |
| statNum | 28892 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28907 | 5 | — | 0460-statistics-1.js |
| statVal | 28916 | 4 | — | 0460-statistics-1.js |
| statPlain | 28928 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28939 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28951 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28963 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28976 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28983 | 4 | — | 0460-statistics-1.js |
| statMedian | 28993 | 1 | — | 0460-statistics-1.js |
| statSum | 28997 | 5 | — | 0460-statistics-1.js |
| statOne | 29003 | 17 | — | 0460-statistics-1.js |
| allSame | 29023 | 1 | — | 0460-statistics-1.js |
| statLine | 29026 | 17 | — | 0460-statistics-1.js |
| statR2 | 29045 | 10 | — | 0460-statistics-1.js |
| statModels | 29056 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29175 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29185 | 14 | — | 0460-statistics-1.js |
| slipKey | 29227 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29229 | 155 | — | 0460-statistics-1.js |
| importDecode | 29399 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29416 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29437 | 7 | — | 0460-statistics-1.js |
| importParse | 29445 | 33 | — | 0460-statistics-1.js |
| importFailText | 29478 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29489 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29504 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29579 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29603 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29609 | 2 | — | 0460-statistics-1.js |
| noteWord | 29613 | 1 | — | 0460-statistics-1.js |
| noteUses | 29615 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29629 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30305 | 9 | — | 0460-statistics-1.js |
| DISTS | 30315 | 7 | — | 0460-statistics-1.js |
| distCheck | 30324 | 7 | — | 0460-statistics-1.js |
| distPdf | 30332 | 14 | — | 0460-statistics-1.js |
| distMoments | 30367 | 7 | — | 0470-statistics-2.js |
| distRange | 30374 | 8 | — | 0470-statistics-2.js |
| distExpr | 30388 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30405 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30448 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30476 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30492 | 8 | — | 0470-statistics-2.js |
| tickNum | 30500 | 1 | — | 0470-statistics-2.js |
| binStep | 30504 | 10 | — | 0470-statistics-2.js |
| statPoly | 30515 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30536 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30538 | 1 | — | 0470-statistics-2.js |
| statsNow | 30544 | 1 | — | 0470-statistics-2.js |
| statsWith | 30551 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30563 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30586 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30600 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31338 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31723 | 1 | — | 0480-tools-1.js |
| toolMatches | 31724 | 6 | — | 0480-tools-1.js |
| toolTexts | 31735 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31748 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31757 | 4 | — | 0480-tools-1.js |
| toolMoment | 31766 | 1 | — | 0480-tools-1.js |
| toolCopy | 31767 | 1 | — | 0480-tools-1.js |
| toolKeep | 31768 | 1 | — | 0480-tools-1.js |
| toolMemo | 31770 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31771 | 1 | — | 0480-tools-1.js |
| itApi | 31772 | 8 | — | 0480-tools-1.js |
| loadCAD | 31781 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31787 | 4 | — | 0480-tools-1.js |
| cadApi | 31791 | 12 | — | 0480-tools-1.js |
| openCAD | 31803 | 4 | — | 0480-tools-1.js |
| pickCad | 31809 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31834 | 8 | — | 0480-tools-1.js |
| cadArrived | 31842 | 26 | — | 0480-tools-1.js |
| loadAR | 31869 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31872 | 4 | — | 0480-tools-1.js |
| arApi | 31878 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31885 | 3 | — | 0480-tools-1.js |
| loadTech | 31891 | 4 | — | 0480-tools-1.js |
| jsonOf | 31895 | 1 | — | 0480-tools-1.js |
| techApi | 31896 | 23 | — | 0480-tools-1.js |
| openTech | 31919 | 3 | — | 0480-tools-1.js |
| addToolLine | 31924 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31938 | 1 | — | 0480-tools-1.js |
| itKindOf | 31943 | 15 | — | 0480-tools-1.js |
| itWork | 31958 | 4 | — | 0480-tools-1.js |
| itPreview | 31963 | 8 | — | 0480-tools-1.js |
| itCommit | 31972 | 8 | — | 0480-tools-1.js |
| updateItBand | 31983 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31999 | 3 | — | 0480-tools-1.js |
| useTool | 32002 | 11 | — | 0480-tools-1.js |
| toolRow | 32013 | 5 | — | 0480-tools-1.js |
| openTools | 32018 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32084 | 2 | — | 0480-tools-1.js |
| PV | 32087 | 23 | — | 0480-tools-1.js |
| PHYS | 32112 | 144 | — | 0480-tools-1.js |
| sigDigits | 32257 | 8 | — | 0480-tools-1.js |
| sigRound | 32267 | 13 | — | 0480-tools-1.js |
| unitShow | 32281 | 1 | — | 0480-tools-1.js |
| supNum | 32282 | 1 | — | 0480-tools-1.js |
| unitDim | 32285 | 8 | — | 0480-tools-1.js |
| physValue | 32295 | 14 | — | 0480-tools-1.js |
| physParse | 32310 | 6 | — | 0480-tools-1.js |
| physSolve | 32317 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32358 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32559 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32560 | 1 | — | 0480-tools-1.js |
| prRng | 32563 | 5 | — | 0480-tools-1.js |
| prGcd | 32568 | 1 | — | 0480-tools-1.js |
| prQ | 32569 | 1 | — | 0480-tools-1.js |
| prQtext | 32570 | 1 | — | 0480-tools-1.js |
| prPoly | 32573 | 9 | — | 0480-tools-1.js |
| prMake | 32583 | 75 | — | 0480-tools-1.js |
| prSteps | 32659 | 1 | — | 0480-tools-1.js |
| prAsk | 32660 | 6 | — | 0480-tools-1.js |
| prAnswer | 32667 | 8 | — | 0480-tools-1.js |
| prParts | 32676 | 7 | — | 0480-tools-1.js |
| prJudge | 32684 | 23 | — | 0480-tools-1.js |
| prHint | 32708 | 11 | — | 0480-tools-1.js |
| prRedo | 32719 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32720 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32721 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32725 | 2 | — | 0480-tools-1.js |
| prIsIT | 32727 | 1 | — | 0480-tools-1.js |
| prSub | 32728 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32729 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32730 | 76 | — | 0480-tools-1.js |
| prAskIT | 32806 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32832 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32844 | 18 | — | 0480-tools-1.js |
| prHintIT | 32863 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32891 | 32 | — | 0480-tools-1.js |
| itGoName | 33039 | 6 | — | 0490-tools-2.js |
| itGo | 33045 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33050 | 23 | — | 0490-tools-2.js |
| openITIndex | 33073 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33087 | 13 | — | 0490-tools-2.js |
| prPrint | 33100 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33110 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33220 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33304 | 1 | — | 0490-tools-2.js |
| cardOf | 33313 | 1 | — | 0490-tools-2.js |
| levelName | 33314 | 1 | — | 0490-tools-2.js |
| openLearn | 33315 | 30 | — | 0490-tools-2.js |
| cardGraph | 33346 | 34 | — | 0490-tools-2.js |
| cardExample | 33384 | 18 | — | 0490-tools-2.js |
| cardSection | 33402 | 1 | — | 0490-tools-2.js |
| symLearned | 33419 | 1 | — | 0490-tools-2.js |
| symDictInto | 33420 | 26 | — | 0490-tools-2.js |
| symExample | 33450 | 7 | — | 0490-tools-2.js |
| symSlider | 33458 | 25 | — | 0490-tools-2.js |
| openSymCard | 33484 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33511 | 33 | — | 0490-tools-2.js |
| openCard | 33545 | 34 | — | 0490-tools-2.js |
| autoArgs | 33580 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33590 | 27 | — | 0490-tools-2.js |
| keyWhere | 33621 | 8 | — | 0490-tools-2.js |
| howShown | 33629 | 1 | — | 0490-tools-2.js |
| howGo | 33630 | 1 | — | 0490-tools-2.js |
| howRow | 33631 | 9 | — | 0490-tools-2.js |
| cardForLine | 33641 | 24 | — | 0490-tools-2.js |
| cardKeys | 33666 | 1 | — | 0490-tools-2.js |
| cardHow | 33671 | 7 | — | 0490-tools-2.js |
| lsE | 33679 | 1 | — | 0490-tools-2.js |
| lsS | 33680 | 1 | — | 0490-tools-2.js |
| lessonFill | 33691 | 10 | — | 0490-tools-2.js |
| prHow | 33702 | 1 | — | 0490-tools-2.js |
| unitSheet | 33705 | 10 | — | 0490-tools-2.js |
| newestLine | 33718 | 1 | — | 0490-tools-2.js |
| openToolId | 33719 | 1 | — | 0490-tools-2.js |
| open3dTry | 33720 | 7 | — | 0490-tools-2.js |
| needLine | 33727 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33728 | 36 | — | 0490-tools-2.js |
| openAppCard | 33764 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33783 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33788 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33796 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33808 | 8 | — | 0500-lists.js |
| openLists | 33816 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33826 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33892 | 2 | — | 0510-result-actions.js |
| copyActs | 33894 | 1 | — | 0510-result-actions.js |
| valueSheet | 33895 | 6 | — | 0510-result-actions.js |
| resultSheet | 33909 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33922 | 7 | — | 0510-result-actions.js |
| keepResult | 33936 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34109 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34314 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34351 | 10 | — | 0520-settings.js |
| fitBar | 34367 | 8 | — | 0520-settings.js |
| fitEntry | 34385 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34401 | 10 | — | 0520-settings.js |
| precisionSheet | 34412 | 14 | — | 0520-settings.js |
| cycle | 34426 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34452 | 5 | — | 0530-about.js |
| shareApp | 34458 | 6 | — | 0530-about.js |
| sendFeedback | 34466 | 9 | — | 0530-about.js |
| openAbout | 34475 | 51 | — | 0530-about.js |
| loadLicenses | 34527 | 10 | — | 0530-about.js |
| openLicenses | 34537 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34567 | 1 | — | 0540-pro.js |
| proPrompt | 34573 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34610 | 5 | — | 0540-pro.js |
| openTerms | 34618 | 1 | — | 0540-pro.js |
| cautionLine | 34624 | 4 | — | 0540-pro.js |
| joinSentences | 34629 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34634 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34646 | 1 | — | 0540-pro.js |
| PRO_LINE | 34648 | 24 | — | 0540-pro.js |
| PRO_INFO | 34673 | 32 | — | 0540-pro.js |
| proFeatures | 34709 | 7 | — | 0540-pro.js |
| proIco | 34739 | 6 | — | 0540-pro.js |
| freeFeatures | 34746 | 6 | — | 0540-pro.js |
| openPro | 34752 | 7 | — | 0540-pro.js |
| proStrip | 34763 | 18 | — | 0540-pro.js |
| fillPro | 34781 | 78 | — | 0540-pro.js |
| buyPro | 34859 | 4 | — | 0540-pro.js |
| restorePro | 34863 | 5 | — | 0540-pro.js |
| proChanged | 34869 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34885 | 30 | — | 0550-export.js |
| plainNumber | 34920 | 4 | — | 0550-export.js |
| clearHistImport | 34932 | 4 | histImport | 0550-export.js |
| importHistory | 34936 | 6 | histImport | 0550-export.js |
| csvContext | 34957 | 6 | — | 0550-export.js |
| readContext | 34963 | 13 | — | 0550-export.js |
| mapSnapshot | 34976 | 1 | — | 0550-export.js |
| fitFormOk | 34981 | 1 | — | 0550-export.js |
| histArith | 34987 | 28 | — | 0550-export.js |
| histValueOk | 35015 | 1 | — | 0550-export.js |
| histDec | 35023 | 1 | — | 0550-export.js |
| histKindCell | 35031 | 1 | — | 0550-export.js |
| histValueCell | 35038 | 1 | — | 0550-export.js |
| histSolFits | 35041 | 9 | — | 0550-export.js |
| histValueFits | 35053 | 21 | — | 0550-export.js |
| histToolFromFile | 35078 | 15 | — | 0550-export.js |
| histKeyExpr | 35094 | 1 | — | 0550-export.js |
| histFromComma | 35096 | 7 | — | 0550-export.js |
| histFromFile | 35107 | 6 | — | 0550-export.js |
| histExprFromFile | 35116 | 4 | — | 0550-export.js |
| histMinute | 35122 | 1 | — | 0550-export.js |
| histFileSame | 35135 | 23 | — | 0550-export.js |
| histAnswerKey | 35161 | 6 | — | 0550-export.js |
| histSameLine | 35170 | 2 | — | 0550-export.js |
| renumberRead | 35176 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35191 | 6 | — | 0550-export.js |
| parseHistoryFile | 35198 | 91 | — | 0550-export.js |
| histCsvKey | 35314 | 1 | — | 0550-export.js |
| readHistoryFile | 35323 | 85 | histPinned | 0550-export.js |
| historyFileText | 35412 | 1 | — | 0550-export.js |
| exportHistory | 35415 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35446 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35451 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35459 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35469 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35475 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35484 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35502 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35532 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35555 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35562 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35597 | 7 | — | 0570-back-pause.js |
| resetKeys | 35608 | 5 | — | 0570-back-pause.js |
| resetSheet | 35613 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35638 | 12 | — | 0570-back-pause.js |
| undoReady | 35652 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35656 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35658 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35661 | 7 | — | 0570-back-pause.js |
| resetAll | 35668 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35698 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35707 | 23 | — | 0570-back-pause.js |
| defsOf | 35730 | 1 | — | 0570-back-pause.js |
| namesGone | 35732 | 10 | — | 0570-back-pause.js |
| putBackLater | 35745 | 7 | — | 0570-back-pause.js |
| lostSheet | 35754 | 10 | — | 0570-back-pause.js |
| resetUndo | 35764 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35825 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35834 | 4 | — | 0570-back-pause.js |
| plainObj | 35838 | 1 | — | 0570-back-pause.js |
| keptInner | 35840 | 1 | — | 0570-back-pause.js |
| nameOk | 35842 | 1 | — | 0570-back-pause.js |
| textOk | 35843 | 1 | — | 0570-back-pause.js |
| defVarOk | 35844 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35845 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35848 | 2 | — | 0570-back-pause.js |
| backupValue | 35851 | 56 | — | 0570-back-pause.js |
| backupCheck | 35910 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35959 | 4 | — | 0570-back-pause.js |
| utf8Size | 35984 | 10 | — | 0570-back-pause.js |
| megabytes | 35994 | 1 | — | 0570-back-pause.js |
| groupedInt | 35995 | 1 | — | 0570-back-pause.js |
| backupOver | 35997 | 35 | — | 0570-back-pause.js |
| backupData | 36033 | 24 | — | 0570-back-pause.js |
| backupExport | 36057 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36094 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36108 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36126 | 13 | — | 0570-back-pause.js |
| backupArrived | 36140 | 7 | — | 0570-back-pause.js |
| backupSheet | 36148 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36178 | 1 | — | 0570-back-pause.js |
| defineEach | 36180 | 12 | — | 0570-back-pause.js |
| backupApply | 36192 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36243 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36244 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36277 | 3 | — | 0580-boot.js |
| activeSkin | 36280 | 1 | — | 0580-boot.js |
| skinFace | 36282 | 6 | — | 0580-boot.js |
| openSettingAt | 36289 | 8 | — | 0580-boot.js |
| openThemes | 36298 | 5 | — | 0580-boot.js |
| closeSkinTip | 36308 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36309 | 21 | skinTip | 0580-boot.js |
| tellBars | 36333 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36343 | 7 | — | 0580-boot.js |
| addKeyHint | 36351 | 4 | — | 0580-boot.js |
| syncKeyHints | 36355 | 6 | — | 0580-boot.js |
| fitKeyHints | 36363 | 13 | — | 0580-boot.js |
| applyTheme | 36377 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36408 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36432 | 20 | — | 0580-boot.js |
| chooseLanguage | 36455 | 5 | — | 0580-boot.js |
| langAutoLabel | 36461 | 5 | — | 0580-boot.js |
| langAutoNote | 36466 | 1 | — | 0580-boot.js |
| setLanguage | 36467 | 25 | — | 0580-boot.js |
| boot | 36516 | 28 | — | 0580-boot.js |
| startupMark | 36549 | 8 | — | 0580-boot.js |
| startEngine | 36557 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
