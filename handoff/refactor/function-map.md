# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,572、ページの関数の一番上の関数 1,613、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22719 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30575 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29609 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24106 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5014 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22463 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25542 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27485 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13344 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34091 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16273 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24758 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21549 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32336 | 193 | tools | 0480-tools-1.js |
| openWhole | 8743 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18867 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31313 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20542 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19633 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16496 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21341 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29209 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11085 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32089 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17059 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25882 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16018 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4493 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15771 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14046 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11246 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1716 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2708 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27719 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1583 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10473 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1723 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2213 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2449 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26052 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7872 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2673 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26180 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29482 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1720 | 47 | 2 | keepLine, releaseKept |
| histSel | 1698 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1725 | 7 | 2 | liveCell, liveCellOff |
| page | 2007 | 7 | 2 | setPage, settingsChanged |
| sugData | 12166 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1700 | 5 | 2 | memAdd, memOp |
| backupTip | 36200 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1698 | 4 | 2 | closeNews, showNews |
| fromBand | 1726 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4983 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4983 | 3 | 2 | commit, commitWork |
| skinTip | 36265 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1698 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1725 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1796 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1724 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4983 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11623 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12166 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34912 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26923 | 4 | 1 | digitsMark |
| histReveal | 1729 | 3 | 1 | revealHistLine |
| pinch | 1856 | 3 | 1 | bindPinch |
| engineName | 34425 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1724 | 2 | 1 | showPreview |
| progEl | 2385 | 2 | 1 | progBand |
| previewTimer | 3270 | 2 | 1 | exprChanged |
| busyTimer | 4983 | 2 | 1 | commitWork |
| flashTimer | 5296 | 2 | 1 | flashRecorded |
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
| fitLines | 4078 | 33 | — | 0090-elements-2.js |
| isMathWord | 4114 | 1 | — | 0090-elements-2.js |
| mathResult | 4117 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4257 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4258 | 6 | — | 0090-elements-2.js |
| localMessage | 4264 | 13 | — | 0090-elements-2.js |
| sayable | 4285 | 1 | — | 0090-elements-2.js |
| POLE | 4286 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4287 | 1 | — | 0090-elements-2.js |
| typedCall | 4289 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4293 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4304 | 1 | — | 0100-giac-1.js |
| casKind | 4308 | 4 | — | 0100-giac-1.js |
| lateReply | 4312 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4314 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4325 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4326 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4336 | 7 | — | 0100-giac-1.js |
| casHint | 4344 | 13 | — | 0100-giac-1.js |
| casLoad | 4360 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4364 | 9 | — | 0100-giac-1.js |
| casFailText | 4375 | 1 | — | 0100-giac-1.js |
| casPlain | 4382 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4383 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4388 | 6 | — | 0100-giac-1.js |
| casChecks | 4397 | 1 | — | 0100-giac-1.js |
| casSame | 4398 | 1 | — | 0100-giac-1.js |
| casClose | 4398 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4399 | 1 | — | 0100-giac-1.js |
| casCheck | 4399 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4406 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4436 | 21 | — | 0100-giac-1.js |
| casAngled | 4462 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4468 | 12 | — | 0100-giac-1.js |
| casSigned | 4483 | 9 | — | 0100-giac-1.js |
| casTry | 4493 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4639 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4662 | 64 | — | 0100-giac-1.js |
| whyNone | 4727 | 6 | — | 0100-giac-1.js |
| topArgs | 4734 | 10 | — | 0100-giac-1.js |
| orderNote | 4746 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4749 | 1 | — | 0100-giac-1.js |
| engineForm | 4750 | 1 | — | 0100-giac-1.js |
| exactAgain | 4761 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4772 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4810 | 15 | — | 0100-giac-1.js |
| quantityName | 4825 | 1 | — | 0100-giac-1.js |
| dimText | 4827 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4839 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4844 | 25 | — | 0100-giac-1.js |
| showPreview | 4877 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4889 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4890 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4891 | 36 | — | 0100-giac-1.js |
| inchHint | 4930 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4941 | 1 | — | 0100-giac-1.js |
| symbolNote | 4944 | 20 | — | 0100-giac-1.js |
| inchNote | 4964 | 11 | — | 0100-giac-1.js |
| cutMessage | 4976 | 6 | — | 0100-giac-1.js |
| commit | 4995 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5011 | 3 | — | 0100-giac-1.js |
| commitWork | 5014 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5290 | 1 | — | 0100-giac-1.js |
| keptStale | 5291 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5293 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5297 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5304 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5350 | 19 | — | 0100-giac-1.js |
| releaseKept | 5371 | 31 | kept | 0100-giac-1.js |
| keptCut | 5408 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5459 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5483 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5493 | 16 | — | 0100-giac-1.js |
| definitionMade | 5509 | 24 | — | 0100-giac-1.js |
| setInput | 5533 | 11 | — | 0100-giac-1.js |
| hasAns | 5550 | 1 | — | 0110-giac-2.js |
| ansResolved | 5551 | 14 | — | 0110-giac-2.js |
| ansAgain | 5570 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5594 | 7 | — | 0110-giac-2.js |
| announce | 5626 | 7 | — | 0110-giac-2.js |
| formBoxes | 5659 | 1 | — | 0110-giac-2.js |
| cfRow | 5661 | 1 | — | 0110-giac-2.js |
| cfCol | 5662 | 1 | — | 0110-giac-2.js |
| cfOp | 5663 | 1 | — | 0110-giac-2.js |
| cfBig | 5664 | 1 | — | 0110-giac-2.js |
| cfT | 5665 | 1 | — | 0110-giac-2.js |
| cfLbl | 5666 | 1 | — | 0110-giac-2.js |
| textWidth | 5766 | 1 | — | 0110-giac-2.js |
| cfTeX | 5768 | 1 | — | 0110-giac-2.js |
| renderTeX | 5769 | 4 | — | 0110-giac-2.js |
| scanBox | 5777 | 11 | — | 0110-giac-2.js |
| boxText | 5789 | 5 | — | 0110-giac-2.js |
| isName | 5794 | 1 | — | 0110-giac-2.js |
| asUnknown | 5797 | 5 | — | 0110-giac-2.js |
| formUnknown | 5805 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5807 | 9 | — | 0110-giac-2.js |
| formVar | 5817 | 5 | — | 0110-giac-2.js |
| formValue | 5822 | 10 | — | 0110-giac-2.js |
| eqNames | 5833 | 4 | — | 0110-giac-2.js |
| countEq | 5837 | 1 | — | 0110-giac-2.js |
| formProblems | 5839 | 36 | — | 0110-giac-2.js |
| formMissing | 5876 | 9 | — | 0110-giac-2.js |
| openForm | 5886 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6009 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6071 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6095 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6145 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6149 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6184 | 7 | — | 0110-giac-2.js |
| showCellPos | 6191 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6196 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6224 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6234 | 1 | — | 0110-giac-2.js |
| buildEquations | 6235 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6269 | 2 | — | 0110-giac-2.js |
| removeEquation | 6271 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6282 | 6 | — | 0110-giac-2.js |
| eqSide | 6289 | 5 | — | 0110-giac-2.js |
| solveExpr | 6294 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6308 | 4 | — | 0110-giac-2.js |
| closeForm | 6312 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6324 | 4 | — | 0110-giac-2.js |
| focusBox | 6331 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6340 | 11 | — | 0110-giac-2.js |
| formEnter | 6354 | 17 | — | 0110-giac-2.js |
| formChanged | 6371 | 68 | — | 0110-giac-2.js |
| revealResult | 6443 | 14 | — | 0110-giac-2.js |
| formInsert | 6458 | 17 | — | 0110-giac-2.js |
| formCalculate | 6475 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6508 | 8 | — | 0110-giac-2.js |
| formRestore | 6516 | 8 | — | 0110-giac-2.js |
| formRemember | 6525 | 19 | — | 0110-giac-2.js |
| keepDraft | 6547 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6552 | 5 | — | 0110-giac-2.js |
| formStep | 6558 | 14 | — | 0110-giac-2.js |
| formClear | 6572 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6583 | 23 | — | 0110-giac-2.js |
| matrixCells | 6607 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6617 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6630 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6647 | 11 | — | 0110-giac-2.js |
| pasteValue | 6660 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6668 | 10 | — | 0110-giac-2.js |
| pastedValues | 6679 | 12 | — | 0110-giac-2.js |
| pasteText | 6693 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6699 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6766 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6775 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6804 | 27 | — | 0110-giac-2.js |
| parseBlock | 6831 | 17 | — | 0110-giac-2.js |
| formPaste | 6848 | 42 | — | 0110-giac-2.js |
| splitTop | 6892 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6903 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6946 | 9 | — | 0110-giac-2.js |
| hasX | 6961 | 1 | — | 0110-giac-2.js |
| r6 | 6962 | 1 | — | 0110-giac-2.js |
| eqVars | 6963 | 4 | — | 0110-giac-2.js |
| formGraphable | 6967 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6987 | 12 | — | 0110-giac-2.js |
| around | 6999 | 1 | — | 0110-giac-2.js |
| pairText | 7000 | 1 | — | 0110-giac-2.js |
| formGraph | 7001 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7085 | 11 | — | 0120-giac-3.js |
| plotSystem | 7097 | 15 | — | 0120-giac-3.js |
| matrixRows | 7123 | 15 | — | 0120-giac-3.js |
| graphRoute | 7138 | 39 | — | 0120-giac-3.js |
| graphOf | 7177 | 23 | — | 0120-giac-3.js |
| graphLabel | 7201 | 2 | — | 0120-giac-3.js |
| plottable | 7208 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7217 | 1 | — | 0120-giac-3.js |
| beforeClose | 7219 | 4 | — | 0120-giac-3.js |
| selectBox | 7225 | 17 | — | 0120-giac-3.js |
| firstPart | 7244 | 1 | — | 0120-giac-3.js |
| referenceParts | 7258 | 1 | — | 0120-giac-3.js |
| referenceText | 7259 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7260 | 1 | — | 0120-giac-3.js |
| lineRefs | 7262 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7263 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7290 | 20 | — | 0120-giac-3.js |
| putAns | 7313 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7324 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7326 | 1 | — | 0120-giac-3.js |
| rowValue | 7357 | 8 | — | 0120-giac-3.js |
| insertText | 7368 | 1 | — | 0120-giac-3.js |
| wrapValue | 7369 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7372 | 7 | — | 0120-giac-3.js |
| roundHowText | 7380 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7386 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7392 | 1 | — | 0120-giac-3.js |
| sureZeros | 7397 | 5 | — | 0120-giac-3.js |
| farFrom | 7403 | 8 | — | 0120-giac-3.js |
| halfUlp | 7412 | 1 | — | 0120-giac-3.js |
| keptValue | 7420 | 7 | — | 0120-giac-3.js |
| applyUnc | 7429 | 1 | — | 0120-giac-3.js |
| settlePM | 7434 | 1 | — | 0120-giac-3.js |
| settleUnc | 7439 | 22 | — | 0120-giac-3.js |
| pmRight | 7478 | 1 | — | 0120-giac-3.js |
| lossKind | 7479 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7494 | 1 | — | 0120-giac-3.js |
| lossFound | 7497 | 18 | — | 0120-giac-3.js |
| settleLoss | 7517 | 34 | — | 0120-giac-3.js |
| lossPreview | 7553 | 6 | — | 0120-giac-3.js |
| decParts | 7561 | 1 | — | 0120-giac-3.js |
| sigDigits | 7563 | 1 | — | 0120-giac-3.js |
| roundSig | 7565 | 1 | — | 0120-giac-3.js |
| decAgree | 7567 | 1 | — | 0120-giac-3.js |
| curPrecision | 7569 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7573 | 1 | — | 0120-giac-3.js |
| ansBack | 7589 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7607 | 1 | — | 0120-giac-3.js |
| bigGet | 7613 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7616 | 1 | — | 0120-giac-3.js |
| bigTried | 7617 | 1 | — | 0120-giac-3.js |
| hpGet | 7618 | 1 | — | 0120-giac-3.js |
| selUnc | 7622 | 5 | — | 0120-giac-3.js |
| lineUsable | 7628 | 1 | — | 0120-giac-3.js |
| refApprox | 7630 | 6 | — | 0120-giac-3.js |
| refineRefs | 7640 | 36 | — | 0120-giac-3.js |
| askExact | 7682 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7690 | 10 | — | 0120-giac-3.js |
| knowSure | 7702 | 26 | — | 0120-giac-3.js |
| sureRefs | 7729 | 1 | — | 0120-giac-3.js |
| lineAgain | 7735 | 1 | — | 0120-giac-3.js |
| ungrouped | 7736 | 1 | — | 0120-giac-3.js |
| bigExact | 7737 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7778 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7790 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7796 | 4 | — | 0120-giac-3.js |
| insertResult | 7801 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7839 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7848 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7850 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7856 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7857 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7865 | 1 | — | 0120-giac-3.js |
| renderHistory | 7873 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7912 | 4 | — | 0120-giac-3.js |
| drawOlder | 7916 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7931 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7935 | 12 | — | 0120-giac-3.js |
| historyItem | 7948 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8011 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8037 | 16 | — | 0120-giac-3.js |
| oneItems | 8059 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8060 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8061 | 11 | — | 0120-giac-3.js |
| oneLines | 8072 | 14 | — | 0120-giac-3.js |
| edgeFade | 8088 | 6 | — | 0120-giac-3.js |
| fadeSel | 8098 | 1 | — | 0120-giac-3.js |
| fadesIn | 8099 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8112 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8121 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8147 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8198 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8199 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8207 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8241 | 93 | — | 0120-giac-3.js |
| functionOfX | 8337 | 8 | — | 0120-giac-3.js |
| outerParens | 8346 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8365 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8424 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8434 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8444 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8457 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8461 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8473 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8475 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8488 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8491 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8511 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8517 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8525 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8555 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8556 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8560 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8578 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8696 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8743 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8929 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8991 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9023 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9044 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10158 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10172 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10175 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10181 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10182 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10199 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10203 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10204 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10216 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10226 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10288 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10328 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10457 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10499 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10506 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10507 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10519 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10520 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10521 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10522 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10528 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10554 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10562 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10628 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10670 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10679 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10688 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10697 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10707 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10721 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10737 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10742 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10754 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10755 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10757 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10760 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10766 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10779 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10780 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10782 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10789 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10807 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10818 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10823 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10837 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10852 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10866 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10867 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10916 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10918 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10961 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10979 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10987 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11008 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11009 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11021 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11037 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11071 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11085 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11238 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11247 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11265 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11274 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11295 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11301 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11322 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11328 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11338 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11353 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11385 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11390 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11429 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11458 | 17 | — | 0150-a-line-of-the.js |
| panel | 11477 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11522 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11595 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11603 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11624 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11629 | 14 | — | 0160-examples.js |
| runStarter | 11643 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11653 | 1 | — | 0160-examples.js |
| useExample | 11795 | 5 | — | 0160-examples.js |
| openExamples | 11800 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11834 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11869 | 7 | — | 0170-catalogs.js |
| catName | 11913 | 1 | — | 0170-catalogs.js |
| openCatalog | 12032 | 73 | — | 0170-catalogs.js |
| catalogRow | 12105 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12139 | 11 | — | 0170-catalogs.js |
| useItem | 12150 | 5 | — | 0170-catalogs.js |
| unitText | 12192 | 5 | — | 0170-catalogs.js |
| loadSugData | 12197 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12204 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12232 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12248 | 15 | — | 0170-catalogs.js |
| unitsIn | 12265 | 14 | — | 0170-catalogs.js |
| unitNote | 12279 | 1 | — | 0170-catalogs.js |
| conversionChips | 12314 | 13 | — | 0170-catalogs.js |
| nameChips | 12329 | 40 | — | 0170-catalogs.js |
| unitCategory | 12370 | 4 | — | 0170-catalogs.js |
| showSuggest | 12374 | 11 | — | 0170-catalogs.js |
| applySuggest | 12386 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12407 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12449 | 62 | — | 0170-catalogs.js |
| argContext | 12516 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12534 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12570 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12598 | 1 | — | 0180-plot.js |
| topParts | 12600 | 12 | — | 0180-plot.js |
| topEquals | 12613 | 9 | — | 0180-plot.js |
| lineItems | 12625 | 28 | — | 0180-plot.js |
| equal2dKey | 12657 | 1 | — | 0180-plot.js |
| equal2dFor | 12658 | 9 | — | 0180-plot.js |
| plotItems | 12667 | 7 | — | 0180-plot.js |
| itemDefines | 12677 | 1 | — | 0180-plot.js |
| boxKind | 12692 | 1 | — | 0180-plot.js |
| tRange | 12694 | 1 | — | 0180-plot.js |
| sampleCurve | 12696 | 27 | — | 0180-plot.js |
| marchCells | 12725 | 48 | — | 0180-plot.js |
| gridAxis | 12773 | 1 | — | 0180-plot.js |
| computeImplicit | 12775 | 50 | — | 0180-plot.js |
| implicitWindow | 12826 | 8 | — | 0180-plot.js |
| shownExpr | 12837 | 1 | — | 0180-plot.js |
| setItems | 12838 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12878 | 1 | — | 0190-sliders.js |
| sliderLetters | 12880 | 10 | — | 0190-sliders.js |
| withSliders | 12891 | 7 | — | 0190-sliders.js |
| sliderOf | 12901 | 9 | — | 0190-sliders.js |
| sliderSet | 12910 | 5 | — | 0190-sliders.js |
| sliderValues | 12915 | 5 | — | 0190-sliders.js |
| sliderShown | 12920 | 1 | — | 0190-sliders.js |
| sliderBox | 12923 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13051 | 22 | — | 0190-sliders.js |
| sliderGif | 13075 | 39 | — | 0190-sliders.js |
| frameWithBand | 13115 | 12 | — | 0190-sliders.js |
| closedCurve | 13129 | 6 | — | 0190-sliders.js |
| selfCrossings | 13141 | 35 | — | 0190-sliders.js |
| crossesItself | 13176 | 38 | — | 0190-sliders.js |
| overlapShare | 13217 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13253 | 1 | — | 0190-sliders.js |
| curveValue | 13254 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13270 | 23 | — | 0190-sliders.js |
| computeCurves | 13293 | 12 | — | 0190-sliders.js |
| curvesBox | 13306 | 8 | — | 0190-sliders.js |
| drawCurves | 13314 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13334 | 10 | — | 0190-sliders.js |
| openPlot | 13344 | 207 | — | 0190-sliders.js |
| openPlotWith | 13559 | 30 | — | 0190-sliders.js |
| askEngine | 13594 | 4 | — | 0190-sliders.js |
| askNumber | 13603 | 4 | — | 0190-sliders.js |
| askText | 13609 | 1 | — | 0190-sliders.js |
| withoutC | 13613 | 8 | — | 0190-sliders.js |
| applyPending | 13622 | 45 | — | 0190-sliders.js |
| compute | 13667 | 98 | — | 0190-sliders.js |
| autoView | 13765 | 50 | — | 0190-sliders.js |
| ctlRoom | 13816 | 4 | — | 0190-sliders.js |
| withoutRoom | 13821 | 5 | — | 0190-sliders.js |
| gifRoom | 13827 | 5 | — | 0190-sliders.js |
| niceStep | 13832 | 6 | — | 0190-sliders.js |
| engineNum | 13839 | 3 | — | 0190-sliders.js |
| fmt | 13843 | 7 | — | 0190-sliders.js |
| gridValues | 13852 | 8 | — | 0190-sliders.js |
| viewOk | 13861 | 4 | — | 0190-sliders.js |
| draw | 13865 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13976 | 27 | — | 0190-sliders.js |
| shortValue | 14005 | 10 | — | 0190-sliders.js |
| zoom | 14015 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14046 | 134 | — | 0190-sliders.js |
| showPoint | 14180 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14206 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14254 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14255 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14260 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14276 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14280 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14281 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14296 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14325 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14335 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14356 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14412 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14415 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14419 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14430 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14441 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14451 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14477 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14493 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14514 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14528 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14547 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14565 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14567 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14580 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14609 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14614 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14637 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14657 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14680 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14686 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14693 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14712 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14743 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14755 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14768 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14770 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14775 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14781 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14782 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14784 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14785 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14792 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14803 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14831 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14899 | 62 | — | 0230-area.js |
| syncAreaBox | 14962 | 8 | — | 0230-area.js |
| setAreaOpen | 14972 | 11 | — | 0230-area.js |
| revToggled | 14985 | 11 | — | 0230-area.js |
| revFailed | 15004 | 6 | — | 0230-area.js |
| revLit | 15010 | 1 | — | 0230-area.js |
| revTo3d | 15011 | 25 | — | 0230-area.js |
| revHint | 15038 | 13 | — | 0230-area.js |
| revReady | 15053 | 7 | — | 0230-area.js |
| buildShapes | 15064 | 27 | — | 0230-area.js |
| buildShapes2d | 15091 | 1 | — | 0230-area.js |
| drawShape2d | 15094 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15106 | 23 | — | 0230-area.js |
| areaG | 15129 | 1 | — | 0230-area.js |
| areaTyped | 15133 | 1 | — | 0230-area.js |
| areaPairChanged | 15134 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15206 | 16 | — | 0230-area.js |
| findCrossings | 15226 | 35 | — | 0230-area.js |
| crossingsOver | 15264 | 12 | — | 0230-area.js |
| niceNumber | 15278 | 14 | — | 0230-area.js |
| short | 15292 | 1 | — | 0230-area.js |
| numberPart | 15294 | 4 | — | 0230-area.js |
| splitRoots | 15299 | 8 | — | 0230-area.js |
| computeArea | 15310 | 11 | — | 0230-area.js |
| areaNotDrawn | 15322 | 10 | — | 0230-area.js |
| areaKey | 15333 | 4 | — | 0230-area.js |
| showAreaMode | 15337 | 7 | — | 0230-area.js |
| setAreaMode | 15344 | 11 | — | 0230-area.js |
| revealArea | 15356 | 9 | — | 0230-area.js |
| computeAreaOnly | 15366 | 75 | — | 0230-area.js |
| seriesY | 15443 | 11 | — | 0230-area.js |
| drawArea | 15454 | 88 | — | 0230-area.js |
| fmtK | 15543 | 5 | — | 0230-area.js |
| revState | 15549 | 4 | — | 0230-area.js |
| revUndoable | 15553 | 12 | — | 0230-area.js |
| revRestore | 15565 | 7 | — | 0230-area.js |
| revOpen | 15573 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15592 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15593 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15595 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15600 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15612 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15615 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15630 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15664 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15671 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15679 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15700 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15710 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15714 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15769 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15771 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15909 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15936 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16018 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16162 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16194 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16207 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16223 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16224 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16226 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16238 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16251 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16258 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16262 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16273 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16479 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16496 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16661 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16679 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16682 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16706 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16726 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16733 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16758 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16771 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16837 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16950 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16985 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16998 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17028 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17050 | 1 | — | 0260-volume.js |
| shapeTo3d | 17052 | 7 | — | 0260-volume.js |
| buildVolume3d | 17059 | 143 | — | 0260-volume.js |
| volumeAuto | 17204 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17216 | 6 | — | 0260-volume.js |
| drawSphere | 17224 | 26 | — | 0260-volume.js |
| clearVolume | 17251 | 8 | — | 0260-volume.js |
| setVolumeShade | 17261 | 15 | — | 0260-volume.js |
| solidNow | 17284 | 7 | — | 0260-volume.js |
| showSolidValues | 17291 | 17 | — | 0260-volume.js |
| solidRefresh | 17309 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17314 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17321 | 30 | — | 0260-volume.js |
| volumeSetup | 17352 | 10 | — | 0260-volume.js |
| realRegion | 17372 | 10 | — | 0260-volume.js |
| findRealRegion | 17382 | 58 | — | 0260-volume.js |
| signChanges | 17441 | 9 | — | 0260-volume.js |
| polar | 17450 | 1 | — | 0260-volume.js |
| regionExpr | 17453 | 6 | — | 0260-volume.js |
| regionNumeric | 17461 | 10 | — | 0260-volume.js |
| regionDigits | 17472 | 1 | — | 0260-volume.js |
| regionExact | 17478 | 1 | — | 0260-volume.js |
| regionIntegral | 17481 | 9 | — | 0260-volume.js |
| aboutValue | 17491 | 1 | — | 0260-volume.js |
| computeVolume | 17494 | 32 | — | 0260-volume.js |
| encOffer | 17529 | 9 | — | 0260-volume.js |
| computeSurface | 17540 | 64 | — | 0260-volume.js |
| encD | 17627 | 1 | — | 0260-volume.js |
| encGrid | 17629 | 5 | — | 0260-volume.js |
| encParts | 17635 | 22 | — | 0260-volume.js |
| encEdge | 17659 | 14 | — | 0260-volume.js |
| nearSimples | 17674 | 12 | — | 0260-volume.js |
| nearSimple | 17686 | 1 | — | 0260-volume.js |
| shiftSq | 17688 | 1 | — | 0260-volume.js |
| encValues | 17690 | 1 | — | 0260-volume.js |
| encRound | 17692 | 39 | — | 0260-volume.js |
| encRect | 17733 | 33 | — | 0260-volume.js |
| encSum | 17768 | 28 | — | 0260-volume.js |
| encNumeric | 17798 | 6 | — | 0260-volume.js |
| encText | 17805 | 12 | — | 0260-volume.js |
| encExpr | 17819 | 13 | — | 0260-volume.js |
| encIntegral | 17834 | 20 | — | 0260-volume.js |
| encRegion | 17857 | 34 | — | 0260-volume.js |
| computeEnclosed | 17892 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17982 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17983 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17996 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18008 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18029 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18031 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18131 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18204 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18221 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18221 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18223 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18230 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18245 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18253 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18259 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18293 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18303 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18315 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18399 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18405 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18414 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18486 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18488 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18497 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18522 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18553 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18619 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18639 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18652 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18663 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18664 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18670 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18720 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18721 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18727 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18751 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18760 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18791 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18798 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18801 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18808 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18826 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18830 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18854 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18861 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18866 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18867 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19051 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19064 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19114 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19122 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19138 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19172 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19190 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19191 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19198 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19204 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19216 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19221 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19236 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19255 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19276 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19326 | 10 | — | 0290-3d-plot-1.js |
| labText | 19337 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19340 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19341 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19352 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19367 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19372 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19391 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19406 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19435 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19437 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19439 | 1 | — | 0290-3d-plot-1.js |
| digits | 19441 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19451 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19455 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19462 | 29 | — | 0290-3d-plot-1.js |
| digText | 19492 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19501 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19503 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19505 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19509 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19521 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19601 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19610 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19626 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19633 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19806 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19833 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19862 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19883 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19895 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19908 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19921 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19979 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19982 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20011 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20089 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20120 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20161 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20206 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20213 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20219 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20228 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20233 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20239 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20240 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20241 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20245 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20246 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20247 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20255 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20307 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20331 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20388 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20418 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20449 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20473 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20480 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20535 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20542 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20753 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20772 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20815 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20818 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20819 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20821 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20825 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20831 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20946 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20995 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21015 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21150 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21163 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21220 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21341 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21506 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21549 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21749 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21770 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21772 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21783 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21802 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21833 | 1 | — | 0310-3d-plot-3.js |
| pp | 21835 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21838 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21845 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21855 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21862 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21900 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21940 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21948 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21955 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21985 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21987 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21994 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22011 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22025 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22100 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22215 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22285 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22314 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22367 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22392 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22451 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22463 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22715 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22719 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23502 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23515 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23536 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23567 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23787 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23790 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23799 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23800 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23802 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23805 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23806 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23812 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23824 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23870 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23884 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23904 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23927 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23951 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23972 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23987 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24007 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24033 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24043 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24067 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24080 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24106 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24643 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24649 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24651 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24670 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24728 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24732 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24738 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24746 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24758 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24962 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24965 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24968 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24969 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24970 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24996 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25003 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25015 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25024 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25044 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25067 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25073 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25077 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25096 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25134 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25178 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25212 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25214 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25215 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25221 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25223 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25235 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25248 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25260 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25271 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25290 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25303 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25325 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25332 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25344 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25349 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25394 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25422 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25437 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25474 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25542 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25762 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25787 | 14 | — | 0380-user-definitions.js |
| noteNames | 25802 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25818 | 27 | — | 0380-user-definitions.js |
| renameDef | 25849 | 9 | — | 0380-user-definitions.js |
| defsNow | 25859 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25865 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25881 | 1 | — | 0380-user-definitions.js |
| openDefs | 25882 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26026 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26034 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26053 | 9 | — | 0390-exchange-rates.js |
| openRates | 26062 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26096 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26106 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26107 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26116 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26127 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26137 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26181 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26202 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26214 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26227 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26240 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26241 | 28 | — | 0400-history-search-selection.js |
| selKey | 26274 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26275 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26299 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26324 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26332 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26361 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26369 | 12 | — | 0400-history-search-selection.js |
| selMore | 26381 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26454 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26459 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26471 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26472 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26488 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26497 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26522 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26547 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26561 | 7 | — | 0410-memory-keys.js |
| showMemory | 26568 | 9 | — | 0410-memory-keys.js |
| memOp | 26583 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26600 | 3 | — | 0410-memory-keys.js |
| memAdd | 26603 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26657 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26662 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26679 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26689 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26695 | 5 | — | 0420-what-is-new.js |
| closeNews | 26702 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26703 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26754 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26777 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26778 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26781 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26792 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26794 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26823 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26833 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26838 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26847 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26897 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26899 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26915 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26924 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26933 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26951 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26973 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26991 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27000 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27017 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27020 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27026 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27035 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27045 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27056 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27080 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27101 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27102 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27116 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27122 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27128 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27143 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27247 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27254 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27282 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27288 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27297 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27304 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27311 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27313 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27319 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27324 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27329 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27330 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27331 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27340 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27345 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27356 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27363 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27387 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27390 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27407 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27438 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27445 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27448 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27451 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27455 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27466 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27485 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27704 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27722 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27724 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27732 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27735 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27744 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27751 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27758 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27786 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27787 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27791 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27803 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27817 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27879 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27912 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28000 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28013 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28046 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28110 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28112 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28150 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28181 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28203 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28262 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28272 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28282 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28380 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28454 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28503 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28577 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28617 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28623 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28681 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28690 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28710 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28711 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28712 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28714 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28717 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28718 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28764 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28783 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28789 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28795 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28841 | 1 | — | 0450-conversion.js |
| fuelFrom | 28842 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28845 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28864 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28866 | 5 | — | 0460-statistics-1.js |
| statNum | 28872 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28887 | 5 | — | 0460-statistics-1.js |
| statVal | 28896 | 4 | — | 0460-statistics-1.js |
| statPlain | 28908 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28919 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28931 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28943 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28956 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28963 | 4 | — | 0460-statistics-1.js |
| statMedian | 28973 | 1 | — | 0460-statistics-1.js |
| statSum | 28977 | 5 | — | 0460-statistics-1.js |
| statOne | 28983 | 17 | — | 0460-statistics-1.js |
| allSame | 29003 | 1 | — | 0460-statistics-1.js |
| statLine | 29006 | 17 | — | 0460-statistics-1.js |
| statR2 | 29025 | 10 | — | 0460-statistics-1.js |
| statModels | 29036 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29155 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29165 | 14 | — | 0460-statistics-1.js |
| slipKey | 29207 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29209 | 155 | — | 0460-statistics-1.js |
| importDecode | 29379 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29396 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29417 | 7 | — | 0460-statistics-1.js |
| importParse | 29425 | 33 | — | 0460-statistics-1.js |
| importFailText | 29458 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29469 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29484 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29559 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29583 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29589 | 2 | — | 0460-statistics-1.js |
| noteWord | 29593 | 1 | — | 0460-statistics-1.js |
| noteUses | 29595 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29609 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30280 | 9 | — | 0460-statistics-1.js |
| DISTS | 30290 | 7 | — | 0460-statistics-1.js |
| distCheck | 30299 | 7 | — | 0460-statistics-1.js |
| distPdf | 30307 | 14 | — | 0460-statistics-1.js |
| distMoments | 30342 | 7 | — | 0470-statistics-2.js |
| distRange | 30349 | 8 | — | 0470-statistics-2.js |
| distExpr | 30363 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30380 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30423 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30451 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30467 | 8 | — | 0470-statistics-2.js |
| tickNum | 30475 | 1 | — | 0470-statistics-2.js |
| binStep | 30479 | 10 | — | 0470-statistics-2.js |
| statPoly | 30490 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30511 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30513 | 1 | — | 0470-statistics-2.js |
| statsNow | 30519 | 1 | — | 0470-statistics-2.js |
| statsWith | 30526 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30538 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30561 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30575 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31313 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31700 | 1 | — | 0480-tools-1.js |
| toolMatches | 31701 | 6 | — | 0480-tools-1.js |
| toolTexts | 31712 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31725 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31734 | 4 | — | 0480-tools-1.js |
| toolMoment | 31743 | 1 | — | 0480-tools-1.js |
| toolCopy | 31744 | 1 | — | 0480-tools-1.js |
| toolKeep | 31745 | 1 | — | 0480-tools-1.js |
| toolMemo | 31747 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31748 | 1 | — | 0480-tools-1.js |
| itApi | 31749 | 8 | — | 0480-tools-1.js |
| loadCAD | 31758 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31764 | 4 | — | 0480-tools-1.js |
| cadApi | 31768 | 12 | — | 0480-tools-1.js |
| openCAD | 31780 | 4 | — | 0480-tools-1.js |
| pickCad | 31786 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31811 | 8 | — | 0480-tools-1.js |
| cadArrived | 31819 | 26 | — | 0480-tools-1.js |
| loadAR | 31846 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31849 | 4 | — | 0480-tools-1.js |
| arApi | 31855 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31862 | 3 | — | 0480-tools-1.js |
| loadTech | 31868 | 4 | — | 0480-tools-1.js |
| jsonOf | 31872 | 1 | — | 0480-tools-1.js |
| techApi | 31873 | 23 | — | 0480-tools-1.js |
| openTech | 31896 | 3 | — | 0480-tools-1.js |
| addToolLine | 31901 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31915 | 1 | — | 0480-tools-1.js |
| itKindOf | 31920 | 15 | — | 0480-tools-1.js |
| itWork | 31935 | 4 | — | 0480-tools-1.js |
| itPreview | 31940 | 8 | — | 0480-tools-1.js |
| itCommit | 31949 | 8 | — | 0480-tools-1.js |
| updateItBand | 31960 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31976 | 3 | — | 0480-tools-1.js |
| useTool | 31979 | 11 | — | 0480-tools-1.js |
| toolRow | 31990 | 5 | — | 0480-tools-1.js |
| openTools | 31995 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32061 | 2 | — | 0480-tools-1.js |
| PV | 32064 | 23 | — | 0480-tools-1.js |
| PHYS | 32089 | 144 | — | 0480-tools-1.js |
| sigDigits | 32234 | 8 | — | 0480-tools-1.js |
| sigRound | 32244 | 13 | — | 0480-tools-1.js |
| unitShow | 32258 | 1 | — | 0480-tools-1.js |
| supNum | 32259 | 1 | — | 0480-tools-1.js |
| unitDim | 32262 | 8 | — | 0480-tools-1.js |
| physValue | 32272 | 15 | — | 0480-tools-1.js |
| physParse | 32288 | 6 | — | 0480-tools-1.js |
| physSolve | 32295 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32336 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32537 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32538 | 1 | — | 0480-tools-1.js |
| prRng | 32541 | 5 | — | 0480-tools-1.js |
| prGcd | 32546 | 1 | — | 0480-tools-1.js |
| prQ | 32547 | 1 | — | 0480-tools-1.js |
| prQtext | 32548 | 1 | — | 0480-tools-1.js |
| prPoly | 32551 | 9 | — | 0480-tools-1.js |
| prMake | 32561 | 75 | — | 0480-tools-1.js |
| prSteps | 32637 | 1 | — | 0480-tools-1.js |
| prAsk | 32638 | 6 | — | 0480-tools-1.js |
| prAnswer | 32645 | 8 | — | 0480-tools-1.js |
| prParts | 32654 | 7 | — | 0480-tools-1.js |
| prJudge | 32662 | 23 | — | 0480-tools-1.js |
| prHint | 32686 | 11 | — | 0480-tools-1.js |
| prRedo | 32697 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32698 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32699 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32703 | 2 | — | 0480-tools-1.js |
| prIsIT | 32705 | 1 | — | 0480-tools-1.js |
| prSub | 32706 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32707 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32708 | 76 | — | 0480-tools-1.js |
| prAskIT | 32784 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32810 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32822 | 18 | — | 0480-tools-1.js |
| prHintIT | 32841 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32869 | 32 | — | 0480-tools-1.js |
| itGoName | 33017 | 6 | — | 0490-tools-2.js |
| itGo | 33023 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33028 | 23 | — | 0490-tools-2.js |
| openITIndex | 33051 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33065 | 13 | — | 0490-tools-2.js |
| prPrint | 33078 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33088 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33198 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33282 | 1 | — | 0490-tools-2.js |
| cardOf | 33291 | 1 | — | 0490-tools-2.js |
| levelName | 33292 | 1 | — | 0490-tools-2.js |
| openLearn | 33293 | 30 | — | 0490-tools-2.js |
| cardGraph | 33324 | 34 | — | 0490-tools-2.js |
| cardExample | 33362 | 18 | — | 0490-tools-2.js |
| cardSection | 33380 | 1 | — | 0490-tools-2.js |
| symLearned | 33397 | 1 | — | 0490-tools-2.js |
| symDictInto | 33398 | 26 | — | 0490-tools-2.js |
| symExample | 33428 | 7 | — | 0490-tools-2.js |
| symSlider | 33436 | 25 | — | 0490-tools-2.js |
| openSymCard | 33462 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33489 | 33 | — | 0490-tools-2.js |
| openCard | 33523 | 34 | — | 0490-tools-2.js |
| autoArgs | 33558 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33568 | 27 | — | 0490-tools-2.js |
| keyWhere | 33599 | 8 | — | 0490-tools-2.js |
| howShown | 33607 | 1 | — | 0490-tools-2.js |
| howGo | 33608 | 1 | — | 0490-tools-2.js |
| howRow | 33609 | 9 | — | 0490-tools-2.js |
| cardForLine | 33619 | 24 | — | 0490-tools-2.js |
| cardKeys | 33644 | 1 | — | 0490-tools-2.js |
| cardHow | 33649 | 7 | — | 0490-tools-2.js |
| lsE | 33657 | 1 | — | 0490-tools-2.js |
| lsS | 33658 | 1 | — | 0490-tools-2.js |
| ownText | 33660 | 1 | — | 0490-tools-2.js |
| lessonFill | 33671 | 10 | — | 0490-tools-2.js |
| prHow | 33683 | 1 | — | 0490-tools-2.js |
| unitSheet | 33686 | 10 | — | 0490-tools-2.js |
| newestLine | 33699 | 1 | — | 0490-tools-2.js |
| openToolId | 33700 | 1 | — | 0490-tools-2.js |
| open3dTry | 33701 | 7 | — | 0490-tools-2.js |
| needLine | 33708 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33709 | 36 | — | 0490-tools-2.js |
| openAppCard | 33745 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33764 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33769 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33777 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33789 | 8 | — | 0500-lists.js |
| openLists | 33797 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33807 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33874 | 2 | — | 0510-result-actions.js |
| copyActs | 33876 | 1 | — | 0510-result-actions.js |
| valueSheet | 33877 | 6 | — | 0510-result-actions.js |
| resultSheet | 33891 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33904 | 7 | — | 0510-result-actions.js |
| keepResult | 33918 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34091 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34296 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34333 | 11 | — | 0520-settings.js |
| fitBar | 34350 | 8 | — | 0520-settings.js |
| fitEntry | 34368 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34384 | 10 | — | 0520-settings.js |
| precisionSheet | 34395 | 14 | — | 0520-settings.js |
| cycle | 34409 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34435 | 5 | — | 0530-about.js |
| shareApp | 34441 | 6 | — | 0530-about.js |
| sendFeedback | 34449 | 9 | — | 0530-about.js |
| openAbout | 34458 | 51 | — | 0530-about.js |
| loadLicenses | 34510 | 10 | — | 0530-about.js |
| openLicenses | 34520 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34550 | 1 | — | 0540-pro.js |
| proPrompt | 34556 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34593 | 5 | — | 0540-pro.js |
| openTerms | 34601 | 1 | — | 0540-pro.js |
| cautionLine | 34607 | 4 | — | 0540-pro.js |
| joinSentences | 34612 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34617 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34629 | 1 | — | 0540-pro.js |
| PRO_LINE | 34631 | 24 | — | 0540-pro.js |
| PRO_INFO | 34656 | 32 | — | 0540-pro.js |
| proFeatures | 34692 | 7 | — | 0540-pro.js |
| proIco | 34722 | 6 | — | 0540-pro.js |
| freeFeatures | 34729 | 6 | — | 0540-pro.js |
| openPro | 34735 | 7 | — | 0540-pro.js |
| proStrip | 34746 | 18 | — | 0540-pro.js |
| fillPro | 34764 | 78 | — | 0540-pro.js |
| buyPro | 34842 | 4 | — | 0540-pro.js |
| restorePro | 34846 | 5 | — | 0540-pro.js |
| proChanged | 34852 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34868 | 30 | — | 0550-export.js |
| plainNumber | 34903 | 4 | — | 0550-export.js |
| clearHistImport | 34915 | 4 | histImport | 0550-export.js |
| importHistory | 34919 | 6 | histImport | 0550-export.js |
| csvContext | 34940 | 6 | — | 0550-export.js |
| readContext | 34946 | 13 | — | 0550-export.js |
| mapSnapshot | 34959 | 1 | — | 0550-export.js |
| fitFormOk | 34964 | 1 | — | 0550-export.js |
| histArith | 34965 | 1 | — | 0550-export.js |
| histValueOk | 34966 | 1 | — | 0550-export.js |
| saysExact | 34969 | 1 | — | 0550-export.js |
| keptValueOk | 34970 | 1 | — | 0550-export.js |
| histDec | 34978 | 1 | — | 0550-export.js |
| histKindCell | 34986 | 1 | — | 0550-export.js |
| histValueCell | 34993 | 1 | — | 0550-export.js |
| histSolFits | 34996 | 9 | — | 0550-export.js |
| histValueFits | 35008 | 21 | — | 0550-export.js |
| histToolFromFile | 35033 | 15 | — | 0550-export.js |
| withZeros | 35050 | 1 | — | 0550-export.js |
| histKeyExpr | 35051 | 1 | — | 0550-export.js |
| histFromComma | 35053 | 7 | — | 0550-export.js |
| histFromFile | 35064 | 6 | — | 0550-export.js |
| histExprFromFile | 35073 | 4 | — | 0550-export.js |
| histMinute | 35079 | 1 | — | 0550-export.js |
| histFileSame | 35092 | 23 | — | 0550-export.js |
| histAnswerKey | 35118 | 6 | — | 0550-export.js |
| histSameLine | 35127 | 2 | — | 0550-export.js |
| renumberRead | 35133 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35148 | 6 | — | 0550-export.js |
| parseHistoryFile | 35155 | 91 | — | 0550-export.js |
| histCsvKey | 35271 | 1 | — | 0550-export.js |
| readHistoryFile | 35280 | 85 | histPinned | 0550-export.js |
| historyFileText | 35369 | 1 | — | 0550-export.js |
| exportHistory | 35372 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35403 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35408 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35416 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35426 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35432 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35441 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35459 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35489 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35512 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35519 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35554 | 7 | — | 0570-back-pause.js |
| resetKeys | 35565 | 5 | — | 0570-back-pause.js |
| resetSheet | 35570 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35595 | 12 | — | 0570-back-pause.js |
| undoReady | 35609 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35613 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35615 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35618 | 7 | — | 0570-back-pause.js |
| resetAll | 35625 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35655 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35664 | 23 | — | 0570-back-pause.js |
| defsOf | 35687 | 1 | — | 0570-back-pause.js |
| namesGone | 35689 | 10 | — | 0570-back-pause.js |
| putBackLater | 35702 | 7 | — | 0570-back-pause.js |
| lostSheet | 35711 | 10 | — | 0570-back-pause.js |
| resetUndo | 35721 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35782 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35791 | 4 | — | 0570-back-pause.js |
| plainObj | 35795 | 1 | — | 0570-back-pause.js |
| keptInner | 35797 | 1 | — | 0570-back-pause.js |
| nameOk | 35799 | 1 | — | 0570-back-pause.js |
| textOk | 35800 | 1 | — | 0570-back-pause.js |
| defVarOk | 35801 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35802 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35805 | 2 | — | 0570-back-pause.js |
| backupValue | 35808 | 57 | — | 0570-back-pause.js |
| backupCheck | 35868 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35917 | 4 | — | 0570-back-pause.js |
| utf8Size | 35942 | 10 | — | 0570-back-pause.js |
| megabytes | 35952 | 1 | — | 0570-back-pause.js |
| groupedInt | 35953 | 1 | — | 0570-back-pause.js |
| backupOver | 35955 | 35 | — | 0570-back-pause.js |
| backupData | 35991 | 24 | — | 0570-back-pause.js |
| backupExport | 36015 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36052 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36066 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36084 | 13 | — | 0570-back-pause.js |
| backupArrived | 36098 | 7 | — | 0570-back-pause.js |
| backupSheet | 36106 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36136 | 1 | — | 0570-back-pause.js |
| defineEach | 36138 | 12 | — | 0570-back-pause.js |
| backupApply | 36150 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36201 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36202 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36235 | 3 | — | 0580-boot.js |
| activeSkin | 36238 | 1 | — | 0580-boot.js |
| skinFace | 36240 | 6 | — | 0580-boot.js |
| openSettingAt | 36247 | 8 | — | 0580-boot.js |
| openThemes | 36256 | 5 | — | 0580-boot.js |
| closeSkinTip | 36266 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36267 | 21 | skinTip | 0580-boot.js |
| tellBars | 36291 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36301 | 7 | — | 0580-boot.js |
| addKeyHint | 36309 | 4 | — | 0580-boot.js |
| syncKeyHints | 36313 | 6 | — | 0580-boot.js |
| fitKeyHints | 36321 | 13 | — | 0580-boot.js |
| applyTheme | 36335 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36366 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36390 | 20 | — | 0580-boot.js |
| chooseLanguage | 36413 | 5 | — | 0580-boot.js |
| langAutoLabel | 36419 | 5 | — | 0580-boot.js |
| langAutoNote | 36424 | 1 | — | 0580-boot.js |
| setLanguage | 36425 | 25 | — | 0580-boot.js |
| boot | 36474 | 28 | — | 0580-boot.js |
| startupMark | 36507 | 8 | — | 0580-boot.js |
| startEngine | 36515 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
