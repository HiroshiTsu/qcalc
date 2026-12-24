# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,166、ページの関数の一番上の関数 1,661、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23167 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31067 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30098 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24554 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5204 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22911 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25992 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27966 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34623 | 208 | settings | 0520-settings.js |
| buildConverter | 31819 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13725 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16645 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25206 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21997 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9058 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32873 | 187 | tools | 0480-tools-1.js |
| build3d | 19314 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20990 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20081 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16868 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21789 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11432 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29698 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26345 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32624 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16388 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17431 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4677 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16140 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14420 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11600 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1797 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2788 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28200 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1641 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10791 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1804 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2293 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2529 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26517 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8178 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2753 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26645 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29971 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1801 | 50 | 2 | keepLine, releaseKept |
| histSel | 1779 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1806 | 7 | 2 | liveCell, liveCellOff |
| page | 2088 | 7 | 2 | setPage, settingsChanged |
| sugData | 12549 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1781 | 5 | 2 | memAdd, memOp |
| backupTip | 36793 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1779 | 4 | 2 | closeNews, showNews |
| fromBand | 1807 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5168 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5168 | 3 | 2 | commit, commitWork |
| skinTip | 36858 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1779 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1806 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1877 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1805 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5168 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11983 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12549 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35498 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 82 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3452 | 11 | 1 | startEngine |
| ansNos | 1659 | 10 | 1 | setAnsNos |
| PRO | 1205 | 6 | 1 | proChanged |
| keysFolded | 2337 | 6 | 1 | foldKeys |
| dualKeys | 2293 | 5 | 1 | applyDualKeys |
| histTouching | 1820 | 4 | 1 | histTouchEnd |
| rpnKeys | 2248 | 4 | 1 | buildKeypad |
| digitsSeen | 27404 | 4 | 1 | digitsMark |
| histReveal | 1810 | 3 | 1 | revealHistLine |
| pinch | 1937 | 3 | 1 | bindPinch |
| engineName | 35011 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1805 | 2 | 1 | showPreview |
| progEl | 2465 | 2 | 1 | progBand |
| previewTimer | 3452 | 2 | 1 | exprChanged |
| busyTimer | 5168 | 2 | 1 | commitWork |
| flashTimer | 5491 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 808 | 1 | 1 | applyTextSize |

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
| textMax | 786 | 1 | — | 0040-settings.js |
| clampText | 787 | 1 | — | 0040-settings.js |
| textFactor | 788 | 1 | — | 0040-settings.js |
| textScale | 789 | 1 | — | 0040-settings.js |
| histScale | 790 | 1 | — | 0040-settings.js |
| wrapMode | 798 | 1 | — | 0040-settings.js |
| wrapChars | 799 | 1 | — | 0040-settings.js |
| applyWrap | 800 | 5 | — | 0040-settings.js |
| applyTextSize | 809 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 825 | 5 | refitT | 0040-settings.js |
| setTextFactor | 832 | 8 | — | 0040-settings.js |
| saveSettings | 890 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 910 | 4 | — | 0050-number-format.js |
| localeFormat | 917 | 11 | — | 0050-number-format.js |
| groupLike | 935 | 14 | — | 0050-number-format.js |
| applyNumFmt | 950 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 982 | 14 | — | 0050-number-format.js |
| isDigit | 996 | 1 | — | 0050-number-format.js |
| ungroupDots | 1002 | 5 | — | 0050-number-format.js |
| unApart | 1010 | 1 | — | 0050-number-format.js |
| toInternal | 1011 | 12 | — | 0050-number-format.js |
| basedPoint | 1024 | 1 | — | 0050-number-format.js |
| toDisplay | 1029 | 1 | — | 0050-number-format.js |
| answerDisplay | 1031 | 1 | — | 0050-number-format.js |
| withSigns | 1032 | 7 | — | 0050-number-format.js |
| displayed | 1039 | 8 | — | 0050-number-format.js |
| mathSource | 1064 | 13 | — | 0050-number-format.js |
| commaMath | 1078 | 17 | — | 0050-number-format.js |
| decSign | 1096 | 1 | — | 0050-number-format.js |
| digitSpaces | 1108 | 27 | — | 0050-number-format.js |
| groupedRun | 1138 | 11 | — | 0050-number-format.js |
| barsProblem | 1152 | 5 | — | 0050-number-format.js |
| formatProblem | 1158 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1206 | 8 | — | 0060-pro.js |
| proOffered | 1214 | 1 | — | 0060-pro.js |
| hasPro | 1215 | 1 | — | 0060-pro.js |
| proGate | 1286 | 6 | — | 0060-pro.js |
| maxPrecision | 1292 | 1 | — | 0060-pro.js |
| try3dLeft | 1302 | 4 | — | 0060-pro.js |
| can3d | 1306 | 1 | — | 0060-pro.js |
| may3d | 1308 | 1 | — | 0060-pro.js |
| open3dOk | 1310 | 6 | — | 0060-pro.js |
| startTry3d | 1316 | 6 | — | 0060-pro.js |
| endTry3d | 1323 | 7 | — | 0060-pro.js |
| showTry3d | 1330 | 1 | — | 0060-pro.js |
| trycadLeft | 1335 | 1 | — | 0060-pro.js |
| trycadMark | 1339 | 1 | — | 0060-pro.js |
| trycadWasOn | 1340 | 1 | — | 0060-pro.js |
| cadOk | 1341 | 12 | — | 0060-pro.js |
| endTrycad | 1353 | 6 | — | 0060-pro.js |
| left3d | 1361 | 6 | — | 0060-pro.js |
| reviewApi | 1391 | 4 | — | 0060-pro.js |
| reviewRec | 1395 | 1 | — | 0060-pro.js |
| installTime | 1403 | 6 | — | 0060-pro.js |
| reviewWhy | 1410 | 22 | — | 0060-pro.js |
| reviewMoment | 1433 | 6 | — | 0060-pro.js |
| askReview | 1439 | 6 | — | 0060-pro.js |
| reviewNote | 1445 | 1 | — | 0060-pro.js |
| noteUse | 1451 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1456 | 9 | — | 0060-pro.js |
| reviewDone | 1466 | 7 | — | 0060-pro.js |
| decimalsOnly | 1480 | 1 | — | 0060-pro.js |
| optsFor | 1481 | 4 | — | 0060-pro.js |
| addNotes | 1488 | 4 | — | 0060-pro.js |
| exactBeside | 1495 | 4 | — | 0060-pro.js |
| plainerForms | 1499 | 17 | — | 0060-pro.js |
| engineOpts | 1516 | 7 | — | 0060-pro.js |
| timeLimit | 1546 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1564 | 14 | — | 0070-history.js |
| histLineCheck | 1606 | 16 | — | 0070-history.js |
| validAnsNo | 1622 | 1 | — | 0070-history.js |
| histNoOf | 1640 | 1 | — | 0070-history.js |
| numberLines | 1643 | 6 | histNo | 0070-history.js |
| ansSkip | 1658 | 1 | — | 0070-history.js |
| setAnsNos | 1667 | 4 | ansNos | 0070-history.js |
| ansOf | 1673 | 13 | — | 0070-history.js |
| ansFollowHistory | 1688 | 9 | — | 0070-history.js |
| ansOfNow | 1698 | 7 | — | 0070-history.js |
| keepAsAns | 1707 | 15 | — | 0070-history.js |
| ansNowIndex | 1723 | 6 | — | 0070-history.js |
| ansNowAt | 1730 | 6 | — | 0070-history.js |
| toAsk | 1751 | 1 | — | 0070-history.js |
| askUses | 1752 | 16 | — | 0070-history.js |
| saveHistoryNow | 1769 | 1 | — | 0070-history.js |
| trimHistory | 1772 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1831 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1837 | 1 | — | 0080-elements-1.js |
| histUser | 1838 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1839 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1865 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1880 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1891 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1913 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1919 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1938 | 1 | — | 0080-elements-1.js |
| pinchApply | 1941 | 9 | — | 0080-elements-1.js |
| freezeLong | 1954 | 9 | — | 0080-elements-1.js |
| thawLong | 1963 | 1 | — | 0080-elements-1.js |
| bindPinch | 1964 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2074 | 1 | — | 0080-elements-1.js |
| makeKey | 2113 | 45 | — | 0080-elements-1.js |
| bindPress | 2161 | 26 | — | 0080-elements-1.js |
| openVarPop | 2190 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2204 | 1 | — | 0080-elements-1.js |
| symPage | 2208 | 23 | — | 0080-elements-1.js |
| symFields | 2232 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2249 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2295 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2318 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2319 | 12 | — | 0080-elements-1.js |
| foldKeys | 2338 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2354 | 35 | — | 0080-elements-1.js |
| setPage | 2389 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2402 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2415 | 9 | — | 0080-elements-1.js |
| progOn | 2435 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2436 | 4 | — | 0080-elements-1.js |
| progType | 2441 | 7 | — | 0080-elements-1.js |
| progInt | 2449 | 5 | — | 0080-elements-1.js |
| progParts | 2454 | 11 | — | 0080-elements-1.js |
| progBand | 2466 | 10 | progEl | 0080-elements-1.js |
| progSave | 2476 | 1 | — | 0080-elements-1.js |
| rpnClean | 2492 | 10 | — | 0080-elements-1.js |
| rpnItem | 2503 | 8 | — | 0080-elements-1.js |
| rpnLine | 2512 | 1 | — | 0080-elements-1.js |
| rpnFill | 2514 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2521 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2528 | 1 | — | 0080-elements-1.js |
| rpnSave | 2530 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2531 | 1 | — | 0080-elements-1.js |
| rpnKey | 2535 | 7 | — | 0080-elements-1.js |
| rpnArg | 2545 | 14 | — | 0080-elements-1.js |
| rpnWork | 2562 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2572 | 1 | — | 0080-elements-1.js |
| rpnTake | 2573 | 15 | — | 0080-elements-1.js |
| rpnOp | 2588 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2613 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2624 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2635 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2641 | 7 | — | 0080-elements-1.js |
| rpnShown | 2652 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2665 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2696 | 6 | — | 0080-elements-1.js |
| progRefresh | 2703 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2708 | 37 | — | 0080-elements-1.js |
| offerUndo | 2754 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2759 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2777 | 8 | — | 0080-elements-1.js |
| tgt | 2789 | 1 | — | 0080-elements-1.js |
| targetChanged | 2790 | 1 | — | 0080-elements-1.js |
| boxSelected | 2792 | 1 | — | 0080-elements-1.js |
| insert | 2793 | 32 | — | 0080-elements-1.js |
| naturalKey | 2830 | 17 | — | 0080-elements-1.js |
| naturalMove | 2849 | 11 | — | 0080-elements-1.js |
| mlOn | 2867 | 1 | — | 0080-elements-1.js |
| mlSetup | 2878 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2907 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2909 | 1 | — | 0080-elements-1.js |
| mlFromField | 2912 | 12 | — | 0080-elements-1.js |
| mlChanged | 2925 | 12 | — | 0080-elements-1.js |
| mlWords | 2938 | 5 | — | 0080-elements-1.js |
| mlTeX | 2948 | 15 | — | 0080-elements-1.js |
| mlInsert | 2964 | 11 | — | 0080-elements-1.js |
| mlAction | 2976 | 9 | — | 0080-elements-1.js |
| action | 2985 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3075 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3193 | 14 | — | 0080-elements-1.js |
| autosize | 3207 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3229 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3236 | 15 | — | 0080-elements-1.js |
| revealX | 3251 | 15 | — | 0080-elements-1.js |
| focusExpr | 3266 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3284 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3324 | 1 | — | 0086-key-modes.js |
| kmParen | 3326 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3332 | 5 | — | 0086-key-modes.js |
| kmPlace | 3339 | 4 | — | 0086-key-modes.js |
| kmBuild | 3343 | 15 | — | 0086-key-modes.js |
| kmSet | 3358 | 4 | — | 0086-key-modes.js |
| kmSync | 3363 | 18 | — | 0086-key-modes.js |
| kmLeave | 3382 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3386 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3405 | 9 | — | 0090-elements-2.js |
| givenExpr | 3421 | 21 | — | 0090-elements-2.js |
| normalizeField | 3442 | 7 | — | 0090-elements-2.js |
| noteField | 3459 | 9 | — | 0090-elements-2.js |
| stepField | 3468 | 13 | — | 0090-elements-2.js |
| syncTyping | 3483 | 1 | — | 0090-elements-2.js |
| exprChanged | 3484 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3505 | 1 | — | 0090-elements-2.js |
| asRead | 3506 | 1 | — | 0090-elements-2.js |
| treeProblem | 3508 | 17 | — | 0090-elements-2.js |
| isOpen | 3526 | 1 | — | 0090-elements-2.js |
| updateMathView | 3530 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3560 | 8 | — | 0090-elements-2.js |
| mathMarks | 3571 | 9 | — | 0090-elements-2.js |
| naturalSource | 3583 | 8 | — | 0090-elements-2.js |
| revealAt | 3591 | 10 | — | 0090-elements-2.js |
| revealIn | 3602 | 5 | — | 0090-elements-2.js |
| inputNotes | 3639 | 75 | — | 0090-elements-2.js |
| withNotes | 3716 | 10 | — | 0090-elements-2.js |
| previewFor | 3728 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3753 | 9 | — | 0090-elements-2.js |
| previewRefs | 3765 | 9 | — | 0090-elements-2.js |
| runPreview | 3774 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3811 | 16 | — | 0090-elements-2.js |
| shownText | 3828 | 6 | — | 0090-elements-2.js |
| displayResult | 3834 | 6 | — | 0090-elements-2.js |
| copyResultText | 3842 | 5 | — | 0090-elements-2.js |
| latexOf | 3850 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3884 | 20 | — | 0090-elements-2.js |
| ungroupText | 3906 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3912 | 4 | — | 0090-elements-2.js |
| resultText | 3916 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3927 | 40 | — | 0090-elements-2.js |
| supText | 3980 | 1 | — | 0090-elements-2.js |
| topApprox | 3982 | 13 | — | 0090-elements-2.js |
| resultLines | 3996 | 7 | — | 0090-elements-2.js |
| hasUnits | 4004 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4010 | 7 | — | 0090-elements-2.js |
| numberNodes | 4020 | 41 | — | 0090-elements-2.js |
| plainInto | 4062 | 14 | — | 0090-elements-2.js |
| groupText | 4082 | 14 | — | 0090-elements-2.js |
| mathWords | 4100 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4164 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4195 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4232 | 7 | — | 0090-elements-2.js |
| showResult | 4239 | 20 | — | 0090-elements-2.js |
| showReply | 4259 | 1 | — | 0090-elements-2.js |
| fitLines | 4262 | 33 | — | 0090-elements-2.js |
| isMathWord | 4298 | 1 | — | 0090-elements-2.js |
| mathResult | 4301 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4441 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4442 | 6 | — | 0090-elements-2.js |
| localMessage | 4448 | 13 | — | 0090-elements-2.js |
| sayable | 4469 | 1 | — | 0090-elements-2.js |
| POLE | 4470 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4471 | 1 | — | 0090-elements-2.js |
| typedCall | 4473 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4477 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4488 | 1 | — | 0100-giac-1.js |
| casKind | 4492 | 4 | — | 0100-giac-1.js |
| lateReply | 4496 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4498 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4509 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4510 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4520 | 7 | — | 0100-giac-1.js |
| casHint | 4528 | 13 | — | 0100-giac-1.js |
| casLoad | 4544 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4548 | 9 | — | 0100-giac-1.js |
| casFailText | 4559 | 1 | — | 0100-giac-1.js |
| casPlain | 4566 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4567 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4572 | 6 | — | 0100-giac-1.js |
| casChecks | 4581 | 1 | — | 0100-giac-1.js |
| casSame | 4582 | 1 | — | 0100-giac-1.js |
| casClose | 4582 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4583 | 1 | — | 0100-giac-1.js |
| casCheck | 4583 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4590 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4620 | 21 | — | 0100-giac-1.js |
| casAngled | 4646 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4652 | 12 | — | 0100-giac-1.js |
| casSigned | 4667 | 9 | — | 0100-giac-1.js |
| casTry | 4677 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4823 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4846 | 64 | — | 0100-giac-1.js |
| whyNone | 4911 | 6 | — | 0100-giac-1.js |
| topArgs | 4918 | 10 | — | 0100-giac-1.js |
| orderNote | 4930 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4933 | 1 | — | 0100-giac-1.js |
| engineForm | 4934 | 1 | — | 0100-giac-1.js |
| exactAgain | 4945 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4956 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4994 | 15 | — | 0100-giac-1.js |
| quantityName | 5009 | 1 | — | 0100-giac-1.js |
| dimText | 5011 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5023 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5028 | 25 | — | 0100-giac-1.js |
| showPreview | 5061 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5073 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5074 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5075 | 36 | — | 0100-giac-1.js |
| inchHint | 5114 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5125 | 1 | — | 0100-giac-1.js |
| symbolNote | 5128 | 21 | — | 0100-giac-1.js |
| inchNote | 5149 | 11 | — | 0100-giac-1.js |
| cutMessage | 5161 | 6 | — | 0100-giac-1.js |
| commit | 5185 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5201 | 3 | — | 0100-giac-1.js |
| commitWork | 5204 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5485 | 1 | — | 0100-giac-1.js |
| keptStale | 5486 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5488 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5492 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5499 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5545 | 19 | — | 0100-giac-1.js |
| releaseKept | 5566 | 31 | kept | 0100-giac-1.js |
| keptCut | 5603 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5654 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5679 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5689 | 16 | — | 0100-giac-1.js |
| definitionMade | 5705 | 24 | — | 0100-giac-1.js |
| setInput | 5729 | 12 | — | 0100-giac-1.js |
| hasAns | 5747 | 1 | — | 0110-giac-2.js |
| ansResolved | 5748 | 14 | — | 0110-giac-2.js |
| ansAgain | 5767 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5791 | 7 | — | 0110-giac-2.js |
| announce | 5823 | 7 | — | 0110-giac-2.js |
| formBoxes | 5856 | 1 | — | 0110-giac-2.js |
| cfRow | 5858 | 1 | — | 0110-giac-2.js |
| cfCol | 5859 | 1 | — | 0110-giac-2.js |
| cfOp | 5860 | 1 | — | 0110-giac-2.js |
| cfBig | 5861 | 1 | — | 0110-giac-2.js |
| cfT | 5862 | 1 | — | 0110-giac-2.js |
| cfLbl | 5863 | 1 | — | 0110-giac-2.js |
| textWidth | 5963 | 1 | — | 0110-giac-2.js |
| cfTeX | 5965 | 1 | — | 0110-giac-2.js |
| renderTeX | 5966 | 4 | — | 0110-giac-2.js |
| scanBox | 5974 | 11 | — | 0110-giac-2.js |
| boxText | 5986 | 5 | — | 0110-giac-2.js |
| asUnknown | 5994 | 5 | — | 0110-giac-2.js |
| formUnknown | 6002 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6004 | 9 | — | 0110-giac-2.js |
| formVar | 6014 | 5 | — | 0110-giac-2.js |
| formValue | 6019 | 10 | — | 0110-giac-2.js |
| eqNames | 6030 | 4 | — | 0110-giac-2.js |
| countEq | 6034 | 1 | — | 0110-giac-2.js |
| formProblems | 6036 | 36 | — | 0110-giac-2.js |
| formMissing | 6073 | 9 | — | 0110-giac-2.js |
| openForm | 6083 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6206 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6268 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6292 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6342 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6346 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6381 | 7 | — | 0110-giac-2.js |
| showCellPos | 6388 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6393 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6422 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6432 | 1 | — | 0110-giac-2.js |
| buildEquations | 6433 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6467 | 2 | — | 0110-giac-2.js |
| removeEquation | 6469 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6480 | 6 | — | 0110-giac-2.js |
| eqSide | 6487 | 5 | — | 0110-giac-2.js |
| solveExpr | 6492 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6506 | 4 | — | 0110-giac-2.js |
| closeForm | 6510 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6522 | 4 | — | 0110-giac-2.js |
| focusBox | 6529 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6538 | 11 | — | 0110-giac-2.js |
| formEnter | 6552 | 17 | — | 0110-giac-2.js |
| formChanged | 6569 | 68 | — | 0110-giac-2.js |
| revealResult | 6641 | 14 | — | 0110-giac-2.js |
| formInsert | 6656 | 17 | — | 0110-giac-2.js |
| formCalculate | 6673 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6706 | 8 | — | 0110-giac-2.js |
| formRestore | 6714 | 8 | — | 0110-giac-2.js |
| formRemember | 6723 | 19 | — | 0110-giac-2.js |
| keepDraft | 6745 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6750 | 5 | — | 0110-giac-2.js |
| formStep | 6756 | 14 | — | 0110-giac-2.js |
| formClear | 6770 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6781 | 23 | — | 0110-giac-2.js |
| matrixCells | 6805 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6815 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6828 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6845 | 11 | — | 0110-giac-2.js |
| pasteValue | 6858 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6866 | 10 | — | 0110-giac-2.js |
| pastedValues | 6877 | 12 | — | 0110-giac-2.js |
| pasteText | 6891 | 6 | — | 0110-giac-2.js |
| clipApi | 6900 | 1 | — | 0110-giac-2.js |
| clipShow | 6903 | 4 | — | 0110-giac-2.js |
| clipLook | 6907 | 8 | — | 0110-giac-2.js |
| clipPaste | 6915 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6928 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6995 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7004 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7033 | 27 | — | 0110-giac-2.js |
| parseBlock | 7060 | 17 | — | 0110-giac-2.js |
| formPaste | 7077 | 42 | — | 0110-giac-2.js |
| splitTop | 7121 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7132 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7175 | 9 | — | 0110-giac-2.js |
| hasX | 7190 | 1 | — | 0110-giac-2.js |
| r6 | 7191 | 1 | — | 0110-giac-2.js |
| eqVars | 7192 | 4 | — | 0110-giac-2.js |
| formGraphable | 7196 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7216 | 12 | — | 0110-giac-2.js |
| around | 7228 | 1 | — | 0110-giac-2.js |
| pairText | 7229 | 1 | — | 0110-giac-2.js |
| formGraph | 7230 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7314 | 11 | — | 0120-giac-3.js |
| plotSystem | 7326 | 15 | — | 0120-giac-3.js |
| matrixRows | 7352 | 15 | — | 0120-giac-3.js |
| graphRoute | 7367 | 39 | — | 0120-giac-3.js |
| graphOf | 7406 | 23 | — | 0120-giac-3.js |
| graphLabel | 7430 | 2 | — | 0120-giac-3.js |
| plottable | 7437 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7446 | 1 | — | 0120-giac-3.js |
| beforeClose | 7448 | 4 | — | 0120-giac-3.js |
| selectBox | 7454 | 17 | — | 0120-giac-3.js |
| firstPart | 7473 | 1 | — | 0120-giac-3.js |
| referenceParts | 7487 | 1 | — | 0120-giac-3.js |
| referenceText | 7488 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7489 | 1 | — | 0120-giac-3.js |
| lineRefs | 7491 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7492 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7519 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7540 | 22 | — | 0120-giac-3.js |
| putAns | 7566 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7577 | 1 | — | 0120-giac-3.js |
| isOwnName | 7588 | 1 | — | 0120-giac-3.js |
| ansApart | 7589 | 1 | — | 0120-giac-3.js |
| ansFixed | 7590 | 12 | — | 0120-giac-3.js |
| ansNot | 7602 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7616 | 1 | — | 0120-giac-3.js |
| hasConstant | 7647 | 4 | — | 0120-giac-3.js |
| rowValue | 7652 | 9 | — | 0120-giac-3.js |
| insertText | 7664 | 1 | — | 0120-giac-3.js |
| wrapValue | 7665 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7668 | 7 | — | 0120-giac-3.js |
| roundHowText | 7676 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7682 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7688 | 1 | — | 0120-giac-3.js |
| sureZeros | 7693 | 5 | — | 0120-giac-3.js |
| farFrom | 7699 | 8 | — | 0120-giac-3.js |
| halfUlp | 7708 | 1 | — | 0120-giac-3.js |
| keptValue | 7716 | 8 | — | 0120-giac-3.js |
| applyUnc | 7726 | 1 | — | 0120-giac-3.js |
| settlePM | 7731 | 1 | — | 0120-giac-3.js |
| settleUnc | 7736 | 23 | — | 0120-giac-3.js |
| pmRight | 7776 | 1 | — | 0120-giac-3.js |
| lossKind | 7777 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7792 | 1 | — | 0120-giac-3.js |
| lossFound | 7796 | 18 | — | 0120-giac-3.js |
| settleLoss | 7816 | 35 | — | 0120-giac-3.js |
| lossPreview | 7853 | 6 | — | 0120-giac-3.js |
| decParts | 7861 | 1 | — | 0120-giac-3.js |
| sigDigits | 7863 | 1 | — | 0120-giac-3.js |
| roundSig | 7865 | 1 | — | 0120-giac-3.js |
| decAgree | 7867 | 1 | — | 0120-giac-3.js |
| curPrecision | 7869 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7873 | 1 | — | 0120-giac-3.js |
| ansBack | 7889 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7907 | 1 | — | 0120-giac-3.js |
| bigGet | 7913 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7916 | 1 | — | 0120-giac-3.js |
| bigTried | 7917 | 1 | — | 0120-giac-3.js |
| hpGet | 7918 | 1 | — | 0120-giac-3.js |
| selUnc | 7922 | 5 | — | 0120-giac-3.js |
| lineUsable | 7928 | 1 | — | 0120-giac-3.js |
| refApprox | 7930 | 7 | — | 0120-giac-3.js |
| refineRefs | 7941 | 36 | — | 0120-giac-3.js |
| askExact | 7983 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7991 | 10 | — | 0120-giac-3.js |
| knowSure | 8003 | 26 | — | 0120-giac-3.js |
| sureRefs | 8030 | 6 | — | 0120-giac-3.js |
| lineAgain | 8041 | 1 | — | 0120-giac-3.js |
| ungrouped | 8042 | 1 | — | 0120-giac-3.js |
| bigExact | 8043 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8084 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8096 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8102 | 4 | — | 0120-giac-3.js |
| insertResult | 8107 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8145 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8154 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8156 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8162 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8163 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8171 | 1 | — | 0120-giac-3.js |
| renderHistory | 8179 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8218 | 4 | — | 0120-giac-3.js |
| drawOlder | 8222 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8237 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8241 | 12 | — | 0120-giac-3.js |
| historyItem | 8254 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8317 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8343 | 16 | — | 0120-giac-3.js |
| oneItems | 8365 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8366 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8367 | 11 | — | 0120-giac-3.js |
| oneLines | 8378 | 14 | — | 0120-giac-3.js |
| edgeFade | 8394 | 6 | — | 0120-giac-3.js |
| fadeSel | 8404 | 1 | — | 0120-giac-3.js |
| fadesIn | 8405 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8418 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8430 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8460 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8511 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8512 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8520 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8555 | 1 | — | 0120-giac-3.js |
| historyMenu | 8556 | 93 | — | 0120-giac-3.js |
| functionOfX | 8652 | 8 | — | 0120-giac-3.js |
| outerParens | 8661 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8680 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8739 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8749 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8759 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8772 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8776 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8788 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8790 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8803 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8806 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8826 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8832 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8833 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8840 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8870 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8871 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8875 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8893 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9011 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9058 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9247 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9309 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9341 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9362 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10476 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10490 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10493 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10499 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10500 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10517 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10521 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10522 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10534 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10544 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10606 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10646 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10775 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10817 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10824 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10825 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10837 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10838 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10839 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10840 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10846 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10872 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10880 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10946 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10988 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10997 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11006 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11015 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11025 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11039 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11055 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11060 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11072 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11073 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11075 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11078 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11084 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11097 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11098 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11100 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11107 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11125 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11136 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11141 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11155 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11171 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11178 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11186 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11187 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11236 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11238 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11282 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11300 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11308 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11329 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11330 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11343 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11359 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11393 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11407 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11414 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11415 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11427 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11432 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11592 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11602 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11620 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11629 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11650 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11656 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11677 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11683 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11693 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11708 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11740 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11745 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11784 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11814 | 4 | — | 0150-a-line-of-the.js |
| layers | 11818 | 17 | — | 0150-a-line-of-the.js |
| panel | 11837 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11882 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11955 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11963 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11984 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11989 | 14 | — | 0160-examples.js |
| runStarter | 12003 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12013 | 1 | — | 0160-examples.js |
| useExample | 12155 | 5 | — | 0160-examples.js |
| openExamples | 12160 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12194 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12234 | 7 | — | 0170-catalogs.js |
| catName | 12278 | 1 | — | 0170-catalogs.js |
| openCatalog | 12397 | 73 | — | 0170-catalogs.js |
| localName | 12475 | 6 | — | 0170-catalogs.js |
| catalogRow | 12481 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12522 | 11 | — | 0170-catalogs.js |
| useItem | 12533 | 5 | — | 0170-catalogs.js |
| unitText | 12575 | 5 | — | 0170-catalogs.js |
| loadSugData | 12580 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12587 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12615 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12631 | 15 | — | 0170-catalogs.js |
| unitsIn | 12648 | 14 | — | 0170-catalogs.js |
| unitNote | 12662 | 1 | — | 0170-catalogs.js |
| conversionChips | 12697 | 13 | — | 0170-catalogs.js |
| nameChips | 12712 | 40 | — | 0170-catalogs.js |
| unitCategory | 12753 | 4 | — | 0170-catalogs.js |
| showSuggest | 12757 | 11 | — | 0170-catalogs.js |
| applySuggest | 12769 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12790 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12832 | 62 | — | 0170-catalogs.js |
| argContext | 12900 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12918 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12954 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12982 | 1 | — | 0180-plot.js |
| topParts | 12984 | 12 | — | 0180-plot.js |
| topEquals | 12997 | 9 | — | 0180-plot.js |
| polarText | 13007 | 1 | — | 0180-plot.js |
| lineItems | 13009 | 28 | — | 0180-plot.js |
| equal2dKey | 13041 | 1 | — | 0180-plot.js |
| equal2dFor | 13042 | 9 | — | 0180-plot.js |
| plotItems | 13051 | 7 | — | 0180-plot.js |
| itemDefines | 13061 | 1 | — | 0180-plot.js |
| boxKind | 13076 | 1 | — | 0180-plot.js |
| tRange | 13078 | 1 | — | 0180-plot.js |
| sampleCurve | 13080 | 27 | — | 0180-plot.js |
| marchCells | 13109 | 48 | — | 0180-plot.js |
| gridAxis | 13157 | 1 | — | 0180-plot.js |
| computeImplicit | 13159 | 50 | — | 0180-plot.js |
| implicitWindow | 13210 | 8 | — | 0180-plot.js |
| shownExpr | 13221 | 1 | — | 0180-plot.js |
| setItems | 13222 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13262 | 1 | — | 0190-sliders.js |
| sliderLetters | 13264 | 10 | — | 0190-sliders.js |
| withSliders | 13275 | 4 | — | 0190-sliders.js |
| sliderOf | 13282 | 9 | — | 0190-sliders.js |
| sliderSet | 13291 | 5 | — | 0190-sliders.js |
| sliderValues | 13296 | 5 | — | 0190-sliders.js |
| sliderShown | 13301 | 1 | — | 0190-sliders.js |
| sliderBox | 13304 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13432 | 22 | — | 0190-sliders.js |
| sliderGif | 13456 | 39 | — | 0190-sliders.js |
| frameWithBand | 13496 | 12 | — | 0190-sliders.js |
| closedCurve | 13510 | 6 | — | 0190-sliders.js |
| selfCrossings | 13522 | 35 | — | 0190-sliders.js |
| crossesItself | 13557 | 38 | — | 0190-sliders.js |
| overlapShare | 13598 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13634 | 1 | — | 0190-sliders.js |
| curveValue | 13635 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13651 | 23 | — | 0190-sliders.js |
| computeCurves | 13674 | 12 | — | 0190-sliders.js |
| curvesBox | 13687 | 8 | — | 0190-sliders.js |
| drawCurves | 13695 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13715 | 10 | — | 0190-sliders.js |
| openPlot | 13725 | 204 | — | 0190-sliders.js |
| openPlotWith | 13937 | 30 | — | 0190-sliders.js |
| askEngine | 13972 | 4 | — | 0190-sliders.js |
| askNumber | 13981 | 4 | — | 0190-sliders.js |
| askText | 13987 | 1 | — | 0190-sliders.js |
| withoutC | 13991 | 8 | — | 0190-sliders.js |
| applyPending | 14000 | 45 | — | 0190-sliders.js |
| compute | 14045 | 98 | — | 0190-sliders.js |
| autoView | 14143 | 50 | — | 0190-sliders.js |
| ctlRoom | 14194 | 4 | — | 0190-sliders.js |
| withoutRoom | 14199 | 5 | — | 0190-sliders.js |
| gifRoom | 14205 | 5 | — | 0190-sliders.js |
| niceStep | 14210 | 6 | — | 0190-sliders.js |
| fmt | 14217 | 7 | — | 0190-sliders.js |
| gridValues | 14226 | 8 | — | 0190-sliders.js |
| viewOk | 14235 | 4 | — | 0190-sliders.js |
| draw | 14239 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14350 | 27 | — | 0190-sliders.js |
| shortValue | 14379 | 10 | — | 0190-sliders.js |
| zoom | 14389 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14420 | 134 | — | 0190-sliders.js |
| showPoint | 14554 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14580 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14628 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14629 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14634 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14650 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14654 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14655 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14670 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14699 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14709 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14730 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14793 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14804 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14815 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14825 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14851 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14867 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14888 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14895 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14902 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14921 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14939 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14941 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14954 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14983 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14988 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15011 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15031 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15054 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15060 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15067 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15086 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15117 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15129 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15142 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15144 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15149 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15155 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15156 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15158 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15159 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15166 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15177 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15205 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15273 | 62 | — | 0230-area.js |
| syncAreaBox | 15336 | 8 | — | 0230-area.js |
| setAreaOpen | 15346 | 11 | — | 0230-area.js |
| revToggled | 15359 | 11 | — | 0230-area.js |
| revFailed | 15378 | 6 | — | 0230-area.js |
| revLit | 15384 | 1 | — | 0230-area.js |
| revTo3d | 15385 | 25 | — | 0230-area.js |
| revHint | 15412 | 13 | — | 0230-area.js |
| revReady | 15427 | 7 | — | 0230-area.js |
| buildShapes | 15438 | 27 | — | 0230-area.js |
| buildShapes2d | 15465 | 1 | — | 0230-area.js |
| drawShape2d | 15468 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15480 | 23 | — | 0230-area.js |
| areaG | 15503 | 1 | — | 0230-area.js |
| areaTyped | 15507 | 1 | — | 0230-area.js |
| areaPairChanged | 15508 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15580 | 16 | — | 0230-area.js |
| findCrossings | 15600 | 35 | — | 0230-area.js |
| crossingsOver | 15638 | 12 | — | 0230-area.js |
| niceNumber | 15652 | 14 | — | 0230-area.js |
| short | 15666 | 1 | — | 0230-area.js |
| splitRoots | 15668 | 8 | — | 0230-area.js |
| computeArea | 15679 | 11 | — | 0230-area.js |
| areaNotDrawn | 15691 | 10 | — | 0230-area.js |
| areaKey | 15702 | 4 | — | 0230-area.js |
| showAreaMode | 15706 | 7 | — | 0230-area.js |
| setAreaMode | 15713 | 11 | — | 0230-area.js |
| revealArea | 15725 | 9 | — | 0230-area.js |
| computeAreaOnly | 15735 | 75 | — | 0230-area.js |
| seriesY | 15812 | 11 | — | 0230-area.js |
| drawArea | 15823 | 88 | — | 0230-area.js |
| fmtK | 15912 | 5 | — | 0230-area.js |
| revState | 15918 | 4 | — | 0230-area.js |
| revUndoable | 15922 | 12 | — | 0230-area.js |
| revRestore | 15934 | 7 | — | 0230-area.js |
| revOpen | 15942 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15961 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15962 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15964 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15969 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15981 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15984 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15999 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16033 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16040 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16048 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16069 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16079 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16083 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16138 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16140 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16278 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16305 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16388 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16534 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16566 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16579 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16595 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16596 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16598 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16610 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16623 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16630 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16634 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16645 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16851 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16868 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17033 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17051 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17054 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17078 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17098 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17105 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17130 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17143 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17209 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17322 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17357 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17370 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17400 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17422 | 1 | — | 0260-volume.js |
| shapeTo3d | 17424 | 7 | — | 0260-volume.js |
| buildVolume3d | 17431 | 143 | — | 0260-volume.js |
| volumeAuto | 17576 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17588 | 6 | — | 0260-volume.js |
| drawSphere | 17596 | 26 | — | 0260-volume.js |
| clearVolume | 17623 | 8 | — | 0260-volume.js |
| setVolumeShade | 17633 | 15 | — | 0260-volume.js |
| solidNow | 17656 | 7 | — | 0260-volume.js |
| showSolidValues | 17663 | 17 | — | 0260-volume.js |
| solidRefresh | 17681 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17686 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17693 | 30 | — | 0260-volume.js |
| volumeSetup | 17724 | 10 | — | 0260-volume.js |
| realRegion | 17744 | 10 | — | 0260-volume.js |
| findRealRegion | 17754 | 58 | — | 0260-volume.js |
| signChanges | 17813 | 9 | — | 0260-volume.js |
| polar | 17822 | 1 | — | 0260-volume.js |
| regionExpr | 17825 | 6 | — | 0260-volume.js |
| regionNumeric | 17833 | 10 | — | 0260-volume.js |
| regionDigits | 17844 | 1 | — | 0260-volume.js |
| regionExact | 17850 | 1 | — | 0260-volume.js |
| regionIntegral | 17853 | 9 | — | 0260-volume.js |
| aboutValue | 17863 | 1 | — | 0260-volume.js |
| computeVolume | 17866 | 32 | — | 0260-volume.js |
| encOffer | 17901 | 9 | — | 0260-volume.js |
| computeSurface | 17912 | 64 | — | 0260-volume.js |
| encD | 17999 | 1 | — | 0260-volume.js |
| encGrid | 18001 | 5 | — | 0260-volume.js |
| encParts | 18007 | 22 | — | 0260-volume.js |
| encEdge | 18031 | 14 | — | 0260-volume.js |
| nearSimples | 18046 | 12 | — | 0260-volume.js |
| nearSimple | 18058 | 1 | — | 0260-volume.js |
| shiftSq | 18060 | 1 | — | 0260-volume.js |
| encValues | 18062 | 1 | — | 0260-volume.js |
| encRound | 18064 | 39 | — | 0260-volume.js |
| encRect | 18105 | 33 | — | 0260-volume.js |
| encSum | 18140 | 28 | — | 0260-volume.js |
| encNumeric | 18170 | 6 | — | 0260-volume.js |
| encText | 18177 | 12 | — | 0260-volume.js |
| encExpr | 18191 | 13 | — | 0260-volume.js |
| encIntegral | 18206 | 20 | — | 0260-volume.js |
| encRegion | 18229 | 34 | — | 0260-volume.js |
| computeEnclosed | 18264 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18354 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18355 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18368 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18380 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18403 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18503 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18576 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18593 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18593 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18595 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18602 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18617 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18625 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18631 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18665 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18675 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18687 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18771 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18777 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18786 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18865 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18867 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18876 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18901 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18932 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18998 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19018 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19031 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19042 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19043 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19049 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19107 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19108 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19108 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19109 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19110 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19111 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19112 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19149 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19163 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19164 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19170 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19194 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19203 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19238 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19245 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19248 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19255 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19273 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19277 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19301 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19308 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19313 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19314 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19499 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19512 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19562 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19570 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19586 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19620 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19638 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19639 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19646 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19652 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19664 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19669 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19684 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19703 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19724 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19774 | 10 | — | 0290-3d-plot-1.js |
| labText | 19785 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19788 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19789 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19800 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19815 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19820 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19839 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19854 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19883 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19885 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19887 | 1 | — | 0290-3d-plot-1.js |
| digits | 19889 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19899 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19903 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19910 | 29 | — | 0290-3d-plot-1.js |
| digText | 19940 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19949 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19951 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19953 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19957 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19969 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20049 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20058 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20074 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20081 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20254 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20281 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20310 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20331 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20343 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20356 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20369 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20427 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20430 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20459 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20537 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20568 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20609 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20654 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20661 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20667 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20676 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20681 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20687 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20688 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20689 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20693 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20694 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20695 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20703 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20755 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20779 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20836 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20866 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20897 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20921 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20928 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20983 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20990 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21201 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21220 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21263 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21266 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21267 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21269 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21273 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21279 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21394 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21443 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21463 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21598 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21611 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21668 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21789 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21954 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21997 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22197 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22218 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22220 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22231 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22250 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22281 | 1 | — | 0310-3d-plot-3.js |
| pp | 22283 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22286 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22293 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22303 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22310 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22348 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22388 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22396 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22403 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22433 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22435 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22442 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22459 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22473 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22548 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22663 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22733 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22762 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22815 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22840 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22899 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22911 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23163 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23167 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23950 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23963 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23984 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24015 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24235 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24236 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24238 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24247 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24248 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24250 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24253 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24254 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24260 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24271 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24272 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24285 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24318 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24332 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24352 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24375 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24399 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24420 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24435 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24455 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24481 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24491 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24515 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24528 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24554 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25091 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25097 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25099 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25118 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25176 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25180 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25186 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25194 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25206 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25412 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25415 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25418 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25419 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25420 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25446 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25453 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25465 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25474 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25494 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25517 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25523 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25527 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25546 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25584 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25628 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25662 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25664 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25665 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25671 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25673 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25685 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25698 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25710 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25721 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25740 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25753 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25775 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25782 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25794 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25799 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25844 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25872 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25887 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25924 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25992 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26212 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26237 | 14 | — | 0380-user-definitions.js |
| noteNames | 26252 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26271 | 8 | — | 0380-user-definitions.js |
| noArgument | 26280 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26281 | 27 | — | 0380-user-definitions.js |
| renameDef | 26312 | 9 | — | 0380-user-definitions.js |
| defsNow | 26322 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26328 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26344 | 1 | — | 0380-user-definitions.js |
| openDefs | 26345 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26491 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26499 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26518 | 9 | — | 0390-exchange-rates.js |
| openRates | 26527 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26561 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26571 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26572 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26581 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26592 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26602 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26646 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26667 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26679 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26692 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26705 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26706 | 28 | — | 0400-history-search-selection.js |
| selKey | 26739 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26740 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26764 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26789 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26797 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26826 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26834 | 12 | — | 0400-history-search-selection.js |
| selMore | 26846 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26919 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26924 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26936 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26937 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26953 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26962 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26987 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27012 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27026 | 7 | — | 0410-memory-keys.js |
| showMemory | 27033 | 10 | — | 0410-memory-keys.js |
| memOp | 27049 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27067 | 3 | — | 0410-memory-keys.js |
| memAdd | 27072 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27138 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27143 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27160 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27170 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27176 | 5 | — | 0420-what-is-new.js |
| closeNews | 27183 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27184 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27235 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27258 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27259 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27262 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27273 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27275 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27304 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27314 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27319 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27328 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27378 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27380 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27396 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27405 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27414 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27432 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27454 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27472 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27481 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27498 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27501 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27507 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27516 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27526 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27537 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27561 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27582 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27583 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27597 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27603 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27609 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27624 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27728 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27735 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27763 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27769 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27778 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27785 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27792 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27794 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27800 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27805 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27810 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27811 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27812 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27821 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27826 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27837 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27844 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27868 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27871 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27888 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27919 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27926 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27929 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27932 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27936 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27947 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27966 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28185 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28203 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28205 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28213 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28216 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28225 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28232 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28239 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28267 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28268 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28272 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28284 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28298 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28360 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28393 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28481 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28494 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28527 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28591 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28593 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28631 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28638 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28641 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28643 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28643 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28650 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28656 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28657 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28658 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28660 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28662 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28675 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28679 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28680 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28684 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28743 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28753 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28763 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28861 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28935 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28984 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29058 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29098 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29104 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29162 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29169 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29171 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29191 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29192 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29193 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29195 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29198 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29199 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29245 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29260 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29264 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29270 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29276 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29322 | 1 | — | 0450-conversion.js |
| fuelFrom | 29323 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29326 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29345 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29347 | 5 | — | 0460-statistics-1.js |
| statNum | 29353 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29368 | 5 | — | 0460-statistics-1.js |
| statVal | 29377 | 4 | — | 0460-statistics-1.js |
| statPlain | 29389 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29400 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29412 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29424 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29437 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29444 | 4 | — | 0460-statistics-1.js |
| statMedian | 29454 | 1 | — | 0460-statistics-1.js |
| statSum | 29458 | 5 | — | 0460-statistics-1.js |
| statOne | 29464 | 17 | — | 0460-statistics-1.js |
| allSame | 29484 | 1 | — | 0460-statistics-1.js |
| statLine | 29487 | 17 | — | 0460-statistics-1.js |
| statR2 | 29506 | 10 | — | 0460-statistics-1.js |
| statModels | 29517 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29634 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29647 | 21 | — | 0460-statistics-1.js |
| slipKey | 29696 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29698 | 155 | — | 0460-statistics-1.js |
| importDecode | 29868 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29885 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29906 | 7 | — | 0460-statistics-1.js |
| importParse | 29914 | 33 | — | 0460-statistics-1.js |
| importFailText | 29947 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29958 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29973 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30048 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30072 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30078 | 2 | — | 0460-statistics-1.js |
| noteWord | 30082 | 1 | — | 0460-statistics-1.js |
| noteUses | 30084 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30098 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30772 | 9 | — | 0460-statistics-1.js |
| DISTS | 30782 | 7 | — | 0460-statistics-1.js |
| distCheck | 30791 | 7 | — | 0460-statistics-1.js |
| distPdf | 30799 | 14 | — | 0460-statistics-1.js |
| distMoments | 30834 | 7 | — | 0470-statistics-2.js |
| distRange | 30841 | 8 | — | 0470-statistics-2.js |
| distExpr | 30855 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30872 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30915 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30943 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30959 | 8 | — | 0470-statistics-2.js |
| tickNum | 30967 | 1 | — | 0470-statistics-2.js |
| binStep | 30971 | 10 | — | 0470-statistics-2.js |
| statPoly | 30982 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31003 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31005 | 1 | — | 0470-statistics-2.js |
| statsNow | 31011 | 1 | — | 0470-statistics-2.js |
| statsWith | 31018 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31030 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31053 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31067 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31805 | 5 | — | 0470-statistics-2.js |
| convertPane | 31812 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31819 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32231 | 1 | — | 0480-tools-1.js |
| toolMatches | 32232 | 6 | — | 0480-tools-1.js |
| toolTexts | 32243 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32256 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32265 | 4 | — | 0480-tools-1.js |
| toolMoment | 32274 | 1 | — | 0480-tools-1.js |
| toolCopy | 32275 | 1 | — | 0480-tools-1.js |
| toolKeep | 32276 | 1 | — | 0480-tools-1.js |
| toolMemo | 32278 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32279 | 1 | — | 0480-tools-1.js |
| itApi | 32280 | 8 | — | 0480-tools-1.js |
| loadCAD | 32289 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32295 | 4 | — | 0480-tools-1.js |
| cadApi | 32299 | 12 | — | 0480-tools-1.js |
| openCAD | 32311 | 4 | — | 0480-tools-1.js |
| pickCad | 32317 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32342 | 8 | — | 0480-tools-1.js |
| cadArrived | 32350 | 26 | — | 0480-tools-1.js |
| loadAR | 32377 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32380 | 4 | — | 0480-tools-1.js |
| arApi | 32386 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32393 | 3 | — | 0480-tools-1.js |
| loadTech | 32399 | 4 | — | 0480-tools-1.js |
| jsonOf | 32403 | 1 | — | 0480-tools-1.js |
| techApi | 32404 | 23 | — | 0480-tools-1.js |
| openTech | 32427 | 3 | — | 0480-tools-1.js |
| addToolLine | 32432 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32447 | 1 | — | 0480-tools-1.js |
| itKindOf | 32452 | 15 | — | 0480-tools-1.js |
| itWork | 32467 | 4 | — | 0480-tools-1.js |
| itPreview | 32472 | 8 | — | 0480-tools-1.js |
| itCommit | 32481 | 11 | — | 0480-tools-1.js |
| updateItBand | 32495 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32511 | 3 | — | 0480-tools-1.js |
| useTool | 32514 | 11 | — | 0480-tools-1.js |
| toolRow | 32525 | 5 | — | 0480-tools-1.js |
| openTools | 32530 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32596 | 2 | — | 0480-tools-1.js |
| PV | 32599 | 23 | — | 0480-tools-1.js |
| PHYS | 32624 | 144 | — | 0480-tools-1.js |
| sigDigits | 32769 | 8 | — | 0480-tools-1.js |
| sigRound | 32779 | 13 | — | 0480-tools-1.js |
| unitShow | 32793 | 1 | — | 0480-tools-1.js |
| supNum | 32794 | 1 | — | 0480-tools-1.js |
| unitDim | 32797 | 8 | — | 0480-tools-1.js |
| closedExpr | 32808 | 1 | — | 0480-tools-1.js |
| physValue | 32809 | 15 | — | 0480-tools-1.js |
| physParse | 32825 | 6 | — | 0480-tools-1.js |
| physSolve | 32832 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32873 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33068 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33069 | 1 | — | 0480-tools-1.js |
| prRng | 33072 | 5 | — | 0480-tools-1.js |
| prGcd | 33077 | 1 | — | 0480-tools-1.js |
| prQ | 33078 | 1 | — | 0480-tools-1.js |
| prQtext | 33079 | 1 | — | 0480-tools-1.js |
| prPoly | 33082 | 9 | — | 0480-tools-1.js |
| prMake | 33092 | 75 | — | 0480-tools-1.js |
| prSteps | 33168 | 1 | — | 0480-tools-1.js |
| prAsk | 33169 | 6 | — | 0480-tools-1.js |
| prAnswer | 33176 | 8 | — | 0480-tools-1.js |
| prParts | 33185 | 7 | — | 0480-tools-1.js |
| prJudge | 33193 | 23 | — | 0480-tools-1.js |
| prHint | 33217 | 11 | — | 0480-tools-1.js |
| prRedo | 33228 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33229 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33230 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33234 | 2 | — | 0480-tools-1.js |
| prIsIT | 33236 | 1 | — | 0480-tools-1.js |
| prSub | 33237 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33238 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33239 | 76 | — | 0480-tools-1.js |
| prAskIT | 33315 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33341 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33353 | 18 | — | 0480-tools-1.js |
| prHintIT | 33372 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33400 | 32 | — | 0480-tools-1.js |
| itGoName | 33548 | 6 | — | 0490-tools-2.js |
| itGo | 33554 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33559 | 23 | — | 0490-tools-2.js |
| openITIndex | 33582 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33596 | 13 | — | 0490-tools-2.js |
| prPrint | 33609 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33619 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33729 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33813 | 1 | — | 0490-tools-2.js |
| cardOf | 33822 | 1 | — | 0490-tools-2.js |
| levelName | 33823 | 1 | — | 0490-tools-2.js |
| openLearn | 33824 | 30 | — | 0490-tools-2.js |
| cardGraph | 33855 | 34 | — | 0490-tools-2.js |
| cardExample | 33893 | 18 | — | 0490-tools-2.js |
| cardSection | 33911 | 1 | — | 0490-tools-2.js |
| symLearned | 33928 | 1 | — | 0490-tools-2.js |
| symDictInto | 33929 | 26 | — | 0490-tools-2.js |
| symExample | 33959 | 7 | — | 0490-tools-2.js |
| symSlider | 33967 | 25 | — | 0490-tools-2.js |
| openSymCard | 33993 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34020 | 33 | — | 0490-tools-2.js |
| openCard | 34054 | 34 | — | 0490-tools-2.js |
| autoArgs | 34089 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34099 | 27 | — | 0490-tools-2.js |
| keyWhere | 34130 | 8 | — | 0490-tools-2.js |
| howShown | 34138 | 1 | — | 0490-tools-2.js |
| howGo | 34139 | 1 | — | 0490-tools-2.js |
| howRow | 34140 | 9 | — | 0490-tools-2.js |
| cardForLine | 34150 | 24 | — | 0490-tools-2.js |
| cardKeys | 34175 | 1 | — | 0490-tools-2.js |
| cardHow | 34180 | 7 | — | 0490-tools-2.js |
| lsE | 34188 | 1 | — | 0490-tools-2.js |
| lsS | 34189 | 1 | — | 0490-tools-2.js |
| ownText | 34191 | 1 | — | 0490-tools-2.js |
| lessonFill | 34202 | 10 | — | 0490-tools-2.js |
| prHow | 34214 | 1 | — | 0490-tools-2.js |
| unitSheet | 34217 | 10 | — | 0490-tools-2.js |
| newestLine | 34230 | 1 | — | 0490-tools-2.js |
| openToolId | 34231 | 1 | — | 0490-tools-2.js |
| open3dTry | 34232 | 7 | — | 0490-tools-2.js |
| needLine | 34239 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34240 | 36 | — | 0490-tools-2.js |
| openAppCard | 34276 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34295 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34300 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34308 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34320 | 8 | — | 0500-lists.js |
| openLists | 34328 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34338 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34405 | 2 | — | 0510-result-actions.js |
| copyActs | 34407 | 1 | — | 0510-result-actions.js |
| valueSheet | 34408 | 6 | — | 0510-result-actions.js |
| resultSheet | 34422 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34435 | 7 | — | 0510-result-actions.js |
| keepResult | 34449 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34623 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34831 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34871 | 1 | — | 0520-settings.js |
| updateChips | 34872 | 14 | — | 0520-settings.js |
| fitBar | 34892 | 8 | — | 0520-settings.js |
| fitEntry | 34914 | 12 | — | 0520-settings.js |
| fieldInSight | 34927 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34937 | 10 | — | 0520-settings.js |
| precisionOther | 34948 | 6 | — | 0520-settings.js |
| precisionSheet | 34954 | 8 | — | 0520-settings.js |
| cycle | 34962 | 7 | — | 0520-settings.js |
| quickNow | 34976 | 1 | — | 0520-settings.js |
| quickSheet | 34977 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 34999 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35021 | 5 | — | 0530-about.js |
| shareApp | 35027 | 6 | — | 0530-about.js |
| sendFeedback | 35035 | 9 | — | 0530-about.js |
| openAbout | 35044 | 51 | — | 0530-about.js |
| loadLicenses | 35096 | 10 | — | 0530-about.js |
| openLicenses | 35106 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35136 | 1 | — | 0540-pro.js |
| proPrompt | 35142 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35179 | 5 | — | 0540-pro.js |
| openTerms | 35187 | 1 | — | 0540-pro.js |
| cautionLine | 35193 | 4 | — | 0540-pro.js |
| joinSentences | 35198 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35203 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35215 | 1 | — | 0540-pro.js |
| PRO_LINE | 35217 | 24 | — | 0540-pro.js |
| PRO_INFO | 35242 | 32 | — | 0540-pro.js |
| proFeatures | 35278 | 7 | — | 0540-pro.js |
| proIco | 35308 | 6 | — | 0540-pro.js |
| freeFeatures | 35315 | 6 | — | 0540-pro.js |
| openPro | 35321 | 7 | — | 0540-pro.js |
| proStrip | 35332 | 18 | — | 0540-pro.js |
| fillPro | 35350 | 78 | — | 0540-pro.js |
| buyPro | 35428 | 4 | — | 0540-pro.js |
| restorePro | 35432 | 5 | — | 0540-pro.js |
| proChanged | 35438 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35454 | 30 | — | 0550-export.js |
| plainNumber | 35489 | 4 | — | 0550-export.js |
| clearHistImport | 35501 | 4 | histImport | 0550-export.js |
| importHistory | 35505 | 6 | histImport | 0550-export.js |
| csvContext | 35526 | 6 | — | 0550-export.js |
| readContext | 35532 | 13 | — | 0550-export.js |
| mapSnapshot | 35545 | 1 | — | 0550-export.js |
| fitFormOk | 35550 | 1 | — | 0550-export.js |
| histArith | 35551 | 1 | — | 0550-export.js |
| histValueOk | 35552 | 1 | — | 0550-export.js |
| saysExact | 35555 | 1 | — | 0550-export.js |
| keptValueOk | 35556 | 1 | — | 0550-export.js |
| histDec | 35564 | 1 | — | 0550-export.js |
| histKindCell | 35572 | 1 | — | 0550-export.js |
| histValueCell | 35580 | 1 | — | 0550-export.js |
| histSolFits | 35583 | 9 | — | 0550-export.js |
| histValueFits | 35595 | 21 | — | 0550-export.js |
| histToolFromFile | 35620 | 15 | — | 0550-export.js |
| exprForm | 35639 | 1 | — | 0550-export.js |
| histKeyExpr | 35640 | 1 | — | 0550-export.js |
| histFromComma | 35642 | 7 | — | 0550-export.js |
| histFromFile | 35653 | 6 | — | 0550-export.js |
| histExprFromFile | 35662 | 4 | — | 0550-export.js |
| histMinute | 35668 | 1 | — | 0550-export.js |
| histFileSame | 35681 | 23 | — | 0550-export.js |
| histAnswerKey | 35707 | 6 | — | 0550-export.js |
| histSameLine | 35716 | 2 | — | 0550-export.js |
| renumberRead | 35722 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35737 | 6 | — | 0550-export.js |
| parseHistoryFile | 35744 | 94 | — | 0550-export.js |
| histCsvKey | 35863 | 1 | — | 0550-export.js |
| readHistoryFile | 35872 | 85 | histPinned | 0550-export.js |
| historyFileText | 35961 | 1 | — | 0550-export.js |
| exportHistory | 35964 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35995 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36000 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36008 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36018 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36024 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36033 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36051 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36081 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36104 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36111 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36146 | 7 | — | 0570-back-pause.js |
| resetKeys | 36157 | 5 | — | 0570-back-pause.js |
| resetSheet | 36162 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36187 | 12 | — | 0570-back-pause.js |
| undoReady | 36201 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36205 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36207 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36210 | 7 | — | 0570-back-pause.js |
| resetAll | 36217 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36247 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36256 | 23 | — | 0570-back-pause.js |
| defsOf | 36279 | 1 | — | 0570-back-pause.js |
| namesGone | 36281 | 10 | — | 0570-back-pause.js |
| putBackLater | 36294 | 7 | — | 0570-back-pause.js |
| lostSheet | 36303 | 10 | — | 0570-back-pause.js |
| resetUndo | 36313 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36374 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36383 | 4 | — | 0570-back-pause.js |
| plainObj | 36387 | 1 | — | 0570-back-pause.js |
| keptInner | 36389 | 1 | — | 0570-back-pause.js |
| nameOk | 36391 | 1 | — | 0570-back-pause.js |
| textOk | 36392 | 1 | — | 0570-back-pause.js |
| defVarOk | 36393 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36394 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36397 | 2 | — | 0570-back-pause.js |
| backupValue | 36400 | 57 | — | 0570-back-pause.js |
| backupCheck | 36460 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36509 | 4 | — | 0570-back-pause.js |
| utf8Size | 36534 | 10 | — | 0570-back-pause.js |
| megabytes | 36544 | 1 | — | 0570-back-pause.js |
| groupedInt | 36545 | 1 | — | 0570-back-pause.js |
| backupOver | 36547 | 35 | — | 0570-back-pause.js |
| backupData | 36583 | 24 | — | 0570-back-pause.js |
| backupExport | 36607 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36644 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36658 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36676 | 13 | — | 0570-back-pause.js |
| backupArrived | 36690 | 7 | — | 0570-back-pause.js |
| backupSheet | 36698 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36728 | 1 | — | 0570-back-pause.js |
| defineEach | 36730 | 13 | — | 0570-back-pause.js |
| backupApply | 36743 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36794 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36795 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36828 | 3 | — | 0580-boot.js |
| activeSkin | 36831 | 1 | — | 0580-boot.js |
| skinFace | 36833 | 6 | — | 0580-boot.js |
| openSettingAt | 36840 | 8 | — | 0580-boot.js |
| openThemes | 36849 | 5 | — | 0580-boot.js |
| closeSkinTip | 36859 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36860 | 21 | skinTip | 0580-boot.js |
| tellBars | 36884 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36894 | 7 | — | 0580-boot.js |
| addKeyHint | 36902 | 4 | — | 0580-boot.js |
| syncKeyHints | 36906 | 6 | — | 0580-boot.js |
| fitKeyHints | 36914 | 13 | — | 0580-boot.js |
| applyTheme | 36928 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36959 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36983 | 20 | — | 0580-boot.js |
| chooseLanguage | 37006 | 5 | — | 0580-boot.js |
| langAutoLabel | 37012 | 5 | — | 0580-boot.js |
| langAutoNote | 37017 | 1 | — | 0580-boot.js |
| setLanguage | 37018 | 25 | — | 0580-boot.js |
| boot | 37067 | 29 | — | 0580-boot.js |
| startupMark | 37101 | 8 | — | 0580-boot.js |
| startEngine | 37109 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
