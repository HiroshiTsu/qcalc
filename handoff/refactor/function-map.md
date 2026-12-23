# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,694、ページの関数の一番上の関数 1,612、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22829 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30671 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29705 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24216 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5198 | 256 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22573 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25652 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27581 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13454 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34187 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16383 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24868 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21659 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32432 | 193 | tools | 0480-tools-1.js |
| openWhole | 8910 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18977 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31409 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20652 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19743 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16606 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21451 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29305 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11199 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32185 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17169 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25992 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16128 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15881 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14156 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4689 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11360 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27815 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10640 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26162 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8039 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26290 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29578 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12276 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36322 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5169 | 3 | 2 | commit, commitWork |
| stopping | 5169 | 3 | 2 | commit, commitWork |
| skinTip | 36387 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5169 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11733 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12276 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35008 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27019 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34521 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 5169 | 2 | 1 | commitWork |
| flashTimer | 5475 | 2 | 1 | flashRecorded |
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
| exactCame | 5195 | 3 | — | 0100-giac-1.js |
| commitWork | 5198 | 256 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5469 | 1 | — | 0100-giac-1.js |
| keptStale | 5470 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5472 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5476 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5483 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5527 | 19 | — | 0100-giac-1.js |
| releaseKept | 5548 | 31 | kept | 0100-giac-1.js |
| keptCut | 5585 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5633 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5657 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5667 | 16 | — | 0100-giac-1.js |
| definitionMade | 5683 | 24 | — | 0100-giac-1.js |
| setInput | 5707 | 11 | — | 0100-giac-1.js |
| hasAns | 5724 | 1 | — | 0110-giac-2.js |
| ansResolved | 5725 | 14 | — | 0110-giac-2.js |
| ansAgain | 5744 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5768 | 7 | — | 0110-giac-2.js |
| announce | 5800 | 7 | — | 0110-giac-2.js |
| formBoxes | 5833 | 1 | — | 0110-giac-2.js |
| cfRow | 5835 | 1 | — | 0110-giac-2.js |
| cfCol | 5836 | 1 | — | 0110-giac-2.js |
| cfOp | 5837 | 1 | — | 0110-giac-2.js |
| cfBig | 5838 | 1 | — | 0110-giac-2.js |
| cfT | 5839 | 1 | — | 0110-giac-2.js |
| cfLbl | 5840 | 1 | — | 0110-giac-2.js |
| textWidth | 5940 | 1 | — | 0110-giac-2.js |
| cfTeX | 5942 | 1 | — | 0110-giac-2.js |
| renderTeX | 5943 | 4 | — | 0110-giac-2.js |
| scanBox | 5951 | 11 | — | 0110-giac-2.js |
| boxText | 5963 | 5 | — | 0110-giac-2.js |
| isName | 5968 | 1 | — | 0110-giac-2.js |
| asUnknown | 5971 | 5 | — | 0110-giac-2.js |
| formUnknown | 5979 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5981 | 9 | — | 0110-giac-2.js |
| formVar | 5991 | 5 | — | 0110-giac-2.js |
| formValue | 5996 | 10 | — | 0110-giac-2.js |
| eqNames | 6007 | 4 | — | 0110-giac-2.js |
| countEq | 6011 | 1 | — | 0110-giac-2.js |
| formProblems | 6013 | 36 | — | 0110-giac-2.js |
| formMissing | 6050 | 9 | — | 0110-giac-2.js |
| openForm | 6060 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6183 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6245 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6269 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6319 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6323 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6358 | 7 | — | 0110-giac-2.js |
| showCellPos | 6365 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6370 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6398 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6408 | 1 | — | 0110-giac-2.js |
| buildEquations | 6409 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6443 | 2 | — | 0110-giac-2.js |
| removeEquation | 6445 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6456 | 6 | — | 0110-giac-2.js |
| eqSide | 6463 | 5 | — | 0110-giac-2.js |
| solveExpr | 6468 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6482 | 4 | — | 0110-giac-2.js |
| closeForm | 6486 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6498 | 4 | — | 0110-giac-2.js |
| focusBox | 6505 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6514 | 11 | — | 0110-giac-2.js |
| formEnter | 6528 | 17 | — | 0110-giac-2.js |
| formChanged | 6545 | 68 | — | 0110-giac-2.js |
| revealResult | 6617 | 14 | — | 0110-giac-2.js |
| formInsert | 6632 | 17 | — | 0110-giac-2.js |
| formCalculate | 6649 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6682 | 8 | — | 0110-giac-2.js |
| formRestore | 6690 | 8 | — | 0110-giac-2.js |
| formRemember | 6699 | 19 | — | 0110-giac-2.js |
| keepDraft | 6721 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6726 | 5 | — | 0110-giac-2.js |
| formStep | 6732 | 14 | — | 0110-giac-2.js |
| formClear | 6746 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6757 | 23 | — | 0110-giac-2.js |
| matrixCells | 6781 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6791 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6804 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6821 | 11 | — | 0110-giac-2.js |
| pasteValue | 6834 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6842 | 10 | — | 0110-giac-2.js |
| pastedValues | 6853 | 12 | — | 0110-giac-2.js |
| pasteText | 6867 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6873 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6940 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6949 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6978 | 27 | — | 0110-giac-2.js |
| parseBlock | 7005 | 17 | — | 0110-giac-2.js |
| formPaste | 7022 | 42 | — | 0110-giac-2.js |
| splitTop | 7066 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7077 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7120 | 9 | — | 0110-giac-2.js |
| hasX | 7135 | 1 | — | 0110-giac-2.js |
| r6 | 7136 | 1 | — | 0110-giac-2.js |
| eqVars | 7137 | 4 | — | 0110-giac-2.js |
| formGraphable | 7141 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7161 | 12 | — | 0110-giac-2.js |
| around | 7173 | 1 | — | 0110-giac-2.js |
| pairText | 7174 | 1 | — | 0110-giac-2.js |
| formGraph | 7175 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7259 | 11 | — | 0120-giac-3.js |
| plotSystem | 7271 | 15 | — | 0120-giac-3.js |
| matrixRows | 7297 | 15 | — | 0120-giac-3.js |
| graphRoute | 7312 | 32 | — | 0120-giac-3.js |
| graphOf | 7344 | 23 | — | 0120-giac-3.js |
| graphLabel | 7368 | 2 | — | 0120-giac-3.js |
| plottable | 7375 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7384 | 1 | — | 0120-giac-3.js |
| beforeClose | 7386 | 4 | — | 0120-giac-3.js |
| selectBox | 7392 | 17 | — | 0120-giac-3.js |
| firstPart | 7411 | 1 | — | 0120-giac-3.js |
| referenceParts | 7425 | 1 | — | 0120-giac-3.js |
| referenceText | 7426 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7427 | 1 | — | 0120-giac-3.js |
| lineRefs | 7429 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7430 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7457 | 20 | — | 0120-giac-3.js |
| putAns | 7480 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7491 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7493 | 1 | — | 0120-giac-3.js |
| rowValue | 7524 | 8 | — | 0120-giac-3.js |
| insertText | 7535 | 1 | — | 0120-giac-3.js |
| wrapValue | 7536 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7539 | 7 | — | 0120-giac-3.js |
| roundHowText | 7547 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7553 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7559 | 1 | — | 0120-giac-3.js |
| sureZeros | 7564 | 5 | — | 0120-giac-3.js |
| farFrom | 7570 | 8 | — | 0120-giac-3.js |
| halfUlp | 7579 | 1 | — | 0120-giac-3.js |
| keptValue | 7587 | 7 | — | 0120-giac-3.js |
| applyUnc | 7596 | 1 | — | 0120-giac-3.js |
| settlePM | 7601 | 1 | — | 0120-giac-3.js |
| settleUnc | 7606 | 22 | — | 0120-giac-3.js |
| pmRight | 7645 | 1 | — | 0120-giac-3.js |
| lossKind | 7646 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7661 | 1 | — | 0120-giac-3.js |
| lossFound | 7664 | 18 | — | 0120-giac-3.js |
| settleLoss | 7684 | 34 | — | 0120-giac-3.js |
| lossPreview | 7720 | 6 | — | 0120-giac-3.js |
| decParts | 7728 | 1 | — | 0120-giac-3.js |
| sigDigits | 7730 | 1 | — | 0120-giac-3.js |
| roundSig | 7732 | 1 | — | 0120-giac-3.js |
| decAgree | 7734 | 1 | — | 0120-giac-3.js |
| curPrecision | 7736 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7740 | 1 | — | 0120-giac-3.js |
| ansBack | 7756 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7774 | 1 | — | 0120-giac-3.js |
| bigGet | 7780 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7783 | 1 | — | 0120-giac-3.js |
| bigTried | 7784 | 1 | — | 0120-giac-3.js |
| hpGet | 7785 | 1 | — | 0120-giac-3.js |
| selUnc | 7789 | 5 | — | 0120-giac-3.js |
| lineUsable | 7795 | 1 | — | 0120-giac-3.js |
| refApprox | 7797 | 6 | — | 0120-giac-3.js |
| refineRefs | 7807 | 36 | — | 0120-giac-3.js |
| askExact | 7849 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7857 | 10 | — | 0120-giac-3.js |
| knowSure | 7869 | 26 | — | 0120-giac-3.js |
| sureRefs | 7896 | 1 | — | 0120-giac-3.js |
| lineAgain | 7902 | 1 | — | 0120-giac-3.js |
| ungrouped | 7903 | 1 | — | 0120-giac-3.js |
| bigExact | 7904 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7945 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7957 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7963 | 4 | — | 0120-giac-3.js |
| insertResult | 7968 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8006 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8015 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8017 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8023 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8024 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8032 | 1 | — | 0120-giac-3.js |
| renderHistory | 8040 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8079 | 4 | — | 0120-giac-3.js |
| drawOlder | 8083 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8098 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8102 | 12 | — | 0120-giac-3.js |
| historyItem | 8115 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8178 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8204 | 16 | — | 0120-giac-3.js |
| oneItems | 8226 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8227 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8228 | 11 | — | 0120-giac-3.js |
| oneLines | 8239 | 14 | — | 0120-giac-3.js |
| edgeFade | 8255 | 6 | — | 0120-giac-3.js |
| fadeSel | 8265 | 1 | — | 0120-giac-3.js |
| fadesIn | 8266 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8279 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8288 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8314 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8365 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8366 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8374 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8408 | 93 | — | 0120-giac-3.js |
| functionOfX | 8504 | 8 | — | 0120-giac-3.js |
| outerParens | 8513 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8532 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8591 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8601 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8611 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8624 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8628 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8640 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8642 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8655 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8658 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8678 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8684 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8685 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8692 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8722 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8723 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8727 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8745 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8863 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8910 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9096 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9158 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9190 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9211 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10325 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10339 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10342 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10348 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10349 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10366 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10371 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10383 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10393 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10455 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10495 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10624 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10666 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10673 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10674 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10686 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10687 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10688 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10689 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10695 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10721 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10729 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10795 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10837 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10846 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10855 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10864 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10874 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10888 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10904 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10909 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10921 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10922 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10924 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10927 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10933 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10945 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10946 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10948 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10955 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10973 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10984 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10989 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11003 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11018 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11032 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11033 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11035 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11078 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11096 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11104 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11125 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11126 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11138 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11151 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11185 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11199 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11352 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11361 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11379 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11388 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11409 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11415 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11436 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11442 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11452 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11467 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11499 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11504 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11543 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11572 | 17 | — | 0150-a-line-of-the.js |
| panel | 11591 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11636 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11705 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11713 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11734 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11739 | 14 | — | 0160-examples.js |
| runStarter | 11753 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11763 | 1 | — | 0160-examples.js |
| useExample | 11905 | 5 | — | 0160-examples.js |
| openExamples | 11910 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11944 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11979 | 7 | — | 0170-catalogs.js |
| catName | 12023 | 1 | — | 0170-catalogs.js |
| openCatalog | 12142 | 73 | — | 0170-catalogs.js |
| catalogRow | 12215 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12249 | 11 | — | 0170-catalogs.js |
| useItem | 12260 | 5 | — | 0170-catalogs.js |
| unitText | 12302 | 5 | — | 0170-catalogs.js |
| loadSugData | 12307 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12314 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12342 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12358 | 15 | — | 0170-catalogs.js |
| unitsIn | 12375 | 14 | — | 0170-catalogs.js |
| unitNote | 12389 | 1 | — | 0170-catalogs.js |
| conversionChips | 12424 | 13 | — | 0170-catalogs.js |
| nameChips | 12439 | 40 | — | 0170-catalogs.js |
| unitCategory | 12480 | 4 | — | 0170-catalogs.js |
| showSuggest | 12484 | 11 | — | 0170-catalogs.js |
| applySuggest | 12496 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12517 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12559 | 62 | — | 0170-catalogs.js |
| argContext | 12626 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12644 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12680 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12708 | 1 | — | 0180-plot.js |
| topParts | 12710 | 12 | — | 0180-plot.js |
| topEquals | 12723 | 9 | — | 0180-plot.js |
| lineItems | 12735 | 28 | — | 0180-plot.js |
| equal2dKey | 12767 | 1 | — | 0180-plot.js |
| equal2dFor | 12768 | 9 | — | 0180-plot.js |
| plotItems | 12777 | 7 | — | 0180-plot.js |
| itemDefines | 12787 | 1 | — | 0180-plot.js |
| boxKind | 12802 | 1 | — | 0180-plot.js |
| tRange | 12804 | 1 | — | 0180-plot.js |
| sampleCurve | 12806 | 27 | — | 0180-plot.js |
| marchCells | 12835 | 48 | — | 0180-plot.js |
| gridAxis | 12883 | 1 | — | 0180-plot.js |
| computeImplicit | 12885 | 50 | — | 0180-plot.js |
| implicitWindow | 12936 | 8 | — | 0180-plot.js |
| shownExpr | 12947 | 1 | — | 0180-plot.js |
| setItems | 12948 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12988 | 1 | — | 0190-sliders.js |
| sliderLetters | 12990 | 10 | — | 0190-sliders.js |
| withSliders | 13001 | 7 | — | 0190-sliders.js |
| sliderOf | 13011 | 9 | — | 0190-sliders.js |
| sliderSet | 13020 | 5 | — | 0190-sliders.js |
| sliderValues | 13025 | 5 | — | 0190-sliders.js |
| sliderShown | 13030 | 1 | — | 0190-sliders.js |
| sliderBox | 13033 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13161 | 22 | — | 0190-sliders.js |
| sliderGif | 13185 | 39 | — | 0190-sliders.js |
| frameWithBand | 13225 | 12 | — | 0190-sliders.js |
| closedCurve | 13239 | 6 | — | 0190-sliders.js |
| selfCrossings | 13251 | 35 | — | 0190-sliders.js |
| crossesItself | 13286 | 38 | — | 0190-sliders.js |
| overlapShare | 13327 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13363 | 1 | — | 0190-sliders.js |
| curveValue | 13364 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13380 | 23 | — | 0190-sliders.js |
| computeCurves | 13403 | 12 | — | 0190-sliders.js |
| curvesBox | 13416 | 8 | — | 0190-sliders.js |
| drawCurves | 13424 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13444 | 10 | — | 0190-sliders.js |
| openPlot | 13454 | 207 | — | 0190-sliders.js |
| openPlotWith | 13669 | 30 | — | 0190-sliders.js |
| askEngine | 13704 | 4 | — | 0190-sliders.js |
| askNumber | 13713 | 4 | — | 0190-sliders.js |
| askText | 13719 | 1 | — | 0190-sliders.js |
| withoutC | 13723 | 8 | — | 0190-sliders.js |
| applyPending | 13732 | 45 | — | 0190-sliders.js |
| compute | 13777 | 98 | — | 0190-sliders.js |
| autoView | 13875 | 50 | — | 0190-sliders.js |
| ctlRoom | 13926 | 4 | — | 0190-sliders.js |
| withoutRoom | 13931 | 5 | — | 0190-sliders.js |
| gifRoom | 13937 | 5 | — | 0190-sliders.js |
| niceStep | 13942 | 6 | — | 0190-sliders.js |
| engineNum | 13949 | 3 | — | 0190-sliders.js |
| fmt | 13953 | 7 | — | 0190-sliders.js |
| gridValues | 13962 | 8 | — | 0190-sliders.js |
| viewOk | 13971 | 4 | — | 0190-sliders.js |
| draw | 13975 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14086 | 27 | — | 0190-sliders.js |
| shortValue | 14115 | 10 | — | 0190-sliders.js |
| zoom | 14125 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14156 | 134 | — | 0190-sliders.js |
| showPoint | 14290 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14316 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14364 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14365 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14370 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14386 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14390 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14391 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14406 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14435 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14445 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14466 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14523 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14529 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14540 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14551 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14561 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14587 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14603 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14624 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14631 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14638 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14657 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14677 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14690 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14719 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14724 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14737 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14745 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14747 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14767 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14790 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14796 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14803 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14822 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14853 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14865 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14878 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14880 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14885 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14891 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14892 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14894 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14895 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14902 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14913 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14941 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15009 | 62 | — | 0230-area.js |
| syncAreaBox | 15072 | 8 | — | 0230-area.js |
| setAreaOpen | 15082 | 11 | — | 0230-area.js |
| revToggled | 15095 | 11 | — | 0230-area.js |
| revFailed | 15114 | 6 | — | 0230-area.js |
| revLit | 15120 | 1 | — | 0230-area.js |
| revTo3d | 15121 | 25 | — | 0230-area.js |
| revHint | 15148 | 13 | — | 0230-area.js |
| revReady | 15163 | 7 | — | 0230-area.js |
| buildShapes | 15174 | 27 | — | 0230-area.js |
| buildShapes2d | 15201 | 1 | — | 0230-area.js |
| drawShape2d | 15204 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15216 | 23 | — | 0230-area.js |
| areaG | 15239 | 1 | — | 0230-area.js |
| areaTyped | 15243 | 1 | — | 0230-area.js |
| areaPairChanged | 15244 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15316 | 16 | — | 0230-area.js |
| findCrossings | 15336 | 35 | — | 0230-area.js |
| crossingsOver | 15374 | 12 | — | 0230-area.js |
| niceNumber | 15388 | 14 | — | 0230-area.js |
| short | 15402 | 1 | — | 0230-area.js |
| numberPart | 15404 | 4 | — | 0230-area.js |
| splitRoots | 15409 | 8 | — | 0230-area.js |
| computeArea | 15420 | 11 | — | 0230-area.js |
| areaNotDrawn | 15432 | 10 | — | 0230-area.js |
| areaKey | 15443 | 4 | — | 0230-area.js |
| showAreaMode | 15447 | 7 | — | 0230-area.js |
| setAreaMode | 15454 | 11 | — | 0230-area.js |
| revealArea | 15466 | 9 | — | 0230-area.js |
| computeAreaOnly | 15476 | 75 | — | 0230-area.js |
| seriesY | 15553 | 11 | — | 0230-area.js |
| drawArea | 15564 | 88 | — | 0230-area.js |
| fmtK | 15653 | 5 | — | 0230-area.js |
| revState | 15659 | 4 | — | 0230-area.js |
| revUndoable | 15663 | 12 | — | 0230-area.js |
| revRestore | 15675 | 7 | — | 0230-area.js |
| revOpen | 15683 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15702 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15703 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15705 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15710 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15722 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15725 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15740 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15774 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15781 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15789 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15810 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15820 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15824 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15879 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15881 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16019 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16046 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16128 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16272 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16304 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16317 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16333 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16334 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16336 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16348 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16361 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16368 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16372 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16383 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16589 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16606 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16771 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16789 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16792 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16816 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16836 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16843 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16868 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16881 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16947 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17060 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17095 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17108 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17138 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17160 | 1 | — | 0260-volume.js |
| shapeTo3d | 17162 | 7 | — | 0260-volume.js |
| buildVolume3d | 17169 | 143 | — | 0260-volume.js |
| volumeAuto | 17314 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17326 | 6 | — | 0260-volume.js |
| drawSphere | 17334 | 26 | — | 0260-volume.js |
| clearVolume | 17361 | 8 | — | 0260-volume.js |
| setVolumeShade | 17371 | 15 | — | 0260-volume.js |
| solidNow | 17394 | 7 | — | 0260-volume.js |
| showSolidValues | 17401 | 17 | — | 0260-volume.js |
| solidRefresh | 17419 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17424 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17431 | 30 | — | 0260-volume.js |
| volumeSetup | 17462 | 10 | — | 0260-volume.js |
| realRegion | 17482 | 10 | — | 0260-volume.js |
| findRealRegion | 17492 | 58 | — | 0260-volume.js |
| signChanges | 17551 | 9 | — | 0260-volume.js |
| polar | 17560 | 1 | — | 0260-volume.js |
| regionExpr | 17563 | 6 | — | 0260-volume.js |
| regionNumeric | 17571 | 10 | — | 0260-volume.js |
| regionDigits | 17582 | 1 | — | 0260-volume.js |
| regionExact | 17588 | 1 | — | 0260-volume.js |
| regionIntegral | 17591 | 9 | — | 0260-volume.js |
| aboutValue | 17601 | 1 | — | 0260-volume.js |
| computeVolume | 17604 | 32 | — | 0260-volume.js |
| encOffer | 17639 | 9 | — | 0260-volume.js |
| computeSurface | 17650 | 64 | — | 0260-volume.js |
| encD | 17737 | 1 | — | 0260-volume.js |
| encGrid | 17739 | 5 | — | 0260-volume.js |
| encParts | 17745 | 22 | — | 0260-volume.js |
| encEdge | 17769 | 14 | — | 0260-volume.js |
| nearSimples | 17784 | 12 | — | 0260-volume.js |
| nearSimple | 17796 | 1 | — | 0260-volume.js |
| shiftSq | 17798 | 1 | — | 0260-volume.js |
| encValues | 17800 | 1 | — | 0260-volume.js |
| encRound | 17802 | 39 | — | 0260-volume.js |
| encRect | 17843 | 33 | — | 0260-volume.js |
| encSum | 17878 | 28 | — | 0260-volume.js |
| encNumeric | 17908 | 6 | — | 0260-volume.js |
| encText | 17915 | 12 | — | 0260-volume.js |
| encExpr | 17929 | 13 | — | 0260-volume.js |
| encIntegral | 17944 | 20 | — | 0260-volume.js |
| encRegion | 17967 | 34 | — | 0260-volume.js |
| computeEnclosed | 18002 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18092 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18093 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18106 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18118 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18139 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18141 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18241 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18314 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18331 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18331 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18333 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18340 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18355 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18363 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18369 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18403 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18413 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18425 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18509 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18515 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18524 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18596 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18598 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18607 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18632 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18663 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18729 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18749 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18762 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18773 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18774 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18780 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18830 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18831 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18837 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18861 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18870 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18901 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18908 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18911 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18918 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18936 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18940 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18964 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18971 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18976 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18977 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19161 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19174 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19224 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19232 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19248 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19282 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19300 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19301 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19308 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19314 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19326 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19331 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19346 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19365 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19386 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19436 | 10 | — | 0290-3d-plot-1.js |
| labText | 19447 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19450 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19451 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19462 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19477 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19482 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19501 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19516 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19545 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19547 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19549 | 1 | — | 0290-3d-plot-1.js |
| digits | 19551 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19561 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19565 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19572 | 29 | — | 0290-3d-plot-1.js |
| digText | 19602 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19611 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19613 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19615 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19619 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19631 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19711 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19720 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19736 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19743 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19916 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19943 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19972 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19993 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20005 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20018 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20031 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20089 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20092 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20121 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20199 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20230 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20271 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20316 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20323 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20329 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20338 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20343 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20349 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20350 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20351 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20355 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20356 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20357 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20365 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20417 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20441 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20498 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20528 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20559 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20583 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20590 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20645 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20652 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20863 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20882 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20925 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20928 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20929 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20931 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20935 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20941 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21056 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21105 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21125 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21260 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21273 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21330 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21451 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21616 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21659 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21859 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21880 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21882 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21893 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21912 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21943 | 1 | — | 0310-3d-plot-3.js |
| pp | 21945 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21948 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21955 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21965 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21972 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22010 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22050 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22058 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22065 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22095 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22097 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22104 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22121 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22135 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22210 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22325 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22395 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22424 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22477 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22502 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22561 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22573 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22825 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22829 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23612 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23625 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23646 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23677 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23897 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23898 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23900 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23915 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23916 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23922 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23933 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23934 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23947 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23980 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23994 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24014 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24037 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24061 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24082 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24097 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24117 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24143 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24153 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24177 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24190 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24216 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24753 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24759 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24761 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24780 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24838 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24842 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24848 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24856 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24868 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25072 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25075 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25078 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25079 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25080 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25106 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25113 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25125 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25134 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25154 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25177 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25183 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25187 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25206 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25244 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25288 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25324 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25325 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25331 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25333 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25345 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25358 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25370 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25381 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25400 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25413 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25435 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25442 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25454 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25459 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25504 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25532 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25547 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25584 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25652 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25872 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25897 | 14 | — | 0380-user-definitions.js |
| noteNames | 25912 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25928 | 27 | — | 0380-user-definitions.js |
| renameDef | 25959 | 9 | — | 0380-user-definitions.js |
| defsNow | 25969 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25975 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25991 | 1 | — | 0380-user-definitions.js |
| openDefs | 25992 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26136 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26144 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26163 | 9 | — | 0390-exchange-rates.js |
| openRates | 26172 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26206 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26216 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26217 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26226 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26237 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26247 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26291 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26312 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26324 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26337 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26350 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26351 | 28 | — | 0400-history-search-selection.js |
| selKey | 26384 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26385 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26409 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26434 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26442 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26471 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26479 | 12 | — | 0400-history-search-selection.js |
| selMore | 26491 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26564 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26569 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26581 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26582 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26598 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26607 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26632 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26657 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26671 | 7 | — | 0410-memory-keys.js |
| showMemory | 26678 | 9 | — | 0410-memory-keys.js |
| memOp | 26693 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26710 | 3 | — | 0410-memory-keys.js |
| memAdd | 26713 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26764 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26781 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26791 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26797 | 5 | — | 0420-what-is-new.js |
| closeNews | 26804 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26805 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26850 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26873 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26874 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26877 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26888 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26890 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26919 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26929 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26934 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26943 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26993 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26995 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27011 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27020 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27029 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27047 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27069 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27087 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27096 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27113 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27116 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27122 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27131 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27141 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27152 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27176 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27197 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27198 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27212 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27218 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27224 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27239 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27343 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27350 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27378 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27384 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27393 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27400 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27407 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27409 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27415 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27420 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27425 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27426 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27427 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27436 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27441 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27452 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27459 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27483 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27486 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27503 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27534 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27541 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27544 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27547 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27551 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27562 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27581 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27800 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27818 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27820 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27828 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27831 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27840 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27847 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27854 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27882 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27883 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27887 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27899 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27913 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27975 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28008 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28096 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28109 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28142 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28206 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28208 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28246 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28277 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28299 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28358 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28368 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28378 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28476 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28550 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28599 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28673 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28713 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28719 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28777 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28786 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28807 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28814 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28860 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28879 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28885 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28891 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28937 | 1 | — | 0450-conversion.js |
| fuelFrom | 28938 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28941 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28960 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28962 | 5 | — | 0460-statistics-1.js |
| statNum | 28968 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28983 | 5 | — | 0460-statistics-1.js |
| statVal | 28992 | 4 | — | 0460-statistics-1.js |
| statPlain | 29004 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29015 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29027 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29039 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29052 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29059 | 4 | — | 0460-statistics-1.js |
| statMedian | 29069 | 1 | — | 0460-statistics-1.js |
| statSum | 29073 | 5 | — | 0460-statistics-1.js |
| statOne | 29079 | 17 | — | 0460-statistics-1.js |
| allSame | 29099 | 1 | — | 0460-statistics-1.js |
| statLine | 29102 | 17 | — | 0460-statistics-1.js |
| statR2 | 29121 | 10 | — | 0460-statistics-1.js |
| statModels | 29132 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29251 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29261 | 14 | — | 0460-statistics-1.js |
| slipKey | 29303 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29305 | 155 | — | 0460-statistics-1.js |
| importDecode | 29475 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29492 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29513 | 7 | — | 0460-statistics-1.js |
| importParse | 29521 | 33 | — | 0460-statistics-1.js |
| importFailText | 29554 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29565 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29580 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29655 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29679 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29685 | 2 | — | 0460-statistics-1.js |
| noteWord | 29689 | 1 | — | 0460-statistics-1.js |
| noteUses | 29691 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29705 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30376 | 9 | — | 0460-statistics-1.js |
| DISTS | 30386 | 7 | — | 0460-statistics-1.js |
| distCheck | 30395 | 7 | — | 0460-statistics-1.js |
| distPdf | 30403 | 14 | — | 0460-statistics-1.js |
| distMoments | 30438 | 7 | — | 0470-statistics-2.js |
| distRange | 30445 | 8 | — | 0470-statistics-2.js |
| distExpr | 30459 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30476 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30519 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30547 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30563 | 8 | — | 0470-statistics-2.js |
| tickNum | 30571 | 1 | — | 0470-statistics-2.js |
| binStep | 30575 | 10 | — | 0470-statistics-2.js |
| statPoly | 30586 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30607 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30609 | 1 | — | 0470-statistics-2.js |
| statsNow | 30615 | 1 | — | 0470-statistics-2.js |
| statsWith | 30622 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30634 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30657 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30671 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31409 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31796 | 1 | — | 0480-tools-1.js |
| toolMatches | 31797 | 6 | — | 0480-tools-1.js |
| toolTexts | 31808 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31821 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31830 | 4 | — | 0480-tools-1.js |
| toolMoment | 31839 | 1 | — | 0480-tools-1.js |
| toolCopy | 31840 | 1 | — | 0480-tools-1.js |
| toolKeep | 31841 | 1 | — | 0480-tools-1.js |
| toolMemo | 31843 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31844 | 1 | — | 0480-tools-1.js |
| itApi | 31845 | 8 | — | 0480-tools-1.js |
| loadCAD | 31854 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31860 | 4 | — | 0480-tools-1.js |
| cadApi | 31864 | 12 | — | 0480-tools-1.js |
| openCAD | 31876 | 4 | — | 0480-tools-1.js |
| pickCad | 31882 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31907 | 8 | — | 0480-tools-1.js |
| cadArrived | 31915 | 26 | — | 0480-tools-1.js |
| loadAR | 31942 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31945 | 4 | — | 0480-tools-1.js |
| arApi | 31951 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31958 | 3 | — | 0480-tools-1.js |
| loadTech | 31964 | 4 | — | 0480-tools-1.js |
| jsonOf | 31968 | 1 | — | 0480-tools-1.js |
| techApi | 31969 | 23 | — | 0480-tools-1.js |
| openTech | 31992 | 3 | — | 0480-tools-1.js |
| addToolLine | 31997 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32011 | 1 | — | 0480-tools-1.js |
| itKindOf | 32016 | 15 | — | 0480-tools-1.js |
| itWork | 32031 | 4 | — | 0480-tools-1.js |
| itPreview | 32036 | 8 | — | 0480-tools-1.js |
| itCommit | 32045 | 8 | — | 0480-tools-1.js |
| updateItBand | 32056 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32072 | 3 | — | 0480-tools-1.js |
| useTool | 32075 | 11 | — | 0480-tools-1.js |
| toolRow | 32086 | 5 | — | 0480-tools-1.js |
| openTools | 32091 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32157 | 2 | — | 0480-tools-1.js |
| PV | 32160 | 23 | — | 0480-tools-1.js |
| PHYS | 32185 | 144 | — | 0480-tools-1.js |
| sigDigits | 32330 | 8 | — | 0480-tools-1.js |
| sigRound | 32340 | 13 | — | 0480-tools-1.js |
| unitShow | 32354 | 1 | — | 0480-tools-1.js |
| supNum | 32355 | 1 | — | 0480-tools-1.js |
| unitDim | 32358 | 8 | — | 0480-tools-1.js |
| physValue | 32368 | 15 | — | 0480-tools-1.js |
| physParse | 32384 | 6 | — | 0480-tools-1.js |
| physSolve | 32391 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32432 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32633 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32634 | 1 | — | 0480-tools-1.js |
| prRng | 32637 | 5 | — | 0480-tools-1.js |
| prGcd | 32642 | 1 | — | 0480-tools-1.js |
| prQ | 32643 | 1 | — | 0480-tools-1.js |
| prQtext | 32644 | 1 | — | 0480-tools-1.js |
| prPoly | 32647 | 9 | — | 0480-tools-1.js |
| prMake | 32657 | 75 | — | 0480-tools-1.js |
| prSteps | 32733 | 1 | — | 0480-tools-1.js |
| prAsk | 32734 | 6 | — | 0480-tools-1.js |
| prAnswer | 32741 | 8 | — | 0480-tools-1.js |
| prParts | 32750 | 7 | — | 0480-tools-1.js |
| prJudge | 32758 | 23 | — | 0480-tools-1.js |
| prHint | 32782 | 11 | — | 0480-tools-1.js |
| prRedo | 32793 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32794 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32795 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32799 | 2 | — | 0480-tools-1.js |
| prIsIT | 32801 | 1 | — | 0480-tools-1.js |
| prSub | 32802 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32803 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32804 | 76 | — | 0480-tools-1.js |
| prAskIT | 32880 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32906 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32918 | 18 | — | 0480-tools-1.js |
| prHintIT | 32937 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32965 | 32 | — | 0480-tools-1.js |
| itGoName | 33113 | 6 | — | 0490-tools-2.js |
| itGo | 33119 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33124 | 23 | — | 0490-tools-2.js |
| openITIndex | 33147 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33161 | 13 | — | 0490-tools-2.js |
| prPrint | 33174 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33184 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33294 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33378 | 1 | — | 0490-tools-2.js |
| cardOf | 33387 | 1 | — | 0490-tools-2.js |
| levelName | 33388 | 1 | — | 0490-tools-2.js |
| openLearn | 33389 | 30 | — | 0490-tools-2.js |
| cardGraph | 33420 | 34 | — | 0490-tools-2.js |
| cardExample | 33458 | 18 | — | 0490-tools-2.js |
| cardSection | 33476 | 1 | — | 0490-tools-2.js |
| symLearned | 33493 | 1 | — | 0490-tools-2.js |
| symDictInto | 33494 | 26 | — | 0490-tools-2.js |
| symExample | 33524 | 7 | — | 0490-tools-2.js |
| symSlider | 33532 | 25 | — | 0490-tools-2.js |
| openSymCard | 33558 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33585 | 33 | — | 0490-tools-2.js |
| openCard | 33619 | 34 | — | 0490-tools-2.js |
| autoArgs | 33654 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33664 | 27 | — | 0490-tools-2.js |
| keyWhere | 33695 | 8 | — | 0490-tools-2.js |
| howShown | 33703 | 1 | — | 0490-tools-2.js |
| howGo | 33704 | 1 | — | 0490-tools-2.js |
| howRow | 33705 | 9 | — | 0490-tools-2.js |
| cardForLine | 33715 | 24 | — | 0490-tools-2.js |
| cardKeys | 33740 | 1 | — | 0490-tools-2.js |
| cardHow | 33745 | 7 | — | 0490-tools-2.js |
| lsE | 33753 | 1 | — | 0490-tools-2.js |
| lsS | 33754 | 1 | — | 0490-tools-2.js |
| ownText | 33756 | 1 | — | 0490-tools-2.js |
| lessonFill | 33767 | 10 | — | 0490-tools-2.js |
| prHow | 33779 | 1 | — | 0490-tools-2.js |
| unitSheet | 33782 | 10 | — | 0490-tools-2.js |
| newestLine | 33795 | 1 | — | 0490-tools-2.js |
| openToolId | 33796 | 1 | — | 0490-tools-2.js |
| open3dTry | 33797 | 7 | — | 0490-tools-2.js |
| needLine | 33804 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33805 | 36 | — | 0490-tools-2.js |
| openAppCard | 33841 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33860 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33865 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33873 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33885 | 8 | — | 0500-lists.js |
| openLists | 33893 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33903 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33970 | 2 | — | 0510-result-actions.js |
| copyActs | 33972 | 1 | — | 0510-result-actions.js |
| valueSheet | 33973 | 6 | — | 0510-result-actions.js |
| resultSheet | 33987 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34000 | 7 | — | 0510-result-actions.js |
| keepResult | 34014 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34187 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34392 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34429 | 11 | — | 0520-settings.js |
| fitBar | 34446 | 8 | — | 0520-settings.js |
| fitEntry | 34464 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34480 | 10 | — | 0520-settings.js |
| precisionSheet | 34491 | 14 | — | 0520-settings.js |
| cycle | 34505 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34531 | 5 | — | 0530-about.js |
| shareApp | 34537 | 6 | — | 0530-about.js |
| sendFeedback | 34545 | 9 | — | 0530-about.js |
| openAbout | 34554 | 51 | — | 0530-about.js |
| loadLicenses | 34606 | 10 | — | 0530-about.js |
| openLicenses | 34616 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34646 | 1 | — | 0540-pro.js |
| proPrompt | 34652 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34689 | 5 | — | 0540-pro.js |
| openTerms | 34697 | 1 | — | 0540-pro.js |
| cautionLine | 34703 | 4 | — | 0540-pro.js |
| joinSentences | 34708 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34713 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34725 | 1 | — | 0540-pro.js |
| PRO_LINE | 34727 | 24 | — | 0540-pro.js |
| PRO_INFO | 34752 | 32 | — | 0540-pro.js |
| proFeatures | 34788 | 7 | — | 0540-pro.js |
| proIco | 34818 | 6 | — | 0540-pro.js |
| freeFeatures | 34825 | 6 | — | 0540-pro.js |
| openPro | 34831 | 7 | — | 0540-pro.js |
| proStrip | 34842 | 18 | — | 0540-pro.js |
| fillPro | 34860 | 78 | — | 0540-pro.js |
| buyPro | 34938 | 4 | — | 0540-pro.js |
| restorePro | 34942 | 5 | — | 0540-pro.js |
| proChanged | 34948 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34964 | 30 | — | 0550-export.js |
| plainNumber | 34999 | 4 | — | 0550-export.js |
| clearHistImport | 35011 | 4 | histImport | 0550-export.js |
| importHistory | 35015 | 6 | histImport | 0550-export.js |
| csvContext | 35036 | 6 | — | 0550-export.js |
| readContext | 35042 | 13 | — | 0550-export.js |
| mapSnapshot | 35055 | 1 | — | 0550-export.js |
| fitFormOk | 35060 | 1 | — | 0550-export.js |
| histArith | 35066 | 28 | — | 0550-export.js |
| histValueOk | 35094 | 1 | — | 0550-export.js |
| histDec | 35102 | 1 | — | 0550-export.js |
| histKindCell | 35110 | 1 | — | 0550-export.js |
| histValueCell | 35117 | 1 | — | 0550-export.js |
| histSolFits | 35120 | 9 | — | 0550-export.js |
| histValueFits | 35132 | 21 | — | 0550-export.js |
| histToolFromFile | 35157 | 15 | — | 0550-export.js |
| histKeyExpr | 35173 | 1 | — | 0550-export.js |
| histFromComma | 35175 | 7 | — | 0550-export.js |
| histFromFile | 35186 | 6 | — | 0550-export.js |
| histExprFromFile | 35195 | 4 | — | 0550-export.js |
| histMinute | 35201 | 1 | — | 0550-export.js |
| histFileSame | 35214 | 23 | — | 0550-export.js |
| histAnswerKey | 35240 | 6 | — | 0550-export.js |
| histSameLine | 35249 | 2 | — | 0550-export.js |
| renumberRead | 35255 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35270 | 6 | — | 0550-export.js |
| parseHistoryFile | 35277 | 91 | — | 0550-export.js |
| histCsvKey | 35393 | 1 | — | 0550-export.js |
| readHistoryFile | 35402 | 85 | histPinned | 0550-export.js |
| historyFileText | 35491 | 1 | — | 0550-export.js |
| exportHistory | 35494 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35525 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35530 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35538 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35548 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35554 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35563 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35581 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35611 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35634 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35641 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35676 | 7 | — | 0570-back-pause.js |
| resetKeys | 35687 | 5 | — | 0570-back-pause.js |
| resetSheet | 35692 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35717 | 12 | — | 0570-back-pause.js |
| undoReady | 35731 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35735 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35737 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35740 | 7 | — | 0570-back-pause.js |
| resetAll | 35747 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35777 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35786 | 23 | — | 0570-back-pause.js |
| defsOf | 35809 | 1 | — | 0570-back-pause.js |
| namesGone | 35811 | 10 | — | 0570-back-pause.js |
| putBackLater | 35824 | 7 | — | 0570-back-pause.js |
| lostSheet | 35833 | 10 | — | 0570-back-pause.js |
| resetUndo | 35843 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35904 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35913 | 4 | — | 0570-back-pause.js |
| plainObj | 35917 | 1 | — | 0570-back-pause.js |
| keptInner | 35919 | 1 | — | 0570-back-pause.js |
| nameOk | 35921 | 1 | — | 0570-back-pause.js |
| textOk | 35922 | 1 | — | 0570-back-pause.js |
| defVarOk | 35923 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35924 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35927 | 2 | — | 0570-back-pause.js |
| backupValue | 35930 | 57 | — | 0570-back-pause.js |
| backupCheck | 35990 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36039 | 4 | — | 0570-back-pause.js |
| utf8Size | 36064 | 10 | — | 0570-back-pause.js |
| megabytes | 36074 | 1 | — | 0570-back-pause.js |
| groupedInt | 36075 | 1 | — | 0570-back-pause.js |
| backupOver | 36077 | 35 | — | 0570-back-pause.js |
| backupData | 36113 | 24 | — | 0570-back-pause.js |
| backupExport | 36137 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36174 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36188 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36206 | 13 | — | 0570-back-pause.js |
| backupArrived | 36220 | 7 | — | 0570-back-pause.js |
| backupSheet | 36228 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36258 | 1 | — | 0570-back-pause.js |
| defineEach | 36260 | 12 | — | 0570-back-pause.js |
| backupApply | 36272 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36323 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36324 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36357 | 3 | — | 0580-boot.js |
| activeSkin | 36360 | 1 | — | 0580-boot.js |
| skinFace | 36362 | 6 | — | 0580-boot.js |
| openSettingAt | 36369 | 8 | — | 0580-boot.js |
| openThemes | 36378 | 5 | — | 0580-boot.js |
| closeSkinTip | 36388 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36389 | 21 | skinTip | 0580-boot.js |
| tellBars | 36413 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36423 | 7 | — | 0580-boot.js |
| addKeyHint | 36431 | 4 | — | 0580-boot.js |
| syncKeyHints | 36435 | 6 | — | 0580-boot.js |
| fitKeyHints | 36443 | 13 | — | 0580-boot.js |
| applyTheme | 36457 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36488 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36512 | 20 | — | 0580-boot.js |
| chooseLanguage | 36535 | 5 | — | 0580-boot.js |
| langAutoLabel | 36541 | 5 | — | 0580-boot.js |
| langAutoNote | 36546 | 1 | — | 0580-boot.js |
| setLanguage | 36547 | 25 | — | 0580-boot.js |
| boot | 36596 | 28 | — | 0580-boot.js |
| startupMark | 36629 | 8 | — | 0580-boot.js |
| startEngine | 36637 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
