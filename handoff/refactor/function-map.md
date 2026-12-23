# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,574、ページの関数の一番上の関数 1,613、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22721 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30577 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29611 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24108 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5014 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22465 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25544 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27487 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13344 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34093 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16275 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24760 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21551 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32338 | 193 | tools | 0480-tools-1.js |
| openWhole | 8743 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18869 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31315 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20544 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19635 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16498 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21343 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29211 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11085 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32091 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16018 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17061 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25884 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4493 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15771 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14046 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11246 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1716 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2708 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27721 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1583 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10473 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1723 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2213 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2449 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26054 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7872 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2673 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26182 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29484 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1720 | 47 | 2 | keepLine, releaseKept |
| histSel | 1698 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1725 | 7 | 2 | liveCell, liveCellOff |
| page | 2007 | 7 | 2 | setPage, settingsChanged |
| sugData | 12166 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1700 | 5 | 2 | memAdd, memOp |
| backupTip | 36202 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1698 | 4 | 2 | closeNews, showNews |
| fromBand | 1726 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4983 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4983 | 3 | 2 | commit, commitWork |
| skinTip | 36267 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1698 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1725 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1796 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1724 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4983 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11623 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12166 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34914 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26925 | 4 | 1 | digitsMark |
| histReveal | 1729 | 3 | 1 | revealHistLine |
| pinch | 1856 | 3 | 1 | bindPinch |
| engineName | 34427 | 3 | 1 | startEngine |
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
| buildRevolution | 16018 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16164 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16196 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16209 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16225 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16226 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16228 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16240 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16253 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16260 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16264 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16275 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16481 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16498 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16663 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16681 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16684 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16708 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16728 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16735 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16760 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16773 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16839 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16952 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16987 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17000 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17030 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17052 | 1 | — | 0260-volume.js |
| shapeTo3d | 17054 | 7 | — | 0260-volume.js |
| buildVolume3d | 17061 | 143 | — | 0260-volume.js |
| volumeAuto | 17206 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17218 | 6 | — | 0260-volume.js |
| drawSphere | 17226 | 26 | — | 0260-volume.js |
| clearVolume | 17253 | 8 | — | 0260-volume.js |
| setVolumeShade | 17263 | 15 | — | 0260-volume.js |
| solidNow | 17286 | 7 | — | 0260-volume.js |
| showSolidValues | 17293 | 17 | — | 0260-volume.js |
| solidRefresh | 17311 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17316 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17323 | 30 | — | 0260-volume.js |
| volumeSetup | 17354 | 10 | — | 0260-volume.js |
| realRegion | 17374 | 10 | — | 0260-volume.js |
| findRealRegion | 17384 | 58 | — | 0260-volume.js |
| signChanges | 17443 | 9 | — | 0260-volume.js |
| polar | 17452 | 1 | — | 0260-volume.js |
| regionExpr | 17455 | 6 | — | 0260-volume.js |
| regionNumeric | 17463 | 10 | — | 0260-volume.js |
| regionDigits | 17474 | 1 | — | 0260-volume.js |
| regionExact | 17480 | 1 | — | 0260-volume.js |
| regionIntegral | 17483 | 9 | — | 0260-volume.js |
| aboutValue | 17493 | 1 | — | 0260-volume.js |
| computeVolume | 17496 | 32 | — | 0260-volume.js |
| encOffer | 17531 | 9 | — | 0260-volume.js |
| computeSurface | 17542 | 64 | — | 0260-volume.js |
| encD | 17629 | 1 | — | 0260-volume.js |
| encGrid | 17631 | 5 | — | 0260-volume.js |
| encParts | 17637 | 22 | — | 0260-volume.js |
| encEdge | 17661 | 14 | — | 0260-volume.js |
| nearSimples | 17676 | 12 | — | 0260-volume.js |
| nearSimple | 17688 | 1 | — | 0260-volume.js |
| shiftSq | 17690 | 1 | — | 0260-volume.js |
| encValues | 17692 | 1 | — | 0260-volume.js |
| encRound | 17694 | 39 | — | 0260-volume.js |
| encRect | 17735 | 33 | — | 0260-volume.js |
| encSum | 17770 | 28 | — | 0260-volume.js |
| encNumeric | 17800 | 6 | — | 0260-volume.js |
| encText | 17807 | 12 | — | 0260-volume.js |
| encExpr | 17821 | 13 | — | 0260-volume.js |
| encIntegral | 17836 | 20 | — | 0260-volume.js |
| encRegion | 17859 | 34 | — | 0260-volume.js |
| computeEnclosed | 17894 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17984 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17985 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17998 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18010 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18031 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18033 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18133 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18206 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18223 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18223 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18225 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18232 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18247 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18255 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18261 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18295 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18305 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18317 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18407 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18416 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18488 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18490 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18499 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18524 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18555 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18621 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18641 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18654 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18665 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18666 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18672 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18722 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18723 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18729 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18753 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18762 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18793 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18800 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18803 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18810 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18828 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18832 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18856 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18863 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18868 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18869 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19053 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19066 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19116 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19124 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19140 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19174 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19192 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19193 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19200 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19206 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19218 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19223 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19238 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19257 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19278 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19328 | 10 | — | 0290-3d-plot-1.js |
| labText | 19339 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19342 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19343 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19354 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19369 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19374 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19393 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19408 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19437 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19439 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19441 | 1 | — | 0290-3d-plot-1.js |
| digits | 19443 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19453 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19457 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19464 | 29 | — | 0290-3d-plot-1.js |
| digText | 19494 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19503 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19505 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19507 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19511 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19523 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19603 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19612 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19628 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19635 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19808 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19835 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19864 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19885 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19897 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19910 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19923 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19981 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19984 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20013 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20091 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20122 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20163 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20208 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20215 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20221 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20230 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20235 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20241 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20242 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20243 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20247 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20248 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20249 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20257 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20309 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20333 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20390 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20420 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20451 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20475 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20482 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20537 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20544 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20755 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20774 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20817 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20820 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20821 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20823 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20827 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20833 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20948 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20997 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21017 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21152 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21165 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21222 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21343 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21508 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21551 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21751 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21772 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21774 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21785 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21804 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21835 | 1 | — | 0310-3d-plot-3.js |
| pp | 21837 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21840 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21847 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21857 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21864 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21902 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21942 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21950 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21957 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21987 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21989 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21996 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22013 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22027 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22102 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22217 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22287 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22316 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22369 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22394 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22453 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22465 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22717 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22721 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23504 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23517 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23538 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23569 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23792 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23801 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23802 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23804 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23808 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23814 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23826 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23872 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23886 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23906 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23929 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23953 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23974 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23989 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24009 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24035 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24045 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24069 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24082 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24108 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24645 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24651 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24653 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24672 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24730 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24734 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24740 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24748 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24760 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24964 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24967 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24970 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24971 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24972 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24998 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25005 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25017 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25026 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25046 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25069 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25075 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25079 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25098 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25136 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25180 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25214 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25216 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25217 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25223 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25225 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25237 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25250 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25262 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25273 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25292 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25305 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25327 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25334 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25346 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25351 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25396 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25424 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25439 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25476 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25544 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25764 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25789 | 14 | — | 0380-user-definitions.js |
| noteNames | 25804 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25820 | 27 | — | 0380-user-definitions.js |
| renameDef | 25851 | 9 | — | 0380-user-definitions.js |
| defsNow | 25861 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25867 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25883 | 1 | — | 0380-user-definitions.js |
| openDefs | 25884 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26028 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26036 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26055 | 9 | — | 0390-exchange-rates.js |
| openRates | 26064 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26098 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26108 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26109 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26118 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26129 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26139 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26183 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26204 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26216 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26229 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26242 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26243 | 28 | — | 0400-history-search-selection.js |
| selKey | 26276 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26277 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26301 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26326 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26334 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26363 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26371 | 12 | — | 0400-history-search-selection.js |
| selMore | 26383 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26456 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26461 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26473 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26474 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26490 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26499 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26524 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26549 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26563 | 7 | — | 0410-memory-keys.js |
| showMemory | 26570 | 9 | — | 0410-memory-keys.js |
| memOp | 26585 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26602 | 3 | — | 0410-memory-keys.js |
| memAdd | 26605 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26659 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26664 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26681 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26691 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26697 | 5 | — | 0420-what-is-new.js |
| closeNews | 26704 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26705 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26756 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26779 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26780 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26783 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26794 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26796 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26825 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26835 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26840 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26849 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26899 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26901 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26917 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26926 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26935 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26953 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26975 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26993 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27002 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27019 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27022 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27028 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27037 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27058 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27082 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27103 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27104 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27118 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27124 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27130 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27145 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27249 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27256 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27284 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27290 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27299 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27306 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27313 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27315 | 1 | — | 0440-everyday-calculations.js |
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
| openUnitPriceTool | 27914 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28002 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28015 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28048 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28112 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28114 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28152 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28161 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28183 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28205 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28264 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28274 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28284 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28382 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28456 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28505 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28579 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28619 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28625 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28683 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28692 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28712 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28713 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28714 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28716 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28719 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28720 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28766 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28785 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28791 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28797 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28843 | 1 | — | 0450-conversion.js |
| fuelFrom | 28844 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28847 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28866 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28868 | 5 | — | 0460-statistics-1.js |
| statNum | 28874 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28889 | 5 | — | 0460-statistics-1.js |
| statVal | 28898 | 4 | — | 0460-statistics-1.js |
| statPlain | 28910 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28921 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28933 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28945 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28958 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28965 | 4 | — | 0460-statistics-1.js |
| statMedian | 28975 | 1 | — | 0460-statistics-1.js |
| statSum | 28979 | 5 | — | 0460-statistics-1.js |
| statOne | 28985 | 17 | — | 0460-statistics-1.js |
| allSame | 29005 | 1 | — | 0460-statistics-1.js |
| statLine | 29008 | 17 | — | 0460-statistics-1.js |
| statR2 | 29027 | 10 | — | 0460-statistics-1.js |
| statModels | 29038 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29157 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29167 | 14 | — | 0460-statistics-1.js |
| slipKey | 29209 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29211 | 155 | — | 0460-statistics-1.js |
| importDecode | 29381 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29398 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29419 | 7 | — | 0460-statistics-1.js |
| importParse | 29427 | 33 | — | 0460-statistics-1.js |
| importFailText | 29460 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29471 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29486 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29561 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29585 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29591 | 2 | — | 0460-statistics-1.js |
| noteWord | 29595 | 1 | — | 0460-statistics-1.js |
| noteUses | 29597 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29611 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30282 | 9 | — | 0460-statistics-1.js |
| DISTS | 30292 | 7 | — | 0460-statistics-1.js |
| distCheck | 30301 | 7 | — | 0460-statistics-1.js |
| distPdf | 30309 | 14 | — | 0460-statistics-1.js |
| distMoments | 30344 | 7 | — | 0470-statistics-2.js |
| distRange | 30351 | 8 | — | 0470-statistics-2.js |
| distExpr | 30365 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30382 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30425 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30453 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30469 | 8 | — | 0470-statistics-2.js |
| tickNum | 30477 | 1 | — | 0470-statistics-2.js |
| binStep | 30481 | 10 | — | 0470-statistics-2.js |
| statPoly | 30492 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30513 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30515 | 1 | — | 0470-statistics-2.js |
| statsNow | 30521 | 1 | — | 0470-statistics-2.js |
| statsWith | 30528 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30540 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30563 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30577 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31315 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31702 | 1 | — | 0480-tools-1.js |
| toolMatches | 31703 | 6 | — | 0480-tools-1.js |
| toolTexts | 31714 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31727 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31736 | 4 | — | 0480-tools-1.js |
| toolMoment | 31745 | 1 | — | 0480-tools-1.js |
| toolCopy | 31746 | 1 | — | 0480-tools-1.js |
| toolKeep | 31747 | 1 | — | 0480-tools-1.js |
| toolMemo | 31749 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31750 | 1 | — | 0480-tools-1.js |
| itApi | 31751 | 8 | — | 0480-tools-1.js |
| loadCAD | 31760 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31766 | 4 | — | 0480-tools-1.js |
| cadApi | 31770 | 12 | — | 0480-tools-1.js |
| openCAD | 31782 | 4 | — | 0480-tools-1.js |
| pickCad | 31788 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31813 | 8 | — | 0480-tools-1.js |
| cadArrived | 31821 | 26 | — | 0480-tools-1.js |
| loadAR | 31848 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31851 | 4 | — | 0480-tools-1.js |
| arApi | 31857 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31864 | 3 | — | 0480-tools-1.js |
| loadTech | 31870 | 4 | — | 0480-tools-1.js |
| jsonOf | 31874 | 1 | — | 0480-tools-1.js |
| techApi | 31875 | 23 | — | 0480-tools-1.js |
| openTech | 31898 | 3 | — | 0480-tools-1.js |
| addToolLine | 31903 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31917 | 1 | — | 0480-tools-1.js |
| itKindOf | 31922 | 15 | — | 0480-tools-1.js |
| itWork | 31937 | 4 | — | 0480-tools-1.js |
| itPreview | 31942 | 8 | — | 0480-tools-1.js |
| itCommit | 31951 | 8 | — | 0480-tools-1.js |
| updateItBand | 31962 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31978 | 3 | — | 0480-tools-1.js |
| useTool | 31981 | 11 | — | 0480-tools-1.js |
| toolRow | 31992 | 5 | — | 0480-tools-1.js |
| openTools | 31997 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32063 | 2 | — | 0480-tools-1.js |
| PV | 32066 | 23 | — | 0480-tools-1.js |
| PHYS | 32091 | 144 | — | 0480-tools-1.js |
| sigDigits | 32236 | 8 | — | 0480-tools-1.js |
| sigRound | 32246 | 13 | — | 0480-tools-1.js |
| unitShow | 32260 | 1 | — | 0480-tools-1.js |
| supNum | 32261 | 1 | — | 0480-tools-1.js |
| unitDim | 32264 | 8 | — | 0480-tools-1.js |
| physValue | 32274 | 15 | — | 0480-tools-1.js |
| physParse | 32290 | 6 | — | 0480-tools-1.js |
| physSolve | 32297 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32338 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32539 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32540 | 1 | — | 0480-tools-1.js |
| prRng | 32543 | 5 | — | 0480-tools-1.js |
| prGcd | 32548 | 1 | — | 0480-tools-1.js |
| prQ | 32549 | 1 | — | 0480-tools-1.js |
| prQtext | 32550 | 1 | — | 0480-tools-1.js |
| prPoly | 32553 | 9 | — | 0480-tools-1.js |
| prMake | 32563 | 75 | — | 0480-tools-1.js |
| prSteps | 32639 | 1 | — | 0480-tools-1.js |
| prAsk | 32640 | 6 | — | 0480-tools-1.js |
| prAnswer | 32647 | 8 | — | 0480-tools-1.js |
| prParts | 32656 | 7 | — | 0480-tools-1.js |
| prJudge | 32664 | 23 | — | 0480-tools-1.js |
| prHint | 32688 | 11 | — | 0480-tools-1.js |
| prRedo | 32699 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32700 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32701 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32705 | 2 | — | 0480-tools-1.js |
| prIsIT | 32707 | 1 | — | 0480-tools-1.js |
| prSub | 32708 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32709 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32710 | 76 | — | 0480-tools-1.js |
| prAskIT | 32786 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32812 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32824 | 18 | — | 0480-tools-1.js |
| prHintIT | 32843 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32871 | 32 | — | 0480-tools-1.js |
| itGoName | 33019 | 6 | — | 0490-tools-2.js |
| itGo | 33025 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33030 | 23 | — | 0490-tools-2.js |
| openITIndex | 33053 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33067 | 13 | — | 0490-tools-2.js |
| prPrint | 33080 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33090 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33200 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33284 | 1 | — | 0490-tools-2.js |
| cardOf | 33293 | 1 | — | 0490-tools-2.js |
| levelName | 33294 | 1 | — | 0490-tools-2.js |
| openLearn | 33295 | 30 | — | 0490-tools-2.js |
| cardGraph | 33326 | 34 | — | 0490-tools-2.js |
| cardExample | 33364 | 18 | — | 0490-tools-2.js |
| cardSection | 33382 | 1 | — | 0490-tools-2.js |
| symLearned | 33399 | 1 | — | 0490-tools-2.js |
| symDictInto | 33400 | 26 | — | 0490-tools-2.js |
| symExample | 33430 | 7 | — | 0490-tools-2.js |
| symSlider | 33438 | 25 | — | 0490-tools-2.js |
| openSymCard | 33464 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33491 | 33 | — | 0490-tools-2.js |
| openCard | 33525 | 34 | — | 0490-tools-2.js |
| autoArgs | 33560 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33570 | 27 | — | 0490-tools-2.js |
| keyWhere | 33601 | 8 | — | 0490-tools-2.js |
| howShown | 33609 | 1 | — | 0490-tools-2.js |
| howGo | 33610 | 1 | — | 0490-tools-2.js |
| howRow | 33611 | 9 | — | 0490-tools-2.js |
| cardForLine | 33621 | 24 | — | 0490-tools-2.js |
| cardKeys | 33646 | 1 | — | 0490-tools-2.js |
| cardHow | 33651 | 7 | — | 0490-tools-2.js |
| lsE | 33659 | 1 | — | 0490-tools-2.js |
| lsS | 33660 | 1 | — | 0490-tools-2.js |
| ownText | 33662 | 1 | — | 0490-tools-2.js |
| lessonFill | 33673 | 10 | — | 0490-tools-2.js |
| prHow | 33685 | 1 | — | 0490-tools-2.js |
| unitSheet | 33688 | 10 | — | 0490-tools-2.js |
| newestLine | 33701 | 1 | — | 0490-tools-2.js |
| openToolId | 33702 | 1 | — | 0490-tools-2.js |
| open3dTry | 33703 | 7 | — | 0490-tools-2.js |
| needLine | 33710 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33711 | 36 | — | 0490-tools-2.js |
| openAppCard | 33747 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33766 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33771 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33779 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33791 | 8 | — | 0500-lists.js |
| openLists | 33799 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33809 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33876 | 2 | — | 0510-result-actions.js |
| copyActs | 33878 | 1 | — | 0510-result-actions.js |
| valueSheet | 33879 | 6 | — | 0510-result-actions.js |
| resultSheet | 33893 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33906 | 7 | — | 0510-result-actions.js |
| keepResult | 33920 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34093 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34298 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34335 | 11 | — | 0520-settings.js |
| fitBar | 34352 | 8 | — | 0520-settings.js |
| fitEntry | 34370 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34386 | 10 | — | 0520-settings.js |
| precisionSheet | 34397 | 14 | — | 0520-settings.js |
| cycle | 34411 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34437 | 5 | — | 0530-about.js |
| shareApp | 34443 | 6 | — | 0530-about.js |
| sendFeedback | 34451 | 9 | — | 0530-about.js |
| openAbout | 34460 | 51 | — | 0530-about.js |
| loadLicenses | 34512 | 10 | — | 0530-about.js |
| openLicenses | 34522 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34552 | 1 | — | 0540-pro.js |
| proPrompt | 34558 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34595 | 5 | — | 0540-pro.js |
| openTerms | 34603 | 1 | — | 0540-pro.js |
| cautionLine | 34609 | 4 | — | 0540-pro.js |
| joinSentences | 34614 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34619 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34631 | 1 | — | 0540-pro.js |
| PRO_LINE | 34633 | 24 | — | 0540-pro.js |
| PRO_INFO | 34658 | 32 | — | 0540-pro.js |
| proFeatures | 34694 | 7 | — | 0540-pro.js |
| proIco | 34724 | 6 | — | 0540-pro.js |
| freeFeatures | 34731 | 6 | — | 0540-pro.js |
| openPro | 34737 | 7 | — | 0540-pro.js |
| proStrip | 34748 | 18 | — | 0540-pro.js |
| fillPro | 34766 | 78 | — | 0540-pro.js |
| buyPro | 34844 | 4 | — | 0540-pro.js |
| restorePro | 34848 | 5 | — | 0540-pro.js |
| proChanged | 34854 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34870 | 30 | — | 0550-export.js |
| plainNumber | 34905 | 4 | — | 0550-export.js |
| clearHistImport | 34917 | 4 | histImport | 0550-export.js |
| importHistory | 34921 | 6 | histImport | 0550-export.js |
| csvContext | 34942 | 6 | — | 0550-export.js |
| readContext | 34948 | 13 | — | 0550-export.js |
| mapSnapshot | 34961 | 1 | — | 0550-export.js |
| fitFormOk | 34966 | 1 | — | 0550-export.js |
| histArith | 34967 | 1 | — | 0550-export.js |
| histValueOk | 34968 | 1 | — | 0550-export.js |
| saysExact | 34971 | 1 | — | 0550-export.js |
| keptValueOk | 34972 | 1 | — | 0550-export.js |
| histDec | 34980 | 1 | — | 0550-export.js |
| histKindCell | 34988 | 1 | — | 0550-export.js |
| histValueCell | 34995 | 1 | — | 0550-export.js |
| histSolFits | 34998 | 9 | — | 0550-export.js |
| histValueFits | 35010 | 21 | — | 0550-export.js |
| histToolFromFile | 35035 | 15 | — | 0550-export.js |
| withZeros | 35052 | 1 | — | 0550-export.js |
| histKeyExpr | 35053 | 1 | — | 0550-export.js |
| histFromComma | 35055 | 7 | — | 0550-export.js |
| histFromFile | 35066 | 6 | — | 0550-export.js |
| histExprFromFile | 35075 | 4 | — | 0550-export.js |
| histMinute | 35081 | 1 | — | 0550-export.js |
| histFileSame | 35094 | 23 | — | 0550-export.js |
| histAnswerKey | 35120 | 6 | — | 0550-export.js |
| histSameLine | 35129 | 2 | — | 0550-export.js |
| renumberRead | 35135 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35150 | 6 | — | 0550-export.js |
| parseHistoryFile | 35157 | 91 | — | 0550-export.js |
| histCsvKey | 35273 | 1 | — | 0550-export.js |
| readHistoryFile | 35282 | 85 | histPinned | 0550-export.js |
| historyFileText | 35371 | 1 | — | 0550-export.js |
| exportHistory | 35374 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35405 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35410 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35418 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35428 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35434 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35443 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35461 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35491 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35514 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35521 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35556 | 7 | — | 0570-back-pause.js |
| resetKeys | 35567 | 5 | — | 0570-back-pause.js |
| resetSheet | 35572 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35597 | 12 | — | 0570-back-pause.js |
| undoReady | 35611 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35615 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35617 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35620 | 7 | — | 0570-back-pause.js |
| resetAll | 35627 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35657 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35666 | 23 | — | 0570-back-pause.js |
| defsOf | 35689 | 1 | — | 0570-back-pause.js |
| namesGone | 35691 | 10 | — | 0570-back-pause.js |
| putBackLater | 35704 | 7 | — | 0570-back-pause.js |
| lostSheet | 35713 | 10 | — | 0570-back-pause.js |
| resetUndo | 35723 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35784 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35793 | 4 | — | 0570-back-pause.js |
| plainObj | 35797 | 1 | — | 0570-back-pause.js |
| keptInner | 35799 | 1 | — | 0570-back-pause.js |
| nameOk | 35801 | 1 | — | 0570-back-pause.js |
| textOk | 35802 | 1 | — | 0570-back-pause.js |
| defVarOk | 35803 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35804 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35807 | 2 | — | 0570-back-pause.js |
| backupValue | 35810 | 57 | — | 0570-back-pause.js |
| backupCheck | 35870 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35919 | 4 | — | 0570-back-pause.js |
| utf8Size | 35944 | 10 | — | 0570-back-pause.js |
| megabytes | 35954 | 1 | — | 0570-back-pause.js |
| groupedInt | 35955 | 1 | — | 0570-back-pause.js |
| backupOver | 35957 | 35 | — | 0570-back-pause.js |
| backupData | 35993 | 24 | — | 0570-back-pause.js |
| backupExport | 36017 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36054 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36068 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36086 | 13 | — | 0570-back-pause.js |
| backupArrived | 36100 | 7 | — | 0570-back-pause.js |
| backupSheet | 36108 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36138 | 1 | — | 0570-back-pause.js |
| defineEach | 36140 | 12 | — | 0570-back-pause.js |
| backupApply | 36152 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36203 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36204 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36237 | 3 | — | 0580-boot.js |
| activeSkin | 36240 | 1 | — | 0580-boot.js |
| skinFace | 36242 | 6 | — | 0580-boot.js |
| openSettingAt | 36249 | 8 | — | 0580-boot.js |
| openThemes | 36258 | 5 | — | 0580-boot.js |
| closeSkinTip | 36268 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36269 | 21 | skinTip | 0580-boot.js |
| tellBars | 36293 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36303 | 7 | — | 0580-boot.js |
| addKeyHint | 36311 | 4 | — | 0580-boot.js |
| syncKeyHints | 36315 | 6 | — | 0580-boot.js |
| fitKeyHints | 36323 | 13 | — | 0580-boot.js |
| applyTheme | 36337 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36368 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36392 | 20 | — | 0580-boot.js |
| chooseLanguage | 36415 | 5 | — | 0580-boot.js |
| langAutoLabel | 36421 | 5 | — | 0580-boot.js |
| langAutoNote | 36426 | 1 | — | 0580-boot.js |
| setLanguage | 36427 | 25 | — | 0580-boot.js |
| boot | 36476 | 28 | — | 0580-boot.js |
| startupMark | 36509 | 8 | — | 0580-boot.js |
| startEngine | 36517 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
