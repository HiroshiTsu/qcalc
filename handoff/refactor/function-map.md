# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,572、ページの関数の一番上の関数 1,609、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22707 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30549 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29583 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24094 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5013 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22451 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25530 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27459 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13332 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34065 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16261 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24746 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21537 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32310 | 193 | tools | 0480-tools-1.js |
| openWhole | 8735 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18855 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31287 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20530 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19621 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16484 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21329 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29183 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11077 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32063 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17047 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25870 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16006 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4492 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15759 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14034 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11238 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27693 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10465 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26040 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7864 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26168 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29456 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12154 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36200 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4982 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4982 | 3 | 2 | commit, commitWork |
| skinTip | 36265 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4982 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11611 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12154 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34886 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26897 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34399 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 4982 | 2 | 1 | commitWork |
| flashTimer | 5295 | 2 | 1 | flashRecorded |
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
| fitLines | 4077 | 33 | — | 0090-elements-2.js |
| isMathWord | 4113 | 1 | — | 0090-elements-2.js |
| mathResult | 4116 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4256 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4257 | 6 | — | 0090-elements-2.js |
| localMessage | 4263 | 13 | — | 0090-elements-2.js |
| sayable | 4284 | 1 | — | 0090-elements-2.js |
| POLE | 4285 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4286 | 1 | — | 0090-elements-2.js |
| typedCall | 4288 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4292 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4303 | 1 | — | 0100-giac-1.js |
| casKind | 4307 | 4 | — | 0100-giac-1.js |
| lateReply | 4311 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4313 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4324 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4325 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4335 | 7 | — | 0100-giac-1.js |
| casHint | 4343 | 13 | — | 0100-giac-1.js |
| casLoad | 4359 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4363 | 9 | — | 0100-giac-1.js |
| casFailText | 4374 | 1 | — | 0100-giac-1.js |
| casPlain | 4381 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4382 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4387 | 6 | — | 0100-giac-1.js |
| casChecks | 4396 | 1 | — | 0100-giac-1.js |
| casSame | 4397 | 1 | — | 0100-giac-1.js |
| casClose | 4397 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4398 | 1 | — | 0100-giac-1.js |
| casCheck | 4398 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4405 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4435 | 21 | — | 0100-giac-1.js |
| casAngled | 4461 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4467 | 12 | — | 0100-giac-1.js |
| casSigned | 4482 | 9 | — | 0100-giac-1.js |
| casTry | 4492 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4638 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4661 | 64 | — | 0100-giac-1.js |
| whyNone | 4726 | 6 | — | 0100-giac-1.js |
| topArgs | 4733 | 10 | — | 0100-giac-1.js |
| orderNote | 4745 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4748 | 1 | — | 0100-giac-1.js |
| engineForm | 4749 | 1 | — | 0100-giac-1.js |
| exactAgain | 4760 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4771 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4809 | 15 | — | 0100-giac-1.js |
| quantityName | 4824 | 1 | — | 0100-giac-1.js |
| dimText | 4826 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4838 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4843 | 25 | — | 0100-giac-1.js |
| showPreview | 4876 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4888 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4889 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4890 | 36 | — | 0100-giac-1.js |
| inchHint | 4929 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4940 | 1 | — | 0100-giac-1.js |
| symbolNote | 4943 | 20 | — | 0100-giac-1.js |
| inchNote | 4963 | 11 | — | 0100-giac-1.js |
| cutMessage | 4975 | 6 | — | 0100-giac-1.js |
| commit | 4994 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5010 | 3 | — | 0100-giac-1.js |
| commitWork | 5013 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5289 | 1 | — | 0100-giac-1.js |
| keptStale | 5290 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5292 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5296 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5303 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5349 | 19 | — | 0100-giac-1.js |
| releaseKept | 5370 | 31 | kept | 0100-giac-1.js |
| keptCut | 5407 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5458 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5482 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5492 | 16 | — | 0100-giac-1.js |
| definitionMade | 5508 | 24 | — | 0100-giac-1.js |
| setInput | 5532 | 11 | — | 0100-giac-1.js |
| hasAns | 5549 | 1 | — | 0110-giac-2.js |
| ansResolved | 5550 | 14 | — | 0110-giac-2.js |
| ansAgain | 5569 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5593 | 7 | — | 0110-giac-2.js |
| announce | 5625 | 7 | — | 0110-giac-2.js |
| formBoxes | 5658 | 1 | — | 0110-giac-2.js |
| cfRow | 5660 | 1 | — | 0110-giac-2.js |
| cfCol | 5661 | 1 | — | 0110-giac-2.js |
| cfOp | 5662 | 1 | — | 0110-giac-2.js |
| cfBig | 5663 | 1 | — | 0110-giac-2.js |
| cfT | 5664 | 1 | — | 0110-giac-2.js |
| cfLbl | 5665 | 1 | — | 0110-giac-2.js |
| textWidth | 5765 | 1 | — | 0110-giac-2.js |
| cfTeX | 5767 | 1 | — | 0110-giac-2.js |
| renderTeX | 5768 | 4 | — | 0110-giac-2.js |
| scanBox | 5776 | 11 | — | 0110-giac-2.js |
| boxText | 5788 | 5 | — | 0110-giac-2.js |
| isName | 5793 | 1 | — | 0110-giac-2.js |
| asUnknown | 5796 | 5 | — | 0110-giac-2.js |
| formUnknown | 5804 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5806 | 9 | — | 0110-giac-2.js |
| formVar | 5816 | 5 | — | 0110-giac-2.js |
| formValue | 5821 | 10 | — | 0110-giac-2.js |
| eqNames | 5832 | 4 | — | 0110-giac-2.js |
| countEq | 5836 | 1 | — | 0110-giac-2.js |
| formProblems | 5838 | 36 | — | 0110-giac-2.js |
| formMissing | 5875 | 9 | — | 0110-giac-2.js |
| openForm | 5885 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6008 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6070 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6094 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6144 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6148 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6183 | 7 | — | 0110-giac-2.js |
| showCellPos | 6190 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6195 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6223 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6233 | 1 | — | 0110-giac-2.js |
| buildEquations | 6234 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6268 | 2 | — | 0110-giac-2.js |
| removeEquation | 6270 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6281 | 6 | — | 0110-giac-2.js |
| eqSide | 6288 | 5 | — | 0110-giac-2.js |
| solveExpr | 6293 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6307 | 4 | — | 0110-giac-2.js |
| closeForm | 6311 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6323 | 4 | — | 0110-giac-2.js |
| focusBox | 6330 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6339 | 11 | — | 0110-giac-2.js |
| formEnter | 6353 | 17 | — | 0110-giac-2.js |
| formChanged | 6370 | 68 | — | 0110-giac-2.js |
| revealResult | 6442 | 14 | — | 0110-giac-2.js |
| formInsert | 6457 | 17 | — | 0110-giac-2.js |
| formCalculate | 6474 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6507 | 8 | — | 0110-giac-2.js |
| formRestore | 6515 | 8 | — | 0110-giac-2.js |
| formRemember | 6524 | 19 | — | 0110-giac-2.js |
| keepDraft | 6546 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6551 | 5 | — | 0110-giac-2.js |
| formStep | 6557 | 14 | — | 0110-giac-2.js |
| formClear | 6571 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6582 | 23 | — | 0110-giac-2.js |
| matrixCells | 6606 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6616 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6629 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6646 | 11 | — | 0110-giac-2.js |
| pasteValue | 6659 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6667 | 10 | — | 0110-giac-2.js |
| pastedValues | 6678 | 12 | — | 0110-giac-2.js |
| pasteText | 6692 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6698 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6765 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6774 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6803 | 27 | — | 0110-giac-2.js |
| parseBlock | 6830 | 17 | — | 0110-giac-2.js |
| formPaste | 6847 | 42 | — | 0110-giac-2.js |
| splitTop | 6891 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6902 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6945 | 9 | — | 0110-giac-2.js |
| hasX | 6960 | 1 | — | 0110-giac-2.js |
| r6 | 6961 | 1 | — | 0110-giac-2.js |
| eqVars | 6962 | 4 | — | 0110-giac-2.js |
| formGraphable | 6966 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6986 | 12 | — | 0110-giac-2.js |
| around | 6998 | 1 | — | 0110-giac-2.js |
| pairText | 6999 | 1 | — | 0110-giac-2.js |
| formGraph | 7000 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7084 | 11 | — | 0120-giac-3.js |
| plotSystem | 7096 | 15 | — | 0120-giac-3.js |
| matrixRows | 7122 | 15 | — | 0120-giac-3.js |
| graphRoute | 7137 | 32 | — | 0120-giac-3.js |
| graphOf | 7169 | 23 | — | 0120-giac-3.js |
| graphLabel | 7193 | 2 | — | 0120-giac-3.js |
| plottable | 7200 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7209 | 1 | — | 0120-giac-3.js |
| beforeClose | 7211 | 4 | — | 0120-giac-3.js |
| selectBox | 7217 | 17 | — | 0120-giac-3.js |
| firstPart | 7236 | 1 | — | 0120-giac-3.js |
| referenceParts | 7250 | 1 | — | 0120-giac-3.js |
| referenceText | 7251 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7252 | 1 | — | 0120-giac-3.js |
| lineRefs | 7254 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7255 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7282 | 20 | — | 0120-giac-3.js |
| putAns | 7305 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7316 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7318 | 1 | — | 0120-giac-3.js |
| rowValue | 7349 | 8 | — | 0120-giac-3.js |
| insertText | 7360 | 1 | — | 0120-giac-3.js |
| wrapValue | 7361 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7364 | 7 | — | 0120-giac-3.js |
| roundHowText | 7372 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7378 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7384 | 1 | — | 0120-giac-3.js |
| sureZeros | 7389 | 5 | — | 0120-giac-3.js |
| farFrom | 7395 | 8 | — | 0120-giac-3.js |
| halfUlp | 7404 | 1 | — | 0120-giac-3.js |
| keptValue | 7412 | 7 | — | 0120-giac-3.js |
| applyUnc | 7421 | 1 | — | 0120-giac-3.js |
| settlePM | 7426 | 1 | — | 0120-giac-3.js |
| settleUnc | 7431 | 22 | — | 0120-giac-3.js |
| pmRight | 7470 | 1 | — | 0120-giac-3.js |
| lossKind | 7471 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7486 | 1 | — | 0120-giac-3.js |
| lossFound | 7489 | 18 | — | 0120-giac-3.js |
| settleLoss | 7509 | 34 | — | 0120-giac-3.js |
| lossPreview | 7545 | 6 | — | 0120-giac-3.js |
| decParts | 7553 | 1 | — | 0120-giac-3.js |
| sigDigits | 7555 | 1 | — | 0120-giac-3.js |
| roundSig | 7557 | 1 | — | 0120-giac-3.js |
| decAgree | 7559 | 1 | — | 0120-giac-3.js |
| curPrecision | 7561 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7565 | 1 | — | 0120-giac-3.js |
| ansBack | 7581 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7599 | 1 | — | 0120-giac-3.js |
| bigGet | 7605 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7608 | 1 | — | 0120-giac-3.js |
| bigTried | 7609 | 1 | — | 0120-giac-3.js |
| hpGet | 7610 | 1 | — | 0120-giac-3.js |
| selUnc | 7614 | 5 | — | 0120-giac-3.js |
| lineUsable | 7620 | 1 | — | 0120-giac-3.js |
| refApprox | 7622 | 6 | — | 0120-giac-3.js |
| refineRefs | 7632 | 36 | — | 0120-giac-3.js |
| askExact | 7674 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7682 | 10 | — | 0120-giac-3.js |
| knowSure | 7694 | 26 | — | 0120-giac-3.js |
| sureRefs | 7721 | 1 | — | 0120-giac-3.js |
| lineAgain | 7727 | 1 | — | 0120-giac-3.js |
| ungrouped | 7728 | 1 | — | 0120-giac-3.js |
| bigExact | 7729 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7770 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7782 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7788 | 4 | — | 0120-giac-3.js |
| insertResult | 7793 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7831 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7840 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7842 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7848 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7849 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7857 | 1 | — | 0120-giac-3.js |
| renderHistory | 7865 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7904 | 4 | — | 0120-giac-3.js |
| drawOlder | 7908 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7923 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7927 | 12 | — | 0120-giac-3.js |
| historyItem | 7940 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8003 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8029 | 16 | — | 0120-giac-3.js |
| oneItems | 8051 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8052 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8053 | 11 | — | 0120-giac-3.js |
| oneLines | 8064 | 14 | — | 0120-giac-3.js |
| edgeFade | 8080 | 6 | — | 0120-giac-3.js |
| fadeSel | 8090 | 1 | — | 0120-giac-3.js |
| fadesIn | 8091 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8104 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8113 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8139 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8190 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8191 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8199 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8233 | 93 | — | 0120-giac-3.js |
| functionOfX | 8329 | 8 | — | 0120-giac-3.js |
| outerParens | 8338 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8357 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8416 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8426 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8436 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8449 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8453 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8465 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8467 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8480 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8483 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8503 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8509 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8510 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8517 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8547 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8548 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8552 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8570 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8688 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8735 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8921 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8983 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9015 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9036 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10150 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10164 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10174 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10191 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10196 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10208 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10218 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10280 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10320 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10449 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10491 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10498 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10499 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10511 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10512 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10513 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10514 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10520 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10546 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10554 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10620 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10662 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10671 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10680 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10689 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10699 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10713 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10729 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10734 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10746 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10747 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10749 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10752 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10758 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10771 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10772 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10774 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10781 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10799 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10810 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10815 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10829 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10844 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10858 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10859 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10908 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10910 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10953 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10971 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10979 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11000 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11001 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11013 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11029 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11063 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11077 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11230 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11239 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11257 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11266 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11287 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11293 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11314 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11320 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11330 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11345 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11377 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11382 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11421 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11450 | 17 | — | 0150-a-line-of-the.js |
| panel | 11469 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11514 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11583 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11591 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11612 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11617 | 14 | — | 0160-examples.js |
| runStarter | 11631 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11641 | 1 | — | 0160-examples.js |
| useExample | 11783 | 5 | — | 0160-examples.js |
| openExamples | 11788 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11822 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11857 | 7 | — | 0170-catalogs.js |
| catName | 11901 | 1 | — | 0170-catalogs.js |
| openCatalog | 12020 | 73 | — | 0170-catalogs.js |
| catalogRow | 12093 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12127 | 11 | — | 0170-catalogs.js |
| useItem | 12138 | 5 | — | 0170-catalogs.js |
| unitText | 12180 | 5 | — | 0170-catalogs.js |
| loadSugData | 12185 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12192 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12220 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12236 | 15 | — | 0170-catalogs.js |
| unitsIn | 12253 | 14 | — | 0170-catalogs.js |
| unitNote | 12267 | 1 | — | 0170-catalogs.js |
| conversionChips | 12302 | 13 | — | 0170-catalogs.js |
| nameChips | 12317 | 40 | — | 0170-catalogs.js |
| unitCategory | 12358 | 4 | — | 0170-catalogs.js |
| showSuggest | 12362 | 11 | — | 0170-catalogs.js |
| applySuggest | 12374 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12395 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12437 | 62 | — | 0170-catalogs.js |
| argContext | 12504 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12522 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12558 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12586 | 1 | — | 0180-plot.js |
| topParts | 12588 | 12 | — | 0180-plot.js |
| topEquals | 12601 | 9 | — | 0180-plot.js |
| lineItems | 12613 | 28 | — | 0180-plot.js |
| equal2dKey | 12645 | 1 | — | 0180-plot.js |
| equal2dFor | 12646 | 9 | — | 0180-plot.js |
| plotItems | 12655 | 7 | — | 0180-plot.js |
| itemDefines | 12665 | 1 | — | 0180-plot.js |
| boxKind | 12680 | 1 | — | 0180-plot.js |
| tRange | 12682 | 1 | — | 0180-plot.js |
| sampleCurve | 12684 | 27 | — | 0180-plot.js |
| marchCells | 12713 | 48 | — | 0180-plot.js |
| gridAxis | 12761 | 1 | — | 0180-plot.js |
| computeImplicit | 12763 | 50 | — | 0180-plot.js |
| implicitWindow | 12814 | 8 | — | 0180-plot.js |
| shownExpr | 12825 | 1 | — | 0180-plot.js |
| setItems | 12826 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12866 | 1 | — | 0190-sliders.js |
| sliderLetters | 12868 | 10 | — | 0190-sliders.js |
| withSliders | 12879 | 7 | — | 0190-sliders.js |
| sliderOf | 12889 | 9 | — | 0190-sliders.js |
| sliderSet | 12898 | 5 | — | 0190-sliders.js |
| sliderValues | 12903 | 5 | — | 0190-sliders.js |
| sliderShown | 12908 | 1 | — | 0190-sliders.js |
| sliderBox | 12911 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13039 | 22 | — | 0190-sliders.js |
| sliderGif | 13063 | 39 | — | 0190-sliders.js |
| frameWithBand | 13103 | 12 | — | 0190-sliders.js |
| closedCurve | 13117 | 6 | — | 0190-sliders.js |
| selfCrossings | 13129 | 35 | — | 0190-sliders.js |
| crossesItself | 13164 | 38 | — | 0190-sliders.js |
| overlapShare | 13205 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13241 | 1 | — | 0190-sliders.js |
| curveValue | 13242 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13258 | 23 | — | 0190-sliders.js |
| computeCurves | 13281 | 12 | — | 0190-sliders.js |
| curvesBox | 13294 | 8 | — | 0190-sliders.js |
| drawCurves | 13302 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13322 | 10 | — | 0190-sliders.js |
| openPlot | 13332 | 207 | — | 0190-sliders.js |
| openPlotWith | 13547 | 30 | — | 0190-sliders.js |
| askEngine | 13582 | 4 | — | 0190-sliders.js |
| askNumber | 13591 | 4 | — | 0190-sliders.js |
| askText | 13597 | 1 | — | 0190-sliders.js |
| withoutC | 13601 | 8 | — | 0190-sliders.js |
| applyPending | 13610 | 45 | — | 0190-sliders.js |
| compute | 13655 | 98 | — | 0190-sliders.js |
| autoView | 13753 | 50 | — | 0190-sliders.js |
| ctlRoom | 13804 | 4 | — | 0190-sliders.js |
| withoutRoom | 13809 | 5 | — | 0190-sliders.js |
| gifRoom | 13815 | 5 | — | 0190-sliders.js |
| niceStep | 13820 | 6 | — | 0190-sliders.js |
| engineNum | 13827 | 3 | — | 0190-sliders.js |
| fmt | 13831 | 7 | — | 0190-sliders.js |
| gridValues | 13840 | 8 | — | 0190-sliders.js |
| viewOk | 13849 | 4 | — | 0190-sliders.js |
| draw | 13853 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13964 | 27 | — | 0190-sliders.js |
| shortValue | 13993 | 10 | — | 0190-sliders.js |
| zoom | 14003 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14034 | 134 | — | 0190-sliders.js |
| showPoint | 14168 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14194 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14242 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14243 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14248 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14264 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14268 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14269 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14284 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14313 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14323 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14344 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14403 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14407 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14418 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14429 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14439 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14465 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14481 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14502 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14516 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14535 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14555 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14568 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14597 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14602 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14625 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14645 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14668 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14674 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14681 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14700 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14731 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14743 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14756 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14758 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14763 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14769 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14770 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14772 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14773 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14780 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14791 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14819 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14887 | 62 | — | 0230-area.js |
| syncAreaBox | 14950 | 8 | — | 0230-area.js |
| setAreaOpen | 14960 | 11 | — | 0230-area.js |
| revToggled | 14973 | 11 | — | 0230-area.js |
| revFailed | 14992 | 6 | — | 0230-area.js |
| revLit | 14998 | 1 | — | 0230-area.js |
| revTo3d | 14999 | 25 | — | 0230-area.js |
| revHint | 15026 | 13 | — | 0230-area.js |
| revReady | 15041 | 7 | — | 0230-area.js |
| buildShapes | 15052 | 27 | — | 0230-area.js |
| buildShapes2d | 15079 | 1 | — | 0230-area.js |
| drawShape2d | 15082 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15094 | 23 | — | 0230-area.js |
| areaG | 15117 | 1 | — | 0230-area.js |
| areaTyped | 15121 | 1 | — | 0230-area.js |
| areaPairChanged | 15122 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15194 | 16 | — | 0230-area.js |
| findCrossings | 15214 | 35 | — | 0230-area.js |
| crossingsOver | 15252 | 12 | — | 0230-area.js |
| niceNumber | 15266 | 14 | — | 0230-area.js |
| short | 15280 | 1 | — | 0230-area.js |
| numberPart | 15282 | 4 | — | 0230-area.js |
| splitRoots | 15287 | 8 | — | 0230-area.js |
| computeArea | 15298 | 11 | — | 0230-area.js |
| areaNotDrawn | 15310 | 10 | — | 0230-area.js |
| areaKey | 15321 | 4 | — | 0230-area.js |
| showAreaMode | 15325 | 7 | — | 0230-area.js |
| setAreaMode | 15332 | 11 | — | 0230-area.js |
| revealArea | 15344 | 9 | — | 0230-area.js |
| computeAreaOnly | 15354 | 75 | — | 0230-area.js |
| seriesY | 15431 | 11 | — | 0230-area.js |
| drawArea | 15442 | 88 | — | 0230-area.js |
| fmtK | 15531 | 5 | — | 0230-area.js |
| revState | 15537 | 4 | — | 0230-area.js |
| revUndoable | 15541 | 12 | — | 0230-area.js |
| revRestore | 15553 | 7 | — | 0230-area.js |
| revOpen | 15561 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15580 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15581 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15583 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15588 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15600 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15603 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15618 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15652 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15659 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15667 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15688 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15698 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15702 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15757 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15759 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15897 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15924 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16006 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16150 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16182 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16195 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16211 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16212 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16214 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16226 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16239 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16246 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16250 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16261 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16467 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16484 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16649 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16667 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16670 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16694 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16714 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16721 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16746 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16759 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16825 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16938 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16973 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16986 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17016 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17038 | 1 | — | 0260-volume.js |
| shapeTo3d | 17040 | 7 | — | 0260-volume.js |
| buildVolume3d | 17047 | 143 | — | 0260-volume.js |
| volumeAuto | 17192 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17204 | 6 | — | 0260-volume.js |
| drawSphere | 17212 | 26 | — | 0260-volume.js |
| clearVolume | 17239 | 8 | — | 0260-volume.js |
| setVolumeShade | 17249 | 15 | — | 0260-volume.js |
| solidNow | 17272 | 7 | — | 0260-volume.js |
| showSolidValues | 17279 | 17 | — | 0260-volume.js |
| solidRefresh | 17297 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17302 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17309 | 30 | — | 0260-volume.js |
| volumeSetup | 17340 | 10 | — | 0260-volume.js |
| realRegion | 17360 | 10 | — | 0260-volume.js |
| findRealRegion | 17370 | 58 | — | 0260-volume.js |
| signChanges | 17429 | 9 | — | 0260-volume.js |
| polar | 17438 | 1 | — | 0260-volume.js |
| regionExpr | 17441 | 6 | — | 0260-volume.js |
| regionNumeric | 17449 | 10 | — | 0260-volume.js |
| regionDigits | 17460 | 1 | — | 0260-volume.js |
| regionExact | 17466 | 1 | — | 0260-volume.js |
| regionIntegral | 17469 | 9 | — | 0260-volume.js |
| aboutValue | 17479 | 1 | — | 0260-volume.js |
| computeVolume | 17482 | 32 | — | 0260-volume.js |
| encOffer | 17517 | 9 | — | 0260-volume.js |
| computeSurface | 17528 | 64 | — | 0260-volume.js |
| encD | 17615 | 1 | — | 0260-volume.js |
| encGrid | 17617 | 5 | — | 0260-volume.js |
| encParts | 17623 | 22 | — | 0260-volume.js |
| encEdge | 17647 | 14 | — | 0260-volume.js |
| nearSimples | 17662 | 12 | — | 0260-volume.js |
| nearSimple | 17674 | 1 | — | 0260-volume.js |
| shiftSq | 17676 | 1 | — | 0260-volume.js |
| encValues | 17678 | 1 | — | 0260-volume.js |
| encRound | 17680 | 39 | — | 0260-volume.js |
| encRect | 17721 | 33 | — | 0260-volume.js |
| encSum | 17756 | 28 | — | 0260-volume.js |
| encNumeric | 17786 | 6 | — | 0260-volume.js |
| encText | 17793 | 12 | — | 0260-volume.js |
| encExpr | 17807 | 13 | — | 0260-volume.js |
| encIntegral | 17822 | 20 | — | 0260-volume.js |
| encRegion | 17845 | 34 | — | 0260-volume.js |
| computeEnclosed | 17880 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17970 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17971 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17984 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17996 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18017 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18019 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18119 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18192 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18209 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18209 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18211 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18218 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18233 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18241 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18247 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18281 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18291 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18303 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18387 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18393 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18402 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18474 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18476 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18485 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18510 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18541 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18607 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18627 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18640 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18651 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18652 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18658 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18708 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18709 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18715 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18739 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18748 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18779 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18786 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18789 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18796 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18814 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18818 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18842 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18849 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18854 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18855 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19039 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19052 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19102 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19110 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19126 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19160 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19178 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19179 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19186 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19192 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19204 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19209 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19224 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19243 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19264 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19314 | 10 | — | 0290-3d-plot-1.js |
| labText | 19325 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19328 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19329 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19340 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19355 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19360 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19379 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19394 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19423 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19425 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19427 | 1 | — | 0290-3d-plot-1.js |
| digits | 19429 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19439 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19443 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19450 | 29 | — | 0290-3d-plot-1.js |
| digText | 19480 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19489 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19491 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19493 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19497 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19509 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19589 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19598 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19614 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19621 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19794 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19821 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19850 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19871 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19883 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19896 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19909 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19967 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19970 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19999 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20077 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20108 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20149 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20194 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20201 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20207 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20216 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20221 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20227 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20228 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20229 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20233 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20234 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20235 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20243 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20295 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20319 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20376 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20406 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20437 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20461 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20468 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20523 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20530 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20741 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20760 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20803 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20806 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20807 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20809 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20813 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20819 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20934 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20983 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21003 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21138 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21151 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21208 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21329 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21494 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21537 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21737 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21758 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21760 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21771 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21790 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21821 | 1 | — | 0310-3d-plot-3.js |
| pp | 21823 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21826 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21833 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21843 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21850 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21888 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21928 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21936 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21943 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21973 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21975 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21982 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21999 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22013 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22088 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22203 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22273 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22302 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22355 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22380 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22439 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22451 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22703 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22707 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23490 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23503 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23524 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23555 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23775 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23776 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23778 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23787 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23794 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23800 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23811 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23812 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23858 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23872 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23892 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23915 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23939 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23960 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23975 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23995 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24021 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24031 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24055 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24068 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24094 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24631 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24637 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24639 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24658 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24716 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24720 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24726 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24734 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24746 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24950 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24953 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24956 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24957 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24958 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24984 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24991 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25003 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25012 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25032 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25055 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25061 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25065 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25084 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25122 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25166 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25200 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25202 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25203 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25209 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25211 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25223 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25236 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25248 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25259 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25278 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25291 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25313 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25320 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25332 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25337 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25382 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25410 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25425 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25462 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25530 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25750 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25775 | 14 | — | 0380-user-definitions.js |
| noteNames | 25790 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25806 | 27 | — | 0380-user-definitions.js |
| renameDef | 25837 | 9 | — | 0380-user-definitions.js |
| defsNow | 25847 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25853 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25869 | 1 | — | 0380-user-definitions.js |
| openDefs | 25870 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26014 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26022 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26041 | 9 | — | 0390-exchange-rates.js |
| openRates | 26050 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26084 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26094 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26095 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26104 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26115 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26125 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26169 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26190 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26202 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26215 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26228 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26229 | 28 | — | 0400-history-search-selection.js |
| selKey | 26262 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26263 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26287 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26312 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26320 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26349 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26357 | 12 | — | 0400-history-search-selection.js |
| selMore | 26369 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26442 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26447 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26459 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26460 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26476 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26485 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26510 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26535 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26549 | 7 | — | 0410-memory-keys.js |
| showMemory | 26556 | 9 | — | 0410-memory-keys.js |
| memOp | 26571 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26588 | 3 | — | 0410-memory-keys.js |
| memAdd | 26591 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26642 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26659 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26669 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26675 | 5 | — | 0420-what-is-new.js |
| closeNews | 26682 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26683 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26728 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26751 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26752 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26755 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26766 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26768 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26797 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26807 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26812 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26821 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26871 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26873 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26889 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26898 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26907 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26925 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26947 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26965 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26974 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26994 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27000 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27009 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27019 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27030 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27054 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27075 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27076 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27090 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27102 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27117 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27221 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27228 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27256 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27262 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27271 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27278 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27285 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27287 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27293 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27298 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27303 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27304 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27305 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27314 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27319 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27330 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27337 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27361 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27364 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27381 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27412 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27419 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27422 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27425 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27429 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27440 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27459 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27678 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27696 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27698 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27706 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27709 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27718 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27725 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27732 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27760 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27761 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27765 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27777 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27791 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27853 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27886 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27974 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27987 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28020 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28084 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28086 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28124 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28134 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28149 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28155 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28177 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28236 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28246 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28256 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28354 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28428 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28477 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28551 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28591 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28597 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28655 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28662 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28664 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28691 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28692 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28738 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28753 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28757 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28763 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28769 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28815 | 1 | — | 0450-conversion.js |
| fuelFrom | 28816 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28819 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28838 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28840 | 5 | — | 0460-statistics-1.js |
| statNum | 28846 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28861 | 5 | — | 0460-statistics-1.js |
| statVal | 28870 | 4 | — | 0460-statistics-1.js |
| statPlain | 28882 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28893 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28905 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28917 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28930 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28937 | 4 | — | 0460-statistics-1.js |
| statMedian | 28947 | 1 | — | 0460-statistics-1.js |
| statSum | 28951 | 5 | — | 0460-statistics-1.js |
| statOne | 28957 | 17 | — | 0460-statistics-1.js |
| allSame | 28977 | 1 | — | 0460-statistics-1.js |
| statLine | 28980 | 17 | — | 0460-statistics-1.js |
| statR2 | 28999 | 10 | — | 0460-statistics-1.js |
| statModels | 29010 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29129 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29139 | 14 | — | 0460-statistics-1.js |
| slipKey | 29181 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29183 | 155 | — | 0460-statistics-1.js |
| importDecode | 29353 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29370 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29391 | 7 | — | 0460-statistics-1.js |
| importParse | 29399 | 33 | — | 0460-statistics-1.js |
| importFailText | 29432 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29443 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29458 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29533 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29557 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29563 | 2 | — | 0460-statistics-1.js |
| noteWord | 29567 | 1 | — | 0460-statistics-1.js |
| noteUses | 29569 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29583 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30254 | 9 | — | 0460-statistics-1.js |
| DISTS | 30264 | 7 | — | 0460-statistics-1.js |
| distCheck | 30273 | 7 | — | 0460-statistics-1.js |
| distPdf | 30281 | 14 | — | 0460-statistics-1.js |
| distMoments | 30316 | 7 | — | 0470-statistics-2.js |
| distRange | 30323 | 8 | — | 0470-statistics-2.js |
| distExpr | 30337 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30354 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30397 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30425 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30441 | 8 | — | 0470-statistics-2.js |
| tickNum | 30449 | 1 | — | 0470-statistics-2.js |
| binStep | 30453 | 10 | — | 0470-statistics-2.js |
| statPoly | 30464 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30485 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30487 | 1 | — | 0470-statistics-2.js |
| statsNow | 30493 | 1 | — | 0470-statistics-2.js |
| statsWith | 30500 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30512 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30535 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30549 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31287 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31674 | 1 | — | 0480-tools-1.js |
| toolMatches | 31675 | 6 | — | 0480-tools-1.js |
| toolTexts | 31686 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31699 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31708 | 4 | — | 0480-tools-1.js |
| toolMoment | 31717 | 1 | — | 0480-tools-1.js |
| toolCopy | 31718 | 1 | — | 0480-tools-1.js |
| toolKeep | 31719 | 1 | — | 0480-tools-1.js |
| toolMemo | 31721 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31722 | 1 | — | 0480-tools-1.js |
| itApi | 31723 | 8 | — | 0480-tools-1.js |
| loadCAD | 31732 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31738 | 4 | — | 0480-tools-1.js |
| cadApi | 31742 | 12 | — | 0480-tools-1.js |
| openCAD | 31754 | 4 | — | 0480-tools-1.js |
| pickCad | 31760 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31785 | 8 | — | 0480-tools-1.js |
| cadArrived | 31793 | 26 | — | 0480-tools-1.js |
| loadAR | 31820 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31823 | 4 | — | 0480-tools-1.js |
| arApi | 31829 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31836 | 3 | — | 0480-tools-1.js |
| loadTech | 31842 | 4 | — | 0480-tools-1.js |
| jsonOf | 31846 | 1 | — | 0480-tools-1.js |
| techApi | 31847 | 23 | — | 0480-tools-1.js |
| openTech | 31870 | 3 | — | 0480-tools-1.js |
| addToolLine | 31875 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31889 | 1 | — | 0480-tools-1.js |
| itKindOf | 31894 | 15 | — | 0480-tools-1.js |
| itWork | 31909 | 4 | — | 0480-tools-1.js |
| itPreview | 31914 | 8 | — | 0480-tools-1.js |
| itCommit | 31923 | 8 | — | 0480-tools-1.js |
| updateItBand | 31934 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31950 | 3 | — | 0480-tools-1.js |
| useTool | 31953 | 11 | — | 0480-tools-1.js |
| toolRow | 31964 | 5 | — | 0480-tools-1.js |
| openTools | 31969 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32035 | 2 | — | 0480-tools-1.js |
| PV | 32038 | 23 | — | 0480-tools-1.js |
| PHYS | 32063 | 144 | — | 0480-tools-1.js |
| sigDigits | 32208 | 8 | — | 0480-tools-1.js |
| sigRound | 32218 | 13 | — | 0480-tools-1.js |
| unitShow | 32232 | 1 | — | 0480-tools-1.js |
| supNum | 32233 | 1 | — | 0480-tools-1.js |
| unitDim | 32236 | 8 | — | 0480-tools-1.js |
| physValue | 32246 | 15 | — | 0480-tools-1.js |
| physParse | 32262 | 6 | — | 0480-tools-1.js |
| physSolve | 32269 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32310 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32511 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32512 | 1 | — | 0480-tools-1.js |
| prRng | 32515 | 5 | — | 0480-tools-1.js |
| prGcd | 32520 | 1 | — | 0480-tools-1.js |
| prQ | 32521 | 1 | — | 0480-tools-1.js |
| prQtext | 32522 | 1 | — | 0480-tools-1.js |
| prPoly | 32525 | 9 | — | 0480-tools-1.js |
| prMake | 32535 | 75 | — | 0480-tools-1.js |
| prSteps | 32611 | 1 | — | 0480-tools-1.js |
| prAsk | 32612 | 6 | — | 0480-tools-1.js |
| prAnswer | 32619 | 8 | — | 0480-tools-1.js |
| prParts | 32628 | 7 | — | 0480-tools-1.js |
| prJudge | 32636 | 23 | — | 0480-tools-1.js |
| prHint | 32660 | 11 | — | 0480-tools-1.js |
| prRedo | 32671 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32672 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32673 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32677 | 2 | — | 0480-tools-1.js |
| prIsIT | 32679 | 1 | — | 0480-tools-1.js |
| prSub | 32680 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32681 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32682 | 76 | — | 0480-tools-1.js |
| prAskIT | 32758 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32784 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32796 | 18 | — | 0480-tools-1.js |
| prHintIT | 32815 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32843 | 32 | — | 0480-tools-1.js |
| itGoName | 32991 | 6 | — | 0490-tools-2.js |
| itGo | 32997 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33002 | 23 | — | 0490-tools-2.js |
| openITIndex | 33025 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33039 | 13 | — | 0490-tools-2.js |
| prPrint | 33052 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33062 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33172 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33256 | 1 | — | 0490-tools-2.js |
| cardOf | 33265 | 1 | — | 0490-tools-2.js |
| levelName | 33266 | 1 | — | 0490-tools-2.js |
| openLearn | 33267 | 30 | — | 0490-tools-2.js |
| cardGraph | 33298 | 34 | — | 0490-tools-2.js |
| cardExample | 33336 | 18 | — | 0490-tools-2.js |
| cardSection | 33354 | 1 | — | 0490-tools-2.js |
| symLearned | 33371 | 1 | — | 0490-tools-2.js |
| symDictInto | 33372 | 26 | — | 0490-tools-2.js |
| symExample | 33402 | 7 | — | 0490-tools-2.js |
| symSlider | 33410 | 25 | — | 0490-tools-2.js |
| openSymCard | 33436 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33463 | 33 | — | 0490-tools-2.js |
| openCard | 33497 | 34 | — | 0490-tools-2.js |
| autoArgs | 33532 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33542 | 27 | — | 0490-tools-2.js |
| keyWhere | 33573 | 8 | — | 0490-tools-2.js |
| howShown | 33581 | 1 | — | 0490-tools-2.js |
| howGo | 33582 | 1 | — | 0490-tools-2.js |
| howRow | 33583 | 9 | — | 0490-tools-2.js |
| cardForLine | 33593 | 24 | — | 0490-tools-2.js |
| cardKeys | 33618 | 1 | — | 0490-tools-2.js |
| cardHow | 33623 | 7 | — | 0490-tools-2.js |
| lsE | 33631 | 1 | — | 0490-tools-2.js |
| lsS | 33632 | 1 | — | 0490-tools-2.js |
| ownText | 33634 | 1 | — | 0490-tools-2.js |
| lessonFill | 33645 | 10 | — | 0490-tools-2.js |
| prHow | 33657 | 1 | — | 0490-tools-2.js |
| unitSheet | 33660 | 10 | — | 0490-tools-2.js |
| newestLine | 33673 | 1 | — | 0490-tools-2.js |
| openToolId | 33674 | 1 | — | 0490-tools-2.js |
| open3dTry | 33675 | 7 | — | 0490-tools-2.js |
| needLine | 33682 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33683 | 36 | — | 0490-tools-2.js |
| openAppCard | 33719 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33738 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33743 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33751 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33763 | 8 | — | 0500-lists.js |
| openLists | 33771 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33781 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33848 | 2 | — | 0510-result-actions.js |
| copyActs | 33850 | 1 | — | 0510-result-actions.js |
| valueSheet | 33851 | 6 | — | 0510-result-actions.js |
| resultSheet | 33865 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33878 | 7 | — | 0510-result-actions.js |
| keepResult | 33892 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34065 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34270 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34307 | 11 | — | 0520-settings.js |
| fitBar | 34324 | 8 | — | 0520-settings.js |
| fitEntry | 34342 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34358 | 10 | — | 0520-settings.js |
| precisionSheet | 34369 | 14 | — | 0520-settings.js |
| cycle | 34383 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34409 | 5 | — | 0530-about.js |
| shareApp | 34415 | 6 | — | 0530-about.js |
| sendFeedback | 34423 | 9 | — | 0530-about.js |
| openAbout | 34432 | 51 | — | 0530-about.js |
| loadLicenses | 34484 | 10 | — | 0530-about.js |
| openLicenses | 34494 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34524 | 1 | — | 0540-pro.js |
| proPrompt | 34530 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34567 | 5 | — | 0540-pro.js |
| openTerms | 34575 | 1 | — | 0540-pro.js |
| cautionLine | 34581 | 4 | — | 0540-pro.js |
| joinSentences | 34586 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34591 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34603 | 1 | — | 0540-pro.js |
| PRO_LINE | 34605 | 24 | — | 0540-pro.js |
| PRO_INFO | 34630 | 32 | — | 0540-pro.js |
| proFeatures | 34666 | 7 | — | 0540-pro.js |
| proIco | 34696 | 6 | — | 0540-pro.js |
| freeFeatures | 34703 | 6 | — | 0540-pro.js |
| openPro | 34709 | 7 | — | 0540-pro.js |
| proStrip | 34720 | 18 | — | 0540-pro.js |
| fillPro | 34738 | 78 | — | 0540-pro.js |
| buyPro | 34816 | 4 | — | 0540-pro.js |
| restorePro | 34820 | 5 | — | 0540-pro.js |
| proChanged | 34826 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34842 | 30 | — | 0550-export.js |
| plainNumber | 34877 | 4 | — | 0550-export.js |
| clearHistImport | 34889 | 4 | histImport | 0550-export.js |
| importHistory | 34893 | 6 | histImport | 0550-export.js |
| csvContext | 34914 | 6 | — | 0550-export.js |
| readContext | 34920 | 13 | — | 0550-export.js |
| mapSnapshot | 34933 | 1 | — | 0550-export.js |
| fitFormOk | 34938 | 1 | — | 0550-export.js |
| histArith | 34944 | 28 | — | 0550-export.js |
| histValueOk | 34972 | 1 | — | 0550-export.js |
| histDec | 34980 | 1 | — | 0550-export.js |
| histKindCell | 34988 | 1 | — | 0550-export.js |
| histValueCell | 34995 | 1 | — | 0550-export.js |
| histSolFits | 34998 | 9 | — | 0550-export.js |
| histValueFits | 35010 | 21 | — | 0550-export.js |
| histToolFromFile | 35035 | 15 | — | 0550-export.js |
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
