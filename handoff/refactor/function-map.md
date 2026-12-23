# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,687、ページの関数の一番上の関数 1,611、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22822 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30664 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29698 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24209 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5192 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22566 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25645 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27574 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13447 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34180 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16376 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24861 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21652 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32425 | 193 | tools | 0480-tools-1.js |
| openWhole | 8903 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18970 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31402 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20645 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19736 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16599 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21444 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29298 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11192 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32178 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17162 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25985 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16121 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15874 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14149 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4689 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11353 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27808 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10633 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26155 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8032 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26283 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29571 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12269 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36315 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5169 | 3 | 2 | commit, commitWork |
| stopping | 5169 | 3 | 2 | commit, commitWork |
| skinTip | 36380 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5169 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11726 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12269 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35001 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27012 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34514 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 5169 | 2 | 1 | commitWork |
| flashTimer | 5468 | 2 | 1 | flashRecorded |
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
| casTry | 4689 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4827 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4848 | 64 | — | 0100-giac-1.js |
| whyNone | 4913 | 6 | — | 0100-giac-1.js |
| topArgs | 4920 | 10 | — | 0100-giac-1.js |
| orderNote | 4932 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4935 | 1 | — | 0100-giac-1.js |
| engineForm | 4936 | 1 | — | 0100-giac-1.js |
| exactAgain | 4947 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4958 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4996 | 15 | — | 0100-giac-1.js |
| quantityName | 5011 | 1 | — | 0100-giac-1.js |
| dimText | 5013 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5025 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5030 | 25 | — | 0100-giac-1.js |
| showPreview | 5063 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5075 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5076 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5077 | 36 | — | 0100-giac-1.js |
| inchHint | 5116 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5127 | 1 | — | 0100-giac-1.js |
| symbolNote | 5130 | 20 | — | 0100-giac-1.js |
| inchNote | 5150 | 11 | — | 0100-giac-1.js |
| cutMessage | 5162 | 6 | — | 0100-giac-1.js |
| commit | 5180 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5192 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5462 | 1 | — | 0100-giac-1.js |
| keptStale | 5463 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5465 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5469 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5476 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5520 | 19 | — | 0100-giac-1.js |
| releaseKept | 5541 | 31 | kept | 0100-giac-1.js |
| keptCut | 5578 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5626 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5650 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5660 | 16 | — | 0100-giac-1.js |
| definitionMade | 5676 | 24 | — | 0100-giac-1.js |
| setInput | 5700 | 11 | — | 0100-giac-1.js |
| hasAns | 5717 | 1 | — | 0110-giac-2.js |
| ansResolved | 5718 | 14 | — | 0110-giac-2.js |
| ansAgain | 5737 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5761 | 7 | — | 0110-giac-2.js |
| announce | 5793 | 7 | — | 0110-giac-2.js |
| formBoxes | 5826 | 1 | — | 0110-giac-2.js |
| cfRow | 5828 | 1 | — | 0110-giac-2.js |
| cfCol | 5829 | 1 | — | 0110-giac-2.js |
| cfOp | 5830 | 1 | — | 0110-giac-2.js |
| cfBig | 5831 | 1 | — | 0110-giac-2.js |
| cfT | 5832 | 1 | — | 0110-giac-2.js |
| cfLbl | 5833 | 1 | — | 0110-giac-2.js |
| textWidth | 5933 | 1 | — | 0110-giac-2.js |
| cfTeX | 5935 | 1 | — | 0110-giac-2.js |
| renderTeX | 5936 | 4 | — | 0110-giac-2.js |
| scanBox | 5944 | 11 | — | 0110-giac-2.js |
| boxText | 5956 | 5 | — | 0110-giac-2.js |
| isName | 5961 | 1 | — | 0110-giac-2.js |
| asUnknown | 5964 | 5 | — | 0110-giac-2.js |
| formUnknown | 5972 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5974 | 9 | — | 0110-giac-2.js |
| formVar | 5984 | 5 | — | 0110-giac-2.js |
| formValue | 5989 | 10 | — | 0110-giac-2.js |
| eqNames | 6000 | 4 | — | 0110-giac-2.js |
| countEq | 6004 | 1 | — | 0110-giac-2.js |
| formProblems | 6006 | 36 | — | 0110-giac-2.js |
| formMissing | 6043 | 9 | — | 0110-giac-2.js |
| openForm | 6053 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6176 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6238 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6262 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6312 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6316 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6351 | 7 | — | 0110-giac-2.js |
| showCellPos | 6358 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6363 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6391 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6401 | 1 | — | 0110-giac-2.js |
| buildEquations | 6402 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6436 | 2 | — | 0110-giac-2.js |
| removeEquation | 6438 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6449 | 6 | — | 0110-giac-2.js |
| eqSide | 6456 | 5 | — | 0110-giac-2.js |
| solveExpr | 6461 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6475 | 4 | — | 0110-giac-2.js |
| closeForm | 6479 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6491 | 4 | — | 0110-giac-2.js |
| focusBox | 6498 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6507 | 11 | — | 0110-giac-2.js |
| formEnter | 6521 | 17 | — | 0110-giac-2.js |
| formChanged | 6538 | 68 | — | 0110-giac-2.js |
| revealResult | 6610 | 14 | — | 0110-giac-2.js |
| formInsert | 6625 | 17 | — | 0110-giac-2.js |
| formCalculate | 6642 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6675 | 8 | — | 0110-giac-2.js |
| formRestore | 6683 | 8 | — | 0110-giac-2.js |
| formRemember | 6692 | 19 | — | 0110-giac-2.js |
| keepDraft | 6714 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6719 | 5 | — | 0110-giac-2.js |
| formStep | 6725 | 14 | — | 0110-giac-2.js |
| formClear | 6739 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6750 | 23 | — | 0110-giac-2.js |
| matrixCells | 6774 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6784 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6797 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6814 | 11 | — | 0110-giac-2.js |
| pasteValue | 6827 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6835 | 10 | — | 0110-giac-2.js |
| pastedValues | 6846 | 12 | — | 0110-giac-2.js |
| pasteText | 6860 | 6 | — | 0110-giac-2.js |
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
| graphRoute | 7305 | 32 | — | 0120-giac-3.js |
| graphOf | 7337 | 23 | — | 0120-giac-3.js |
| graphLabel | 7361 | 2 | — | 0120-giac-3.js |
| plottable | 7368 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7377 | 1 | — | 0120-giac-3.js |
| beforeClose | 7379 | 4 | — | 0120-giac-3.js |
| selectBox | 7385 | 17 | — | 0120-giac-3.js |
| firstPart | 7404 | 1 | — | 0120-giac-3.js |
| referenceParts | 7418 | 1 | — | 0120-giac-3.js |
| referenceText | 7419 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7420 | 1 | — | 0120-giac-3.js |
| lineRefs | 7422 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7423 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7450 | 20 | — | 0120-giac-3.js |
| putAns | 7473 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7484 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7486 | 1 | — | 0120-giac-3.js |
| rowValue | 7517 | 8 | — | 0120-giac-3.js |
| insertText | 7528 | 1 | — | 0120-giac-3.js |
| wrapValue | 7529 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7532 | 7 | — | 0120-giac-3.js |
| roundHowText | 7540 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7546 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7552 | 1 | — | 0120-giac-3.js |
| sureZeros | 7557 | 5 | — | 0120-giac-3.js |
| farFrom | 7563 | 8 | — | 0120-giac-3.js |
| halfUlp | 7572 | 1 | — | 0120-giac-3.js |
| keptValue | 7580 | 7 | — | 0120-giac-3.js |
| applyUnc | 7589 | 1 | — | 0120-giac-3.js |
| settlePM | 7594 | 1 | — | 0120-giac-3.js |
| settleUnc | 7599 | 22 | — | 0120-giac-3.js |
| pmRight | 7638 | 1 | — | 0120-giac-3.js |
| lossKind | 7639 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7654 | 1 | — | 0120-giac-3.js |
| lossFound | 7657 | 18 | — | 0120-giac-3.js |
| settleLoss | 7677 | 34 | — | 0120-giac-3.js |
| lossPreview | 7713 | 6 | — | 0120-giac-3.js |
| decParts | 7721 | 1 | — | 0120-giac-3.js |
| sigDigits | 7723 | 1 | — | 0120-giac-3.js |
| roundSig | 7725 | 1 | — | 0120-giac-3.js |
| decAgree | 7727 | 1 | — | 0120-giac-3.js |
| curPrecision | 7729 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7733 | 1 | — | 0120-giac-3.js |
| ansBack | 7749 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7767 | 1 | — | 0120-giac-3.js |
| bigGet | 7773 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7776 | 1 | — | 0120-giac-3.js |
| bigTried | 7777 | 1 | — | 0120-giac-3.js |
| hpGet | 7778 | 1 | — | 0120-giac-3.js |
| selUnc | 7782 | 5 | — | 0120-giac-3.js |
| lineUsable | 7788 | 1 | — | 0120-giac-3.js |
| refApprox | 7790 | 6 | — | 0120-giac-3.js |
| refineRefs | 7800 | 36 | — | 0120-giac-3.js |
| askExact | 7842 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7850 | 10 | — | 0120-giac-3.js |
| knowSure | 7862 | 26 | — | 0120-giac-3.js |
| sureRefs | 7889 | 1 | — | 0120-giac-3.js |
| lineAgain | 7895 | 1 | — | 0120-giac-3.js |
| ungrouped | 7896 | 1 | — | 0120-giac-3.js |
| bigExact | 7897 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7938 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7950 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7956 | 4 | — | 0120-giac-3.js |
| insertResult | 7961 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7999 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8008 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8010 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8016 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8017 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8025 | 1 | — | 0120-giac-3.js |
| renderHistory | 8033 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8072 | 4 | — | 0120-giac-3.js |
| drawOlder | 8076 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8091 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8095 | 12 | — | 0120-giac-3.js |
| historyItem | 8108 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8171 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8197 | 16 | — | 0120-giac-3.js |
| oneItems | 8219 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8220 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8221 | 11 | — | 0120-giac-3.js |
| oneLines | 8232 | 14 | — | 0120-giac-3.js |
| edgeFade | 8248 | 6 | — | 0120-giac-3.js |
| fadeSel | 8258 | 1 | — | 0120-giac-3.js |
| fadesIn | 8259 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8272 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8281 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8307 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8358 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8359 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8367 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8401 | 93 | — | 0120-giac-3.js |
| functionOfX | 8497 | 8 | — | 0120-giac-3.js |
| outerParens | 8506 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8525 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8584 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8594 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8604 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8617 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8621 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8633 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8635 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8648 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8651 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8671 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8677 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8678 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8685 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8715 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8716 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8720 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8738 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8856 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8903 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9089 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9151 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9183 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9204 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10318 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10332 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10335 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10341 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10342 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10359 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10364 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10376 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10386 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10448 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10488 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10617 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10659 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10666 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10667 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10679 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10680 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10681 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10682 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10688 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10714 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10722 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10788 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10830 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10839 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10848 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10857 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10867 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10881 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10897 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10902 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10914 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10915 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10917 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10920 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10926 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10938 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10939 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10941 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10948 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10966 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10977 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10982 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10996 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11011 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11025 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11026 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11028 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11071 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11089 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11097 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11118 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11119 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11131 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11144 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11178 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11192 | 152 | histEdit | 0150-a-line-of-the.js |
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
| inRadians | 11756 | 1 | — | 0160-examples.js |
| useExample | 11898 | 5 | — | 0160-examples.js |
| openExamples | 11903 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11937 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11972 | 7 | — | 0170-catalogs.js |
| catName | 12016 | 1 | — | 0170-catalogs.js |
| openCatalog | 12135 | 73 | — | 0170-catalogs.js |
| catalogRow | 12208 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12242 | 11 | — | 0170-catalogs.js |
| useItem | 12253 | 5 | — | 0170-catalogs.js |
| unitText | 12295 | 5 | — | 0170-catalogs.js |
| loadSugData | 12300 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12307 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12335 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12351 | 15 | — | 0170-catalogs.js |
| unitsIn | 12368 | 14 | — | 0170-catalogs.js |
| unitNote | 12382 | 1 | — | 0170-catalogs.js |
| conversionChips | 12417 | 13 | — | 0170-catalogs.js |
| nameChips | 12432 | 40 | — | 0170-catalogs.js |
| unitCategory | 12473 | 4 | — | 0170-catalogs.js |
| showSuggest | 12477 | 11 | — | 0170-catalogs.js |
| applySuggest | 12489 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12510 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12552 | 62 | — | 0170-catalogs.js |
| argContext | 12619 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12637 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12673 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12701 | 1 | — | 0180-plot.js |
| topParts | 12703 | 12 | — | 0180-plot.js |
| topEquals | 12716 | 9 | — | 0180-plot.js |
| lineItems | 12728 | 28 | — | 0180-plot.js |
| equal2dKey | 12760 | 1 | — | 0180-plot.js |
| equal2dFor | 12761 | 9 | — | 0180-plot.js |
| plotItems | 12770 | 7 | — | 0180-plot.js |
| itemDefines | 12780 | 1 | — | 0180-plot.js |
| boxKind | 12795 | 1 | — | 0180-plot.js |
| tRange | 12797 | 1 | — | 0180-plot.js |
| sampleCurve | 12799 | 27 | — | 0180-plot.js |
| marchCells | 12828 | 48 | — | 0180-plot.js |
| gridAxis | 12876 | 1 | — | 0180-plot.js |
| computeImplicit | 12878 | 50 | — | 0180-plot.js |
| implicitWindow | 12929 | 8 | — | 0180-plot.js |
| shownExpr | 12940 | 1 | — | 0180-plot.js |
| setItems | 12941 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12981 | 1 | — | 0190-sliders.js |
| sliderLetters | 12983 | 10 | — | 0190-sliders.js |
| withSliders | 12994 | 7 | — | 0190-sliders.js |
| sliderOf | 13004 | 9 | — | 0190-sliders.js |
| sliderSet | 13013 | 5 | — | 0190-sliders.js |
| sliderValues | 13018 | 5 | — | 0190-sliders.js |
| sliderShown | 13023 | 1 | — | 0190-sliders.js |
| sliderBox | 13026 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13154 | 22 | — | 0190-sliders.js |
| sliderGif | 13178 | 39 | — | 0190-sliders.js |
| frameWithBand | 13218 | 12 | — | 0190-sliders.js |
| closedCurve | 13232 | 6 | — | 0190-sliders.js |
| selfCrossings | 13244 | 35 | — | 0190-sliders.js |
| crossesItself | 13279 | 38 | — | 0190-sliders.js |
| overlapShare | 13320 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13356 | 1 | — | 0190-sliders.js |
| curveValue | 13357 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13373 | 23 | — | 0190-sliders.js |
| computeCurves | 13396 | 12 | — | 0190-sliders.js |
| curvesBox | 13409 | 8 | — | 0190-sliders.js |
| drawCurves | 13417 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13437 | 10 | — | 0190-sliders.js |
| openPlot | 13447 | 207 | — | 0190-sliders.js |
| openPlotWith | 13662 | 30 | — | 0190-sliders.js |
| askEngine | 13697 | 4 | — | 0190-sliders.js |
| askNumber | 13706 | 4 | — | 0190-sliders.js |
| askText | 13712 | 1 | — | 0190-sliders.js |
| withoutC | 13716 | 8 | — | 0190-sliders.js |
| applyPending | 13725 | 45 | — | 0190-sliders.js |
| compute | 13770 | 98 | — | 0190-sliders.js |
| autoView | 13868 | 50 | — | 0190-sliders.js |
| ctlRoom | 13919 | 4 | — | 0190-sliders.js |
| withoutRoom | 13924 | 5 | — | 0190-sliders.js |
| gifRoom | 13930 | 5 | — | 0190-sliders.js |
| niceStep | 13935 | 6 | — | 0190-sliders.js |
| engineNum | 13942 | 3 | — | 0190-sliders.js |
| fmt | 13946 | 7 | — | 0190-sliders.js |
| gridValues | 13955 | 8 | — | 0190-sliders.js |
| viewOk | 13964 | 4 | — | 0190-sliders.js |
| draw | 13968 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14079 | 27 | — | 0190-sliders.js |
| shortValue | 14108 | 10 | — | 0190-sliders.js |
| zoom | 14118 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14149 | 134 | — | 0190-sliders.js |
| showPoint | 14283 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14309 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14357 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14358 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14363 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14379 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14383 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14384 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14399 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14428 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14438 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14459 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14515 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14522 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14533 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14544 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14554 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14580 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14596 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14617 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14624 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14631 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14650 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14668 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14670 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14683 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14710 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14712 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14717 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14740 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14760 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14783 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14789 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14796 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14815 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14846 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14858 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14871 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14873 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14878 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14884 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14885 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14887 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14888 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14895 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14906 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14934 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15002 | 62 | — | 0230-area.js |
| syncAreaBox | 15065 | 8 | — | 0230-area.js |
| setAreaOpen | 15075 | 11 | — | 0230-area.js |
| revToggled | 15088 | 11 | — | 0230-area.js |
| revFailed | 15107 | 6 | — | 0230-area.js |
| revLit | 15113 | 1 | — | 0230-area.js |
| revTo3d | 15114 | 25 | — | 0230-area.js |
| revHint | 15141 | 13 | — | 0230-area.js |
| revReady | 15156 | 7 | — | 0230-area.js |
| buildShapes | 15167 | 27 | — | 0230-area.js |
| buildShapes2d | 15194 | 1 | — | 0230-area.js |
| drawShape2d | 15197 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15209 | 23 | — | 0230-area.js |
| areaG | 15232 | 1 | — | 0230-area.js |
| areaTyped | 15236 | 1 | — | 0230-area.js |
| areaPairChanged | 15237 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15309 | 16 | — | 0230-area.js |
| findCrossings | 15329 | 35 | — | 0230-area.js |
| crossingsOver | 15367 | 12 | — | 0230-area.js |
| niceNumber | 15381 | 14 | — | 0230-area.js |
| short | 15395 | 1 | — | 0230-area.js |
| numberPart | 15397 | 4 | — | 0230-area.js |
| splitRoots | 15402 | 8 | — | 0230-area.js |
| computeArea | 15413 | 11 | — | 0230-area.js |
| areaNotDrawn | 15425 | 10 | — | 0230-area.js |
| areaKey | 15436 | 4 | — | 0230-area.js |
| showAreaMode | 15440 | 7 | — | 0230-area.js |
| setAreaMode | 15447 | 11 | — | 0230-area.js |
| revealArea | 15459 | 9 | — | 0230-area.js |
| computeAreaOnly | 15469 | 75 | — | 0230-area.js |
| seriesY | 15546 | 11 | — | 0230-area.js |
| drawArea | 15557 | 88 | — | 0230-area.js |
| fmtK | 15646 | 5 | — | 0230-area.js |
| revState | 15652 | 4 | — | 0230-area.js |
| revUndoable | 15656 | 12 | — | 0230-area.js |
| revRestore | 15668 | 7 | — | 0230-area.js |
| revOpen | 15676 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15695 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15696 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15698 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15703 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15715 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15718 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15733 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15767 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15774 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15782 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15803 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15813 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15817 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15872 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15874 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16012 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16039 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16121 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16265 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16297 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16310 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16326 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16327 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16329 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16341 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16354 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16361 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16365 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16376 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16582 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16599 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16764 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16782 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16785 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16809 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16829 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16836 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16861 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16874 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16940 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17053 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17088 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17101 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17131 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17153 | 1 | — | 0260-volume.js |
| shapeTo3d | 17155 | 7 | — | 0260-volume.js |
| buildVolume3d | 17162 | 143 | — | 0260-volume.js |
| volumeAuto | 17307 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17319 | 6 | — | 0260-volume.js |
| drawSphere | 17327 | 26 | — | 0260-volume.js |
| clearVolume | 17354 | 8 | — | 0260-volume.js |
| setVolumeShade | 17364 | 15 | — | 0260-volume.js |
| solidNow | 17387 | 7 | — | 0260-volume.js |
| showSolidValues | 17394 | 17 | — | 0260-volume.js |
| solidRefresh | 17412 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17417 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17424 | 30 | — | 0260-volume.js |
| volumeSetup | 17455 | 10 | — | 0260-volume.js |
| realRegion | 17475 | 10 | — | 0260-volume.js |
| findRealRegion | 17485 | 58 | — | 0260-volume.js |
| signChanges | 17544 | 9 | — | 0260-volume.js |
| polar | 17553 | 1 | — | 0260-volume.js |
| regionExpr | 17556 | 6 | — | 0260-volume.js |
| regionNumeric | 17564 | 10 | — | 0260-volume.js |
| regionDigits | 17575 | 1 | — | 0260-volume.js |
| regionExact | 17581 | 1 | — | 0260-volume.js |
| regionIntegral | 17584 | 9 | — | 0260-volume.js |
| aboutValue | 17594 | 1 | — | 0260-volume.js |
| computeVolume | 17597 | 32 | — | 0260-volume.js |
| encOffer | 17632 | 9 | — | 0260-volume.js |
| computeSurface | 17643 | 64 | — | 0260-volume.js |
| encD | 17730 | 1 | — | 0260-volume.js |
| encGrid | 17732 | 5 | — | 0260-volume.js |
| encParts | 17738 | 22 | — | 0260-volume.js |
| encEdge | 17762 | 14 | — | 0260-volume.js |
| nearSimples | 17777 | 12 | — | 0260-volume.js |
| nearSimple | 17789 | 1 | — | 0260-volume.js |
| shiftSq | 17791 | 1 | — | 0260-volume.js |
| encValues | 17793 | 1 | — | 0260-volume.js |
| encRound | 17795 | 39 | — | 0260-volume.js |
| encRect | 17836 | 33 | — | 0260-volume.js |
| encSum | 17871 | 28 | — | 0260-volume.js |
| encNumeric | 17901 | 6 | — | 0260-volume.js |
| encText | 17908 | 12 | — | 0260-volume.js |
| encExpr | 17922 | 13 | — | 0260-volume.js |
| encIntegral | 17937 | 20 | — | 0260-volume.js |
| encRegion | 17960 | 34 | — | 0260-volume.js |
| computeEnclosed | 17995 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18085 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18086 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18099 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18111 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18132 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18134 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18234 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18307 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18324 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18324 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18326 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18333 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18348 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18356 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18362 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18396 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18406 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18418 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18502 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18508 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18517 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18589 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18591 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18600 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18625 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18656 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18722 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18742 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18755 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18766 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18767 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18773 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18823 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18824 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18830 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18854 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18863 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18894 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18901 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18904 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18911 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18929 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18933 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18957 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18964 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18969 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18970 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19154 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19167 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19217 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19225 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19241 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19275 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19293 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19294 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19301 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19307 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19319 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19324 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19339 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19358 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19379 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19429 | 10 | — | 0290-3d-plot-1.js |
| labText | 19440 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19443 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19444 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19455 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19470 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19475 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19494 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19509 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19538 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19540 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19542 | 1 | — | 0290-3d-plot-1.js |
| digits | 19544 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19554 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19558 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19565 | 29 | — | 0290-3d-plot-1.js |
| digText | 19595 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19604 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19606 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19608 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19612 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19624 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19704 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19713 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19729 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19736 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19909 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19936 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19965 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19986 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19998 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20011 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20024 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20082 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20085 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20114 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20192 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20223 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20264 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20309 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20316 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20322 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20331 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20336 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20342 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20343 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20344 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20348 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20349 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20350 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20358 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20410 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20434 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20491 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20521 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20552 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20576 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20583 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20638 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20645 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20856 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20875 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20918 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20921 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20922 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20924 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20928 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20934 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21049 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21098 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21118 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21253 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21266 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21323 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21444 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21609 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21652 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21852 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21873 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21875 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21886 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21905 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21936 | 1 | — | 0310-3d-plot-3.js |
| pp | 21938 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21941 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21948 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21958 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21965 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22003 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22043 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22051 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22058 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22088 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22090 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22097 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22114 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22128 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22203 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22318 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22388 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22417 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22470 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22495 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22554 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22566 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22818 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22822 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23605 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23618 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23639 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23670 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23890 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23891 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23893 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23902 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23903 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23908 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23909 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23915 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23926 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23927 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23940 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23973 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23987 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24007 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24030 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24054 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24075 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24090 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24110 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24136 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24146 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24170 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24183 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24209 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24746 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24752 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24754 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24773 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24831 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24835 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24841 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24849 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24861 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25065 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25068 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25071 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25072 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25073 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25099 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25106 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25118 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25127 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25147 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25170 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25176 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25180 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25199 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25237 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25281 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25317 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25318 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25324 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25326 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25338 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25351 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25363 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25374 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25393 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25406 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25428 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25435 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25447 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25452 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25497 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25525 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25540 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25577 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25645 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25865 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25890 | 14 | — | 0380-user-definitions.js |
| noteNames | 25905 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25921 | 27 | — | 0380-user-definitions.js |
| renameDef | 25952 | 9 | — | 0380-user-definitions.js |
| defsNow | 25962 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25968 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25984 | 1 | — | 0380-user-definitions.js |
| openDefs | 25985 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26129 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26137 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26156 | 9 | — | 0390-exchange-rates.js |
| openRates | 26165 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26199 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26209 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26210 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26219 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26230 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26240 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26284 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26305 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26317 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26330 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26343 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26344 | 28 | — | 0400-history-search-selection.js |
| selKey | 26377 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26378 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26402 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26427 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26435 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26464 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26472 | 12 | — | 0400-history-search-selection.js |
| selMore | 26484 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26557 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26562 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26574 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26575 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26591 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26600 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26625 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26650 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26664 | 7 | — | 0410-memory-keys.js |
| showMemory | 26671 | 9 | — | 0410-memory-keys.js |
| memOp | 26686 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26703 | 3 | — | 0410-memory-keys.js |
| memAdd | 26706 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26757 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26774 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26784 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26790 | 5 | — | 0420-what-is-new.js |
| closeNews | 26797 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26798 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26843 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26866 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26867 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26870 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26881 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26883 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26912 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26922 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26927 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26936 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26986 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26988 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27004 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27013 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27022 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27040 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27062 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27080 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27089 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27106 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27109 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27124 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27134 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27145 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27169 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27190 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27191 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27205 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27211 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27217 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27232 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27336 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27343 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27371 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27377 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27386 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27393 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27400 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27402 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27408 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27413 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27418 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27419 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27420 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27429 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27434 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27445 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27452 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27476 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27479 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27496 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27527 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27534 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27537 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27540 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27544 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27555 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27574 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27793 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27811 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27813 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27821 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27824 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27833 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27840 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27847 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27875 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27876 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27880 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27892 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27906 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27968 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28001 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28089 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28102 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28135 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28199 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28201 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28239 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28270 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28292 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28351 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28361 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28371 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28469 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28543 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28592 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28666 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28706 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28712 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28770 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28777 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28779 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28800 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28803 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28807 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28853 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28872 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28878 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28884 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28930 | 1 | — | 0450-conversion.js |
| fuelFrom | 28931 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28934 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28953 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28955 | 5 | — | 0460-statistics-1.js |
| statNum | 28961 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28976 | 5 | — | 0460-statistics-1.js |
| statVal | 28985 | 4 | — | 0460-statistics-1.js |
| statPlain | 28997 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29008 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29020 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29032 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29045 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29052 | 4 | — | 0460-statistics-1.js |
| statMedian | 29062 | 1 | — | 0460-statistics-1.js |
| statSum | 29066 | 5 | — | 0460-statistics-1.js |
| statOne | 29072 | 17 | — | 0460-statistics-1.js |
| allSame | 29092 | 1 | — | 0460-statistics-1.js |
| statLine | 29095 | 17 | — | 0460-statistics-1.js |
| statR2 | 29114 | 10 | — | 0460-statistics-1.js |
| statModels | 29125 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29244 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29254 | 14 | — | 0460-statistics-1.js |
| slipKey | 29296 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29298 | 155 | — | 0460-statistics-1.js |
| importDecode | 29468 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29485 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29506 | 7 | — | 0460-statistics-1.js |
| importParse | 29514 | 33 | — | 0460-statistics-1.js |
| importFailText | 29547 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29558 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29573 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29648 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29672 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29678 | 2 | — | 0460-statistics-1.js |
| noteWord | 29682 | 1 | — | 0460-statistics-1.js |
| noteUses | 29684 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29698 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30369 | 9 | — | 0460-statistics-1.js |
| DISTS | 30379 | 7 | — | 0460-statistics-1.js |
| distCheck | 30388 | 7 | — | 0460-statistics-1.js |
| distPdf | 30396 | 14 | — | 0460-statistics-1.js |
| distMoments | 30431 | 7 | — | 0470-statistics-2.js |
| distRange | 30438 | 8 | — | 0470-statistics-2.js |
| distExpr | 30452 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30469 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30512 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30540 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30556 | 8 | — | 0470-statistics-2.js |
| tickNum | 30564 | 1 | — | 0470-statistics-2.js |
| binStep | 30568 | 10 | — | 0470-statistics-2.js |
| statPoly | 30579 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30600 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30602 | 1 | — | 0470-statistics-2.js |
| statsNow | 30608 | 1 | — | 0470-statistics-2.js |
| statsWith | 30615 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30627 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30650 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30664 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31402 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31789 | 1 | — | 0480-tools-1.js |
| toolMatches | 31790 | 6 | — | 0480-tools-1.js |
| toolTexts | 31801 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31814 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31823 | 4 | — | 0480-tools-1.js |
| toolMoment | 31832 | 1 | — | 0480-tools-1.js |
| toolCopy | 31833 | 1 | — | 0480-tools-1.js |
| toolKeep | 31834 | 1 | — | 0480-tools-1.js |
| toolMemo | 31836 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31837 | 1 | — | 0480-tools-1.js |
| itApi | 31838 | 8 | — | 0480-tools-1.js |
| loadCAD | 31847 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31853 | 4 | — | 0480-tools-1.js |
| cadApi | 31857 | 12 | — | 0480-tools-1.js |
| openCAD | 31869 | 4 | — | 0480-tools-1.js |
| pickCad | 31875 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31900 | 8 | — | 0480-tools-1.js |
| cadArrived | 31908 | 26 | — | 0480-tools-1.js |
| loadAR | 31935 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31938 | 4 | — | 0480-tools-1.js |
| arApi | 31944 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31951 | 3 | — | 0480-tools-1.js |
| loadTech | 31957 | 4 | — | 0480-tools-1.js |
| jsonOf | 31961 | 1 | — | 0480-tools-1.js |
| techApi | 31962 | 23 | — | 0480-tools-1.js |
| openTech | 31985 | 3 | — | 0480-tools-1.js |
| addToolLine | 31990 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32004 | 1 | — | 0480-tools-1.js |
| itKindOf | 32009 | 15 | — | 0480-tools-1.js |
| itWork | 32024 | 4 | — | 0480-tools-1.js |
| itPreview | 32029 | 8 | — | 0480-tools-1.js |
| itCommit | 32038 | 8 | — | 0480-tools-1.js |
| updateItBand | 32049 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32065 | 3 | — | 0480-tools-1.js |
| useTool | 32068 | 11 | — | 0480-tools-1.js |
| toolRow | 32079 | 5 | — | 0480-tools-1.js |
| openTools | 32084 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32150 | 2 | — | 0480-tools-1.js |
| PV | 32153 | 23 | — | 0480-tools-1.js |
| PHYS | 32178 | 144 | — | 0480-tools-1.js |
| sigDigits | 32323 | 8 | — | 0480-tools-1.js |
| sigRound | 32333 | 13 | — | 0480-tools-1.js |
| unitShow | 32347 | 1 | — | 0480-tools-1.js |
| supNum | 32348 | 1 | — | 0480-tools-1.js |
| unitDim | 32351 | 8 | — | 0480-tools-1.js |
| physValue | 32361 | 15 | — | 0480-tools-1.js |
| physParse | 32377 | 6 | — | 0480-tools-1.js |
| physSolve | 32384 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32425 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32626 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32627 | 1 | — | 0480-tools-1.js |
| prRng | 32630 | 5 | — | 0480-tools-1.js |
| prGcd | 32635 | 1 | — | 0480-tools-1.js |
| prQ | 32636 | 1 | — | 0480-tools-1.js |
| prQtext | 32637 | 1 | — | 0480-tools-1.js |
| prPoly | 32640 | 9 | — | 0480-tools-1.js |
| prMake | 32650 | 75 | — | 0480-tools-1.js |
| prSteps | 32726 | 1 | — | 0480-tools-1.js |
| prAsk | 32727 | 6 | — | 0480-tools-1.js |
| prAnswer | 32734 | 8 | — | 0480-tools-1.js |
| prParts | 32743 | 7 | — | 0480-tools-1.js |
| prJudge | 32751 | 23 | — | 0480-tools-1.js |
| prHint | 32775 | 11 | — | 0480-tools-1.js |
| prRedo | 32786 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32787 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32788 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32792 | 2 | — | 0480-tools-1.js |
| prIsIT | 32794 | 1 | — | 0480-tools-1.js |
| prSub | 32795 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32796 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32797 | 76 | — | 0480-tools-1.js |
| prAskIT | 32873 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32899 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32911 | 18 | — | 0480-tools-1.js |
| prHintIT | 32930 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32958 | 32 | — | 0480-tools-1.js |
| itGoName | 33106 | 6 | — | 0490-tools-2.js |
| itGo | 33112 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33117 | 23 | — | 0490-tools-2.js |
| openITIndex | 33140 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33154 | 13 | — | 0490-tools-2.js |
| prPrint | 33167 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33177 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33287 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33371 | 1 | — | 0490-tools-2.js |
| cardOf | 33380 | 1 | — | 0490-tools-2.js |
| levelName | 33381 | 1 | — | 0490-tools-2.js |
| openLearn | 33382 | 30 | — | 0490-tools-2.js |
| cardGraph | 33413 | 34 | — | 0490-tools-2.js |
| cardExample | 33451 | 18 | — | 0490-tools-2.js |
| cardSection | 33469 | 1 | — | 0490-tools-2.js |
| symLearned | 33486 | 1 | — | 0490-tools-2.js |
| symDictInto | 33487 | 26 | — | 0490-tools-2.js |
| symExample | 33517 | 7 | — | 0490-tools-2.js |
| symSlider | 33525 | 25 | — | 0490-tools-2.js |
| openSymCard | 33551 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33578 | 33 | — | 0490-tools-2.js |
| openCard | 33612 | 34 | — | 0490-tools-2.js |
| autoArgs | 33647 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33657 | 27 | — | 0490-tools-2.js |
| keyWhere | 33688 | 8 | — | 0490-tools-2.js |
| howShown | 33696 | 1 | — | 0490-tools-2.js |
| howGo | 33697 | 1 | — | 0490-tools-2.js |
| howRow | 33698 | 9 | — | 0490-tools-2.js |
| cardForLine | 33708 | 24 | — | 0490-tools-2.js |
| cardKeys | 33733 | 1 | — | 0490-tools-2.js |
| cardHow | 33738 | 7 | — | 0490-tools-2.js |
| lsE | 33746 | 1 | — | 0490-tools-2.js |
| lsS | 33747 | 1 | — | 0490-tools-2.js |
| ownText | 33749 | 1 | — | 0490-tools-2.js |
| lessonFill | 33760 | 10 | — | 0490-tools-2.js |
| prHow | 33772 | 1 | — | 0490-tools-2.js |
| unitSheet | 33775 | 10 | — | 0490-tools-2.js |
| newestLine | 33788 | 1 | — | 0490-tools-2.js |
| openToolId | 33789 | 1 | — | 0490-tools-2.js |
| open3dTry | 33790 | 7 | — | 0490-tools-2.js |
| needLine | 33797 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33798 | 36 | — | 0490-tools-2.js |
| openAppCard | 33834 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33853 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33858 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33866 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33878 | 8 | — | 0500-lists.js |
| openLists | 33886 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33896 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33963 | 2 | — | 0510-result-actions.js |
| copyActs | 33965 | 1 | — | 0510-result-actions.js |
| valueSheet | 33966 | 6 | — | 0510-result-actions.js |
| resultSheet | 33980 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33993 | 7 | — | 0510-result-actions.js |
| keepResult | 34007 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34180 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34385 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34422 | 11 | — | 0520-settings.js |
| fitBar | 34439 | 8 | — | 0520-settings.js |
| fitEntry | 34457 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34473 | 10 | — | 0520-settings.js |
| precisionSheet | 34484 | 14 | — | 0520-settings.js |
| cycle | 34498 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34524 | 5 | — | 0530-about.js |
| shareApp | 34530 | 6 | — | 0530-about.js |
| sendFeedback | 34538 | 9 | — | 0530-about.js |
| openAbout | 34547 | 51 | — | 0530-about.js |
| loadLicenses | 34599 | 10 | — | 0530-about.js |
| openLicenses | 34609 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34639 | 1 | — | 0540-pro.js |
| proPrompt | 34645 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34682 | 5 | — | 0540-pro.js |
| openTerms | 34690 | 1 | — | 0540-pro.js |
| cautionLine | 34696 | 4 | — | 0540-pro.js |
| joinSentences | 34701 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34706 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34718 | 1 | — | 0540-pro.js |
| PRO_LINE | 34720 | 24 | — | 0540-pro.js |
| PRO_INFO | 34745 | 32 | — | 0540-pro.js |
| proFeatures | 34781 | 7 | — | 0540-pro.js |
| proIco | 34811 | 6 | — | 0540-pro.js |
| freeFeatures | 34818 | 6 | — | 0540-pro.js |
| openPro | 34824 | 7 | — | 0540-pro.js |
| proStrip | 34835 | 18 | — | 0540-pro.js |
| fillPro | 34853 | 78 | — | 0540-pro.js |
| buyPro | 34931 | 4 | — | 0540-pro.js |
| restorePro | 34935 | 5 | — | 0540-pro.js |
| proChanged | 34941 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34957 | 30 | — | 0550-export.js |
| plainNumber | 34992 | 4 | — | 0550-export.js |
| clearHistImport | 35004 | 4 | histImport | 0550-export.js |
| importHistory | 35008 | 6 | histImport | 0550-export.js |
| csvContext | 35029 | 6 | — | 0550-export.js |
| readContext | 35035 | 13 | — | 0550-export.js |
| mapSnapshot | 35048 | 1 | — | 0550-export.js |
| fitFormOk | 35053 | 1 | — | 0550-export.js |
| histArith | 35059 | 28 | — | 0550-export.js |
| histValueOk | 35087 | 1 | — | 0550-export.js |
| histDec | 35095 | 1 | — | 0550-export.js |
| histKindCell | 35103 | 1 | — | 0550-export.js |
| histValueCell | 35110 | 1 | — | 0550-export.js |
| histSolFits | 35113 | 9 | — | 0550-export.js |
| histValueFits | 35125 | 21 | — | 0550-export.js |
| histToolFromFile | 35150 | 15 | — | 0550-export.js |
| histKeyExpr | 35166 | 1 | — | 0550-export.js |
| histFromComma | 35168 | 7 | — | 0550-export.js |
| histFromFile | 35179 | 6 | — | 0550-export.js |
| histExprFromFile | 35188 | 4 | — | 0550-export.js |
| histMinute | 35194 | 1 | — | 0550-export.js |
| histFileSame | 35207 | 23 | — | 0550-export.js |
| histAnswerKey | 35233 | 6 | — | 0550-export.js |
| histSameLine | 35242 | 2 | — | 0550-export.js |
| renumberRead | 35248 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35263 | 6 | — | 0550-export.js |
| parseHistoryFile | 35270 | 91 | — | 0550-export.js |
| histCsvKey | 35386 | 1 | — | 0550-export.js |
| readHistoryFile | 35395 | 85 | histPinned | 0550-export.js |
| historyFileText | 35484 | 1 | — | 0550-export.js |
| exportHistory | 35487 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35518 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35523 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35531 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35541 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35547 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35556 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35574 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35604 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35627 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35634 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35669 | 7 | — | 0570-back-pause.js |
| resetKeys | 35680 | 5 | — | 0570-back-pause.js |
| resetSheet | 35685 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35710 | 12 | — | 0570-back-pause.js |
| undoReady | 35724 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35728 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35730 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35733 | 7 | — | 0570-back-pause.js |
| resetAll | 35740 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35770 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35779 | 23 | — | 0570-back-pause.js |
| defsOf | 35802 | 1 | — | 0570-back-pause.js |
| namesGone | 35804 | 10 | — | 0570-back-pause.js |
| putBackLater | 35817 | 7 | — | 0570-back-pause.js |
| lostSheet | 35826 | 10 | — | 0570-back-pause.js |
| resetUndo | 35836 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35897 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35906 | 4 | — | 0570-back-pause.js |
| plainObj | 35910 | 1 | — | 0570-back-pause.js |
| keptInner | 35912 | 1 | — | 0570-back-pause.js |
| nameOk | 35914 | 1 | — | 0570-back-pause.js |
| textOk | 35915 | 1 | — | 0570-back-pause.js |
| defVarOk | 35916 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35917 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35920 | 2 | — | 0570-back-pause.js |
| backupValue | 35923 | 57 | — | 0570-back-pause.js |
| backupCheck | 35983 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36032 | 4 | — | 0570-back-pause.js |
| utf8Size | 36057 | 10 | — | 0570-back-pause.js |
| megabytes | 36067 | 1 | — | 0570-back-pause.js |
| groupedInt | 36068 | 1 | — | 0570-back-pause.js |
| backupOver | 36070 | 35 | — | 0570-back-pause.js |
| backupData | 36106 | 24 | — | 0570-back-pause.js |
| backupExport | 36130 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36167 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36181 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36199 | 13 | — | 0570-back-pause.js |
| backupArrived | 36213 | 7 | — | 0570-back-pause.js |
| backupSheet | 36221 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36251 | 1 | — | 0570-back-pause.js |
| defineEach | 36253 | 12 | — | 0570-back-pause.js |
| backupApply | 36265 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36316 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36317 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36350 | 3 | — | 0580-boot.js |
| activeSkin | 36353 | 1 | — | 0580-boot.js |
| skinFace | 36355 | 6 | — | 0580-boot.js |
| openSettingAt | 36362 | 8 | — | 0580-boot.js |
| openThemes | 36371 | 5 | — | 0580-boot.js |
| closeSkinTip | 36381 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36382 | 21 | skinTip | 0580-boot.js |
| tellBars | 36406 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36416 | 7 | — | 0580-boot.js |
| addKeyHint | 36424 | 4 | — | 0580-boot.js |
| syncKeyHints | 36428 | 6 | — | 0580-boot.js |
| fitKeyHints | 36436 | 13 | — | 0580-boot.js |
| applyTheme | 36450 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36481 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36505 | 20 | — | 0580-boot.js |
| chooseLanguage | 36528 | 5 | — | 0580-boot.js |
| langAutoLabel | 36534 | 5 | — | 0580-boot.js |
| langAutoNote | 36539 | 1 | — | 0580-boot.js |
| setLanguage | 36540 | 25 | — | 0580-boot.js |
| boot | 36589 | 28 | — | 0580-boot.js |
| startupMark | 36622 | 8 | — | 0580-boot.js |
| startEngine | 36630 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
