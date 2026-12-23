# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,583、ページの関数の一番上の関数 1,611、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22702 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30558 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29592 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24089 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5008 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22446 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25525 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27468 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13327 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34074 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16256 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24741 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21532 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32319 | 193 | tools | 0480-tools-1.js |
| openWhole | 8730 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18850 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31296 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20525 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19616 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16479 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21324 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29192 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11068 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32072 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17042 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25865 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16001 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4487 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15754 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14029 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11229 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1716 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2708 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27702 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1583 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10460 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1723 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2213 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2449 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26035 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7859 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2673 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26163 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29465 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1720 | 47 | 2 | keepLine, releaseKept |
| histSel | 1698 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1725 | 7 | 2 | liveCell, liveCellOff |
| page | 2007 | 7 | 2 | setPage, settingsChanged |
| sugData | 12149 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1700 | 5 | 2 | memAdd, memOp |
| backupTip | 36211 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1698 | 4 | 2 | closeNews, showNews |
| fromBand | 1726 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4977 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4977 | 3 | 2 | commit, commitWork |
| skinTip | 36276 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1698 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1725 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1796 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1724 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4977 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11606 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12149 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34895 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 35 | 1 | applyNumFmt |
| engineReady | 3270 | 11 | 1 | startEngine |
| ansNos | 1600 | 9 | 1 | setAnsNos |
| PRO | 1149 | 6 | 1 | proChanged |
| keysFolded | 2257 | 6 | 1 | foldKeys |
| dualKeys | 2213 | 5 | 1 | applyDualKeys |
| histTouching | 1739 | 4 | 1 | histTouchEnd |
| rpnKeys | 2166 | 4 | 1 | buildKeypad |
| digitsSeen | 26906 | 4 | 1 | digitsMark |
| histReveal | 1729 | 3 | 1 | revealHistLine |
| pinch | 1856 | 3 | 1 | bindPinch |
| engineName | 34408 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1724 | 2 | 1 | showPreview |
| progEl | 2385 | 2 | 1 | progBand |
| previewTimer | 3270 | 2 | 1 | exprChanged |
| busyTimer | 4977 | 2 | 1 | commitWork |
| flashTimer | 5290 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 776 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 754 | 1 | — | 0040-settings.js |
| clampText | 755 | 1 | — | 0040-settings.js |
| textFactor | 756 | 1 | — | 0040-settings.js |
| textScale | 757 | 1 | — | 0040-settings.js |
| histScale | 758 | 1 | — | 0040-settings.js |
| wrapMode | 766 | 1 | — | 0040-settings.js |
| wrapChars | 767 | 1 | — | 0040-settings.js |
| applyWrap | 768 | 5 | — | 0040-settings.js |
| applyTextSize | 777 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 793 | 5 | refitT | 0040-settings.js |
| setTextFactor | 800 | 8 | — | 0040-settings.js |
| saveSettings | 858 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 878 | 4 | — | 0050-number-format.js |
| localeFormat | 885 | 11 | — | 0050-number-format.js |
| groupLike | 903 | 14 | — | 0050-number-format.js |
| applyNumFmt | 918 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 950 | 14 | — | 0050-number-format.js |
| isDigit | 964 | 1 | — | 0050-number-format.js |
| ungroupDots | 970 | 5 | — | 0050-number-format.js |
| toInternal | 975 | 10 | — | 0050-number-format.js |
| basedPoint | 986 | 1 | — | 0050-number-format.js |
| toDisplay | 988 | 9 | — | 0050-number-format.js |
| mathSource | 1014 | 13 | — | 0050-number-format.js |
| commaMath | 1028 | 17 | — | 0050-number-format.js |
| decSign | 1046 | 1 | — | 0050-number-format.js |
| digitSpaces | 1058 | 23 | — | 0050-number-format.js |
| groupedRun | 1084 | 11 | — | 0050-number-format.js |
| barsProblem | 1098 | 5 | — | 0050-number-format.js |
| formatProblem | 1104 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1150 | 8 | — | 0060-pro.js |
| proOffered | 1158 | 1 | — | 0060-pro.js |
| hasPro | 1159 | 1 | — | 0060-pro.js |
| proGate | 1230 | 6 | — | 0060-pro.js |
| maxPrecision | 1236 | 1 | — | 0060-pro.js |
| try3dLeft | 1246 | 4 | — | 0060-pro.js |
| can3d | 1250 | 1 | — | 0060-pro.js |
| may3d | 1252 | 1 | — | 0060-pro.js |
| open3dOk | 1254 | 6 | — | 0060-pro.js |
| startTry3d | 1260 | 6 | — | 0060-pro.js |
| endTry3d | 1267 | 7 | — | 0060-pro.js |
| showTry3d | 1274 | 1 | — | 0060-pro.js |
| trycadLeft | 1279 | 1 | — | 0060-pro.js |
| trycadMark | 1283 | 1 | — | 0060-pro.js |
| trycadWasOn | 1284 | 1 | — | 0060-pro.js |
| cadOk | 1285 | 12 | — | 0060-pro.js |
| endTrycad | 1297 | 6 | — | 0060-pro.js |
| left3d | 1305 | 6 | — | 0060-pro.js |
| reviewApi | 1335 | 4 | — | 0060-pro.js |
| reviewRec | 1339 | 1 | — | 0060-pro.js |
| installTime | 1347 | 6 | — | 0060-pro.js |
| reviewWhy | 1354 | 22 | — | 0060-pro.js |
| reviewMoment | 1377 | 6 | — | 0060-pro.js |
| askReview | 1383 | 6 | — | 0060-pro.js |
| reviewNote | 1389 | 1 | — | 0060-pro.js |
| noteUse | 1395 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1400 | 9 | — | 0060-pro.js |
| reviewDone | 1410 | 7 | — | 0060-pro.js |
| decimalsOnly | 1424 | 1 | — | 0060-pro.js |
| optsFor | 1425 | 4 | — | 0060-pro.js |
| addNotes | 1432 | 4 | — | 0060-pro.js |
| exactBeside | 1439 | 4 | — | 0060-pro.js |
| plainerForms | 1443 | 17 | — | 0060-pro.js |
| engineOpts | 1460 | 7 | — | 0060-pro.js |
| timeLimit | 1490 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1508 | 14 | — | 0070-history.js |
| histLineCheck | 1548 | 16 | — | 0070-history.js |
| validAnsNo | 1564 | 1 | — | 0070-history.js |
| histNoOf | 1582 | 1 | — | 0070-history.js |
| numberLines | 1585 | 6 | histNo | 0070-history.js |
| ansSkip | 1599 | 1 | — | 0070-history.js |
| setAnsNos | 1608 | 4 | ansNos | 0070-history.js |
| ansOf | 1614 | 13 | — | 0070-history.js |
| ansFollowHistory | 1629 | 12 | — | 0070-history.js |
| ansNowIndex | 1642 | 6 | — | 0070-history.js |
| ansNowAt | 1649 | 6 | — | 0070-history.js |
| toAsk | 1670 | 1 | — | 0070-history.js |
| askUses | 1671 | 16 | — | 0070-history.js |
| saveHistoryNow | 1688 | 1 | — | 0070-history.js |
| trimHistory | 1691 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1750 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1756 | 1 | — | 0080-elements-1.js |
| histUser | 1757 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1758 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1784 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1799 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1810 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1832 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1838 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1857 | 1 | — | 0080-elements-1.js |
| pinchApply | 1860 | 9 | — | 0080-elements-1.js |
| freezeLong | 1873 | 9 | — | 0080-elements-1.js |
| thawLong | 1882 | 1 | — | 0080-elements-1.js |
| bindPinch | 1883 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1993 | 1 | — | 0080-elements-1.js |
| makeKey | 2032 | 44 | — | 0080-elements-1.js |
| bindPress | 2079 | 26 | — | 0080-elements-1.js |
| openVarPop | 2108 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2122 | 1 | — | 0080-elements-1.js |
| symPage | 2126 | 23 | — | 0080-elements-1.js |
| symFields | 2150 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2167 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2215 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2238 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2239 | 12 | — | 0080-elements-1.js |
| foldKeys | 2258 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2274 | 35 | — | 0080-elements-1.js |
| setPage | 2309 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2322 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2335 | 9 | — | 0080-elements-1.js |
| progOn | 2355 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2356 | 4 | — | 0080-elements-1.js |
| progType | 2361 | 7 | — | 0080-elements-1.js |
| progInt | 2369 | 5 | — | 0080-elements-1.js |
| progParts | 2374 | 11 | — | 0080-elements-1.js |
| progBand | 2386 | 10 | progEl | 0080-elements-1.js |
| progSave | 2396 | 1 | — | 0080-elements-1.js |
| rpnClean | 2412 | 10 | — | 0080-elements-1.js |
| rpnItem | 2423 | 8 | — | 0080-elements-1.js |
| rpnLine | 2432 | 1 | — | 0080-elements-1.js |
| rpnFill | 2434 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2441 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2448 | 1 | — | 0080-elements-1.js |
| rpnSave | 2450 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2451 | 1 | — | 0080-elements-1.js |
| rpnKey | 2455 | 7 | — | 0080-elements-1.js |
| rpnArg | 2465 | 14 | — | 0080-elements-1.js |
| rpnWork | 2482 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2492 | 1 | — | 0080-elements-1.js |
| rpnTake | 2493 | 15 | — | 0080-elements-1.js |
| rpnOp | 2508 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2533 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2544 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2555 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2561 | 7 | — | 0080-elements-1.js |
| rpnShown | 2572 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2585 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2616 | 6 | — | 0080-elements-1.js |
| progRefresh | 2623 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2628 | 37 | — | 0080-elements-1.js |
| offerUndo | 2674 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2679 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2697 | 8 | — | 0080-elements-1.js |
| tgt | 2709 | 1 | — | 0080-elements-1.js |
| targetChanged | 2710 | 1 | — | 0080-elements-1.js |
| boxSelected | 2712 | 1 | — | 0080-elements-1.js |
| insert | 2713 | 32 | — | 0080-elements-1.js |
| naturalKey | 2750 | 17 | — | 0080-elements-1.js |
| naturalMove | 2769 | 11 | — | 0080-elements-1.js |
| mlOn | 2787 | 1 | — | 0080-elements-1.js |
| mlSetup | 2798 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2827 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2829 | 1 | — | 0080-elements-1.js |
| mlFromField | 2832 | 12 | — | 0080-elements-1.js |
| mlChanged | 2845 | 12 | — | 0080-elements-1.js |
| mlWords | 2858 | 5 | — | 0080-elements-1.js |
| mlTeX | 2868 | 15 | — | 0080-elements-1.js |
| mlInsert | 2884 | 11 | — | 0080-elements-1.js |
| mlAction | 2896 | 9 | — | 0080-elements-1.js |
| action | 2905 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2995 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3113 | 14 | — | 0080-elements-1.js |
| autosize | 3127 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3149 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3156 | 15 | — | 0080-elements-1.js |
| revealX | 3171 | 15 | — | 0080-elements-1.js |
| focusExpr | 3186 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3204 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3237 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3253 | 7 | — | 0090-elements-2.js |
| normalizeField | 3260 | 7 | — | 0090-elements-2.js |
| noteField | 3277 | 9 | — | 0090-elements-2.js |
| stepField | 3286 | 13 | — | 0090-elements-2.js |
| syncTyping | 3301 | 1 | — | 0090-elements-2.js |
| exprChanged | 3302 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3323 | 1 | — | 0090-elements-2.js |
| asRead | 3324 | 1 | — | 0090-elements-2.js |
| treeProblem | 3326 | 16 | — | 0090-elements-2.js |
| isOpen | 3343 | 1 | — | 0090-elements-2.js |
| updateMathView | 3347 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3377 | 8 | — | 0090-elements-2.js |
| mathMarks | 3388 | 9 | — | 0090-elements-2.js |
| naturalSource | 3400 | 8 | — | 0090-elements-2.js |
| revealAt | 3408 | 10 | — | 0090-elements-2.js |
| revealIn | 3419 | 5 | — | 0090-elements-2.js |
| inputNotes | 3456 | 74 | — | 0090-elements-2.js |
| withNotes | 3532 | 10 | — | 0090-elements-2.js |
| previewFor | 3544 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3569 | 9 | — | 0090-elements-2.js |
| previewRefs | 3581 | 9 | — | 0090-elements-2.js |
| runPreview | 3590 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3627 | 16 | — | 0090-elements-2.js |
| shownText | 3644 | 6 | — | 0090-elements-2.js |
| displayResult | 3650 | 6 | — | 0090-elements-2.js |
| copyResultText | 3658 | 5 | — | 0090-elements-2.js |
| latexOf | 3666 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3700 | 20 | — | 0090-elements-2.js |
| ungroupText | 3722 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3728 | 4 | — | 0090-elements-2.js |
| resultText | 3732 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3743 | 40 | — | 0090-elements-2.js |
| supText | 3796 | 1 | — | 0090-elements-2.js |
| topApprox | 3798 | 13 | — | 0090-elements-2.js |
| resultLines | 3812 | 7 | — | 0090-elements-2.js |
| hasUnits | 3820 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3826 | 7 | — | 0090-elements-2.js |
| numberNodes | 3836 | 41 | — | 0090-elements-2.js |
| plainInto | 3878 | 14 | — | 0090-elements-2.js |
| groupText | 3898 | 14 | — | 0090-elements-2.js |
| mathWords | 3916 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3980 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4011 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4048 | 7 | — | 0090-elements-2.js |
| showResult | 4055 | 20 | — | 0090-elements-2.js |
| showReply | 4075 | 1 | — | 0090-elements-2.js |
| fitLines | 4078 | 27 | — | 0090-elements-2.js |
| isMathWord | 4108 | 1 | — | 0090-elements-2.js |
| mathResult | 4111 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4251 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4252 | 6 | — | 0090-elements-2.js |
| localMessage | 4258 | 13 | — | 0090-elements-2.js |
| sayable | 4279 | 1 | — | 0090-elements-2.js |
| POLE | 4280 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4281 | 1 | — | 0090-elements-2.js |
| typedCall | 4283 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4287 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4298 | 1 | — | 0100-giac-1.js |
| casKind | 4302 | 4 | — | 0100-giac-1.js |
| lateReply | 4306 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4308 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4319 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4320 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4330 | 7 | — | 0100-giac-1.js |
| casHint | 4338 | 13 | — | 0100-giac-1.js |
| casLoad | 4354 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4358 | 9 | — | 0100-giac-1.js |
| casFailText | 4369 | 1 | — | 0100-giac-1.js |
| casPlain | 4376 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4377 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4382 | 6 | — | 0100-giac-1.js |
| casChecks | 4391 | 1 | — | 0100-giac-1.js |
| casSame | 4392 | 1 | — | 0100-giac-1.js |
| casClose | 4392 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4393 | 1 | — | 0100-giac-1.js |
| casCheck | 4393 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4400 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4430 | 21 | — | 0100-giac-1.js |
| casAngled | 4456 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4462 | 12 | — | 0100-giac-1.js |
| casSigned | 4477 | 9 | — | 0100-giac-1.js |
| casTry | 4487 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4633 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4656 | 64 | — | 0100-giac-1.js |
| whyNone | 4721 | 6 | — | 0100-giac-1.js |
| topArgs | 4728 | 10 | — | 0100-giac-1.js |
| orderNote | 4740 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4743 | 1 | — | 0100-giac-1.js |
| engineForm | 4744 | 1 | — | 0100-giac-1.js |
| exactAgain | 4755 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4766 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4804 | 15 | — | 0100-giac-1.js |
| quantityName | 4819 | 1 | — | 0100-giac-1.js |
| dimText | 4821 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4833 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4838 | 25 | — | 0100-giac-1.js |
| showPreview | 4871 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4883 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4884 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4885 | 36 | — | 0100-giac-1.js |
| inchHint | 4924 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4935 | 1 | — | 0100-giac-1.js |
| symbolNote | 4938 | 20 | — | 0100-giac-1.js |
| inchNote | 4958 | 11 | — | 0100-giac-1.js |
| cutMessage | 4970 | 6 | — | 0100-giac-1.js |
| commit | 4989 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5005 | 3 | — | 0100-giac-1.js |
| commitWork | 5008 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5284 | 1 | — | 0100-giac-1.js |
| keptStale | 5285 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5287 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5291 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5298 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5344 | 19 | — | 0100-giac-1.js |
| releaseKept | 5365 | 31 | kept | 0100-giac-1.js |
| keptCut | 5402 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5453 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5477 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5487 | 16 | — | 0100-giac-1.js |
| definitionMade | 5503 | 24 | — | 0100-giac-1.js |
| setInput | 5527 | 11 | — | 0100-giac-1.js |
| hasAns | 5544 | 1 | — | 0110-giac-2.js |
| ansResolved | 5545 | 14 | — | 0110-giac-2.js |
| ansAgain | 5564 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5588 | 7 | — | 0110-giac-2.js |
| announce | 5620 | 7 | — | 0110-giac-2.js |
| formBoxes | 5653 | 1 | — | 0110-giac-2.js |
| cfRow | 5655 | 1 | — | 0110-giac-2.js |
| cfCol | 5656 | 1 | — | 0110-giac-2.js |
| cfOp | 5657 | 1 | — | 0110-giac-2.js |
| cfBig | 5658 | 1 | — | 0110-giac-2.js |
| cfT | 5659 | 1 | — | 0110-giac-2.js |
| cfLbl | 5660 | 1 | — | 0110-giac-2.js |
| textWidth | 5760 | 1 | — | 0110-giac-2.js |
| cfTeX | 5762 | 1 | — | 0110-giac-2.js |
| renderTeX | 5763 | 4 | — | 0110-giac-2.js |
| scanBox | 5771 | 11 | — | 0110-giac-2.js |
| boxText | 5783 | 5 | — | 0110-giac-2.js |
| isName | 5788 | 1 | — | 0110-giac-2.js |
| asUnknown | 5791 | 5 | — | 0110-giac-2.js |
| formUnknown | 5799 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5801 | 9 | — | 0110-giac-2.js |
| formVar | 5811 | 5 | — | 0110-giac-2.js |
| formValue | 5816 | 10 | — | 0110-giac-2.js |
| eqNames | 5827 | 4 | — | 0110-giac-2.js |
| countEq | 5831 | 1 | — | 0110-giac-2.js |
| formProblems | 5833 | 36 | — | 0110-giac-2.js |
| formMissing | 5870 | 9 | — | 0110-giac-2.js |
| openForm | 5880 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6003 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6065 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6089 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6139 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6143 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6178 | 7 | — | 0110-giac-2.js |
| showCellPos | 6185 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6190 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6218 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6228 | 1 | — | 0110-giac-2.js |
| buildEquations | 6229 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6263 | 2 | — | 0110-giac-2.js |
| removeEquation | 6265 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6276 | 6 | — | 0110-giac-2.js |
| eqSide | 6283 | 5 | — | 0110-giac-2.js |
| solveExpr | 6288 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6302 | 4 | — | 0110-giac-2.js |
| closeForm | 6306 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6318 | 4 | — | 0110-giac-2.js |
| focusBox | 6325 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6334 | 11 | — | 0110-giac-2.js |
| formEnter | 6348 | 17 | — | 0110-giac-2.js |
| formChanged | 6365 | 68 | — | 0110-giac-2.js |
| revealResult | 6437 | 14 | — | 0110-giac-2.js |
| formInsert | 6452 | 17 | — | 0110-giac-2.js |
| formCalculate | 6469 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6502 | 8 | — | 0110-giac-2.js |
| formRestore | 6510 | 8 | — | 0110-giac-2.js |
| formRemember | 6519 | 19 | — | 0110-giac-2.js |
| keepDraft | 6541 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6546 | 5 | — | 0110-giac-2.js |
| formStep | 6552 | 14 | — | 0110-giac-2.js |
| formClear | 6566 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6577 | 23 | — | 0110-giac-2.js |
| matrixCells | 6601 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6611 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6624 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6641 | 11 | — | 0110-giac-2.js |
| pasteValue | 6654 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6662 | 10 | — | 0110-giac-2.js |
| pastedValues | 6673 | 12 | — | 0110-giac-2.js |
| pasteText | 6687 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6693 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6760 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6769 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6798 | 27 | — | 0110-giac-2.js |
| parseBlock | 6825 | 17 | — | 0110-giac-2.js |
| formPaste | 6842 | 42 | — | 0110-giac-2.js |
| splitTop | 6886 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6897 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6940 | 9 | — | 0110-giac-2.js |
| hasX | 6955 | 1 | — | 0110-giac-2.js |
| r6 | 6956 | 1 | — | 0110-giac-2.js |
| eqVars | 6957 | 4 | — | 0110-giac-2.js |
| formGraphable | 6961 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6981 | 12 | — | 0110-giac-2.js |
| around | 6993 | 1 | — | 0110-giac-2.js |
| pairText | 6994 | 1 | — | 0110-giac-2.js |
| formGraph | 6995 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7079 | 11 | — | 0120-giac-3.js |
| plotSystem | 7091 | 15 | — | 0120-giac-3.js |
| matrixRows | 7117 | 15 | — | 0120-giac-3.js |
| graphRoute | 7132 | 32 | — | 0120-giac-3.js |
| graphOf | 7164 | 23 | — | 0120-giac-3.js |
| graphLabel | 7188 | 2 | — | 0120-giac-3.js |
| plottable | 7195 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7204 | 1 | — | 0120-giac-3.js |
| beforeClose | 7206 | 4 | — | 0120-giac-3.js |
| selectBox | 7212 | 17 | — | 0120-giac-3.js |
| firstPart | 7231 | 1 | — | 0120-giac-3.js |
| referenceParts | 7245 | 1 | — | 0120-giac-3.js |
| referenceText | 7246 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7247 | 1 | — | 0120-giac-3.js |
| lineRefs | 7249 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7250 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7277 | 20 | — | 0120-giac-3.js |
| putAns | 7300 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7311 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7313 | 1 | — | 0120-giac-3.js |
| rowValue | 7344 | 8 | — | 0120-giac-3.js |
| insertText | 7355 | 1 | — | 0120-giac-3.js |
| wrapValue | 7356 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7359 | 7 | — | 0120-giac-3.js |
| roundHowText | 7367 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7373 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7379 | 1 | — | 0120-giac-3.js |
| sureZeros | 7384 | 5 | — | 0120-giac-3.js |
| farFrom | 7390 | 8 | — | 0120-giac-3.js |
| halfUlp | 7399 | 1 | — | 0120-giac-3.js |
| keptValue | 7407 | 7 | — | 0120-giac-3.js |
| applyUnc | 7416 | 1 | — | 0120-giac-3.js |
| settlePM | 7421 | 1 | — | 0120-giac-3.js |
| settleUnc | 7426 | 22 | — | 0120-giac-3.js |
| pmRight | 7465 | 1 | — | 0120-giac-3.js |
| lossKind | 7466 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7481 | 1 | — | 0120-giac-3.js |
| lossFound | 7484 | 18 | — | 0120-giac-3.js |
| settleLoss | 7504 | 34 | — | 0120-giac-3.js |
| lossPreview | 7540 | 6 | — | 0120-giac-3.js |
| decParts | 7548 | 1 | — | 0120-giac-3.js |
| sigDigits | 7550 | 1 | — | 0120-giac-3.js |
| roundSig | 7552 | 1 | — | 0120-giac-3.js |
| decAgree | 7554 | 1 | — | 0120-giac-3.js |
| curPrecision | 7556 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7560 | 1 | — | 0120-giac-3.js |
| ansBack | 7576 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7594 | 1 | — | 0120-giac-3.js |
| bigGet | 7600 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7603 | 1 | — | 0120-giac-3.js |
| bigTried | 7604 | 1 | — | 0120-giac-3.js |
| hpGet | 7605 | 1 | — | 0120-giac-3.js |
| selUnc | 7609 | 5 | — | 0120-giac-3.js |
| lineUsable | 7615 | 1 | — | 0120-giac-3.js |
| refApprox | 7617 | 6 | — | 0120-giac-3.js |
| refineRefs | 7627 | 36 | — | 0120-giac-3.js |
| askExact | 7669 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7677 | 10 | — | 0120-giac-3.js |
| knowSure | 7689 | 26 | — | 0120-giac-3.js |
| sureRefs | 7716 | 1 | — | 0120-giac-3.js |
| lineAgain | 7722 | 1 | — | 0120-giac-3.js |
| ungrouped | 7723 | 1 | — | 0120-giac-3.js |
| bigExact | 7724 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7765 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7777 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7783 | 4 | — | 0120-giac-3.js |
| insertResult | 7788 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7826 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7835 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7837 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7843 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7844 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7852 | 1 | — | 0120-giac-3.js |
| renderHistory | 7860 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7899 | 4 | — | 0120-giac-3.js |
| drawOlder | 7903 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7918 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7922 | 12 | — | 0120-giac-3.js |
| historyItem | 7935 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7998 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8024 | 16 | — | 0120-giac-3.js |
| oneItems | 8046 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8047 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8048 | 11 | — | 0120-giac-3.js |
| oneLines | 8059 | 14 | — | 0120-giac-3.js |
| edgeFade | 8075 | 6 | — | 0120-giac-3.js |
| fadeSel | 8085 | 1 | — | 0120-giac-3.js |
| fadesIn | 8086 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8099 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8108 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8134 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8185 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8186 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8194 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8228 | 93 | — | 0120-giac-3.js |
| functionOfX | 8324 | 8 | — | 0120-giac-3.js |
| outerParens | 8333 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8352 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8411 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8421 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8431 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8444 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8448 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8460 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8462 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8475 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8478 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8498 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8504 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8505 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8512 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8542 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8543 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8547 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8565 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8683 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8730 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8916 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8978 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9010 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9031 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10145 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10159 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10162 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10168 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10169 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10186 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10190 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10191 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10203 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10213 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10275 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10315 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10444 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10486 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10493 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10494 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10506 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10507 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10508 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10509 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10515 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10541 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10549 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10615 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10657 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10666 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10675 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10684 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10694 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10708 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10724 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10729 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10741 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10742 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10744 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10747 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10753 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10765 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10766 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10768 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10775 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10793 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10804 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10809 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10823 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10838 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10852 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10853 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10902 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10904 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10947 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10965 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10973 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10994 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10995 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11007 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11020 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11054 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11068 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11221 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11230 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11248 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11257 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11278 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11284 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11305 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11311 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11321 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11336 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11368 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11373 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11412 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11441 | 17 | — | 0150-a-line-of-the.js |
| panel | 11460 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11505 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11578 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11586 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11607 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11612 | 14 | — | 0160-examples.js |
| runStarter | 11626 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11636 | 1 | — | 0160-examples.js |
| useExample | 11778 | 5 | — | 0160-examples.js |
| openExamples | 11783 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11817 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11852 | 7 | — | 0170-catalogs.js |
| catName | 11896 | 1 | — | 0170-catalogs.js |
| openCatalog | 12015 | 73 | — | 0170-catalogs.js |
| catalogRow | 12088 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12122 | 11 | — | 0170-catalogs.js |
| useItem | 12133 | 5 | — | 0170-catalogs.js |
| unitText | 12175 | 5 | — | 0170-catalogs.js |
| loadSugData | 12180 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12187 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12215 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12231 | 15 | — | 0170-catalogs.js |
| unitsIn | 12248 | 14 | — | 0170-catalogs.js |
| unitNote | 12262 | 1 | — | 0170-catalogs.js |
| conversionChips | 12297 | 13 | — | 0170-catalogs.js |
| nameChips | 12312 | 40 | — | 0170-catalogs.js |
| unitCategory | 12353 | 4 | — | 0170-catalogs.js |
| showSuggest | 12357 | 11 | — | 0170-catalogs.js |
| applySuggest | 12369 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12390 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12432 | 62 | — | 0170-catalogs.js |
| argContext | 12499 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12517 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12553 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12581 | 1 | — | 0180-plot.js |
| topParts | 12583 | 12 | — | 0180-plot.js |
| topEquals | 12596 | 9 | — | 0180-plot.js |
| lineItems | 12608 | 28 | — | 0180-plot.js |
| equal2dKey | 12640 | 1 | — | 0180-plot.js |
| equal2dFor | 12641 | 9 | — | 0180-plot.js |
| plotItems | 12650 | 7 | — | 0180-plot.js |
| itemDefines | 12660 | 1 | — | 0180-plot.js |
| boxKind | 12675 | 1 | — | 0180-plot.js |
| tRange | 12677 | 1 | — | 0180-plot.js |
| sampleCurve | 12679 | 27 | — | 0180-plot.js |
| marchCells | 12708 | 48 | — | 0180-plot.js |
| gridAxis | 12756 | 1 | — | 0180-plot.js |
| computeImplicit | 12758 | 50 | — | 0180-plot.js |
| implicitWindow | 12809 | 8 | — | 0180-plot.js |
| shownExpr | 12820 | 1 | — | 0180-plot.js |
| setItems | 12821 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12861 | 1 | — | 0190-sliders.js |
| sliderLetters | 12863 | 10 | — | 0190-sliders.js |
| withSliders | 12874 | 7 | — | 0190-sliders.js |
| sliderOf | 12884 | 9 | — | 0190-sliders.js |
| sliderSet | 12893 | 5 | — | 0190-sliders.js |
| sliderValues | 12898 | 5 | — | 0190-sliders.js |
| sliderShown | 12903 | 1 | — | 0190-sliders.js |
| sliderBox | 12906 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13034 | 22 | — | 0190-sliders.js |
| sliderGif | 13058 | 39 | — | 0190-sliders.js |
| frameWithBand | 13098 | 12 | — | 0190-sliders.js |
| closedCurve | 13112 | 6 | — | 0190-sliders.js |
| selfCrossings | 13124 | 35 | — | 0190-sliders.js |
| crossesItself | 13159 | 38 | — | 0190-sliders.js |
| overlapShare | 13200 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13236 | 1 | — | 0190-sliders.js |
| curveValue | 13237 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13253 | 23 | — | 0190-sliders.js |
| computeCurves | 13276 | 12 | — | 0190-sliders.js |
| curvesBox | 13289 | 8 | — | 0190-sliders.js |
| drawCurves | 13297 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13317 | 10 | — | 0190-sliders.js |
| openPlot | 13327 | 207 | — | 0190-sliders.js |
| openPlotWith | 13542 | 30 | — | 0190-sliders.js |
| askEngine | 13577 | 4 | — | 0190-sliders.js |
| askNumber | 13586 | 4 | — | 0190-sliders.js |
| askText | 13592 | 1 | — | 0190-sliders.js |
| withoutC | 13596 | 8 | — | 0190-sliders.js |
| applyPending | 13605 | 45 | — | 0190-sliders.js |
| compute | 13650 | 98 | — | 0190-sliders.js |
| autoView | 13748 | 50 | — | 0190-sliders.js |
| ctlRoom | 13799 | 4 | — | 0190-sliders.js |
| withoutRoom | 13804 | 5 | — | 0190-sliders.js |
| gifRoom | 13810 | 5 | — | 0190-sliders.js |
| niceStep | 13815 | 6 | — | 0190-sliders.js |
| engineNum | 13822 | 3 | — | 0190-sliders.js |
| fmt | 13826 | 7 | — | 0190-sliders.js |
| gridValues | 13835 | 8 | — | 0190-sliders.js |
| viewOk | 13844 | 4 | — | 0190-sliders.js |
| draw | 13848 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13959 | 27 | — | 0190-sliders.js |
| shortValue | 13988 | 10 | — | 0190-sliders.js |
| zoom | 13998 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14029 | 134 | — | 0190-sliders.js |
| showPoint | 14163 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14189 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14237 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14238 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14243 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14259 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14263 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14264 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14279 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14308 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14318 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14339 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14398 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14402 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14413 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14424 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14434 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14460 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14476 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14497 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14511 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14530 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14550 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14563 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14592 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14597 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14618 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14620 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14640 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14663 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14669 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14676 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14695 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14726 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14738 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14751 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14753 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14758 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14764 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14765 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14767 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14768 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14775 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14786 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14814 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14882 | 62 | — | 0230-area.js |
| syncAreaBox | 14945 | 8 | — | 0230-area.js |
| setAreaOpen | 14955 | 11 | — | 0230-area.js |
| revToggled | 14968 | 11 | — | 0230-area.js |
| revFailed | 14987 | 6 | — | 0230-area.js |
| revLit | 14993 | 1 | — | 0230-area.js |
| revTo3d | 14994 | 25 | — | 0230-area.js |
| revHint | 15021 | 13 | — | 0230-area.js |
| revReady | 15036 | 7 | — | 0230-area.js |
| buildShapes | 15047 | 27 | — | 0230-area.js |
| buildShapes2d | 15074 | 1 | — | 0230-area.js |
| drawShape2d | 15077 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15089 | 23 | — | 0230-area.js |
| areaG | 15112 | 1 | — | 0230-area.js |
| areaTyped | 15116 | 1 | — | 0230-area.js |
| areaPairChanged | 15117 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15189 | 16 | — | 0230-area.js |
| findCrossings | 15209 | 35 | — | 0230-area.js |
| crossingsOver | 15247 | 12 | — | 0230-area.js |
| niceNumber | 15261 | 14 | — | 0230-area.js |
| short | 15275 | 1 | — | 0230-area.js |
| numberPart | 15277 | 4 | — | 0230-area.js |
| splitRoots | 15282 | 8 | — | 0230-area.js |
| computeArea | 15293 | 11 | — | 0230-area.js |
| areaNotDrawn | 15305 | 10 | — | 0230-area.js |
| areaKey | 15316 | 4 | — | 0230-area.js |
| showAreaMode | 15320 | 7 | — | 0230-area.js |
| setAreaMode | 15327 | 11 | — | 0230-area.js |
| revealArea | 15339 | 9 | — | 0230-area.js |
| computeAreaOnly | 15349 | 75 | — | 0230-area.js |
| seriesY | 15426 | 11 | — | 0230-area.js |
| drawArea | 15437 | 88 | — | 0230-area.js |
| fmtK | 15526 | 5 | — | 0230-area.js |
| revState | 15532 | 4 | — | 0230-area.js |
| revUndoable | 15536 | 12 | — | 0230-area.js |
| revRestore | 15548 | 7 | — | 0230-area.js |
| revOpen | 15556 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15575 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15576 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15578 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15583 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15595 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15598 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15613 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15647 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15654 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15662 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15683 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15693 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15697 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15752 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15754 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15892 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15919 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16001 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16145 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16177 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16190 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16206 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16207 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16209 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16221 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16234 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16241 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16245 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16256 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16462 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16479 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16644 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16662 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16665 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16689 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16709 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16716 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16741 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16754 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16820 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16933 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16968 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16981 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17011 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17033 | 1 | — | 0260-volume.js |
| shapeTo3d | 17035 | 7 | — | 0260-volume.js |
| buildVolume3d | 17042 | 143 | — | 0260-volume.js |
| volumeAuto | 17187 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17199 | 6 | — | 0260-volume.js |
| drawSphere | 17207 | 26 | — | 0260-volume.js |
| clearVolume | 17234 | 8 | — | 0260-volume.js |
| setVolumeShade | 17244 | 15 | — | 0260-volume.js |
| solidNow | 17267 | 7 | — | 0260-volume.js |
| showSolidValues | 17274 | 17 | — | 0260-volume.js |
| solidRefresh | 17292 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17297 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17304 | 30 | — | 0260-volume.js |
| volumeSetup | 17335 | 10 | — | 0260-volume.js |
| realRegion | 17355 | 10 | — | 0260-volume.js |
| findRealRegion | 17365 | 58 | — | 0260-volume.js |
| signChanges | 17424 | 9 | — | 0260-volume.js |
| polar | 17433 | 1 | — | 0260-volume.js |
| regionExpr | 17436 | 6 | — | 0260-volume.js |
| regionNumeric | 17444 | 10 | — | 0260-volume.js |
| regionDigits | 17455 | 1 | — | 0260-volume.js |
| regionExact | 17461 | 1 | — | 0260-volume.js |
| regionIntegral | 17464 | 9 | — | 0260-volume.js |
| aboutValue | 17474 | 1 | — | 0260-volume.js |
| computeVolume | 17477 | 32 | — | 0260-volume.js |
| encOffer | 17512 | 9 | — | 0260-volume.js |
| computeSurface | 17523 | 64 | — | 0260-volume.js |
| encD | 17610 | 1 | — | 0260-volume.js |
| encGrid | 17612 | 5 | — | 0260-volume.js |
| encParts | 17618 | 22 | — | 0260-volume.js |
| encEdge | 17642 | 14 | — | 0260-volume.js |
| nearSimples | 17657 | 12 | — | 0260-volume.js |
| nearSimple | 17669 | 1 | — | 0260-volume.js |
| shiftSq | 17671 | 1 | — | 0260-volume.js |
| encValues | 17673 | 1 | — | 0260-volume.js |
| encRound | 17675 | 39 | — | 0260-volume.js |
| encRect | 17716 | 33 | — | 0260-volume.js |
| encSum | 17751 | 28 | — | 0260-volume.js |
| encNumeric | 17781 | 6 | — | 0260-volume.js |
| encText | 17788 | 12 | — | 0260-volume.js |
| encExpr | 17802 | 13 | — | 0260-volume.js |
| encIntegral | 17817 | 20 | — | 0260-volume.js |
| encRegion | 17840 | 34 | — | 0260-volume.js |
| computeEnclosed | 17875 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17965 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17966 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17979 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17991 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18012 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18014 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18114 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18187 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18204 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18204 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18206 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18213 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18228 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18236 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18242 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18276 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18286 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18298 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18382 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18388 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18397 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18469 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18471 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18480 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18505 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18536 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18602 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18622 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18635 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18646 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18647 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18653 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18703 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18704 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18710 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18734 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18743 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18774 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18781 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18784 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18791 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18809 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18813 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18837 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18844 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18849 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18850 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19034 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19047 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19097 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19105 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19121 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19155 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19173 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19174 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19181 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19187 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19199 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19204 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19219 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19238 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19259 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19309 | 10 | — | 0290-3d-plot-1.js |
| labText | 19320 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19323 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19324 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19335 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19350 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19355 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19374 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19389 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19418 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19420 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19422 | 1 | — | 0290-3d-plot-1.js |
| digits | 19424 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19434 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19438 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19445 | 29 | — | 0290-3d-plot-1.js |
| digText | 19475 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19484 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19486 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19488 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19492 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19504 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19584 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19593 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19609 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19616 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19789 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19816 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19845 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19866 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19878 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19891 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19904 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19962 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19965 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19994 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20072 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20103 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20144 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20189 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20196 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20202 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20211 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20216 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20222 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20223 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20224 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20228 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20229 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20230 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20238 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20290 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20314 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20371 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20401 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20432 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20456 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20463 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20518 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20525 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20736 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20755 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20798 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20801 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20802 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20804 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20808 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20814 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20929 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20978 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20998 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21133 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21146 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21203 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21324 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21489 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21532 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21732 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21753 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21755 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21766 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21785 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21816 | 1 | — | 0310-3d-plot-3.js |
| pp | 21818 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21821 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21828 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21838 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21845 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21883 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21923 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21931 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21938 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21968 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21970 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21977 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21994 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22008 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22083 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22198 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22268 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22297 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22350 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22375 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22434 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22446 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22698 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22702 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23485 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23498 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23519 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23550 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23770 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23771 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23773 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23782 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23783 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23785 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23789 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23795 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23807 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23820 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23853 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23867 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23887 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23910 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23934 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23955 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23970 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23990 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24016 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24026 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24050 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24063 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24089 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24626 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24632 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24634 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24653 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24711 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24715 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24721 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24729 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24741 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24945 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24948 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24951 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24952 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24953 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24979 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24986 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24998 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25007 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25027 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25050 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25056 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25060 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25079 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25117 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25161 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25195 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25197 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25198 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25204 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25206 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25218 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25231 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25243 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25254 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25273 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25286 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25308 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25315 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25327 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25332 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25377 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25405 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25420 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25457 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25525 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25745 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25770 | 14 | — | 0380-user-definitions.js |
| noteNames | 25785 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25801 | 27 | — | 0380-user-definitions.js |
| renameDef | 25832 | 9 | — | 0380-user-definitions.js |
| defsNow | 25842 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25848 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25864 | 1 | — | 0380-user-definitions.js |
| openDefs | 25865 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26009 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26017 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26036 | 9 | — | 0390-exchange-rates.js |
| openRates | 26045 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26079 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26089 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26090 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26099 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26110 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26120 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26164 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26185 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26197 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26210 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26223 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26224 | 28 | — | 0400-history-search-selection.js |
| selKey | 26257 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26258 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26282 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26307 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26315 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26344 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26352 | 12 | — | 0400-history-search-selection.js |
| selMore | 26364 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26437 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26442 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26454 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26455 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26471 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26480 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26505 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26530 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26544 | 7 | — | 0410-memory-keys.js |
| showMemory | 26551 | 9 | — | 0410-memory-keys.js |
| memOp | 26566 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26583 | 3 | — | 0410-memory-keys.js |
| memAdd | 26586 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26640 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26645 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26662 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26672 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26678 | 5 | — | 0420-what-is-new.js |
| closeNews | 26685 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26686 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26737 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26760 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26761 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26764 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26775 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26777 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26806 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26816 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26821 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26830 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26880 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26882 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26898 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26907 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26916 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26934 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26956 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26974 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26983 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27000 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27003 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27009 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27018 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27028 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27039 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27063 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27084 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27085 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27099 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27105 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27111 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27126 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27230 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27237 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27265 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27271 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27280 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27287 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27294 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27296 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27302 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27307 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27312 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27313 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27314 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27323 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27328 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27339 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27346 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27370 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27373 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27390 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27421 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27428 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27431 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27434 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27438 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27449 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27468 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27687 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27705 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27707 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27715 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27718 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27727 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27734 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27741 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27769 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27770 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27774 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27786 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27800 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27862 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27895 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27983 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27996 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28029 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28093 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28095 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28133 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28145 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28145 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28164 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28186 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28245 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28255 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28265 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28363 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28437 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28486 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28560 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28600 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28606 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28664 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28671 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28673 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28694 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28697 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28700 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28701 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28747 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28766 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28772 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28778 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28824 | 1 | — | 0450-conversion.js |
| fuelFrom | 28825 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28828 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28847 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28849 | 5 | — | 0460-statistics-1.js |
| statNum | 28855 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28870 | 5 | — | 0460-statistics-1.js |
| statVal | 28879 | 4 | — | 0460-statistics-1.js |
| statPlain | 28891 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28902 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28914 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28926 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28939 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28946 | 4 | — | 0460-statistics-1.js |
| statMedian | 28956 | 1 | — | 0460-statistics-1.js |
| statSum | 28960 | 5 | — | 0460-statistics-1.js |
| statOne | 28966 | 17 | — | 0460-statistics-1.js |
| allSame | 28986 | 1 | — | 0460-statistics-1.js |
| statLine | 28989 | 17 | — | 0460-statistics-1.js |
| statR2 | 29008 | 10 | — | 0460-statistics-1.js |
| statModels | 29019 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29138 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29148 | 14 | — | 0460-statistics-1.js |
| slipKey | 29190 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29192 | 155 | — | 0460-statistics-1.js |
| importDecode | 29362 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29379 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29400 | 7 | — | 0460-statistics-1.js |
| importParse | 29408 | 33 | — | 0460-statistics-1.js |
| importFailText | 29441 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29452 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29467 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29542 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29566 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29572 | 2 | — | 0460-statistics-1.js |
| noteWord | 29576 | 1 | — | 0460-statistics-1.js |
| noteUses | 29578 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29592 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30263 | 9 | — | 0460-statistics-1.js |
| DISTS | 30273 | 7 | — | 0460-statistics-1.js |
| distCheck | 30282 | 7 | — | 0460-statistics-1.js |
| distPdf | 30290 | 14 | — | 0460-statistics-1.js |
| distMoments | 30325 | 7 | — | 0470-statistics-2.js |
| distRange | 30332 | 8 | — | 0470-statistics-2.js |
| distExpr | 30346 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30363 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30406 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30434 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30450 | 8 | — | 0470-statistics-2.js |
| tickNum | 30458 | 1 | — | 0470-statistics-2.js |
| binStep | 30462 | 10 | — | 0470-statistics-2.js |
| statPoly | 30473 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30494 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30496 | 1 | — | 0470-statistics-2.js |
| statsNow | 30502 | 1 | — | 0470-statistics-2.js |
| statsWith | 30509 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30521 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30544 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30558 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31296 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31683 | 1 | — | 0480-tools-1.js |
| toolMatches | 31684 | 6 | — | 0480-tools-1.js |
| toolTexts | 31695 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31708 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31717 | 4 | — | 0480-tools-1.js |
| toolMoment | 31726 | 1 | — | 0480-tools-1.js |
| toolCopy | 31727 | 1 | — | 0480-tools-1.js |
| toolKeep | 31728 | 1 | — | 0480-tools-1.js |
| toolMemo | 31730 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31731 | 1 | — | 0480-tools-1.js |
| itApi | 31732 | 8 | — | 0480-tools-1.js |
| loadCAD | 31741 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31747 | 4 | — | 0480-tools-1.js |
| cadApi | 31751 | 12 | — | 0480-tools-1.js |
| openCAD | 31763 | 4 | — | 0480-tools-1.js |
| pickCad | 31769 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31794 | 8 | — | 0480-tools-1.js |
| cadArrived | 31802 | 26 | — | 0480-tools-1.js |
| loadAR | 31829 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31832 | 4 | — | 0480-tools-1.js |
| arApi | 31838 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31845 | 3 | — | 0480-tools-1.js |
| loadTech | 31851 | 4 | — | 0480-tools-1.js |
| jsonOf | 31855 | 1 | — | 0480-tools-1.js |
| techApi | 31856 | 23 | — | 0480-tools-1.js |
| openTech | 31879 | 3 | — | 0480-tools-1.js |
| addToolLine | 31884 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31898 | 1 | — | 0480-tools-1.js |
| itKindOf | 31903 | 15 | — | 0480-tools-1.js |
| itWork | 31918 | 4 | — | 0480-tools-1.js |
| itPreview | 31923 | 8 | — | 0480-tools-1.js |
| itCommit | 31932 | 8 | — | 0480-tools-1.js |
| updateItBand | 31943 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31959 | 3 | — | 0480-tools-1.js |
| useTool | 31962 | 11 | — | 0480-tools-1.js |
| toolRow | 31973 | 5 | — | 0480-tools-1.js |
| openTools | 31978 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32044 | 2 | — | 0480-tools-1.js |
| PV | 32047 | 23 | — | 0480-tools-1.js |
| PHYS | 32072 | 144 | — | 0480-tools-1.js |
| sigDigits | 32217 | 8 | — | 0480-tools-1.js |
| sigRound | 32227 | 13 | — | 0480-tools-1.js |
| unitShow | 32241 | 1 | — | 0480-tools-1.js |
| supNum | 32242 | 1 | — | 0480-tools-1.js |
| unitDim | 32245 | 8 | — | 0480-tools-1.js |
| physValue | 32255 | 15 | — | 0480-tools-1.js |
| physParse | 32271 | 6 | — | 0480-tools-1.js |
| physSolve | 32278 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32319 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32520 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32521 | 1 | — | 0480-tools-1.js |
| prRng | 32524 | 5 | — | 0480-tools-1.js |
| prGcd | 32529 | 1 | — | 0480-tools-1.js |
| prQ | 32530 | 1 | — | 0480-tools-1.js |
| prQtext | 32531 | 1 | — | 0480-tools-1.js |
| prPoly | 32534 | 9 | — | 0480-tools-1.js |
| prMake | 32544 | 75 | — | 0480-tools-1.js |
| prSteps | 32620 | 1 | — | 0480-tools-1.js |
| prAsk | 32621 | 6 | — | 0480-tools-1.js |
| prAnswer | 32628 | 8 | — | 0480-tools-1.js |
| prParts | 32637 | 7 | — | 0480-tools-1.js |
| prJudge | 32645 | 23 | — | 0480-tools-1.js |
| prHint | 32669 | 11 | — | 0480-tools-1.js |
| prRedo | 32680 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32681 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32682 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32686 | 2 | — | 0480-tools-1.js |
| prIsIT | 32688 | 1 | — | 0480-tools-1.js |
| prSub | 32689 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32690 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32691 | 76 | — | 0480-tools-1.js |
| prAskIT | 32767 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32793 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32805 | 18 | — | 0480-tools-1.js |
| prHintIT | 32824 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32852 | 32 | — | 0480-tools-1.js |
| itGoName | 33000 | 6 | — | 0490-tools-2.js |
| itGo | 33006 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33011 | 23 | — | 0490-tools-2.js |
| openITIndex | 33034 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33048 | 13 | — | 0490-tools-2.js |
| prPrint | 33061 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33071 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33181 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33265 | 1 | — | 0490-tools-2.js |
| cardOf | 33274 | 1 | — | 0490-tools-2.js |
| levelName | 33275 | 1 | — | 0490-tools-2.js |
| openLearn | 33276 | 30 | — | 0490-tools-2.js |
| cardGraph | 33307 | 34 | — | 0490-tools-2.js |
| cardExample | 33345 | 18 | — | 0490-tools-2.js |
| cardSection | 33363 | 1 | — | 0490-tools-2.js |
| symLearned | 33380 | 1 | — | 0490-tools-2.js |
| symDictInto | 33381 | 26 | — | 0490-tools-2.js |
| symExample | 33411 | 7 | — | 0490-tools-2.js |
| symSlider | 33419 | 25 | — | 0490-tools-2.js |
| openSymCard | 33445 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33472 | 33 | — | 0490-tools-2.js |
| openCard | 33506 | 34 | — | 0490-tools-2.js |
| autoArgs | 33541 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33551 | 27 | — | 0490-tools-2.js |
| keyWhere | 33582 | 8 | — | 0490-tools-2.js |
| howShown | 33590 | 1 | — | 0490-tools-2.js |
| howGo | 33591 | 1 | — | 0490-tools-2.js |
| howRow | 33592 | 9 | — | 0490-tools-2.js |
| cardForLine | 33602 | 24 | — | 0490-tools-2.js |
| cardKeys | 33627 | 1 | — | 0490-tools-2.js |
| cardHow | 33632 | 7 | — | 0490-tools-2.js |
| lsE | 33640 | 1 | — | 0490-tools-2.js |
| lsS | 33641 | 1 | — | 0490-tools-2.js |
| ownText | 33643 | 1 | — | 0490-tools-2.js |
| lessonFill | 33654 | 10 | — | 0490-tools-2.js |
| prHow | 33666 | 1 | — | 0490-tools-2.js |
| unitSheet | 33669 | 10 | — | 0490-tools-2.js |
| newestLine | 33682 | 1 | — | 0490-tools-2.js |
| openToolId | 33683 | 1 | — | 0490-tools-2.js |
| open3dTry | 33684 | 7 | — | 0490-tools-2.js |
| needLine | 33691 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33692 | 36 | — | 0490-tools-2.js |
| openAppCard | 33728 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33747 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33752 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33760 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33772 | 8 | — | 0500-lists.js |
| openLists | 33780 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33790 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33857 | 2 | — | 0510-result-actions.js |
| copyActs | 33859 | 1 | — | 0510-result-actions.js |
| valueSheet | 33860 | 6 | — | 0510-result-actions.js |
| resultSheet | 33874 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33887 | 7 | — | 0510-result-actions.js |
| keepResult | 33901 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34074 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34279 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34316 | 11 | — | 0520-settings.js |
| fitBar | 34333 | 8 | — | 0520-settings.js |
| fitEntry | 34351 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34367 | 10 | — | 0520-settings.js |
| precisionSheet | 34378 | 14 | — | 0520-settings.js |
| cycle | 34392 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34418 | 5 | — | 0530-about.js |
| shareApp | 34424 | 6 | — | 0530-about.js |
| sendFeedback | 34432 | 9 | — | 0530-about.js |
| openAbout | 34441 | 51 | — | 0530-about.js |
| loadLicenses | 34493 | 10 | — | 0530-about.js |
| openLicenses | 34503 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34533 | 1 | — | 0540-pro.js |
| proPrompt | 34539 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34576 | 5 | — | 0540-pro.js |
| openTerms | 34584 | 1 | — | 0540-pro.js |
| cautionLine | 34590 | 4 | — | 0540-pro.js |
| joinSentences | 34595 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34600 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34612 | 1 | — | 0540-pro.js |
| PRO_LINE | 34614 | 24 | — | 0540-pro.js |
| PRO_INFO | 34639 | 32 | — | 0540-pro.js |
| proFeatures | 34675 | 7 | — | 0540-pro.js |
| proIco | 34705 | 6 | — | 0540-pro.js |
| freeFeatures | 34712 | 6 | — | 0540-pro.js |
| openPro | 34718 | 7 | — | 0540-pro.js |
| proStrip | 34729 | 18 | — | 0540-pro.js |
| fillPro | 34747 | 78 | — | 0540-pro.js |
| buyPro | 34825 | 4 | — | 0540-pro.js |
| restorePro | 34829 | 5 | — | 0540-pro.js |
| proChanged | 34835 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34851 | 30 | — | 0550-export.js |
| plainNumber | 34886 | 4 | — | 0550-export.js |
| clearHistImport | 34898 | 4 | histImport | 0550-export.js |
| importHistory | 34902 | 6 | histImport | 0550-export.js |
| csvContext | 34923 | 6 | — | 0550-export.js |
| readContext | 34929 | 13 | — | 0550-export.js |
| mapSnapshot | 34942 | 1 | — | 0550-export.js |
| fitFormOk | 34947 | 1 | — | 0550-export.js |
| histArith | 34953 | 28 | — | 0550-export.js |
| histValueOk | 34981 | 1 | — | 0550-export.js |
| histDec | 34989 | 1 | — | 0550-export.js |
| histKindCell | 34997 | 1 | — | 0550-export.js |
| histValueCell | 35004 | 1 | — | 0550-export.js |
| histSolFits | 35007 | 9 | — | 0550-export.js |
| histValueFits | 35019 | 21 | — | 0550-export.js |
| histToolFromFile | 35044 | 15 | — | 0550-export.js |
| withZeros | 35061 | 1 | — | 0550-export.js |
| histKeyExpr | 35062 | 1 | — | 0550-export.js |
| histFromComma | 35064 | 7 | — | 0550-export.js |
| histFromFile | 35075 | 6 | — | 0550-export.js |
| histExprFromFile | 35084 | 4 | — | 0550-export.js |
| histMinute | 35090 | 1 | — | 0550-export.js |
| histFileSame | 35103 | 23 | — | 0550-export.js |
| histAnswerKey | 35129 | 6 | — | 0550-export.js |
| histSameLine | 35138 | 2 | — | 0550-export.js |
| renumberRead | 35144 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35159 | 6 | — | 0550-export.js |
| parseHistoryFile | 35166 | 91 | — | 0550-export.js |
| histCsvKey | 35282 | 1 | — | 0550-export.js |
| readHistoryFile | 35291 | 85 | histPinned | 0550-export.js |
| historyFileText | 35380 | 1 | — | 0550-export.js |
| exportHistory | 35383 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35414 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35419 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35427 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35437 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35443 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35452 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35470 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35500 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35523 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35530 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35565 | 7 | — | 0570-back-pause.js |
| resetKeys | 35576 | 5 | — | 0570-back-pause.js |
| resetSheet | 35581 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35606 | 12 | — | 0570-back-pause.js |
| undoReady | 35620 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35624 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35626 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35629 | 7 | — | 0570-back-pause.js |
| resetAll | 35636 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35666 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35675 | 23 | — | 0570-back-pause.js |
| defsOf | 35698 | 1 | — | 0570-back-pause.js |
| namesGone | 35700 | 10 | — | 0570-back-pause.js |
| putBackLater | 35713 | 7 | — | 0570-back-pause.js |
| lostSheet | 35722 | 10 | — | 0570-back-pause.js |
| resetUndo | 35732 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35793 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35802 | 4 | — | 0570-back-pause.js |
| plainObj | 35806 | 1 | — | 0570-back-pause.js |
| keptInner | 35808 | 1 | — | 0570-back-pause.js |
| nameOk | 35810 | 1 | — | 0570-back-pause.js |
| textOk | 35811 | 1 | — | 0570-back-pause.js |
| defVarOk | 35812 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35813 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35816 | 2 | — | 0570-back-pause.js |
| backupValue | 35819 | 57 | — | 0570-back-pause.js |
| backupCheck | 35879 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35928 | 4 | — | 0570-back-pause.js |
| utf8Size | 35953 | 10 | — | 0570-back-pause.js |
| megabytes | 35963 | 1 | — | 0570-back-pause.js |
| groupedInt | 35964 | 1 | — | 0570-back-pause.js |
| backupOver | 35966 | 35 | — | 0570-back-pause.js |
| backupData | 36002 | 24 | — | 0570-back-pause.js |
| backupExport | 36026 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36063 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36077 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36095 | 13 | — | 0570-back-pause.js |
| backupArrived | 36109 | 7 | — | 0570-back-pause.js |
| backupSheet | 36117 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36147 | 1 | — | 0570-back-pause.js |
| defineEach | 36149 | 12 | — | 0570-back-pause.js |
| backupApply | 36161 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36212 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36213 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36246 | 3 | — | 0580-boot.js |
| activeSkin | 36249 | 1 | — | 0580-boot.js |
| skinFace | 36251 | 6 | — | 0580-boot.js |
| openSettingAt | 36258 | 8 | — | 0580-boot.js |
| openThemes | 36267 | 5 | — | 0580-boot.js |
| closeSkinTip | 36277 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36278 | 21 | skinTip | 0580-boot.js |
| tellBars | 36302 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36312 | 7 | — | 0580-boot.js |
| addKeyHint | 36320 | 4 | — | 0580-boot.js |
| syncKeyHints | 36324 | 6 | — | 0580-boot.js |
| fitKeyHints | 36332 | 13 | — | 0580-boot.js |
| applyTheme | 36346 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36377 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36401 | 20 | — | 0580-boot.js |
| chooseLanguage | 36424 | 5 | — | 0580-boot.js |
| langAutoLabel | 36430 | 5 | — | 0580-boot.js |
| langAutoNote | 36435 | 1 | — | 0580-boot.js |
| setLanguage | 36436 | 25 | — | 0580-boot.js |
| boot | 36485 | 28 | — | 0580-boot.js |
| startupMark | 36518 | 8 | — | 0580-boot.js |
| startEngine | 36526 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
