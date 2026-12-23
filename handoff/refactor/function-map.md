# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,764、ページの関数の一番上の関数 1,613、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22899 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30741 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29775 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24286 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5209 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22643 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25722 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27651 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13524 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34257 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16453 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24938 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21729 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32502 | 193 | tools | 0480-tools-1.js |
| openWhole | 8931 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19047 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31479 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20722 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19813 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16676 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21521 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29375 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11269 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32255 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17239 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26062 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16198 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4690 | 138 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15951 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14226 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11430 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27885 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10661 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26232 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8060 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26360 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29648 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12346 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36392 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5178 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5178 | 3 | 2 | commit, commitWork |
| skinTip | 36457 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5178 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11803 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12346 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35078 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 35 | 1 | applyNumFmt |
| engineReady | 3269 | 11 | 1 | startEngine |
| ansNos | 1599 | 9 | 1 | setAnsNos |
| PRO | 1148 | 6 | 1 | proChanged |
| keysFolded | 2256 | 6 | 1 | foldKeys |
| dualKeys | 2212 | 5 | 1 | applyDualKeys |
| histTouching | 1738 | 4 | 1 | histTouchEnd |
| rpnKeys | 2165 | 4 | 1 | buildKeypad |
| digitsSeen | 27089 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34591 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 5178 | 2 | 1 | commitWork |
| flashTimer | 5491 | 2 | 1 | flashRecorded |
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
| toDisplay | 988 | 8 | — | 0050-number-format.js |
| mathSource | 1013 | 13 | — | 0050-number-format.js |
| commaMath | 1027 | 17 | — | 0050-number-format.js |
| decSign | 1045 | 1 | — | 0050-number-format.js |
| digitSpaces | 1057 | 23 | — | 0050-number-format.js |
| groupedRun | 1083 | 11 | — | 0050-number-format.js |
| barsProblem | 1097 | 5 | — | 0050-number-format.js |
| formatProblem | 1103 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1149 | 8 | — | 0060-pro.js |
| proOffered | 1157 | 1 | — | 0060-pro.js |
| hasPro | 1158 | 1 | — | 0060-pro.js |
| proGate | 1229 | 6 | — | 0060-pro.js |
| maxPrecision | 1235 | 1 | — | 0060-pro.js |
| try3dLeft | 1245 | 4 | — | 0060-pro.js |
| can3d | 1249 | 1 | — | 0060-pro.js |
| may3d | 1251 | 1 | — | 0060-pro.js |
| open3dOk | 1253 | 6 | — | 0060-pro.js |
| startTry3d | 1259 | 6 | — | 0060-pro.js |
| endTry3d | 1266 | 7 | — | 0060-pro.js |
| showTry3d | 1273 | 1 | — | 0060-pro.js |
| trycadLeft | 1278 | 1 | — | 0060-pro.js |
| trycadMark | 1282 | 1 | — | 0060-pro.js |
| trycadWasOn | 1283 | 1 | — | 0060-pro.js |
| cadOk | 1284 | 12 | — | 0060-pro.js |
| endTrycad | 1296 | 6 | — | 0060-pro.js |
| left3d | 1304 | 6 | — | 0060-pro.js |
| reviewApi | 1334 | 4 | — | 0060-pro.js |
| reviewRec | 1338 | 1 | — | 0060-pro.js |
| installTime | 1346 | 6 | — | 0060-pro.js |
| reviewWhy | 1353 | 22 | — | 0060-pro.js |
| reviewMoment | 1376 | 6 | — | 0060-pro.js |
| askReview | 1382 | 6 | — | 0060-pro.js |
| reviewNote | 1388 | 1 | — | 0060-pro.js |
| noteUse | 1394 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1399 | 9 | — | 0060-pro.js |
| reviewDone | 1409 | 7 | — | 0060-pro.js |
| decimalsOnly | 1423 | 1 | — | 0060-pro.js |
| optsFor | 1424 | 4 | — | 0060-pro.js |
| addNotes | 1431 | 4 | — | 0060-pro.js |
| exactBeside | 1438 | 4 | — | 0060-pro.js |
| plainerForms | 1442 | 17 | — | 0060-pro.js |
| engineOpts | 1459 | 7 | — | 0060-pro.js |
| timeLimit | 1489 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1507 | 14 | — | 0070-history.js |
| histLineCheck | 1547 | 16 | — | 0070-history.js |
| validAnsNo | 1563 | 1 | — | 0070-history.js |
| histNoOf | 1581 | 1 | — | 0070-history.js |
| numberLines | 1584 | 6 | histNo | 0070-history.js |
| ansSkip | 1598 | 1 | — | 0070-history.js |
| setAnsNos | 1607 | 4 | ansNos | 0070-history.js |
| ansOf | 1613 | 13 | — | 0070-history.js |
| ansFollowHistory | 1628 | 12 | — | 0070-history.js |
| ansNowIndex | 1641 | 6 | — | 0070-history.js |
| ansNowAt | 1648 | 6 | — | 0070-history.js |
| toAsk | 1669 | 1 | — | 0070-history.js |
| askUses | 1670 | 16 | — | 0070-history.js |
| saveHistoryNow | 1687 | 1 | — | 0070-history.js |
| trimHistory | 1690 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1749 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1755 | 1 | — | 0080-elements-1.js |
| histUser | 1756 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1757 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1783 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1798 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1809 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1831 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1837 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1856 | 1 | — | 0080-elements-1.js |
| pinchApply | 1859 | 9 | — | 0080-elements-1.js |
| freezeLong | 1872 | 9 | — | 0080-elements-1.js |
| thawLong | 1881 | 1 | — | 0080-elements-1.js |
| bindPinch | 1882 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1992 | 1 | — | 0080-elements-1.js |
| makeKey | 2031 | 44 | — | 0080-elements-1.js |
| bindPress | 2078 | 26 | — | 0080-elements-1.js |
| openVarPop | 2107 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2121 | 1 | — | 0080-elements-1.js |
| symPage | 2125 | 23 | — | 0080-elements-1.js |
| symFields | 2149 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2166 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2214 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2237 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2238 | 12 | — | 0080-elements-1.js |
| foldKeys | 2257 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2273 | 35 | — | 0080-elements-1.js |
| setPage | 2308 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2321 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2334 | 9 | — | 0080-elements-1.js |
| progOn | 2354 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2355 | 4 | — | 0080-elements-1.js |
| progType | 2360 | 7 | — | 0080-elements-1.js |
| progInt | 2368 | 5 | — | 0080-elements-1.js |
| progParts | 2373 | 11 | — | 0080-elements-1.js |
| progBand | 2385 | 10 | progEl | 0080-elements-1.js |
| progSave | 2395 | 1 | — | 0080-elements-1.js |
| rpnClean | 2411 | 10 | — | 0080-elements-1.js |
| rpnItem | 2422 | 8 | — | 0080-elements-1.js |
| rpnLine | 2431 | 1 | — | 0080-elements-1.js |
| rpnFill | 2433 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2440 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2447 | 1 | — | 0080-elements-1.js |
| rpnSave | 2449 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2450 | 1 | — | 0080-elements-1.js |
| rpnKey | 2454 | 7 | — | 0080-elements-1.js |
| rpnArg | 2464 | 14 | — | 0080-elements-1.js |
| rpnWork | 2481 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2491 | 1 | — | 0080-elements-1.js |
| rpnTake | 2492 | 15 | — | 0080-elements-1.js |
| rpnOp | 2507 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2532 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2543 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2554 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2560 | 7 | — | 0080-elements-1.js |
| rpnShown | 2571 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2584 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2615 | 6 | — | 0080-elements-1.js |
| progRefresh | 2622 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2627 | 37 | — | 0080-elements-1.js |
| offerUndo | 2673 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2678 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2696 | 8 | — | 0080-elements-1.js |
| tgt | 2708 | 1 | — | 0080-elements-1.js |
| targetChanged | 2709 | 1 | — | 0080-elements-1.js |
| boxSelected | 2711 | 1 | — | 0080-elements-1.js |
| insert | 2712 | 32 | — | 0080-elements-1.js |
| naturalKey | 2749 | 17 | — | 0080-elements-1.js |
| naturalMove | 2768 | 11 | — | 0080-elements-1.js |
| mlOn | 2786 | 1 | — | 0080-elements-1.js |
| mlSetup | 2797 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2826 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2828 | 1 | — | 0080-elements-1.js |
| mlFromField | 2831 | 12 | — | 0080-elements-1.js |
| mlChanged | 2844 | 12 | — | 0080-elements-1.js |
| mlWords | 2857 | 5 | — | 0080-elements-1.js |
| mlTeX | 2867 | 15 | — | 0080-elements-1.js |
| mlInsert | 2883 | 11 | — | 0080-elements-1.js |
| mlAction | 2895 | 9 | — | 0080-elements-1.js |
| action | 2904 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2994 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3112 | 14 | — | 0080-elements-1.js |
| autosize | 3126 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3148 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3155 | 15 | — | 0080-elements-1.js |
| revealX | 3170 | 15 | — | 0080-elements-1.js |
| focusExpr | 3185 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3203 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3236 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3252 | 7 | — | 0090-elements-2.js |
| normalizeField | 3259 | 7 | — | 0090-elements-2.js |
| noteField | 3276 | 9 | — | 0090-elements-2.js |
| stepField | 3285 | 13 | — | 0090-elements-2.js |
| syncTyping | 3300 | 1 | — | 0090-elements-2.js |
| exprChanged | 3301 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3322 | 1 | — | 0090-elements-2.js |
| asRead | 3323 | 1 | — | 0090-elements-2.js |
| treeProblem | 3325 | 16 | — | 0090-elements-2.js |
| isOpen | 3342 | 1 | — | 0090-elements-2.js |
| updateMathView | 3346 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3376 | 8 | — | 0090-elements-2.js |
| mathMarks | 3387 | 9 | — | 0090-elements-2.js |
| naturalSource | 3399 | 8 | — | 0090-elements-2.js |
| revealAt | 3407 | 10 | — | 0090-elements-2.js |
| revealIn | 3418 | 5 | — | 0090-elements-2.js |
| inputNotes | 3455 | 74 | — | 0090-elements-2.js |
| withNotes | 3531 | 10 | — | 0090-elements-2.js |
| previewFor | 3543 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3568 | 9 | — | 0090-elements-2.js |
| previewRefs | 3580 | 9 | — | 0090-elements-2.js |
| runPreview | 3589 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3626 | 16 | — | 0090-elements-2.js |
| shownText | 3643 | 6 | — | 0090-elements-2.js |
| displayResult | 3649 | 6 | — | 0090-elements-2.js |
| copyResultText | 3657 | 5 | — | 0090-elements-2.js |
| latexOf | 3665 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3699 | 20 | — | 0090-elements-2.js |
| ungroupText | 3721 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3727 | 4 | — | 0090-elements-2.js |
| resultText | 3731 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3742 | 40 | — | 0090-elements-2.js |
| supText | 3795 | 1 | — | 0090-elements-2.js |
| topApprox | 3797 | 13 | — | 0090-elements-2.js |
| resultLines | 3811 | 7 | — | 0090-elements-2.js |
| hasUnits | 3819 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3825 | 7 | — | 0090-elements-2.js |
| numberNodes | 3835 | 41 | — | 0090-elements-2.js |
| plainInto | 3877 | 14 | — | 0090-elements-2.js |
| groupText | 3897 | 14 | — | 0090-elements-2.js |
| mathWords | 3915 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3979 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4010 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4047 | 7 | — | 0090-elements-2.js |
| showResult | 4054 | 20 | — | 0090-elements-2.js |
| showReply | 4074 | 1 | — | 0090-elements-2.js |
| fitLines | 4077 | 27 | — | 0090-elements-2.js |
| isMathWord | 4107 | 1 | — | 0090-elements-2.js |
| mathResult | 4110 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4250 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4251 | 6 | — | 0090-elements-2.js |
| localMessage | 4257 | 13 | — | 0090-elements-2.js |
| sayable | 4278 | 1 | — | 0090-elements-2.js |
| POLE | 4279 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4280 | 1 | — | 0090-elements-2.js |
| typedCall | 4282 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4286 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4297 | 1 | — | 0100-giac-1.js |
| casKind | 4301 | 4 | — | 0100-giac-1.js |
| lateReply | 4305 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4307 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4318 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4319 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4329 | 7 | — | 0100-giac-1.js |
| casHint | 4337 | 13 | — | 0100-giac-1.js |
| casLoad | 4353 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4357 | 9 | — | 0100-giac-1.js |
| casFailText | 4368 | 1 | — | 0100-giac-1.js |
| casPlain | 4375 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4376 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4381 | 6 | — | 0100-giac-1.js |
| casSame | 4389 | 5 | — | 0100-giac-1.js |
| casNum | 4410 | 7 | — | 0100-giac-1.js |
| casClose | 4419 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4423 | 1 | — | 0100-giac-1.js |
| listOf | 4424 | 1 | — | 0100-giac-1.js |
| casCheck | 4425 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4532 | 4 | — | 0100-giac-1.js |
| casDefinite | 4541 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4593 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4623 | 21 | — | 0100-giac-1.js |
| topSplit | 4645 | 9 | — | 0100-giac-1.js |
| casAngled | 4659 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4665 | 12 | — | 0100-giac-1.js |
| casSigned | 4680 | 9 | — | 0100-giac-1.js |
| casTry | 4690 | 138 | casUsed | 0100-giac-1.js |
| withGiac | 4834 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4857 | 64 | — | 0100-giac-1.js |
| whyNone | 4922 | 6 | — | 0100-giac-1.js |
| topArgs | 4929 | 10 | — | 0100-giac-1.js |
| orderNote | 4941 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4944 | 1 | — | 0100-giac-1.js |
| engineForm | 4945 | 1 | — | 0100-giac-1.js |
| exactAgain | 4956 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4967 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5005 | 15 | — | 0100-giac-1.js |
| quantityName | 5020 | 1 | — | 0100-giac-1.js |
| dimText | 5022 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5034 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5039 | 25 | — | 0100-giac-1.js |
| showPreview | 5072 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5084 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5085 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5086 | 36 | — | 0100-giac-1.js |
| inchHint | 5125 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5136 | 1 | — | 0100-giac-1.js |
| symbolNote | 5139 | 20 | — | 0100-giac-1.js |
| inchNote | 5159 | 11 | — | 0100-giac-1.js |
| cutMessage | 5171 | 6 | — | 0100-giac-1.js |
| commit | 5190 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5206 | 3 | — | 0100-giac-1.js |
| commitWork | 5209 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5485 | 1 | — | 0100-giac-1.js |
| keptStale | 5486 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5488 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5492 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5499 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5545 | 19 | — | 0100-giac-1.js |
| releaseKept | 5566 | 31 | kept | 0100-giac-1.js |
| keptCut | 5603 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5654 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5678 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5688 | 16 | — | 0100-giac-1.js |
| definitionMade | 5704 | 24 | — | 0100-giac-1.js |
| setInput | 5728 | 11 | — | 0100-giac-1.js |
| hasAns | 5745 | 1 | — | 0110-giac-2.js |
| ansResolved | 5746 | 14 | — | 0110-giac-2.js |
| ansAgain | 5765 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5789 | 7 | — | 0110-giac-2.js |
| announce | 5821 | 7 | — | 0110-giac-2.js |
| formBoxes | 5854 | 1 | — | 0110-giac-2.js |
| cfRow | 5856 | 1 | — | 0110-giac-2.js |
| cfCol | 5857 | 1 | — | 0110-giac-2.js |
| cfOp | 5858 | 1 | — | 0110-giac-2.js |
| cfBig | 5859 | 1 | — | 0110-giac-2.js |
| cfT | 5860 | 1 | — | 0110-giac-2.js |
| cfLbl | 5861 | 1 | — | 0110-giac-2.js |
| textWidth | 5961 | 1 | — | 0110-giac-2.js |
| cfTeX | 5963 | 1 | — | 0110-giac-2.js |
| renderTeX | 5964 | 4 | — | 0110-giac-2.js |
| scanBox | 5972 | 11 | — | 0110-giac-2.js |
| boxText | 5984 | 5 | — | 0110-giac-2.js |
| isName | 5989 | 1 | — | 0110-giac-2.js |
| asUnknown | 5992 | 5 | — | 0110-giac-2.js |
| formUnknown | 6000 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6002 | 9 | — | 0110-giac-2.js |
| formVar | 6012 | 5 | — | 0110-giac-2.js |
| formValue | 6017 | 10 | — | 0110-giac-2.js |
| eqNames | 6028 | 4 | — | 0110-giac-2.js |
| countEq | 6032 | 1 | — | 0110-giac-2.js |
| formProblems | 6034 | 36 | — | 0110-giac-2.js |
| formMissing | 6071 | 9 | — | 0110-giac-2.js |
| openForm | 6081 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6204 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6266 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6290 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6340 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6344 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6379 | 7 | — | 0110-giac-2.js |
| showCellPos | 6386 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6391 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6419 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6429 | 1 | — | 0110-giac-2.js |
| buildEquations | 6430 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6464 | 2 | — | 0110-giac-2.js |
| removeEquation | 6466 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6477 | 6 | — | 0110-giac-2.js |
| eqSide | 6484 | 5 | — | 0110-giac-2.js |
| solveExpr | 6489 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6503 | 4 | — | 0110-giac-2.js |
| closeForm | 6507 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6519 | 4 | — | 0110-giac-2.js |
| focusBox | 6526 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6535 | 11 | — | 0110-giac-2.js |
| formEnter | 6549 | 17 | — | 0110-giac-2.js |
| formChanged | 6566 | 68 | — | 0110-giac-2.js |
| revealResult | 6638 | 14 | — | 0110-giac-2.js |
| formInsert | 6653 | 17 | — | 0110-giac-2.js |
| formCalculate | 6670 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6703 | 8 | — | 0110-giac-2.js |
| formRestore | 6711 | 8 | — | 0110-giac-2.js |
| formRemember | 6720 | 19 | — | 0110-giac-2.js |
| keepDraft | 6742 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6747 | 5 | — | 0110-giac-2.js |
| formStep | 6753 | 14 | — | 0110-giac-2.js |
| formClear | 6767 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6778 | 23 | — | 0110-giac-2.js |
| matrixCells | 6802 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6812 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6825 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6842 | 11 | — | 0110-giac-2.js |
| pasteValue | 6855 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6863 | 10 | — | 0110-giac-2.js |
| pastedValues | 6874 | 12 | — | 0110-giac-2.js |
| pasteText | 6888 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6894 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6961 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6970 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6999 | 27 | — | 0110-giac-2.js |
| parseBlock | 7026 | 17 | — | 0110-giac-2.js |
| formPaste | 7043 | 42 | — | 0110-giac-2.js |
| splitTop | 7087 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7098 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7141 | 9 | — | 0110-giac-2.js |
| hasX | 7156 | 1 | — | 0110-giac-2.js |
| r6 | 7157 | 1 | — | 0110-giac-2.js |
| eqVars | 7158 | 4 | — | 0110-giac-2.js |
| formGraphable | 7162 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7182 | 12 | — | 0110-giac-2.js |
| around | 7194 | 1 | — | 0110-giac-2.js |
| pairText | 7195 | 1 | — | 0110-giac-2.js |
| formGraph | 7196 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7280 | 11 | — | 0120-giac-3.js |
| plotSystem | 7292 | 15 | — | 0120-giac-3.js |
| matrixRows | 7318 | 15 | — | 0120-giac-3.js |
| graphRoute | 7333 | 32 | — | 0120-giac-3.js |
| graphOf | 7365 | 23 | — | 0120-giac-3.js |
| graphLabel | 7389 | 2 | — | 0120-giac-3.js |
| plottable | 7396 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7405 | 1 | — | 0120-giac-3.js |
| beforeClose | 7407 | 4 | — | 0120-giac-3.js |
| selectBox | 7413 | 17 | — | 0120-giac-3.js |
| firstPart | 7432 | 1 | — | 0120-giac-3.js |
| referenceParts | 7446 | 1 | — | 0120-giac-3.js |
| referenceText | 7447 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7448 | 1 | — | 0120-giac-3.js |
| lineRefs | 7450 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7451 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7478 | 20 | — | 0120-giac-3.js |
| putAns | 7501 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7512 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7514 | 1 | — | 0120-giac-3.js |
| rowValue | 7545 | 8 | — | 0120-giac-3.js |
| insertText | 7556 | 1 | — | 0120-giac-3.js |
| wrapValue | 7557 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7560 | 7 | — | 0120-giac-3.js |
| roundHowText | 7568 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7574 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7580 | 1 | — | 0120-giac-3.js |
| sureZeros | 7585 | 5 | — | 0120-giac-3.js |
| farFrom | 7591 | 8 | — | 0120-giac-3.js |
| halfUlp | 7600 | 1 | — | 0120-giac-3.js |
| keptValue | 7608 | 7 | — | 0120-giac-3.js |
| applyUnc | 7617 | 1 | — | 0120-giac-3.js |
| settlePM | 7622 | 1 | — | 0120-giac-3.js |
| settleUnc | 7627 | 22 | — | 0120-giac-3.js |
| pmRight | 7666 | 1 | — | 0120-giac-3.js |
| lossKind | 7667 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7682 | 1 | — | 0120-giac-3.js |
| lossFound | 7685 | 18 | — | 0120-giac-3.js |
| settleLoss | 7705 | 34 | — | 0120-giac-3.js |
| lossPreview | 7741 | 6 | — | 0120-giac-3.js |
| decParts | 7749 | 1 | — | 0120-giac-3.js |
| sigDigits | 7751 | 1 | — | 0120-giac-3.js |
| roundSig | 7753 | 1 | — | 0120-giac-3.js |
| decAgree | 7755 | 1 | — | 0120-giac-3.js |
| curPrecision | 7757 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7761 | 1 | — | 0120-giac-3.js |
| ansBack | 7777 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7795 | 1 | — | 0120-giac-3.js |
| bigGet | 7801 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7804 | 1 | — | 0120-giac-3.js |
| bigTried | 7805 | 1 | — | 0120-giac-3.js |
| hpGet | 7806 | 1 | — | 0120-giac-3.js |
| selUnc | 7810 | 5 | — | 0120-giac-3.js |
| lineUsable | 7816 | 1 | — | 0120-giac-3.js |
| refApprox | 7818 | 6 | — | 0120-giac-3.js |
| refineRefs | 7828 | 36 | — | 0120-giac-3.js |
| askExact | 7870 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7878 | 10 | — | 0120-giac-3.js |
| knowSure | 7890 | 26 | — | 0120-giac-3.js |
| sureRefs | 7917 | 1 | — | 0120-giac-3.js |
| lineAgain | 7923 | 1 | — | 0120-giac-3.js |
| ungrouped | 7924 | 1 | — | 0120-giac-3.js |
| bigExact | 7925 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7966 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7978 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7984 | 4 | — | 0120-giac-3.js |
| insertResult | 7989 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8027 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8036 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8038 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8044 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8045 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8053 | 1 | — | 0120-giac-3.js |
| renderHistory | 8061 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8100 | 4 | — | 0120-giac-3.js |
| drawOlder | 8104 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8119 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8123 | 12 | — | 0120-giac-3.js |
| historyItem | 8136 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8199 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8225 | 16 | — | 0120-giac-3.js |
| oneItems | 8247 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8248 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8249 | 11 | — | 0120-giac-3.js |
| oneLines | 8260 | 14 | — | 0120-giac-3.js |
| edgeFade | 8276 | 6 | — | 0120-giac-3.js |
| fadeSel | 8286 | 1 | — | 0120-giac-3.js |
| fadesIn | 8287 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8300 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8309 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8335 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8386 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8387 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8395 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8429 | 93 | — | 0120-giac-3.js |
| functionOfX | 8525 | 8 | — | 0120-giac-3.js |
| outerParens | 8534 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8553 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8612 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8622 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8632 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8645 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8649 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8661 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8663 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8676 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8679 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8699 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8705 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8706 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8713 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8743 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8744 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8748 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8766 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8884 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8931 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9117 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9179 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9211 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9232 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10346 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10360 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10369 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10370 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10387 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10391 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10392 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10404 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10414 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10476 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10516 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10645 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10687 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10694 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10695 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10707 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10708 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10709 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10710 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10716 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10742 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10750 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10816 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10858 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10867 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10876 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10885 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10895 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10909 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10925 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10930 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10942 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10943 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10945 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10948 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10954 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10966 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10967 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10969 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10976 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10994 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11005 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11010 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11024 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11039 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11053 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11054 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11103 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11105 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11148 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11166 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11174 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11195 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11196 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11208 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11221 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11255 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11269 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11422 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11431 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11449 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11458 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11479 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11485 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11506 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11512 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11522 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11537 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11569 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11574 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11613 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11642 | 17 | — | 0150-a-line-of-the.js |
| panel | 11661 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11706 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11775 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11783 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11804 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11809 | 14 | — | 0160-examples.js |
| runStarter | 11823 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11833 | 1 | — | 0160-examples.js |
| useExample | 11975 | 5 | — | 0160-examples.js |
| openExamples | 11980 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12014 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12049 | 7 | — | 0170-catalogs.js |
| catName | 12093 | 1 | — | 0170-catalogs.js |
| openCatalog | 12212 | 73 | — | 0170-catalogs.js |
| catalogRow | 12285 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12319 | 11 | — | 0170-catalogs.js |
| useItem | 12330 | 5 | — | 0170-catalogs.js |
| unitText | 12372 | 5 | — | 0170-catalogs.js |
| loadSugData | 12377 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12384 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12412 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12428 | 15 | — | 0170-catalogs.js |
| unitsIn | 12445 | 14 | — | 0170-catalogs.js |
| unitNote | 12459 | 1 | — | 0170-catalogs.js |
| conversionChips | 12494 | 13 | — | 0170-catalogs.js |
| nameChips | 12509 | 40 | — | 0170-catalogs.js |
| unitCategory | 12550 | 4 | — | 0170-catalogs.js |
| showSuggest | 12554 | 11 | — | 0170-catalogs.js |
| applySuggest | 12566 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12587 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12629 | 62 | — | 0170-catalogs.js |
| argContext | 12696 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12714 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12750 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12778 | 1 | — | 0180-plot.js |
| topParts | 12780 | 12 | — | 0180-plot.js |
| topEquals | 12793 | 9 | — | 0180-plot.js |
| lineItems | 12805 | 28 | — | 0180-plot.js |
| equal2dKey | 12837 | 1 | — | 0180-plot.js |
| equal2dFor | 12838 | 9 | — | 0180-plot.js |
| plotItems | 12847 | 7 | — | 0180-plot.js |
| itemDefines | 12857 | 1 | — | 0180-plot.js |
| boxKind | 12872 | 1 | — | 0180-plot.js |
| tRange | 12874 | 1 | — | 0180-plot.js |
| sampleCurve | 12876 | 27 | — | 0180-plot.js |
| marchCells | 12905 | 48 | — | 0180-plot.js |
| gridAxis | 12953 | 1 | — | 0180-plot.js |
| computeImplicit | 12955 | 50 | — | 0180-plot.js |
| implicitWindow | 13006 | 8 | — | 0180-plot.js |
| shownExpr | 13017 | 1 | — | 0180-plot.js |
| setItems | 13018 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13058 | 1 | — | 0190-sliders.js |
| sliderLetters | 13060 | 10 | — | 0190-sliders.js |
| withSliders | 13071 | 7 | — | 0190-sliders.js |
| sliderOf | 13081 | 9 | — | 0190-sliders.js |
| sliderSet | 13090 | 5 | — | 0190-sliders.js |
| sliderValues | 13095 | 5 | — | 0190-sliders.js |
| sliderShown | 13100 | 1 | — | 0190-sliders.js |
| sliderBox | 13103 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13231 | 22 | — | 0190-sliders.js |
| sliderGif | 13255 | 39 | — | 0190-sliders.js |
| frameWithBand | 13295 | 12 | — | 0190-sliders.js |
| closedCurve | 13309 | 6 | — | 0190-sliders.js |
| selfCrossings | 13321 | 35 | — | 0190-sliders.js |
| crossesItself | 13356 | 38 | — | 0190-sliders.js |
| overlapShare | 13397 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13433 | 1 | — | 0190-sliders.js |
| curveValue | 13434 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13450 | 23 | — | 0190-sliders.js |
| computeCurves | 13473 | 12 | — | 0190-sliders.js |
| curvesBox | 13486 | 8 | — | 0190-sliders.js |
| drawCurves | 13494 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13514 | 10 | — | 0190-sliders.js |
| openPlot | 13524 | 207 | — | 0190-sliders.js |
| openPlotWith | 13739 | 30 | — | 0190-sliders.js |
| askEngine | 13774 | 4 | — | 0190-sliders.js |
| askNumber | 13783 | 4 | — | 0190-sliders.js |
| askText | 13789 | 1 | — | 0190-sliders.js |
| withoutC | 13793 | 8 | — | 0190-sliders.js |
| applyPending | 13802 | 45 | — | 0190-sliders.js |
| compute | 13847 | 98 | — | 0190-sliders.js |
| autoView | 13945 | 50 | — | 0190-sliders.js |
| ctlRoom | 13996 | 4 | — | 0190-sliders.js |
| withoutRoom | 14001 | 5 | — | 0190-sliders.js |
| gifRoom | 14007 | 5 | — | 0190-sliders.js |
| niceStep | 14012 | 6 | — | 0190-sliders.js |
| engineNum | 14019 | 3 | — | 0190-sliders.js |
| fmt | 14023 | 7 | — | 0190-sliders.js |
| gridValues | 14032 | 8 | — | 0190-sliders.js |
| viewOk | 14041 | 4 | — | 0190-sliders.js |
| draw | 14045 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14156 | 27 | — | 0190-sliders.js |
| shortValue | 14185 | 10 | — | 0190-sliders.js |
| zoom | 14195 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14226 | 134 | — | 0190-sliders.js |
| showPoint | 14360 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14386 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14434 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14435 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14440 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14456 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14460 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14461 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14476 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14505 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14515 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14536 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14588 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14593 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14599 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14610 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14621 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14631 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14657 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14673 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14694 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14708 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14727 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14745 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14747 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14760 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14789 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14794 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14807 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14815 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14817 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14837 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14860 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14866 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14873 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14892 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14923 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14935 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14948 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14950 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14955 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14961 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14962 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14964 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14965 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14972 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14983 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15011 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15079 | 62 | — | 0230-area.js |
| syncAreaBox | 15142 | 8 | — | 0230-area.js |
| setAreaOpen | 15152 | 11 | — | 0230-area.js |
| revToggled | 15165 | 11 | — | 0230-area.js |
| revFailed | 15184 | 6 | — | 0230-area.js |
| revLit | 15190 | 1 | — | 0230-area.js |
| revTo3d | 15191 | 25 | — | 0230-area.js |
| revHint | 15218 | 13 | — | 0230-area.js |
| revReady | 15233 | 7 | — | 0230-area.js |
| buildShapes | 15244 | 27 | — | 0230-area.js |
| buildShapes2d | 15271 | 1 | — | 0230-area.js |
| drawShape2d | 15274 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15286 | 23 | — | 0230-area.js |
| areaG | 15309 | 1 | — | 0230-area.js |
| areaTyped | 15313 | 1 | — | 0230-area.js |
| areaPairChanged | 15314 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15386 | 16 | — | 0230-area.js |
| findCrossings | 15406 | 35 | — | 0230-area.js |
| crossingsOver | 15444 | 12 | — | 0230-area.js |
| niceNumber | 15458 | 14 | — | 0230-area.js |
| short | 15472 | 1 | — | 0230-area.js |
| numberPart | 15474 | 4 | — | 0230-area.js |
| splitRoots | 15479 | 8 | — | 0230-area.js |
| computeArea | 15490 | 11 | — | 0230-area.js |
| areaNotDrawn | 15502 | 10 | — | 0230-area.js |
| areaKey | 15513 | 4 | — | 0230-area.js |
| showAreaMode | 15517 | 7 | — | 0230-area.js |
| setAreaMode | 15524 | 11 | — | 0230-area.js |
| revealArea | 15536 | 9 | — | 0230-area.js |
| computeAreaOnly | 15546 | 75 | — | 0230-area.js |
| seriesY | 15623 | 11 | — | 0230-area.js |
| drawArea | 15634 | 88 | — | 0230-area.js |
| fmtK | 15723 | 5 | — | 0230-area.js |
| revState | 15729 | 4 | — | 0230-area.js |
| revUndoable | 15733 | 12 | — | 0230-area.js |
| revRestore | 15745 | 7 | — | 0230-area.js |
| revOpen | 15753 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15772 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15773 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15775 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15780 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15792 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15795 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15810 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15844 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15851 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15859 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15880 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15890 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15894 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15949 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15951 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16089 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16116 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16198 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16342 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16374 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16387 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16403 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16404 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16406 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16418 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16431 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16438 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16442 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16453 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16659 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16676 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16841 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16859 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16862 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16886 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16906 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16913 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16938 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16951 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17017 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17130 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17165 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17178 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17208 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17230 | 1 | — | 0260-volume.js |
| shapeTo3d | 17232 | 7 | — | 0260-volume.js |
| buildVolume3d | 17239 | 143 | — | 0260-volume.js |
| volumeAuto | 17384 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17396 | 6 | — | 0260-volume.js |
| drawSphere | 17404 | 26 | — | 0260-volume.js |
| clearVolume | 17431 | 8 | — | 0260-volume.js |
| setVolumeShade | 17441 | 15 | — | 0260-volume.js |
| solidNow | 17464 | 7 | — | 0260-volume.js |
| showSolidValues | 17471 | 17 | — | 0260-volume.js |
| solidRefresh | 17489 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17494 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17501 | 30 | — | 0260-volume.js |
| volumeSetup | 17532 | 10 | — | 0260-volume.js |
| realRegion | 17552 | 10 | — | 0260-volume.js |
| findRealRegion | 17562 | 58 | — | 0260-volume.js |
| signChanges | 17621 | 9 | — | 0260-volume.js |
| polar | 17630 | 1 | — | 0260-volume.js |
| regionExpr | 17633 | 6 | — | 0260-volume.js |
| regionNumeric | 17641 | 10 | — | 0260-volume.js |
| regionDigits | 17652 | 1 | — | 0260-volume.js |
| regionExact | 17658 | 1 | — | 0260-volume.js |
| regionIntegral | 17661 | 9 | — | 0260-volume.js |
| aboutValue | 17671 | 1 | — | 0260-volume.js |
| computeVolume | 17674 | 32 | — | 0260-volume.js |
| encOffer | 17709 | 9 | — | 0260-volume.js |
| computeSurface | 17720 | 64 | — | 0260-volume.js |
| encD | 17807 | 1 | — | 0260-volume.js |
| encGrid | 17809 | 5 | — | 0260-volume.js |
| encParts | 17815 | 22 | — | 0260-volume.js |
| encEdge | 17839 | 14 | — | 0260-volume.js |
| nearSimples | 17854 | 12 | — | 0260-volume.js |
| nearSimple | 17866 | 1 | — | 0260-volume.js |
| shiftSq | 17868 | 1 | — | 0260-volume.js |
| encValues | 17870 | 1 | — | 0260-volume.js |
| encRound | 17872 | 39 | — | 0260-volume.js |
| encRect | 17913 | 33 | — | 0260-volume.js |
| encSum | 17948 | 28 | — | 0260-volume.js |
| encNumeric | 17978 | 6 | — | 0260-volume.js |
| encText | 17985 | 12 | — | 0260-volume.js |
| encExpr | 17999 | 13 | — | 0260-volume.js |
| encIntegral | 18014 | 20 | — | 0260-volume.js |
| encRegion | 18037 | 34 | — | 0260-volume.js |
| computeEnclosed | 18072 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18162 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18163 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18176 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18188 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18209 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18211 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18311 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18384 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18403 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18410 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18425 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18433 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18439 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18473 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18483 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18495 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18579 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18585 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18594 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18666 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18668 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18677 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18702 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18733 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18799 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18819 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18832 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18843 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18844 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18850 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18900 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18901 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18907 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18931 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18940 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18971 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18978 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18981 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18988 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19006 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19010 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19034 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19041 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19046 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19047 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19231 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19244 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19294 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19302 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19318 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19352 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19370 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19371 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19378 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19384 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19396 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19401 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19416 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19435 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19456 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19506 | 10 | — | 0290-3d-plot-1.js |
| labText | 19517 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19520 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19521 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19532 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19547 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19552 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19571 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19586 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19615 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19617 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19619 | 1 | — | 0290-3d-plot-1.js |
| digits | 19621 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19631 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19635 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19642 | 29 | — | 0290-3d-plot-1.js |
| digText | 19672 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19681 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19683 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19685 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19689 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19701 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19781 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19790 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19806 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19813 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19986 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20013 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20042 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20063 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20075 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20088 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20101 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20159 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20162 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20191 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20269 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20300 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20341 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20386 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20393 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20399 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20408 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20413 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20419 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20420 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20421 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20425 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20426 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20427 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20435 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20487 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20511 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20568 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20598 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20629 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20653 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20660 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20715 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20722 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20933 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20952 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20995 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20998 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20999 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21001 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21005 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21011 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21126 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21175 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21195 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21330 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21343 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21400 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21521 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21686 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21729 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21929 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21950 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21952 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21963 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21982 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22013 | 1 | — | 0310-3d-plot-3.js |
| pp | 22015 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22018 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22025 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22035 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22042 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22080 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22120 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22128 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22135 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22165 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22167 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22174 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22191 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22205 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22280 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22395 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22465 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22494 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22547 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22572 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22631 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22643 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22895 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22899 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23682 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23695 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23716 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23747 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23967 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23968 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23970 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23979 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23980 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23982 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23985 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23986 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23992 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24003 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24004 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24017 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24050 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24064 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24084 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24107 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24131 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24152 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24167 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24187 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24213 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24223 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24247 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24260 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24286 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24823 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24829 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24831 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24850 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24908 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24912 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24918 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24926 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24938 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25142 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25145 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25148 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25149 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25150 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25176 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25183 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25195 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25204 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25224 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25247 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25253 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25257 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25276 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25314 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25358 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25392 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25394 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25395 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25401 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25403 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25415 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25428 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25440 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25451 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25470 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25483 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25505 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25512 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25524 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25529 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25574 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25602 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25617 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25654 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25722 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25942 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25967 | 14 | — | 0380-user-definitions.js |
| noteNames | 25982 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25998 | 27 | — | 0380-user-definitions.js |
| renameDef | 26029 | 9 | — | 0380-user-definitions.js |
| defsNow | 26039 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26045 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26061 | 1 | — | 0380-user-definitions.js |
| openDefs | 26062 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26206 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26214 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26233 | 9 | — | 0390-exchange-rates.js |
| openRates | 26242 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26276 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26286 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26287 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26296 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26307 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26317 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26361 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26382 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26394 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26407 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26420 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26421 | 28 | — | 0400-history-search-selection.js |
| selKey | 26454 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26455 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26479 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26504 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26512 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26541 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26549 | 12 | — | 0400-history-search-selection.js |
| selMore | 26561 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26634 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26639 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26651 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26652 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26668 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26677 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26702 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26727 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26741 | 7 | — | 0410-memory-keys.js |
| showMemory | 26748 | 9 | — | 0410-memory-keys.js |
| memOp | 26763 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26780 | 3 | — | 0410-memory-keys.js |
| memAdd | 26783 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26834 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26851 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26861 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26867 | 5 | — | 0420-what-is-new.js |
| closeNews | 26874 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26875 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26920 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26943 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26944 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26947 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26958 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26960 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26989 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26999 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27004 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27013 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27063 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27065 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27081 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27090 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27099 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27117 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27139 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27157 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27166 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27183 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27186 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27201 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27211 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27222 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27246 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27267 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27268 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27282 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27288 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27294 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27309 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27413 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27420 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27448 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27454 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27463 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27470 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27477 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27479 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27485 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27490 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27495 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27496 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27497 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27506 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27511 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27522 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27529 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27553 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27556 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27573 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27604 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27611 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27614 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27617 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27621 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27632 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27651 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27870 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27888 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27890 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27898 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27901 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27910 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27917 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27924 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27952 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27953 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27957 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27969 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27983 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28045 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28078 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28166 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28179 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28212 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28276 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28278 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28316 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28326 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28330 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28332 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28335 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28339 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28339 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28341 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28342 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28343 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28345 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28347 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28360 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28364 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28365 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28369 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28428 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28438 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28448 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28546 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28620 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28669 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28743 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28783 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28789 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28847 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28854 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28856 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28877 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28880 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28884 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28930 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28949 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28955 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28961 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29007 | 1 | — | 0450-conversion.js |
| fuelFrom | 29008 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29011 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29030 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29032 | 5 | — | 0460-statistics-1.js |
| statNum | 29038 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29053 | 5 | — | 0460-statistics-1.js |
| statVal | 29062 | 4 | — | 0460-statistics-1.js |
| statPlain | 29074 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29085 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29097 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29109 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29122 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29129 | 4 | — | 0460-statistics-1.js |
| statMedian | 29139 | 1 | — | 0460-statistics-1.js |
| statSum | 29143 | 5 | — | 0460-statistics-1.js |
| statOne | 29149 | 17 | — | 0460-statistics-1.js |
| allSame | 29169 | 1 | — | 0460-statistics-1.js |
| statLine | 29172 | 17 | — | 0460-statistics-1.js |
| statR2 | 29191 | 10 | — | 0460-statistics-1.js |
| statModels | 29202 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29321 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29331 | 14 | — | 0460-statistics-1.js |
| slipKey | 29373 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29375 | 155 | — | 0460-statistics-1.js |
| importDecode | 29545 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29562 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29583 | 7 | — | 0460-statistics-1.js |
| importParse | 29591 | 33 | — | 0460-statistics-1.js |
| importFailText | 29624 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29635 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29650 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29725 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29749 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29755 | 2 | — | 0460-statistics-1.js |
| noteWord | 29759 | 1 | — | 0460-statistics-1.js |
| noteUses | 29761 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29775 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30446 | 9 | — | 0460-statistics-1.js |
| DISTS | 30456 | 7 | — | 0460-statistics-1.js |
| distCheck | 30465 | 7 | — | 0460-statistics-1.js |
| distPdf | 30473 | 14 | — | 0460-statistics-1.js |
| distMoments | 30508 | 7 | — | 0470-statistics-2.js |
| distRange | 30515 | 8 | — | 0470-statistics-2.js |
| distExpr | 30529 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30546 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30589 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30617 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30633 | 8 | — | 0470-statistics-2.js |
| tickNum | 30641 | 1 | — | 0470-statistics-2.js |
| binStep | 30645 | 10 | — | 0470-statistics-2.js |
| statPoly | 30656 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30677 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30679 | 1 | — | 0470-statistics-2.js |
| statsNow | 30685 | 1 | — | 0470-statistics-2.js |
| statsWith | 30692 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30704 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30727 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30741 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31479 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31866 | 1 | — | 0480-tools-1.js |
| toolMatches | 31867 | 6 | — | 0480-tools-1.js |
| toolTexts | 31878 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31891 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31900 | 4 | — | 0480-tools-1.js |
| toolMoment | 31909 | 1 | — | 0480-tools-1.js |
| toolCopy | 31910 | 1 | — | 0480-tools-1.js |
| toolKeep | 31911 | 1 | — | 0480-tools-1.js |
| toolMemo | 31913 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31914 | 1 | — | 0480-tools-1.js |
| itApi | 31915 | 8 | — | 0480-tools-1.js |
| loadCAD | 31924 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31930 | 4 | — | 0480-tools-1.js |
| cadApi | 31934 | 12 | — | 0480-tools-1.js |
| openCAD | 31946 | 4 | — | 0480-tools-1.js |
| pickCad | 31952 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31977 | 8 | — | 0480-tools-1.js |
| cadArrived | 31985 | 26 | — | 0480-tools-1.js |
| loadAR | 32012 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32015 | 4 | — | 0480-tools-1.js |
| arApi | 32021 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32028 | 3 | — | 0480-tools-1.js |
| loadTech | 32034 | 4 | — | 0480-tools-1.js |
| jsonOf | 32038 | 1 | — | 0480-tools-1.js |
| techApi | 32039 | 23 | — | 0480-tools-1.js |
| openTech | 32062 | 3 | — | 0480-tools-1.js |
| addToolLine | 32067 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32081 | 1 | — | 0480-tools-1.js |
| itKindOf | 32086 | 15 | — | 0480-tools-1.js |
| itWork | 32101 | 4 | — | 0480-tools-1.js |
| itPreview | 32106 | 8 | — | 0480-tools-1.js |
| itCommit | 32115 | 8 | — | 0480-tools-1.js |
| updateItBand | 32126 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32142 | 3 | — | 0480-tools-1.js |
| useTool | 32145 | 11 | — | 0480-tools-1.js |
| toolRow | 32156 | 5 | — | 0480-tools-1.js |
| openTools | 32161 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32227 | 2 | — | 0480-tools-1.js |
| PV | 32230 | 23 | — | 0480-tools-1.js |
| PHYS | 32255 | 144 | — | 0480-tools-1.js |
| sigDigits | 32400 | 8 | — | 0480-tools-1.js |
| sigRound | 32410 | 13 | — | 0480-tools-1.js |
| unitShow | 32424 | 1 | — | 0480-tools-1.js |
| supNum | 32425 | 1 | — | 0480-tools-1.js |
| unitDim | 32428 | 8 | — | 0480-tools-1.js |
| physValue | 32438 | 15 | — | 0480-tools-1.js |
| physParse | 32454 | 6 | — | 0480-tools-1.js |
| physSolve | 32461 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32502 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32703 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32704 | 1 | — | 0480-tools-1.js |
| prRng | 32707 | 5 | — | 0480-tools-1.js |
| prGcd | 32712 | 1 | — | 0480-tools-1.js |
| prQ | 32713 | 1 | — | 0480-tools-1.js |
| prQtext | 32714 | 1 | — | 0480-tools-1.js |
| prPoly | 32717 | 9 | — | 0480-tools-1.js |
| prMake | 32727 | 75 | — | 0480-tools-1.js |
| prSteps | 32803 | 1 | — | 0480-tools-1.js |
| prAsk | 32804 | 6 | — | 0480-tools-1.js |
| prAnswer | 32811 | 8 | — | 0480-tools-1.js |
| prParts | 32820 | 7 | — | 0480-tools-1.js |
| prJudge | 32828 | 23 | — | 0480-tools-1.js |
| prHint | 32852 | 11 | — | 0480-tools-1.js |
| prRedo | 32863 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32864 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32865 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32869 | 2 | — | 0480-tools-1.js |
| prIsIT | 32871 | 1 | — | 0480-tools-1.js |
| prSub | 32872 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32873 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32874 | 76 | — | 0480-tools-1.js |
| prAskIT | 32950 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32976 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32988 | 18 | — | 0480-tools-1.js |
| prHintIT | 33007 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33035 | 32 | — | 0480-tools-1.js |
| itGoName | 33183 | 6 | — | 0490-tools-2.js |
| itGo | 33189 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33194 | 23 | — | 0490-tools-2.js |
| openITIndex | 33217 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33231 | 13 | — | 0490-tools-2.js |
| prPrint | 33244 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33254 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33364 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33448 | 1 | — | 0490-tools-2.js |
| cardOf | 33457 | 1 | — | 0490-tools-2.js |
| levelName | 33458 | 1 | — | 0490-tools-2.js |
| openLearn | 33459 | 30 | — | 0490-tools-2.js |
| cardGraph | 33490 | 34 | — | 0490-tools-2.js |
| cardExample | 33528 | 18 | — | 0490-tools-2.js |
| cardSection | 33546 | 1 | — | 0490-tools-2.js |
| symLearned | 33563 | 1 | — | 0490-tools-2.js |
| symDictInto | 33564 | 26 | — | 0490-tools-2.js |
| symExample | 33594 | 7 | — | 0490-tools-2.js |
| symSlider | 33602 | 25 | — | 0490-tools-2.js |
| openSymCard | 33628 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33655 | 33 | — | 0490-tools-2.js |
| openCard | 33689 | 34 | — | 0490-tools-2.js |
| autoArgs | 33724 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33734 | 27 | — | 0490-tools-2.js |
| keyWhere | 33765 | 8 | — | 0490-tools-2.js |
| howShown | 33773 | 1 | — | 0490-tools-2.js |
| howGo | 33774 | 1 | — | 0490-tools-2.js |
| howRow | 33775 | 9 | — | 0490-tools-2.js |
| cardForLine | 33785 | 24 | — | 0490-tools-2.js |
| cardKeys | 33810 | 1 | — | 0490-tools-2.js |
| cardHow | 33815 | 7 | — | 0490-tools-2.js |
| lsE | 33823 | 1 | — | 0490-tools-2.js |
| lsS | 33824 | 1 | — | 0490-tools-2.js |
| ownText | 33826 | 1 | — | 0490-tools-2.js |
| lessonFill | 33837 | 10 | — | 0490-tools-2.js |
| prHow | 33849 | 1 | — | 0490-tools-2.js |
| unitSheet | 33852 | 10 | — | 0490-tools-2.js |
| newestLine | 33865 | 1 | — | 0490-tools-2.js |
| openToolId | 33866 | 1 | — | 0490-tools-2.js |
| open3dTry | 33867 | 7 | — | 0490-tools-2.js |
| needLine | 33874 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33875 | 36 | — | 0490-tools-2.js |
| openAppCard | 33911 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33930 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33935 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33943 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33955 | 8 | — | 0500-lists.js |
| openLists | 33963 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33973 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34040 | 2 | — | 0510-result-actions.js |
| copyActs | 34042 | 1 | — | 0510-result-actions.js |
| valueSheet | 34043 | 6 | — | 0510-result-actions.js |
| resultSheet | 34057 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34070 | 7 | — | 0510-result-actions.js |
| keepResult | 34084 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34257 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34462 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34499 | 11 | — | 0520-settings.js |
| fitBar | 34516 | 8 | — | 0520-settings.js |
| fitEntry | 34534 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34550 | 10 | — | 0520-settings.js |
| precisionSheet | 34561 | 14 | — | 0520-settings.js |
| cycle | 34575 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34601 | 5 | — | 0530-about.js |
| shareApp | 34607 | 6 | — | 0530-about.js |
| sendFeedback | 34615 | 9 | — | 0530-about.js |
| openAbout | 34624 | 51 | — | 0530-about.js |
| loadLicenses | 34676 | 10 | — | 0530-about.js |
| openLicenses | 34686 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34716 | 1 | — | 0540-pro.js |
| proPrompt | 34722 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34759 | 5 | — | 0540-pro.js |
| openTerms | 34767 | 1 | — | 0540-pro.js |
| cautionLine | 34773 | 4 | — | 0540-pro.js |
| joinSentences | 34778 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34783 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34795 | 1 | — | 0540-pro.js |
| PRO_LINE | 34797 | 24 | — | 0540-pro.js |
| PRO_INFO | 34822 | 32 | — | 0540-pro.js |
| proFeatures | 34858 | 7 | — | 0540-pro.js |
| proIco | 34888 | 6 | — | 0540-pro.js |
| freeFeatures | 34895 | 6 | — | 0540-pro.js |
| openPro | 34901 | 7 | — | 0540-pro.js |
| proStrip | 34912 | 18 | — | 0540-pro.js |
| fillPro | 34930 | 78 | — | 0540-pro.js |
| buyPro | 35008 | 4 | — | 0540-pro.js |
| restorePro | 35012 | 5 | — | 0540-pro.js |
| proChanged | 35018 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35034 | 30 | — | 0550-export.js |
| plainNumber | 35069 | 4 | — | 0550-export.js |
| clearHistImport | 35081 | 4 | histImport | 0550-export.js |
| importHistory | 35085 | 6 | histImport | 0550-export.js |
| csvContext | 35106 | 6 | — | 0550-export.js |
| readContext | 35112 | 13 | — | 0550-export.js |
| mapSnapshot | 35125 | 1 | — | 0550-export.js |
| fitFormOk | 35130 | 1 | — | 0550-export.js |
| histArith | 35136 | 28 | — | 0550-export.js |
| histValueOk | 35164 | 1 | — | 0550-export.js |
| histDec | 35172 | 1 | — | 0550-export.js |
| histKindCell | 35180 | 1 | — | 0550-export.js |
| histValueCell | 35187 | 1 | — | 0550-export.js |
| histSolFits | 35190 | 9 | — | 0550-export.js |
| histValueFits | 35202 | 21 | — | 0550-export.js |
| histToolFromFile | 35227 | 15 | — | 0550-export.js |
| histKeyExpr | 35243 | 1 | — | 0550-export.js |
| histFromComma | 35245 | 7 | — | 0550-export.js |
| histFromFile | 35256 | 6 | — | 0550-export.js |
| histExprFromFile | 35265 | 4 | — | 0550-export.js |
| histMinute | 35271 | 1 | — | 0550-export.js |
| histFileSame | 35284 | 23 | — | 0550-export.js |
| histAnswerKey | 35310 | 6 | — | 0550-export.js |
| histSameLine | 35319 | 2 | — | 0550-export.js |
| renumberRead | 35325 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35340 | 6 | — | 0550-export.js |
| parseHistoryFile | 35347 | 91 | — | 0550-export.js |
| histCsvKey | 35463 | 1 | — | 0550-export.js |
| readHistoryFile | 35472 | 85 | histPinned | 0550-export.js |
| historyFileText | 35561 | 1 | — | 0550-export.js |
| exportHistory | 35564 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35595 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35600 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35608 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35618 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35624 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35633 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35651 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35681 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35704 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35711 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35746 | 7 | — | 0570-back-pause.js |
| resetKeys | 35757 | 5 | — | 0570-back-pause.js |
| resetSheet | 35762 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35787 | 12 | — | 0570-back-pause.js |
| undoReady | 35801 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35805 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35807 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35810 | 7 | — | 0570-back-pause.js |
| resetAll | 35817 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35847 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35856 | 23 | — | 0570-back-pause.js |
| defsOf | 35879 | 1 | — | 0570-back-pause.js |
| namesGone | 35881 | 10 | — | 0570-back-pause.js |
| putBackLater | 35894 | 7 | — | 0570-back-pause.js |
| lostSheet | 35903 | 10 | — | 0570-back-pause.js |
| resetUndo | 35913 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35974 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35983 | 4 | — | 0570-back-pause.js |
| plainObj | 35987 | 1 | — | 0570-back-pause.js |
| keptInner | 35989 | 1 | — | 0570-back-pause.js |
| nameOk | 35991 | 1 | — | 0570-back-pause.js |
| textOk | 35992 | 1 | — | 0570-back-pause.js |
| defVarOk | 35993 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35994 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35997 | 2 | — | 0570-back-pause.js |
| backupValue | 36000 | 57 | — | 0570-back-pause.js |
| backupCheck | 36060 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36109 | 4 | — | 0570-back-pause.js |
| utf8Size | 36134 | 10 | — | 0570-back-pause.js |
| megabytes | 36144 | 1 | — | 0570-back-pause.js |
| groupedInt | 36145 | 1 | — | 0570-back-pause.js |
| backupOver | 36147 | 35 | — | 0570-back-pause.js |
| backupData | 36183 | 24 | — | 0570-back-pause.js |
| backupExport | 36207 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36244 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36258 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36276 | 13 | — | 0570-back-pause.js |
| backupArrived | 36290 | 7 | — | 0570-back-pause.js |
| backupSheet | 36298 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36328 | 1 | — | 0570-back-pause.js |
| defineEach | 36330 | 12 | — | 0570-back-pause.js |
| backupApply | 36342 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36393 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36394 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36427 | 3 | — | 0580-boot.js |
| activeSkin | 36430 | 1 | — | 0580-boot.js |
| skinFace | 36432 | 6 | — | 0580-boot.js |
| openSettingAt | 36439 | 8 | — | 0580-boot.js |
| openThemes | 36448 | 5 | — | 0580-boot.js |
| closeSkinTip | 36458 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36459 | 21 | skinTip | 0580-boot.js |
| tellBars | 36483 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36493 | 7 | — | 0580-boot.js |
| addKeyHint | 36501 | 4 | — | 0580-boot.js |
| syncKeyHints | 36505 | 6 | — | 0580-boot.js |
| fitKeyHints | 36513 | 13 | — | 0580-boot.js |
| applyTheme | 36527 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36558 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36582 | 20 | — | 0580-boot.js |
| chooseLanguage | 36605 | 5 | — | 0580-boot.js |
| langAutoLabel | 36611 | 5 | — | 0580-boot.js |
| langAutoNote | 36616 | 1 | — | 0580-boot.js |
| setLanguage | 36617 | 25 | — | 0580-boot.js |
| boot | 36666 | 28 | — | 0580-boot.js |
| startupMark | 36699 | 8 | — | 0580-boot.js |
| startEngine | 36707 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
