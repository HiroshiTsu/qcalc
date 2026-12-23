# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,593、ページの関数の一番上の関数 1,611、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22712 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30568 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29602 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24099 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5014 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22456 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25535 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27478 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13337 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34084 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16266 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24751 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21542 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32329 | 193 | tools | 0480-tools-1.js |
| openWhole | 8736 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18860 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31306 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20535 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19626 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16489 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21334 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29202 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11078 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32082 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17052 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25875 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16011 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4493 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15764 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14039 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11239 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1716 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2708 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27712 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1583 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10466 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1723 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2213 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2449 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26045 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7865 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2673 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26173 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29475 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1720 | 47 | 2 | keepLine, releaseKept |
| histSel | 1698 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1725 | 7 | 2 | liveCell, liveCellOff |
| page | 2007 | 7 | 2 | setPage, settingsChanged |
| sugData | 12159 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1700 | 5 | 2 | memAdd, memOp |
| backupTip | 36221 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1698 | 4 | 2 | closeNews, showNews |
| fromBand | 1726 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4983 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4983 | 3 | 2 | commit, commitWork |
| skinTip | 36286 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1698 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1725 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1796 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1724 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4983 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11616 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12159 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34905 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26916 | 4 | 1 | digitsMark |
| histReveal | 1729 | 3 | 1 | revealHistLine |
| pinch | 1856 | 3 | 1 | bindPinch |
| engineName | 34418 | 3 | 1 | startEngine |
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
| graphRoute | 7138 | 32 | — | 0120-giac-3.js |
| graphOf | 7170 | 23 | — | 0120-giac-3.js |
| graphLabel | 7194 | 2 | — | 0120-giac-3.js |
| plottable | 7201 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7210 | 1 | — | 0120-giac-3.js |
| beforeClose | 7212 | 4 | — | 0120-giac-3.js |
| selectBox | 7218 | 17 | — | 0120-giac-3.js |
| firstPart | 7237 | 1 | — | 0120-giac-3.js |
| referenceParts | 7251 | 1 | — | 0120-giac-3.js |
| referenceText | 7252 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7253 | 1 | — | 0120-giac-3.js |
| lineRefs | 7255 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7256 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7283 | 20 | — | 0120-giac-3.js |
| putAns | 7306 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7317 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7319 | 1 | — | 0120-giac-3.js |
| rowValue | 7350 | 8 | — | 0120-giac-3.js |
| insertText | 7361 | 1 | — | 0120-giac-3.js |
| wrapValue | 7362 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7365 | 7 | — | 0120-giac-3.js |
| roundHowText | 7373 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7379 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7385 | 1 | — | 0120-giac-3.js |
| sureZeros | 7390 | 5 | — | 0120-giac-3.js |
| farFrom | 7396 | 8 | — | 0120-giac-3.js |
| halfUlp | 7405 | 1 | — | 0120-giac-3.js |
| keptValue | 7413 | 7 | — | 0120-giac-3.js |
| applyUnc | 7422 | 1 | — | 0120-giac-3.js |
| settlePM | 7427 | 1 | — | 0120-giac-3.js |
| settleUnc | 7432 | 22 | — | 0120-giac-3.js |
| pmRight | 7471 | 1 | — | 0120-giac-3.js |
| lossKind | 7472 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7487 | 1 | — | 0120-giac-3.js |
| lossFound | 7490 | 18 | — | 0120-giac-3.js |
| settleLoss | 7510 | 34 | — | 0120-giac-3.js |
| lossPreview | 7546 | 6 | — | 0120-giac-3.js |
| decParts | 7554 | 1 | — | 0120-giac-3.js |
| sigDigits | 7556 | 1 | — | 0120-giac-3.js |
| roundSig | 7558 | 1 | — | 0120-giac-3.js |
| decAgree | 7560 | 1 | — | 0120-giac-3.js |
| curPrecision | 7562 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7566 | 1 | — | 0120-giac-3.js |
| ansBack | 7582 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7600 | 1 | — | 0120-giac-3.js |
| bigGet | 7606 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7609 | 1 | — | 0120-giac-3.js |
| bigTried | 7610 | 1 | — | 0120-giac-3.js |
| hpGet | 7611 | 1 | — | 0120-giac-3.js |
| selUnc | 7615 | 5 | — | 0120-giac-3.js |
| lineUsable | 7621 | 1 | — | 0120-giac-3.js |
| refApprox | 7623 | 6 | — | 0120-giac-3.js |
| refineRefs | 7633 | 36 | — | 0120-giac-3.js |
| askExact | 7675 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7683 | 10 | — | 0120-giac-3.js |
| knowSure | 7695 | 26 | — | 0120-giac-3.js |
| sureRefs | 7722 | 1 | — | 0120-giac-3.js |
| lineAgain | 7728 | 1 | — | 0120-giac-3.js |
| ungrouped | 7729 | 1 | — | 0120-giac-3.js |
| bigExact | 7730 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7771 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7783 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7789 | 4 | — | 0120-giac-3.js |
| insertResult | 7794 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7832 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7841 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7843 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7849 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7850 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7858 | 1 | — | 0120-giac-3.js |
| renderHistory | 7866 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7905 | 4 | — | 0120-giac-3.js |
| drawOlder | 7909 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7924 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7928 | 12 | — | 0120-giac-3.js |
| historyItem | 7941 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8004 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8030 | 16 | — | 0120-giac-3.js |
| oneItems | 8052 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8053 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8054 | 11 | — | 0120-giac-3.js |
| oneLines | 8065 | 14 | — | 0120-giac-3.js |
| edgeFade | 8081 | 6 | — | 0120-giac-3.js |
| fadeSel | 8091 | 1 | — | 0120-giac-3.js |
| fadesIn | 8092 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8105 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8114 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8140 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8191 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8192 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8200 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8234 | 93 | — | 0120-giac-3.js |
| functionOfX | 8330 | 8 | — | 0120-giac-3.js |
| outerParens | 8339 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8358 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8417 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8427 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8437 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8450 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8454 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8466 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8468 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8481 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8484 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8504 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8510 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8511 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8518 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8548 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8549 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8553 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8571 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8689 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8736 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8922 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8984 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9016 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9037 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10151 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10165 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10168 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10174 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10175 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10192 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10196 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10197 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10209 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10219 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10281 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10321 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10450 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10492 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10499 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10500 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10512 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10513 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10514 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10515 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10521 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10547 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10555 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10621 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10663 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10672 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10681 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10690 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10700 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10714 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10730 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10735 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10747 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10748 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10750 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10753 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10759 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10772 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10773 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10775 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10782 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10800 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10811 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10816 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10830 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10845 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10859 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10860 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10909 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10911 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10954 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10972 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10980 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11001 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11002 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11014 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11030 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11064 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11078 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11231 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11240 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11258 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11267 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11288 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11294 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11315 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11321 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11331 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11346 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11378 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11383 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11422 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11451 | 17 | — | 0150-a-line-of-the.js |
| panel | 11470 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11515 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11588 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11596 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11617 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11622 | 14 | — | 0160-examples.js |
| runStarter | 11636 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11646 | 1 | — | 0160-examples.js |
| useExample | 11788 | 5 | — | 0160-examples.js |
| openExamples | 11793 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11827 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11862 | 7 | — | 0170-catalogs.js |
| catName | 11906 | 1 | — | 0170-catalogs.js |
| openCatalog | 12025 | 73 | — | 0170-catalogs.js |
| catalogRow | 12098 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12132 | 11 | — | 0170-catalogs.js |
| useItem | 12143 | 5 | — | 0170-catalogs.js |
| unitText | 12185 | 5 | — | 0170-catalogs.js |
| loadSugData | 12190 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12197 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12225 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12241 | 15 | — | 0170-catalogs.js |
| unitsIn | 12258 | 14 | — | 0170-catalogs.js |
| unitNote | 12272 | 1 | — | 0170-catalogs.js |
| conversionChips | 12307 | 13 | — | 0170-catalogs.js |
| nameChips | 12322 | 40 | — | 0170-catalogs.js |
| unitCategory | 12363 | 4 | — | 0170-catalogs.js |
| showSuggest | 12367 | 11 | — | 0170-catalogs.js |
| applySuggest | 12379 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12400 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12442 | 62 | — | 0170-catalogs.js |
| argContext | 12509 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12527 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12563 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12591 | 1 | — | 0180-plot.js |
| topParts | 12593 | 12 | — | 0180-plot.js |
| topEquals | 12606 | 9 | — | 0180-plot.js |
| lineItems | 12618 | 28 | — | 0180-plot.js |
| equal2dKey | 12650 | 1 | — | 0180-plot.js |
| equal2dFor | 12651 | 9 | — | 0180-plot.js |
| plotItems | 12660 | 7 | — | 0180-plot.js |
| itemDefines | 12670 | 1 | — | 0180-plot.js |
| boxKind | 12685 | 1 | — | 0180-plot.js |
| tRange | 12687 | 1 | — | 0180-plot.js |
| sampleCurve | 12689 | 27 | — | 0180-plot.js |
| marchCells | 12718 | 48 | — | 0180-plot.js |
| gridAxis | 12766 | 1 | — | 0180-plot.js |
| computeImplicit | 12768 | 50 | — | 0180-plot.js |
| implicitWindow | 12819 | 8 | — | 0180-plot.js |
| shownExpr | 12830 | 1 | — | 0180-plot.js |
| setItems | 12831 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12871 | 1 | — | 0190-sliders.js |
| sliderLetters | 12873 | 10 | — | 0190-sliders.js |
| withSliders | 12884 | 7 | — | 0190-sliders.js |
| sliderOf | 12894 | 9 | — | 0190-sliders.js |
| sliderSet | 12903 | 5 | — | 0190-sliders.js |
| sliderValues | 12908 | 5 | — | 0190-sliders.js |
| sliderShown | 12913 | 1 | — | 0190-sliders.js |
| sliderBox | 12916 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13044 | 22 | — | 0190-sliders.js |
| sliderGif | 13068 | 39 | — | 0190-sliders.js |
| frameWithBand | 13108 | 12 | — | 0190-sliders.js |
| closedCurve | 13122 | 6 | — | 0190-sliders.js |
| selfCrossings | 13134 | 35 | — | 0190-sliders.js |
| crossesItself | 13169 | 38 | — | 0190-sliders.js |
| overlapShare | 13210 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13246 | 1 | — | 0190-sliders.js |
| curveValue | 13247 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13263 | 23 | — | 0190-sliders.js |
| computeCurves | 13286 | 12 | — | 0190-sliders.js |
| curvesBox | 13299 | 8 | — | 0190-sliders.js |
| drawCurves | 13307 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13327 | 10 | — | 0190-sliders.js |
| openPlot | 13337 | 207 | — | 0190-sliders.js |
| openPlotWith | 13552 | 30 | — | 0190-sliders.js |
| askEngine | 13587 | 4 | — | 0190-sliders.js |
| askNumber | 13596 | 4 | — | 0190-sliders.js |
| askText | 13602 | 1 | — | 0190-sliders.js |
| withoutC | 13606 | 8 | — | 0190-sliders.js |
| applyPending | 13615 | 45 | — | 0190-sliders.js |
| compute | 13660 | 98 | — | 0190-sliders.js |
| autoView | 13758 | 50 | — | 0190-sliders.js |
| ctlRoom | 13809 | 4 | — | 0190-sliders.js |
| withoutRoom | 13814 | 5 | — | 0190-sliders.js |
| gifRoom | 13820 | 5 | — | 0190-sliders.js |
| niceStep | 13825 | 6 | — | 0190-sliders.js |
| engineNum | 13832 | 3 | — | 0190-sliders.js |
| fmt | 13836 | 7 | — | 0190-sliders.js |
| gridValues | 13845 | 8 | — | 0190-sliders.js |
| viewOk | 13854 | 4 | — | 0190-sliders.js |
| draw | 13858 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13969 | 27 | — | 0190-sliders.js |
| shortValue | 13998 | 10 | — | 0190-sliders.js |
| zoom | 14008 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14039 | 134 | — | 0190-sliders.js |
| showPoint | 14173 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14199 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14247 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14248 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14253 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14269 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14273 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14274 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14289 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14318 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14328 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14349 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14405 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14406 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14412 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14423 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14434 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14444 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14470 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14486 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14507 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14521 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14540 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14558 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14560 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14573 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14602 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14607 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14630 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14650 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14673 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14679 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14686 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14705 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14736 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14748 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14761 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14763 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14768 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14774 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14775 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14777 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14778 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14785 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14796 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14824 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14892 | 62 | — | 0230-area.js |
| syncAreaBox | 14955 | 8 | — | 0230-area.js |
| setAreaOpen | 14965 | 11 | — | 0230-area.js |
| revToggled | 14978 | 11 | — | 0230-area.js |
| revFailed | 14997 | 6 | — | 0230-area.js |
| revLit | 15003 | 1 | — | 0230-area.js |
| revTo3d | 15004 | 25 | — | 0230-area.js |
| revHint | 15031 | 13 | — | 0230-area.js |
| revReady | 15046 | 7 | — | 0230-area.js |
| buildShapes | 15057 | 27 | — | 0230-area.js |
| buildShapes2d | 15084 | 1 | — | 0230-area.js |
| drawShape2d | 15087 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15099 | 23 | — | 0230-area.js |
| areaG | 15122 | 1 | — | 0230-area.js |
| areaTyped | 15126 | 1 | — | 0230-area.js |
| areaPairChanged | 15127 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15199 | 16 | — | 0230-area.js |
| findCrossings | 15219 | 35 | — | 0230-area.js |
| crossingsOver | 15257 | 12 | — | 0230-area.js |
| niceNumber | 15271 | 14 | — | 0230-area.js |
| short | 15285 | 1 | — | 0230-area.js |
| numberPart | 15287 | 4 | — | 0230-area.js |
| splitRoots | 15292 | 8 | — | 0230-area.js |
| computeArea | 15303 | 11 | — | 0230-area.js |
| areaNotDrawn | 15315 | 10 | — | 0230-area.js |
| areaKey | 15326 | 4 | — | 0230-area.js |
| showAreaMode | 15330 | 7 | — | 0230-area.js |
| setAreaMode | 15337 | 11 | — | 0230-area.js |
| revealArea | 15349 | 9 | — | 0230-area.js |
| computeAreaOnly | 15359 | 75 | — | 0230-area.js |
| seriesY | 15436 | 11 | — | 0230-area.js |
| drawArea | 15447 | 88 | — | 0230-area.js |
| fmtK | 15536 | 5 | — | 0230-area.js |
| revState | 15542 | 4 | — | 0230-area.js |
| revUndoable | 15546 | 12 | — | 0230-area.js |
| revRestore | 15558 | 7 | — | 0230-area.js |
| revOpen | 15566 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15585 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15586 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15588 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15593 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15605 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15608 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15623 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15657 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15664 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15672 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15693 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15703 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15707 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15762 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15764 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15902 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15929 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16011 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16155 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16187 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16200 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16216 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16217 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16219 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16231 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16244 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16251 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16255 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16266 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16472 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16489 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16654 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16672 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16675 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16699 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16719 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16726 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16751 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16764 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16830 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16943 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16978 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16991 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17021 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17043 | 1 | — | 0260-volume.js |
| shapeTo3d | 17045 | 7 | — | 0260-volume.js |
| buildVolume3d | 17052 | 143 | — | 0260-volume.js |
| volumeAuto | 17197 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17209 | 6 | — | 0260-volume.js |
| drawSphere | 17217 | 26 | — | 0260-volume.js |
| clearVolume | 17244 | 8 | — | 0260-volume.js |
| setVolumeShade | 17254 | 15 | — | 0260-volume.js |
| solidNow | 17277 | 7 | — | 0260-volume.js |
| showSolidValues | 17284 | 17 | — | 0260-volume.js |
| solidRefresh | 17302 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17307 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17314 | 30 | — | 0260-volume.js |
| volumeSetup | 17345 | 10 | — | 0260-volume.js |
| realRegion | 17365 | 10 | — | 0260-volume.js |
| findRealRegion | 17375 | 58 | — | 0260-volume.js |
| signChanges | 17434 | 9 | — | 0260-volume.js |
| polar | 17443 | 1 | — | 0260-volume.js |
| regionExpr | 17446 | 6 | — | 0260-volume.js |
| regionNumeric | 17454 | 10 | — | 0260-volume.js |
| regionDigits | 17465 | 1 | — | 0260-volume.js |
| regionExact | 17471 | 1 | — | 0260-volume.js |
| regionIntegral | 17474 | 9 | — | 0260-volume.js |
| aboutValue | 17484 | 1 | — | 0260-volume.js |
| computeVolume | 17487 | 32 | — | 0260-volume.js |
| encOffer | 17522 | 9 | — | 0260-volume.js |
| computeSurface | 17533 | 64 | — | 0260-volume.js |
| encD | 17620 | 1 | — | 0260-volume.js |
| encGrid | 17622 | 5 | — | 0260-volume.js |
| encParts | 17628 | 22 | — | 0260-volume.js |
| encEdge | 17652 | 14 | — | 0260-volume.js |
| nearSimples | 17667 | 12 | — | 0260-volume.js |
| nearSimple | 17679 | 1 | — | 0260-volume.js |
| shiftSq | 17681 | 1 | — | 0260-volume.js |
| encValues | 17683 | 1 | — | 0260-volume.js |
| encRound | 17685 | 39 | — | 0260-volume.js |
| encRect | 17726 | 33 | — | 0260-volume.js |
| encSum | 17761 | 28 | — | 0260-volume.js |
| encNumeric | 17791 | 6 | — | 0260-volume.js |
| encText | 17798 | 12 | — | 0260-volume.js |
| encExpr | 17812 | 13 | — | 0260-volume.js |
| encIntegral | 17827 | 20 | — | 0260-volume.js |
| encRegion | 17850 | 34 | — | 0260-volume.js |
| computeEnclosed | 17885 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17975 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17976 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17989 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18001 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18022 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18024 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18124 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18197 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18214 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18214 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18216 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18223 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18238 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18246 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18252 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18286 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18296 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18308 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18392 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18398 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18407 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18479 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18481 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18490 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18515 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18546 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18612 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18632 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18645 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18656 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18657 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18663 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18713 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18714 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18720 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18744 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18753 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18784 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18791 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18794 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18801 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18819 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18823 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18847 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18854 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18859 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18860 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19044 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19057 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19107 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19115 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19131 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19165 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19183 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19184 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19191 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19197 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19209 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19214 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19229 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19248 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19269 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19319 | 10 | — | 0290-3d-plot-1.js |
| labText | 19330 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19333 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19334 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19345 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19360 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19365 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19384 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19399 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19428 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19430 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19432 | 1 | — | 0290-3d-plot-1.js |
| digits | 19434 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19444 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19448 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19455 | 29 | — | 0290-3d-plot-1.js |
| digText | 19485 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19494 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19496 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19498 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19502 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19514 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19594 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19603 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19619 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19626 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19799 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19826 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19855 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19876 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19888 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19901 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19914 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19972 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19975 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20004 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20082 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20113 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20154 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20199 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20206 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20212 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20221 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20226 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20232 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20233 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20234 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20238 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20239 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20240 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20248 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20300 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20324 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20381 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20411 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20442 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20466 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20473 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20528 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20535 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20746 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20765 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20808 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20811 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20812 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20814 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20818 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20824 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20939 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20988 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21008 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21143 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21156 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21213 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21334 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21499 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21542 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21742 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21763 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21765 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21776 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21795 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21826 | 1 | — | 0310-3d-plot-3.js |
| pp | 21828 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21831 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21838 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21848 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21855 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21893 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21933 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21941 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21948 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21978 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21980 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21987 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22004 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22018 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22093 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22208 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22278 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22307 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22360 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22385 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22444 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22456 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22708 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22712 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23495 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23508 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23529 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23560 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23780 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23781 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23783 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23792 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23795 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23798 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23799 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23805 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23817 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23863 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23877 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23897 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23920 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23944 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23965 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23980 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24000 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24026 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24036 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24060 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24073 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24099 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24636 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24642 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24644 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24663 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24721 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24725 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24731 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24739 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24751 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24955 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24958 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24961 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24962 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24963 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24989 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24996 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25008 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25017 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25037 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25060 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25066 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25070 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25089 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25127 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25171 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25205 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25207 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25208 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25214 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25216 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25228 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25241 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25253 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25264 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25283 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25296 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25318 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25325 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25337 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25342 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25387 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25415 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25430 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25467 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25535 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25755 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25780 | 14 | — | 0380-user-definitions.js |
| noteNames | 25795 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25811 | 27 | — | 0380-user-definitions.js |
| renameDef | 25842 | 9 | — | 0380-user-definitions.js |
| defsNow | 25852 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25858 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25874 | 1 | — | 0380-user-definitions.js |
| openDefs | 25875 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26019 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26027 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26046 | 9 | — | 0390-exchange-rates.js |
| openRates | 26055 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26089 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26099 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26100 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26109 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26120 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26130 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26174 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26195 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26207 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26220 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26233 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26234 | 28 | — | 0400-history-search-selection.js |
| selKey | 26267 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26268 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26292 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26317 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26325 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26354 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26362 | 12 | — | 0400-history-search-selection.js |
| selMore | 26374 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26447 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26452 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26464 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26465 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26481 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26490 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26515 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26540 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26554 | 7 | — | 0410-memory-keys.js |
| showMemory | 26561 | 9 | — | 0410-memory-keys.js |
| memOp | 26576 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26593 | 3 | — | 0410-memory-keys.js |
| memAdd | 26596 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26650 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26655 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26672 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26682 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26688 | 5 | — | 0420-what-is-new.js |
| closeNews | 26695 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26696 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26747 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26770 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26771 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26774 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26785 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26787 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26816 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26826 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26831 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26840 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26890 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26892 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26908 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26917 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26926 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26944 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26966 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26984 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26993 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27010 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27013 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27019 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27028 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27038 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27049 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27073 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27094 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27095 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27109 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27121 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27136 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27240 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27247 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27275 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27281 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27290 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27297 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27304 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27306 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27312 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27317 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27322 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27323 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27324 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27333 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27338 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27349 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27356 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27380 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27383 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27400 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27431 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27438 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27441 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27444 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27448 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27459 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27478 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27697 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27715 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27717 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27725 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27728 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27737 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27744 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27751 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27779 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27780 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27784 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27796 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27810 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27872 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27905 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27993 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28006 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28039 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28103 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28105 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28143 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28174 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28196 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28255 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28265 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28275 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28373 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28447 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28496 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28570 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28610 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28616 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28674 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28683 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28703 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28704 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28707 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28710 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28711 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28757 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28772 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28776 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28782 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28788 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28834 | 1 | — | 0450-conversion.js |
| fuelFrom | 28835 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28838 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28857 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28859 | 5 | — | 0460-statistics-1.js |
| statNum | 28865 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28880 | 5 | — | 0460-statistics-1.js |
| statVal | 28889 | 4 | — | 0460-statistics-1.js |
| statPlain | 28901 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28912 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28924 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28936 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28949 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28956 | 4 | — | 0460-statistics-1.js |
| statMedian | 28966 | 1 | — | 0460-statistics-1.js |
| statSum | 28970 | 5 | — | 0460-statistics-1.js |
| statOne | 28976 | 17 | — | 0460-statistics-1.js |
| allSame | 28996 | 1 | — | 0460-statistics-1.js |
| statLine | 28999 | 17 | — | 0460-statistics-1.js |
| statR2 | 29018 | 10 | — | 0460-statistics-1.js |
| statModels | 29029 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29148 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29158 | 14 | — | 0460-statistics-1.js |
| slipKey | 29200 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29202 | 155 | — | 0460-statistics-1.js |
| importDecode | 29372 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29389 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29410 | 7 | — | 0460-statistics-1.js |
| importParse | 29418 | 33 | — | 0460-statistics-1.js |
| importFailText | 29451 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29462 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29477 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29552 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29576 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29582 | 2 | — | 0460-statistics-1.js |
| noteWord | 29586 | 1 | — | 0460-statistics-1.js |
| noteUses | 29588 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29602 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30273 | 9 | — | 0460-statistics-1.js |
| DISTS | 30283 | 7 | — | 0460-statistics-1.js |
| distCheck | 30292 | 7 | — | 0460-statistics-1.js |
| distPdf | 30300 | 14 | — | 0460-statistics-1.js |
| distMoments | 30335 | 7 | — | 0470-statistics-2.js |
| distRange | 30342 | 8 | — | 0470-statistics-2.js |
| distExpr | 30356 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30373 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30416 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30444 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30460 | 8 | — | 0470-statistics-2.js |
| tickNum | 30468 | 1 | — | 0470-statistics-2.js |
| binStep | 30472 | 10 | — | 0470-statistics-2.js |
| statPoly | 30483 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30504 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30506 | 1 | — | 0470-statistics-2.js |
| statsNow | 30512 | 1 | — | 0470-statistics-2.js |
| statsWith | 30519 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30531 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30554 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30568 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31306 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31693 | 1 | — | 0480-tools-1.js |
| toolMatches | 31694 | 6 | — | 0480-tools-1.js |
| toolTexts | 31705 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31718 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31727 | 4 | — | 0480-tools-1.js |
| toolMoment | 31736 | 1 | — | 0480-tools-1.js |
| toolCopy | 31737 | 1 | — | 0480-tools-1.js |
| toolKeep | 31738 | 1 | — | 0480-tools-1.js |
| toolMemo | 31740 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31741 | 1 | — | 0480-tools-1.js |
| itApi | 31742 | 8 | — | 0480-tools-1.js |
| loadCAD | 31751 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31757 | 4 | — | 0480-tools-1.js |
| cadApi | 31761 | 12 | — | 0480-tools-1.js |
| openCAD | 31773 | 4 | — | 0480-tools-1.js |
| pickCad | 31779 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31804 | 8 | — | 0480-tools-1.js |
| cadArrived | 31812 | 26 | — | 0480-tools-1.js |
| loadAR | 31839 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31842 | 4 | — | 0480-tools-1.js |
| arApi | 31848 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31855 | 3 | — | 0480-tools-1.js |
| loadTech | 31861 | 4 | — | 0480-tools-1.js |
| jsonOf | 31865 | 1 | — | 0480-tools-1.js |
| techApi | 31866 | 23 | — | 0480-tools-1.js |
| openTech | 31889 | 3 | — | 0480-tools-1.js |
| addToolLine | 31894 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31908 | 1 | — | 0480-tools-1.js |
| itKindOf | 31913 | 15 | — | 0480-tools-1.js |
| itWork | 31928 | 4 | — | 0480-tools-1.js |
| itPreview | 31933 | 8 | — | 0480-tools-1.js |
| itCommit | 31942 | 8 | — | 0480-tools-1.js |
| updateItBand | 31953 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31969 | 3 | — | 0480-tools-1.js |
| useTool | 31972 | 11 | — | 0480-tools-1.js |
| toolRow | 31983 | 5 | — | 0480-tools-1.js |
| openTools | 31988 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32054 | 2 | — | 0480-tools-1.js |
| PV | 32057 | 23 | — | 0480-tools-1.js |
| PHYS | 32082 | 144 | — | 0480-tools-1.js |
| sigDigits | 32227 | 8 | — | 0480-tools-1.js |
| sigRound | 32237 | 13 | — | 0480-tools-1.js |
| unitShow | 32251 | 1 | — | 0480-tools-1.js |
| supNum | 32252 | 1 | — | 0480-tools-1.js |
| unitDim | 32255 | 8 | — | 0480-tools-1.js |
| physValue | 32265 | 15 | — | 0480-tools-1.js |
| physParse | 32281 | 6 | — | 0480-tools-1.js |
| physSolve | 32288 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32329 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32530 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32531 | 1 | — | 0480-tools-1.js |
| prRng | 32534 | 5 | — | 0480-tools-1.js |
| prGcd | 32539 | 1 | — | 0480-tools-1.js |
| prQ | 32540 | 1 | — | 0480-tools-1.js |
| prQtext | 32541 | 1 | — | 0480-tools-1.js |
| prPoly | 32544 | 9 | — | 0480-tools-1.js |
| prMake | 32554 | 75 | — | 0480-tools-1.js |
| prSteps | 32630 | 1 | — | 0480-tools-1.js |
| prAsk | 32631 | 6 | — | 0480-tools-1.js |
| prAnswer | 32638 | 8 | — | 0480-tools-1.js |
| prParts | 32647 | 7 | — | 0480-tools-1.js |
| prJudge | 32655 | 23 | — | 0480-tools-1.js |
| prHint | 32679 | 11 | — | 0480-tools-1.js |
| prRedo | 32690 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32691 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32692 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32696 | 2 | — | 0480-tools-1.js |
| prIsIT | 32698 | 1 | — | 0480-tools-1.js |
| prSub | 32699 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32700 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32701 | 76 | — | 0480-tools-1.js |
| prAskIT | 32777 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32803 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32815 | 18 | — | 0480-tools-1.js |
| prHintIT | 32834 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32862 | 32 | — | 0480-tools-1.js |
| itGoName | 33010 | 6 | — | 0490-tools-2.js |
| itGo | 33016 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33021 | 23 | — | 0490-tools-2.js |
| openITIndex | 33044 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33058 | 13 | — | 0490-tools-2.js |
| prPrint | 33071 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33081 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33191 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33275 | 1 | — | 0490-tools-2.js |
| cardOf | 33284 | 1 | — | 0490-tools-2.js |
| levelName | 33285 | 1 | — | 0490-tools-2.js |
| openLearn | 33286 | 30 | — | 0490-tools-2.js |
| cardGraph | 33317 | 34 | — | 0490-tools-2.js |
| cardExample | 33355 | 18 | — | 0490-tools-2.js |
| cardSection | 33373 | 1 | — | 0490-tools-2.js |
| symLearned | 33390 | 1 | — | 0490-tools-2.js |
| symDictInto | 33391 | 26 | — | 0490-tools-2.js |
| symExample | 33421 | 7 | — | 0490-tools-2.js |
| symSlider | 33429 | 25 | — | 0490-tools-2.js |
| openSymCard | 33455 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33482 | 33 | — | 0490-tools-2.js |
| openCard | 33516 | 34 | — | 0490-tools-2.js |
| autoArgs | 33551 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33561 | 27 | — | 0490-tools-2.js |
| keyWhere | 33592 | 8 | — | 0490-tools-2.js |
| howShown | 33600 | 1 | — | 0490-tools-2.js |
| howGo | 33601 | 1 | — | 0490-tools-2.js |
| howRow | 33602 | 9 | — | 0490-tools-2.js |
| cardForLine | 33612 | 24 | — | 0490-tools-2.js |
| cardKeys | 33637 | 1 | — | 0490-tools-2.js |
| cardHow | 33642 | 7 | — | 0490-tools-2.js |
| lsE | 33650 | 1 | — | 0490-tools-2.js |
| lsS | 33651 | 1 | — | 0490-tools-2.js |
| ownText | 33653 | 1 | — | 0490-tools-2.js |
| lessonFill | 33664 | 10 | — | 0490-tools-2.js |
| prHow | 33676 | 1 | — | 0490-tools-2.js |
| unitSheet | 33679 | 10 | — | 0490-tools-2.js |
| newestLine | 33692 | 1 | — | 0490-tools-2.js |
| openToolId | 33693 | 1 | — | 0490-tools-2.js |
| open3dTry | 33694 | 7 | — | 0490-tools-2.js |
| needLine | 33701 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33702 | 36 | — | 0490-tools-2.js |
| openAppCard | 33738 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33757 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33762 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33770 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33782 | 8 | — | 0500-lists.js |
| openLists | 33790 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33800 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33867 | 2 | — | 0510-result-actions.js |
| copyActs | 33869 | 1 | — | 0510-result-actions.js |
| valueSheet | 33870 | 6 | — | 0510-result-actions.js |
| resultSheet | 33884 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33897 | 7 | — | 0510-result-actions.js |
| keepResult | 33911 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34084 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34289 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34326 | 11 | — | 0520-settings.js |
| fitBar | 34343 | 8 | — | 0520-settings.js |
| fitEntry | 34361 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34377 | 10 | — | 0520-settings.js |
| precisionSheet | 34388 | 14 | — | 0520-settings.js |
| cycle | 34402 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34428 | 5 | — | 0530-about.js |
| shareApp | 34434 | 6 | — | 0530-about.js |
| sendFeedback | 34442 | 9 | — | 0530-about.js |
| openAbout | 34451 | 51 | — | 0530-about.js |
| loadLicenses | 34503 | 10 | — | 0530-about.js |
| openLicenses | 34513 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34543 | 1 | — | 0540-pro.js |
| proPrompt | 34549 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34586 | 5 | — | 0540-pro.js |
| openTerms | 34594 | 1 | — | 0540-pro.js |
| cautionLine | 34600 | 4 | — | 0540-pro.js |
| joinSentences | 34605 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34610 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34622 | 1 | — | 0540-pro.js |
| PRO_LINE | 34624 | 24 | — | 0540-pro.js |
| PRO_INFO | 34649 | 32 | — | 0540-pro.js |
| proFeatures | 34685 | 7 | — | 0540-pro.js |
| proIco | 34715 | 6 | — | 0540-pro.js |
| freeFeatures | 34722 | 6 | — | 0540-pro.js |
| openPro | 34728 | 7 | — | 0540-pro.js |
| proStrip | 34739 | 18 | — | 0540-pro.js |
| fillPro | 34757 | 78 | — | 0540-pro.js |
| buyPro | 34835 | 4 | — | 0540-pro.js |
| restorePro | 34839 | 5 | — | 0540-pro.js |
| proChanged | 34845 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34861 | 30 | — | 0550-export.js |
| plainNumber | 34896 | 4 | — | 0550-export.js |
| clearHistImport | 34908 | 4 | histImport | 0550-export.js |
| importHistory | 34912 | 6 | histImport | 0550-export.js |
| csvContext | 34933 | 6 | — | 0550-export.js |
| readContext | 34939 | 13 | — | 0550-export.js |
| mapSnapshot | 34952 | 1 | — | 0550-export.js |
| fitFormOk | 34957 | 1 | — | 0550-export.js |
| histArith | 34963 | 28 | — | 0550-export.js |
| histValueOk | 34991 | 1 | — | 0550-export.js |
| histDec | 34999 | 1 | — | 0550-export.js |
| histKindCell | 35007 | 1 | — | 0550-export.js |
| histValueCell | 35014 | 1 | — | 0550-export.js |
| histSolFits | 35017 | 9 | — | 0550-export.js |
| histValueFits | 35029 | 21 | — | 0550-export.js |
| histToolFromFile | 35054 | 15 | — | 0550-export.js |
| withZeros | 35071 | 1 | — | 0550-export.js |
| histKeyExpr | 35072 | 1 | — | 0550-export.js |
| histFromComma | 35074 | 7 | — | 0550-export.js |
| histFromFile | 35085 | 6 | — | 0550-export.js |
| histExprFromFile | 35094 | 4 | — | 0550-export.js |
| histMinute | 35100 | 1 | — | 0550-export.js |
| histFileSame | 35113 | 23 | — | 0550-export.js |
| histAnswerKey | 35139 | 6 | — | 0550-export.js |
| histSameLine | 35148 | 2 | — | 0550-export.js |
| renumberRead | 35154 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35169 | 6 | — | 0550-export.js |
| parseHistoryFile | 35176 | 91 | — | 0550-export.js |
| histCsvKey | 35292 | 1 | — | 0550-export.js |
| readHistoryFile | 35301 | 85 | histPinned | 0550-export.js |
| historyFileText | 35390 | 1 | — | 0550-export.js |
| exportHistory | 35393 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35424 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35429 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35437 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35447 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35453 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35462 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35480 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35510 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35533 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35540 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35575 | 7 | — | 0570-back-pause.js |
| resetKeys | 35586 | 5 | — | 0570-back-pause.js |
| resetSheet | 35591 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35616 | 12 | — | 0570-back-pause.js |
| undoReady | 35630 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35634 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35636 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35639 | 7 | — | 0570-back-pause.js |
| resetAll | 35646 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35676 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35685 | 23 | — | 0570-back-pause.js |
| defsOf | 35708 | 1 | — | 0570-back-pause.js |
| namesGone | 35710 | 10 | — | 0570-back-pause.js |
| putBackLater | 35723 | 7 | — | 0570-back-pause.js |
| lostSheet | 35732 | 10 | — | 0570-back-pause.js |
| resetUndo | 35742 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35803 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35812 | 4 | — | 0570-back-pause.js |
| plainObj | 35816 | 1 | — | 0570-back-pause.js |
| keptInner | 35818 | 1 | — | 0570-back-pause.js |
| nameOk | 35820 | 1 | — | 0570-back-pause.js |
| textOk | 35821 | 1 | — | 0570-back-pause.js |
| defVarOk | 35822 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35823 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35826 | 2 | — | 0570-back-pause.js |
| backupValue | 35829 | 57 | — | 0570-back-pause.js |
| backupCheck | 35889 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35938 | 4 | — | 0570-back-pause.js |
| utf8Size | 35963 | 10 | — | 0570-back-pause.js |
| megabytes | 35973 | 1 | — | 0570-back-pause.js |
| groupedInt | 35974 | 1 | — | 0570-back-pause.js |
| backupOver | 35976 | 35 | — | 0570-back-pause.js |
| backupData | 36012 | 24 | — | 0570-back-pause.js |
| backupExport | 36036 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36073 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36087 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36105 | 13 | — | 0570-back-pause.js |
| backupArrived | 36119 | 7 | — | 0570-back-pause.js |
| backupSheet | 36127 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36157 | 1 | — | 0570-back-pause.js |
| defineEach | 36159 | 12 | — | 0570-back-pause.js |
| backupApply | 36171 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36222 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36223 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36256 | 3 | — | 0580-boot.js |
| activeSkin | 36259 | 1 | — | 0580-boot.js |
| skinFace | 36261 | 6 | — | 0580-boot.js |
| openSettingAt | 36268 | 8 | — | 0580-boot.js |
| openThemes | 36277 | 5 | — | 0580-boot.js |
| closeSkinTip | 36287 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36288 | 21 | skinTip | 0580-boot.js |
| tellBars | 36312 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36322 | 7 | — | 0580-boot.js |
| addKeyHint | 36330 | 4 | — | 0580-boot.js |
| syncKeyHints | 36334 | 6 | — | 0580-boot.js |
| fitKeyHints | 36342 | 13 | — | 0580-boot.js |
| applyTheme | 36356 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36387 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36411 | 20 | — | 0580-boot.js |
| chooseLanguage | 36434 | 5 | — | 0580-boot.js |
| langAutoLabel | 36440 | 5 | — | 0580-boot.js |
| langAutoNote | 36445 | 1 | — | 0580-boot.js |
| setLanguage | 36446 | 25 | — | 0580-boot.js |
| boot | 36495 | 28 | — | 0580-boot.js |
| startupMark | 36528 | 8 | — | 0580-boot.js |
| startEngine | 36536 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
