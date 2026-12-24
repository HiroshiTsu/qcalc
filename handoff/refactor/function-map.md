# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,163、ページの関数の一番上の関数 1,661、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23164 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31064 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30095 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24551 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5204 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22908 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25989 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27963 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34620 | 208 | settings | 0520-settings.js |
| buildConverter | 31816 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13722 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16642 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25203 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21994 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9055 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32870 | 187 | tools | 0480-tools-1.js |
| build3d | 19311 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20987 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20078 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16865 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21786 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11429 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29695 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26342 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32621 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16385 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17428 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4677 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16137 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14417 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11597 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1797 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2788 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28197 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1641 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10788 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1804 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2293 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2529 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26514 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8178 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2753 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26642 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29968 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1801 | 50 | 2 | keepLine, releaseKept |
| histSel | 1779 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1806 | 7 | 2 | liveCell, liveCellOff |
| page | 2088 | 7 | 2 | setPage, settingsChanged |
| sugData | 12546 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1781 | 5 | 2 | memAdd, memOp |
| backupTip | 36790 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1779 | 4 | 2 | closeNews, showNews |
| fromBand | 1807 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5168 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5168 | 3 | 2 | commit, commitWork |
| skinTip | 36855 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1779 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1806 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1877 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1805 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5168 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11980 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12546 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35495 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27401 | 4 | 1 | digitsMark |
| histReveal | 1810 | 3 | 1 | revealHistLine |
| pinch | 1937 | 3 | 1 | bindPinch |
| engineName | 35008 | 3 | 1 | startEngine |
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
| bindLongPress | 8427 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8457 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8508 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8509 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8517 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8552 | 1 | — | 0120-giac-3.js |
| historyMenu | 8553 | 93 | — | 0120-giac-3.js |
| functionOfX | 8649 | 8 | — | 0120-giac-3.js |
| outerParens | 8658 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8677 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8736 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8746 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8756 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8769 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8773 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8785 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8787 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8800 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8803 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8823 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8829 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8830 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8837 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8867 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8868 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8872 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8890 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9008 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9055 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9244 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9306 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9338 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9359 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10473 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10487 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10490 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10496 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10497 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10514 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10518 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10519 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10531 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10541 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10603 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10643 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10772 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10814 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10821 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10822 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10834 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10835 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10836 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10837 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10843 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10869 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10877 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10943 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10985 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10994 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11003 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11012 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11022 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11036 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11052 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11057 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11069 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11070 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11072 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11075 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11081 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11094 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11095 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11097 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11104 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11122 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11133 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11138 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11152 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11168 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11175 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11183 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11184 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11233 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11235 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11279 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11297 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11305 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11326 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11327 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11340 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11356 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11390 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11404 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11411 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11412 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11424 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11429 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11589 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11599 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11617 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11626 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11647 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11653 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11674 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11680 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11690 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11705 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11737 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11742 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11781 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11811 | 4 | — | 0150-a-line-of-the.js |
| layers | 11815 | 17 | — | 0150-a-line-of-the.js |
| panel | 11834 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11879 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11952 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11960 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11981 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11986 | 14 | — | 0160-examples.js |
| runStarter | 12000 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12010 | 1 | — | 0160-examples.js |
| useExample | 12152 | 5 | — | 0160-examples.js |
| openExamples | 12157 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12191 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12231 | 7 | — | 0170-catalogs.js |
| catName | 12275 | 1 | — | 0170-catalogs.js |
| openCatalog | 12394 | 73 | — | 0170-catalogs.js |
| localName | 12472 | 6 | — | 0170-catalogs.js |
| catalogRow | 12478 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12519 | 11 | — | 0170-catalogs.js |
| useItem | 12530 | 5 | — | 0170-catalogs.js |
| unitText | 12572 | 5 | — | 0170-catalogs.js |
| loadSugData | 12577 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12584 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12612 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12628 | 15 | — | 0170-catalogs.js |
| unitsIn | 12645 | 14 | — | 0170-catalogs.js |
| unitNote | 12659 | 1 | — | 0170-catalogs.js |
| conversionChips | 12694 | 13 | — | 0170-catalogs.js |
| nameChips | 12709 | 40 | — | 0170-catalogs.js |
| unitCategory | 12750 | 4 | — | 0170-catalogs.js |
| showSuggest | 12754 | 11 | — | 0170-catalogs.js |
| applySuggest | 12766 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12787 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12829 | 62 | — | 0170-catalogs.js |
| argContext | 12897 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12915 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12951 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12979 | 1 | — | 0180-plot.js |
| topParts | 12981 | 12 | — | 0180-plot.js |
| topEquals | 12994 | 9 | — | 0180-plot.js |
| polarText | 13004 | 1 | — | 0180-plot.js |
| lineItems | 13006 | 28 | — | 0180-plot.js |
| equal2dKey | 13038 | 1 | — | 0180-plot.js |
| equal2dFor | 13039 | 9 | — | 0180-plot.js |
| plotItems | 13048 | 7 | — | 0180-plot.js |
| itemDefines | 13058 | 1 | — | 0180-plot.js |
| boxKind | 13073 | 1 | — | 0180-plot.js |
| tRange | 13075 | 1 | — | 0180-plot.js |
| sampleCurve | 13077 | 27 | — | 0180-plot.js |
| marchCells | 13106 | 48 | — | 0180-plot.js |
| gridAxis | 13154 | 1 | — | 0180-plot.js |
| computeImplicit | 13156 | 50 | — | 0180-plot.js |
| implicitWindow | 13207 | 8 | — | 0180-plot.js |
| shownExpr | 13218 | 1 | — | 0180-plot.js |
| setItems | 13219 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13259 | 1 | — | 0190-sliders.js |
| sliderLetters | 13261 | 10 | — | 0190-sliders.js |
| withSliders | 13272 | 4 | — | 0190-sliders.js |
| sliderOf | 13279 | 9 | — | 0190-sliders.js |
| sliderSet | 13288 | 5 | — | 0190-sliders.js |
| sliderValues | 13293 | 5 | — | 0190-sliders.js |
| sliderShown | 13298 | 1 | — | 0190-sliders.js |
| sliderBox | 13301 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13429 | 22 | — | 0190-sliders.js |
| sliderGif | 13453 | 39 | — | 0190-sliders.js |
| frameWithBand | 13493 | 12 | — | 0190-sliders.js |
| closedCurve | 13507 | 6 | — | 0190-sliders.js |
| selfCrossings | 13519 | 35 | — | 0190-sliders.js |
| crossesItself | 13554 | 38 | — | 0190-sliders.js |
| overlapShare | 13595 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13631 | 1 | — | 0190-sliders.js |
| curveValue | 13632 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13648 | 23 | — | 0190-sliders.js |
| computeCurves | 13671 | 12 | — | 0190-sliders.js |
| curvesBox | 13684 | 8 | — | 0190-sliders.js |
| drawCurves | 13692 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13712 | 10 | — | 0190-sliders.js |
| openPlot | 13722 | 204 | — | 0190-sliders.js |
| openPlotWith | 13934 | 30 | — | 0190-sliders.js |
| askEngine | 13969 | 4 | — | 0190-sliders.js |
| askNumber | 13978 | 4 | — | 0190-sliders.js |
| askText | 13984 | 1 | — | 0190-sliders.js |
| withoutC | 13988 | 8 | — | 0190-sliders.js |
| applyPending | 13997 | 45 | — | 0190-sliders.js |
| compute | 14042 | 98 | — | 0190-sliders.js |
| autoView | 14140 | 50 | — | 0190-sliders.js |
| ctlRoom | 14191 | 4 | — | 0190-sliders.js |
| withoutRoom | 14196 | 5 | — | 0190-sliders.js |
| gifRoom | 14202 | 5 | — | 0190-sliders.js |
| niceStep | 14207 | 6 | — | 0190-sliders.js |
| fmt | 14214 | 7 | — | 0190-sliders.js |
| gridValues | 14223 | 8 | — | 0190-sliders.js |
| viewOk | 14232 | 4 | — | 0190-sliders.js |
| draw | 14236 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14347 | 27 | — | 0190-sliders.js |
| shortValue | 14376 | 10 | — | 0190-sliders.js |
| zoom | 14386 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14417 | 134 | — | 0190-sliders.js |
| showPoint | 14551 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14577 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14625 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14626 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14631 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14647 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14651 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14652 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14667 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14696 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14706 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14727 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14783 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14790 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14801 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14812 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14822 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14848 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14864 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14885 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14892 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14899 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14918 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14936 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14938 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14951 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14980 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14985 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14998 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15006 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15008 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15028 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15051 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15057 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15064 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15083 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15114 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15126 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15139 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15141 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15146 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15152 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15153 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15155 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15156 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15163 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15174 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15202 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15270 | 62 | — | 0230-area.js |
| syncAreaBox | 15333 | 8 | — | 0230-area.js |
| setAreaOpen | 15343 | 11 | — | 0230-area.js |
| revToggled | 15356 | 11 | — | 0230-area.js |
| revFailed | 15375 | 6 | — | 0230-area.js |
| revLit | 15381 | 1 | — | 0230-area.js |
| revTo3d | 15382 | 25 | — | 0230-area.js |
| revHint | 15409 | 13 | — | 0230-area.js |
| revReady | 15424 | 7 | — | 0230-area.js |
| buildShapes | 15435 | 27 | — | 0230-area.js |
| buildShapes2d | 15462 | 1 | — | 0230-area.js |
| drawShape2d | 15465 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15477 | 23 | — | 0230-area.js |
| areaG | 15500 | 1 | — | 0230-area.js |
| areaTyped | 15504 | 1 | — | 0230-area.js |
| areaPairChanged | 15505 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15577 | 16 | — | 0230-area.js |
| findCrossings | 15597 | 35 | — | 0230-area.js |
| crossingsOver | 15635 | 12 | — | 0230-area.js |
| niceNumber | 15649 | 14 | — | 0230-area.js |
| short | 15663 | 1 | — | 0230-area.js |
| splitRoots | 15665 | 8 | — | 0230-area.js |
| computeArea | 15676 | 11 | — | 0230-area.js |
| areaNotDrawn | 15688 | 10 | — | 0230-area.js |
| areaKey | 15699 | 4 | — | 0230-area.js |
| showAreaMode | 15703 | 7 | — | 0230-area.js |
| setAreaMode | 15710 | 11 | — | 0230-area.js |
| revealArea | 15722 | 9 | — | 0230-area.js |
| computeAreaOnly | 15732 | 75 | — | 0230-area.js |
| seriesY | 15809 | 11 | — | 0230-area.js |
| drawArea | 15820 | 88 | — | 0230-area.js |
| fmtK | 15909 | 5 | — | 0230-area.js |
| revState | 15915 | 4 | — | 0230-area.js |
| revUndoable | 15919 | 12 | — | 0230-area.js |
| revRestore | 15931 | 7 | — | 0230-area.js |
| revOpen | 15939 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15958 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15959 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15961 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15966 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15978 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15981 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15996 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16030 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16037 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16045 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16066 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16076 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16080 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16135 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16137 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16275 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16302 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16385 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16531 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16563 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16576 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16592 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16593 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16595 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16607 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16620 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16627 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16631 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16642 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16848 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16865 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17030 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17048 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17051 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17075 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17095 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17102 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17127 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17140 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17206 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17319 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17354 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17367 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17397 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17419 | 1 | — | 0260-volume.js |
| shapeTo3d | 17421 | 7 | — | 0260-volume.js |
| buildVolume3d | 17428 | 143 | — | 0260-volume.js |
| volumeAuto | 17573 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17585 | 6 | — | 0260-volume.js |
| drawSphere | 17593 | 26 | — | 0260-volume.js |
| clearVolume | 17620 | 8 | — | 0260-volume.js |
| setVolumeShade | 17630 | 15 | — | 0260-volume.js |
| solidNow | 17653 | 7 | — | 0260-volume.js |
| showSolidValues | 17660 | 17 | — | 0260-volume.js |
| solidRefresh | 17678 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17683 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17690 | 30 | — | 0260-volume.js |
| volumeSetup | 17721 | 10 | — | 0260-volume.js |
| realRegion | 17741 | 10 | — | 0260-volume.js |
| findRealRegion | 17751 | 58 | — | 0260-volume.js |
| signChanges | 17810 | 9 | — | 0260-volume.js |
| polar | 17819 | 1 | — | 0260-volume.js |
| regionExpr | 17822 | 6 | — | 0260-volume.js |
| regionNumeric | 17830 | 10 | — | 0260-volume.js |
| regionDigits | 17841 | 1 | — | 0260-volume.js |
| regionExact | 17847 | 1 | — | 0260-volume.js |
| regionIntegral | 17850 | 9 | — | 0260-volume.js |
| aboutValue | 17860 | 1 | — | 0260-volume.js |
| computeVolume | 17863 | 32 | — | 0260-volume.js |
| encOffer | 17898 | 9 | — | 0260-volume.js |
| computeSurface | 17909 | 64 | — | 0260-volume.js |
| encD | 17996 | 1 | — | 0260-volume.js |
| encGrid | 17998 | 5 | — | 0260-volume.js |
| encParts | 18004 | 22 | — | 0260-volume.js |
| encEdge | 18028 | 14 | — | 0260-volume.js |
| nearSimples | 18043 | 12 | — | 0260-volume.js |
| nearSimple | 18055 | 1 | — | 0260-volume.js |
| shiftSq | 18057 | 1 | — | 0260-volume.js |
| encValues | 18059 | 1 | — | 0260-volume.js |
| encRound | 18061 | 39 | — | 0260-volume.js |
| encRect | 18102 | 33 | — | 0260-volume.js |
| encSum | 18137 | 28 | — | 0260-volume.js |
| encNumeric | 18167 | 6 | — | 0260-volume.js |
| encText | 18174 | 12 | — | 0260-volume.js |
| encExpr | 18188 | 13 | — | 0260-volume.js |
| encIntegral | 18203 | 20 | — | 0260-volume.js |
| encRegion | 18226 | 34 | — | 0260-volume.js |
| computeEnclosed | 18261 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18351 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18352 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18365 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18377 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18398 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18400 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18500 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18573 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18590 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18590 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18592 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18599 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18614 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18622 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18628 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18662 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18672 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18684 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18768 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18774 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18783 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18862 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18864 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18873 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18898 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18929 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18995 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19015 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19028 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19039 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19040 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19046 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19104 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19105 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19105 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19106 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19107 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19108 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19109 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19146 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19160 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19161 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19167 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19191 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19200 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19235 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19242 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19245 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19252 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19270 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19274 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19298 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19305 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19310 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19311 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19496 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19509 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19559 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19567 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19583 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19617 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19635 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19636 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19643 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19649 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19661 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19666 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19681 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19700 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19721 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19771 | 10 | — | 0290-3d-plot-1.js |
| labText | 19782 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19785 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19786 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19797 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19812 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19817 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19836 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19851 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19880 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19882 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19884 | 1 | — | 0290-3d-plot-1.js |
| digits | 19886 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19896 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19900 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19907 | 29 | — | 0290-3d-plot-1.js |
| digText | 19937 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19946 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19948 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19950 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19954 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19966 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20046 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20055 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20071 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20078 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20251 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20278 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20307 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20328 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20340 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20353 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20366 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20424 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20427 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20456 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20534 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20565 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20606 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20651 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20658 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20664 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20673 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20678 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20684 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20685 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20686 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20690 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20691 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20692 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20700 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20752 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20776 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20833 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20863 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20894 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20918 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20925 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20980 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20987 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21198 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21217 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21260 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21263 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21264 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21266 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21270 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21276 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21391 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21440 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21460 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21595 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21608 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21665 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21786 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21951 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21994 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22194 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22215 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22217 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22228 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22247 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22278 | 1 | — | 0310-3d-plot-3.js |
| pp | 22280 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22283 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22290 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22300 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22307 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22345 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22385 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22393 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22400 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22430 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22432 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22439 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22456 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22470 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22545 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22660 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22730 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22759 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22812 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22837 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22896 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22908 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23160 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23164 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23947 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23960 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23981 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24012 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24232 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24233 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24235 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24244 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24245 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24247 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24250 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24251 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24257 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24268 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24269 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24282 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24315 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24329 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24349 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24372 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24396 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24417 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24432 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24452 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24478 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24488 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24512 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24525 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24551 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25088 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25094 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25096 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25115 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25173 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25177 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25183 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25191 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25203 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25409 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25412 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25415 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25416 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25417 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25443 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25450 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25462 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25471 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25491 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25514 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25520 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25524 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25543 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25581 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25625 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25659 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25661 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25662 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25668 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25670 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25682 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25695 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25707 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25718 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25737 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25750 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25772 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25779 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25791 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25796 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25841 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25869 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25884 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25921 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25989 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26209 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26234 | 14 | — | 0380-user-definitions.js |
| noteNames | 26249 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26268 | 8 | — | 0380-user-definitions.js |
| noArgument | 26277 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26278 | 27 | — | 0380-user-definitions.js |
| renameDef | 26309 | 9 | — | 0380-user-definitions.js |
| defsNow | 26319 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26325 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26341 | 1 | — | 0380-user-definitions.js |
| openDefs | 26342 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26488 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26496 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26515 | 9 | — | 0390-exchange-rates.js |
| openRates | 26524 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26558 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26568 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26569 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26578 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26589 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26599 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26643 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26664 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26676 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26689 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26702 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26703 | 28 | — | 0400-history-search-selection.js |
| selKey | 26736 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26737 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26761 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26786 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26794 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26823 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26831 | 12 | — | 0400-history-search-selection.js |
| selMore | 26843 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26916 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26921 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26933 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26934 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26950 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26959 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26984 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27009 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27023 | 7 | — | 0410-memory-keys.js |
| showMemory | 27030 | 10 | — | 0410-memory-keys.js |
| memOp | 27046 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27064 | 3 | — | 0410-memory-keys.js |
| memAdd | 27069 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27135 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27140 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27157 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27167 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27173 | 5 | — | 0420-what-is-new.js |
| closeNews | 27180 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27181 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27232 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27255 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27256 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27259 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27270 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27272 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27301 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27311 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27316 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27325 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27375 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27377 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27393 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27402 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27411 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27429 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27451 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27469 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27478 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27495 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27498 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27504 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27513 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27523 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27534 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27558 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27579 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27580 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27594 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27600 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27606 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27621 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27725 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27732 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27760 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27766 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27775 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27782 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27789 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27791 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27797 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27802 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27807 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27808 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27809 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27818 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27823 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27834 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27841 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27865 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27868 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27885 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27916 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27923 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27926 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27929 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27933 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27944 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27963 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28182 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28200 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28202 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28210 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28213 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28222 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28229 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28236 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28264 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28265 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28269 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28281 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28295 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28357 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28390 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28478 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28491 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28524 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28588 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28590 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28628 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28635 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28638 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28642 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28647 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28653 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28655 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28657 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28659 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28676 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28677 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28681 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28740 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28750 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28760 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28858 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28932 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28981 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29055 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29095 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29101 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29159 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29166 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29168 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29188 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29189 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29190 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29192 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29195 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29196 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29242 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29257 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29261 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29267 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29273 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29319 | 1 | — | 0450-conversion.js |
| fuelFrom | 29320 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29323 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29342 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29344 | 5 | — | 0460-statistics-1.js |
| statNum | 29350 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29365 | 5 | — | 0460-statistics-1.js |
| statVal | 29374 | 4 | — | 0460-statistics-1.js |
| statPlain | 29386 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29397 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29409 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29421 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29434 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29441 | 4 | — | 0460-statistics-1.js |
| statMedian | 29451 | 1 | — | 0460-statistics-1.js |
| statSum | 29455 | 5 | — | 0460-statistics-1.js |
| statOne | 29461 | 17 | — | 0460-statistics-1.js |
| allSame | 29481 | 1 | — | 0460-statistics-1.js |
| statLine | 29484 | 17 | — | 0460-statistics-1.js |
| statR2 | 29503 | 10 | — | 0460-statistics-1.js |
| statModels | 29514 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29631 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29644 | 21 | — | 0460-statistics-1.js |
| slipKey | 29693 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29695 | 155 | — | 0460-statistics-1.js |
| importDecode | 29865 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29882 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29903 | 7 | — | 0460-statistics-1.js |
| importParse | 29911 | 33 | — | 0460-statistics-1.js |
| importFailText | 29944 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29955 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29970 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30045 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30069 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30075 | 2 | — | 0460-statistics-1.js |
| noteWord | 30079 | 1 | — | 0460-statistics-1.js |
| noteUses | 30081 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30095 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30769 | 9 | — | 0460-statistics-1.js |
| DISTS | 30779 | 7 | — | 0460-statistics-1.js |
| distCheck | 30788 | 7 | — | 0460-statistics-1.js |
| distPdf | 30796 | 14 | — | 0460-statistics-1.js |
| distMoments | 30831 | 7 | — | 0470-statistics-2.js |
| distRange | 30838 | 8 | — | 0470-statistics-2.js |
| distExpr | 30852 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30869 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30912 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30940 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30956 | 8 | — | 0470-statistics-2.js |
| tickNum | 30964 | 1 | — | 0470-statistics-2.js |
| binStep | 30968 | 10 | — | 0470-statistics-2.js |
| statPoly | 30979 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31000 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31002 | 1 | — | 0470-statistics-2.js |
| statsNow | 31008 | 1 | — | 0470-statistics-2.js |
| statsWith | 31015 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31027 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31050 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31064 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31802 | 5 | — | 0470-statistics-2.js |
| convertPane | 31809 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31816 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32228 | 1 | — | 0480-tools-1.js |
| toolMatches | 32229 | 6 | — | 0480-tools-1.js |
| toolTexts | 32240 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32253 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32262 | 4 | — | 0480-tools-1.js |
| toolMoment | 32271 | 1 | — | 0480-tools-1.js |
| toolCopy | 32272 | 1 | — | 0480-tools-1.js |
| toolKeep | 32273 | 1 | — | 0480-tools-1.js |
| toolMemo | 32275 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32276 | 1 | — | 0480-tools-1.js |
| itApi | 32277 | 8 | — | 0480-tools-1.js |
| loadCAD | 32286 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32292 | 4 | — | 0480-tools-1.js |
| cadApi | 32296 | 12 | — | 0480-tools-1.js |
| openCAD | 32308 | 4 | — | 0480-tools-1.js |
| pickCad | 32314 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32339 | 8 | — | 0480-tools-1.js |
| cadArrived | 32347 | 26 | — | 0480-tools-1.js |
| loadAR | 32374 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32377 | 4 | — | 0480-tools-1.js |
| arApi | 32383 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32390 | 3 | — | 0480-tools-1.js |
| loadTech | 32396 | 4 | — | 0480-tools-1.js |
| jsonOf | 32400 | 1 | — | 0480-tools-1.js |
| techApi | 32401 | 23 | — | 0480-tools-1.js |
| openTech | 32424 | 3 | — | 0480-tools-1.js |
| addToolLine | 32429 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32444 | 1 | — | 0480-tools-1.js |
| itKindOf | 32449 | 15 | — | 0480-tools-1.js |
| itWork | 32464 | 4 | — | 0480-tools-1.js |
| itPreview | 32469 | 8 | — | 0480-tools-1.js |
| itCommit | 32478 | 11 | — | 0480-tools-1.js |
| updateItBand | 32492 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32508 | 3 | — | 0480-tools-1.js |
| useTool | 32511 | 11 | — | 0480-tools-1.js |
| toolRow | 32522 | 5 | — | 0480-tools-1.js |
| openTools | 32527 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32593 | 2 | — | 0480-tools-1.js |
| PV | 32596 | 23 | — | 0480-tools-1.js |
| PHYS | 32621 | 144 | — | 0480-tools-1.js |
| sigDigits | 32766 | 8 | — | 0480-tools-1.js |
| sigRound | 32776 | 13 | — | 0480-tools-1.js |
| unitShow | 32790 | 1 | — | 0480-tools-1.js |
| supNum | 32791 | 1 | — | 0480-tools-1.js |
| unitDim | 32794 | 8 | — | 0480-tools-1.js |
| closedExpr | 32805 | 1 | — | 0480-tools-1.js |
| physValue | 32806 | 15 | — | 0480-tools-1.js |
| physParse | 32822 | 6 | — | 0480-tools-1.js |
| physSolve | 32829 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32870 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33065 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33066 | 1 | — | 0480-tools-1.js |
| prRng | 33069 | 5 | — | 0480-tools-1.js |
| prGcd | 33074 | 1 | — | 0480-tools-1.js |
| prQ | 33075 | 1 | — | 0480-tools-1.js |
| prQtext | 33076 | 1 | — | 0480-tools-1.js |
| prPoly | 33079 | 9 | — | 0480-tools-1.js |
| prMake | 33089 | 75 | — | 0480-tools-1.js |
| prSteps | 33165 | 1 | — | 0480-tools-1.js |
| prAsk | 33166 | 6 | — | 0480-tools-1.js |
| prAnswer | 33173 | 8 | — | 0480-tools-1.js |
| prParts | 33182 | 7 | — | 0480-tools-1.js |
| prJudge | 33190 | 23 | — | 0480-tools-1.js |
| prHint | 33214 | 11 | — | 0480-tools-1.js |
| prRedo | 33225 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33226 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33227 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33231 | 2 | — | 0480-tools-1.js |
| prIsIT | 33233 | 1 | — | 0480-tools-1.js |
| prSub | 33234 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33235 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33236 | 76 | — | 0480-tools-1.js |
| prAskIT | 33312 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33338 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33350 | 18 | — | 0480-tools-1.js |
| prHintIT | 33369 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33397 | 32 | — | 0480-tools-1.js |
| itGoName | 33545 | 6 | — | 0490-tools-2.js |
| itGo | 33551 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33556 | 23 | — | 0490-tools-2.js |
| openITIndex | 33579 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33593 | 13 | — | 0490-tools-2.js |
| prPrint | 33606 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33616 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33726 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33810 | 1 | — | 0490-tools-2.js |
| cardOf | 33819 | 1 | — | 0490-tools-2.js |
| levelName | 33820 | 1 | — | 0490-tools-2.js |
| openLearn | 33821 | 30 | — | 0490-tools-2.js |
| cardGraph | 33852 | 34 | — | 0490-tools-2.js |
| cardExample | 33890 | 18 | — | 0490-tools-2.js |
| cardSection | 33908 | 1 | — | 0490-tools-2.js |
| symLearned | 33925 | 1 | — | 0490-tools-2.js |
| symDictInto | 33926 | 26 | — | 0490-tools-2.js |
| symExample | 33956 | 7 | — | 0490-tools-2.js |
| symSlider | 33964 | 25 | — | 0490-tools-2.js |
| openSymCard | 33990 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34017 | 33 | — | 0490-tools-2.js |
| openCard | 34051 | 34 | — | 0490-tools-2.js |
| autoArgs | 34086 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34096 | 27 | — | 0490-tools-2.js |
| keyWhere | 34127 | 8 | — | 0490-tools-2.js |
| howShown | 34135 | 1 | — | 0490-tools-2.js |
| howGo | 34136 | 1 | — | 0490-tools-2.js |
| howRow | 34137 | 9 | — | 0490-tools-2.js |
| cardForLine | 34147 | 24 | — | 0490-tools-2.js |
| cardKeys | 34172 | 1 | — | 0490-tools-2.js |
| cardHow | 34177 | 7 | — | 0490-tools-2.js |
| lsE | 34185 | 1 | — | 0490-tools-2.js |
| lsS | 34186 | 1 | — | 0490-tools-2.js |
| ownText | 34188 | 1 | — | 0490-tools-2.js |
| lessonFill | 34199 | 10 | — | 0490-tools-2.js |
| prHow | 34211 | 1 | — | 0490-tools-2.js |
| unitSheet | 34214 | 10 | — | 0490-tools-2.js |
| newestLine | 34227 | 1 | — | 0490-tools-2.js |
| openToolId | 34228 | 1 | — | 0490-tools-2.js |
| open3dTry | 34229 | 7 | — | 0490-tools-2.js |
| needLine | 34236 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34237 | 36 | — | 0490-tools-2.js |
| openAppCard | 34273 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34292 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34297 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34305 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34317 | 8 | — | 0500-lists.js |
| openLists | 34325 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34335 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34402 | 2 | — | 0510-result-actions.js |
| copyActs | 34404 | 1 | — | 0510-result-actions.js |
| valueSheet | 34405 | 6 | — | 0510-result-actions.js |
| resultSheet | 34419 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34432 | 7 | — | 0510-result-actions.js |
| keepResult | 34446 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34620 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34828 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34868 | 1 | — | 0520-settings.js |
| updateChips | 34869 | 14 | — | 0520-settings.js |
| fitBar | 34889 | 8 | — | 0520-settings.js |
| fitEntry | 34911 | 12 | — | 0520-settings.js |
| fieldInSight | 34924 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34934 | 10 | — | 0520-settings.js |
| precisionOther | 34945 | 6 | — | 0520-settings.js |
| precisionSheet | 34951 | 8 | — | 0520-settings.js |
| cycle | 34959 | 7 | — | 0520-settings.js |
| quickNow | 34973 | 1 | — | 0520-settings.js |
| quickSheet | 34974 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 34996 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35018 | 5 | — | 0530-about.js |
| shareApp | 35024 | 6 | — | 0530-about.js |
| sendFeedback | 35032 | 9 | — | 0530-about.js |
| openAbout | 35041 | 51 | — | 0530-about.js |
| loadLicenses | 35093 | 10 | — | 0530-about.js |
| openLicenses | 35103 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35133 | 1 | — | 0540-pro.js |
| proPrompt | 35139 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35176 | 5 | — | 0540-pro.js |
| openTerms | 35184 | 1 | — | 0540-pro.js |
| cautionLine | 35190 | 4 | — | 0540-pro.js |
| joinSentences | 35195 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35200 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35212 | 1 | — | 0540-pro.js |
| PRO_LINE | 35214 | 24 | — | 0540-pro.js |
| PRO_INFO | 35239 | 32 | — | 0540-pro.js |
| proFeatures | 35275 | 7 | — | 0540-pro.js |
| proIco | 35305 | 6 | — | 0540-pro.js |
| freeFeatures | 35312 | 6 | — | 0540-pro.js |
| openPro | 35318 | 7 | — | 0540-pro.js |
| proStrip | 35329 | 18 | — | 0540-pro.js |
| fillPro | 35347 | 78 | — | 0540-pro.js |
| buyPro | 35425 | 4 | — | 0540-pro.js |
| restorePro | 35429 | 5 | — | 0540-pro.js |
| proChanged | 35435 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35451 | 30 | — | 0550-export.js |
| plainNumber | 35486 | 4 | — | 0550-export.js |
| clearHistImport | 35498 | 4 | histImport | 0550-export.js |
| importHistory | 35502 | 6 | histImport | 0550-export.js |
| csvContext | 35523 | 6 | — | 0550-export.js |
| readContext | 35529 | 13 | — | 0550-export.js |
| mapSnapshot | 35542 | 1 | — | 0550-export.js |
| fitFormOk | 35547 | 1 | — | 0550-export.js |
| histArith | 35548 | 1 | — | 0550-export.js |
| histValueOk | 35549 | 1 | — | 0550-export.js |
| saysExact | 35552 | 1 | — | 0550-export.js |
| keptValueOk | 35553 | 1 | — | 0550-export.js |
| histDec | 35561 | 1 | — | 0550-export.js |
| histKindCell | 35569 | 1 | — | 0550-export.js |
| histValueCell | 35577 | 1 | — | 0550-export.js |
| histSolFits | 35580 | 9 | — | 0550-export.js |
| histValueFits | 35592 | 21 | — | 0550-export.js |
| histToolFromFile | 35617 | 15 | — | 0550-export.js |
| exprForm | 35636 | 1 | — | 0550-export.js |
| histKeyExpr | 35637 | 1 | — | 0550-export.js |
| histFromComma | 35639 | 7 | — | 0550-export.js |
| histFromFile | 35650 | 6 | — | 0550-export.js |
| histExprFromFile | 35659 | 4 | — | 0550-export.js |
| histMinute | 35665 | 1 | — | 0550-export.js |
| histFileSame | 35678 | 23 | — | 0550-export.js |
| histAnswerKey | 35704 | 6 | — | 0550-export.js |
| histSameLine | 35713 | 2 | — | 0550-export.js |
| renumberRead | 35719 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35734 | 6 | — | 0550-export.js |
| parseHistoryFile | 35741 | 94 | — | 0550-export.js |
| histCsvKey | 35860 | 1 | — | 0550-export.js |
| readHistoryFile | 35869 | 85 | histPinned | 0550-export.js |
| historyFileText | 35958 | 1 | — | 0550-export.js |
| exportHistory | 35961 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35992 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35997 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36005 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36015 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36021 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36030 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36048 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36078 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36101 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36108 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36143 | 7 | — | 0570-back-pause.js |
| resetKeys | 36154 | 5 | — | 0570-back-pause.js |
| resetSheet | 36159 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36184 | 12 | — | 0570-back-pause.js |
| undoReady | 36198 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36202 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36204 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36207 | 7 | — | 0570-back-pause.js |
| resetAll | 36214 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36244 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36253 | 23 | — | 0570-back-pause.js |
| defsOf | 36276 | 1 | — | 0570-back-pause.js |
| namesGone | 36278 | 10 | — | 0570-back-pause.js |
| putBackLater | 36291 | 7 | — | 0570-back-pause.js |
| lostSheet | 36300 | 10 | — | 0570-back-pause.js |
| resetUndo | 36310 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36371 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36380 | 4 | — | 0570-back-pause.js |
| plainObj | 36384 | 1 | — | 0570-back-pause.js |
| keptInner | 36386 | 1 | — | 0570-back-pause.js |
| nameOk | 36388 | 1 | — | 0570-back-pause.js |
| textOk | 36389 | 1 | — | 0570-back-pause.js |
| defVarOk | 36390 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36391 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36394 | 2 | — | 0570-back-pause.js |
| backupValue | 36397 | 57 | — | 0570-back-pause.js |
| backupCheck | 36457 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36506 | 4 | — | 0570-back-pause.js |
| utf8Size | 36531 | 10 | — | 0570-back-pause.js |
| megabytes | 36541 | 1 | — | 0570-back-pause.js |
| groupedInt | 36542 | 1 | — | 0570-back-pause.js |
| backupOver | 36544 | 35 | — | 0570-back-pause.js |
| backupData | 36580 | 24 | — | 0570-back-pause.js |
| backupExport | 36604 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36641 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36655 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36673 | 13 | — | 0570-back-pause.js |
| backupArrived | 36687 | 7 | — | 0570-back-pause.js |
| backupSheet | 36695 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36725 | 1 | — | 0570-back-pause.js |
| defineEach | 36727 | 13 | — | 0570-back-pause.js |
| backupApply | 36740 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36791 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36792 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36825 | 3 | — | 0580-boot.js |
| activeSkin | 36828 | 1 | — | 0580-boot.js |
| skinFace | 36830 | 6 | — | 0580-boot.js |
| openSettingAt | 36837 | 8 | — | 0580-boot.js |
| openThemes | 36846 | 5 | — | 0580-boot.js |
| closeSkinTip | 36856 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36857 | 21 | skinTip | 0580-boot.js |
| tellBars | 36881 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36891 | 7 | — | 0580-boot.js |
| addKeyHint | 36899 | 4 | — | 0580-boot.js |
| syncKeyHints | 36903 | 6 | — | 0580-boot.js |
| fitKeyHints | 36911 | 13 | — | 0580-boot.js |
| applyTheme | 36925 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36956 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36980 | 20 | — | 0580-boot.js |
| chooseLanguage | 37003 | 5 | — | 0580-boot.js |
| langAutoLabel | 37009 | 5 | — | 0580-boot.js |
| langAutoNote | 37014 | 1 | — | 0580-boot.js |
| setLanguage | 37015 | 25 | — | 0580-boot.js |
| boot | 37064 | 29 | — | 0580-boot.js |
| startupMark | 37098 | 8 | — | 0580-boot.js |
| startEngine | 37106 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
