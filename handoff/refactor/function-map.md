# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,685、ページの関数の一番上の関数 1,610、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22820 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30662 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29696 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24207 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5190 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22564 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25643 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27572 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13445 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34178 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16374 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24859 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21650 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32423 | 193 | tools | 0480-tools-1.js |
| openWhole | 8901 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18968 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31400 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20643 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19734 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16597 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21442 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29296 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11190 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32176 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17160 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25983 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16119 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15872 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14147 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4687 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11351 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27806 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10631 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26153 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8030 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26281 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29569 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12267 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36313 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5167 | 3 | 2 | commit, commitWork |
| stopping | 5167 | 3 | 2 | commit, commitWork |
| skinTip | 36378 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5167 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11724 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12267 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34999 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 45 | 1 | applyNumFmt |
| commaMode | 896 | 34 | 1 | applyNumFmt |
| engineReady | 3267 | 11 | 1 | startEngine |
| ansNos | 1599 | 9 | 1 | setAnsNos |
| PRO | 1148 | 6 | 1 | proChanged |
| keysFolded | 2256 | 6 | 1 | foldKeys |
| dualKeys | 2212 | 5 | 1 | applyDualKeys |
| histTouching | 1738 | 4 | 1 | histTouchEnd |
| rpnKeys | 2165 | 4 | 1 | buildKeypad |
| digitsSeen | 27010 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34512 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3267 | 2 | 1 | exprChanged |
| busyTimer | 5167 | 2 | 1 | commitWork |
| flashTimer | 5466 | 2 | 1 | flashRecorded |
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
| mlFromField | 2829 | 12 | — | 0080-elements-1.js |
| mlChanged | 2842 | 12 | — | 0080-elements-1.js |
| mlWords | 2855 | 5 | — | 0080-elements-1.js |
| mlTeX | 2865 | 15 | — | 0080-elements-1.js |
| mlInsert | 2881 | 11 | — | 0080-elements-1.js |
| mlAction | 2893 | 9 | — | 0080-elements-1.js |
| action | 2902 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2992 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3110 | 14 | — | 0080-elements-1.js |
| autosize | 3124 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3146 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3153 | 15 | — | 0080-elements-1.js |
| revealX | 3168 | 15 | — | 0080-elements-1.js |
| focusExpr | 3183 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3201 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3234 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3250 | 7 | — | 0090-elements-2.js |
| normalizeField | 3257 | 7 | — | 0090-elements-2.js |
| noteField | 3274 | 9 | — | 0090-elements-2.js |
| stepField | 3283 | 13 | — | 0090-elements-2.js |
| syncTyping | 3298 | 1 | — | 0090-elements-2.js |
| exprChanged | 3299 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3320 | 1 | — | 0090-elements-2.js |
| asRead | 3321 | 1 | — | 0090-elements-2.js |
| treeProblem | 3323 | 16 | — | 0090-elements-2.js |
| isOpen | 3340 | 1 | — | 0090-elements-2.js |
| updateMathView | 3344 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3374 | 8 | — | 0090-elements-2.js |
| mathMarks | 3385 | 9 | — | 0090-elements-2.js |
| naturalSource | 3397 | 8 | — | 0090-elements-2.js |
| revealAt | 3405 | 10 | — | 0090-elements-2.js |
| revealIn | 3416 | 5 | — | 0090-elements-2.js |
| inputNotes | 3453 | 74 | — | 0090-elements-2.js |
| withNotes | 3529 | 10 | — | 0090-elements-2.js |
| previewFor | 3541 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3566 | 9 | — | 0090-elements-2.js |
| previewRefs | 3578 | 9 | — | 0090-elements-2.js |
| runPreview | 3587 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3624 | 16 | — | 0090-elements-2.js |
| shownText | 3641 | 6 | — | 0090-elements-2.js |
| displayResult | 3647 | 6 | — | 0090-elements-2.js |
| copyResultText | 3655 | 5 | — | 0090-elements-2.js |
| latexOf | 3663 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3697 | 20 | — | 0090-elements-2.js |
| ungroupText | 3719 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3725 | 4 | — | 0090-elements-2.js |
| resultText | 3729 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3740 | 40 | — | 0090-elements-2.js |
| supText | 3793 | 1 | — | 0090-elements-2.js |
| topApprox | 3795 | 13 | — | 0090-elements-2.js |
| resultLines | 3809 | 7 | — | 0090-elements-2.js |
| hasUnits | 3817 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3823 | 7 | — | 0090-elements-2.js |
| numberNodes | 3833 | 41 | — | 0090-elements-2.js |
| plainInto | 3875 | 14 | — | 0090-elements-2.js |
| groupText | 3895 | 14 | — | 0090-elements-2.js |
| mathWords | 3913 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3977 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4008 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4045 | 7 | — | 0090-elements-2.js |
| showResult | 4052 | 20 | — | 0090-elements-2.js |
| showReply | 4072 | 1 | — | 0090-elements-2.js |
| fitLines | 4075 | 27 | — | 0090-elements-2.js |
| isMathWord | 4105 | 1 | — | 0090-elements-2.js |
| mathResult | 4108 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4248 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4249 | 6 | — | 0090-elements-2.js |
| localMessage | 4255 | 13 | — | 0090-elements-2.js |
| sayable | 4276 | 1 | — | 0090-elements-2.js |
| POLE | 4277 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4278 | 1 | — | 0090-elements-2.js |
| typedCall | 4280 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4284 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4295 | 1 | — | 0100-giac-1.js |
| casKind | 4299 | 4 | — | 0100-giac-1.js |
| lateReply | 4303 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4305 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4316 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4317 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4327 | 7 | — | 0100-giac-1.js |
| casHint | 4335 | 13 | — | 0100-giac-1.js |
| casLoad | 4351 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4355 | 9 | — | 0100-giac-1.js |
| casFailText | 4366 | 1 | — | 0100-giac-1.js |
| casPlain | 4373 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4374 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4379 | 6 | — | 0100-giac-1.js |
| casSame | 4387 | 5 | — | 0100-giac-1.js |
| casNum | 4408 | 7 | — | 0100-giac-1.js |
| casClose | 4417 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4421 | 1 | — | 0100-giac-1.js |
| listOf | 4422 | 1 | — | 0100-giac-1.js |
| casCheck | 4423 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4530 | 4 | — | 0100-giac-1.js |
| casDefinite | 4539 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4591 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4621 | 21 | — | 0100-giac-1.js |
| topSplit | 4643 | 9 | — | 0100-giac-1.js |
| casAngled | 4657 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4663 | 12 | — | 0100-giac-1.js |
| casSigned | 4678 | 9 | — | 0100-giac-1.js |
| casTry | 4687 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4825 | 19 | — | 0100-giac-1.js |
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
| symbolNote | 5128 | 20 | — | 0100-giac-1.js |
| inchNote | 5148 | 11 | — | 0100-giac-1.js |
| cutMessage | 5160 | 6 | — | 0100-giac-1.js |
| commit | 5178 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5190 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5460 | 1 | — | 0100-giac-1.js |
| keptStale | 5461 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5463 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5467 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5474 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5518 | 19 | — | 0100-giac-1.js |
| releaseKept | 5539 | 31 | kept | 0100-giac-1.js |
| keptCut | 5576 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5624 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5648 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5658 | 16 | — | 0100-giac-1.js |
| definitionMade | 5674 | 24 | — | 0100-giac-1.js |
| setInput | 5698 | 11 | — | 0100-giac-1.js |
| hasAns | 5715 | 1 | — | 0110-giac-2.js |
| ansResolved | 5716 | 14 | — | 0110-giac-2.js |
| ansAgain | 5735 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5759 | 7 | — | 0110-giac-2.js |
| announce | 5791 | 7 | — | 0110-giac-2.js |
| formBoxes | 5824 | 1 | — | 0110-giac-2.js |
| cfRow | 5826 | 1 | — | 0110-giac-2.js |
| cfCol | 5827 | 1 | — | 0110-giac-2.js |
| cfOp | 5828 | 1 | — | 0110-giac-2.js |
| cfBig | 5829 | 1 | — | 0110-giac-2.js |
| cfT | 5830 | 1 | — | 0110-giac-2.js |
| cfLbl | 5831 | 1 | — | 0110-giac-2.js |
| textWidth | 5931 | 1 | — | 0110-giac-2.js |
| cfTeX | 5933 | 1 | — | 0110-giac-2.js |
| renderTeX | 5934 | 4 | — | 0110-giac-2.js |
| scanBox | 5942 | 11 | — | 0110-giac-2.js |
| boxText | 5954 | 5 | — | 0110-giac-2.js |
| isName | 5959 | 1 | — | 0110-giac-2.js |
| asUnknown | 5962 | 5 | — | 0110-giac-2.js |
| formUnknown | 5970 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5972 | 9 | — | 0110-giac-2.js |
| formVar | 5982 | 5 | — | 0110-giac-2.js |
| formValue | 5987 | 10 | — | 0110-giac-2.js |
| eqNames | 5998 | 4 | — | 0110-giac-2.js |
| countEq | 6002 | 1 | — | 0110-giac-2.js |
| formProblems | 6004 | 36 | — | 0110-giac-2.js |
| formMissing | 6041 | 9 | — | 0110-giac-2.js |
| openForm | 6051 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6174 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6236 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6260 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6310 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6314 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6349 | 7 | — | 0110-giac-2.js |
| showCellPos | 6356 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6361 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6389 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6399 | 1 | — | 0110-giac-2.js |
| buildEquations | 6400 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6434 | 2 | — | 0110-giac-2.js |
| removeEquation | 6436 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6447 | 6 | — | 0110-giac-2.js |
| eqSide | 6454 | 5 | — | 0110-giac-2.js |
| solveExpr | 6459 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6473 | 4 | — | 0110-giac-2.js |
| closeForm | 6477 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6489 | 4 | — | 0110-giac-2.js |
| focusBox | 6496 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6505 | 11 | — | 0110-giac-2.js |
| formEnter | 6519 | 17 | — | 0110-giac-2.js |
| formChanged | 6536 | 68 | — | 0110-giac-2.js |
| revealResult | 6608 | 14 | — | 0110-giac-2.js |
| formInsert | 6623 | 17 | — | 0110-giac-2.js |
| formCalculate | 6640 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6673 | 8 | — | 0110-giac-2.js |
| formRestore | 6681 | 8 | — | 0110-giac-2.js |
| formRemember | 6690 | 19 | — | 0110-giac-2.js |
| keepDraft | 6712 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6717 | 5 | — | 0110-giac-2.js |
| formStep | 6723 | 14 | — | 0110-giac-2.js |
| formClear | 6737 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6748 | 23 | — | 0110-giac-2.js |
| matrixCells | 6772 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6782 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6795 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6812 | 11 | — | 0110-giac-2.js |
| pasteValue | 6825 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6833 | 10 | — | 0110-giac-2.js |
| pastedValues | 6844 | 12 | — | 0110-giac-2.js |
| pasteText | 6858 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6864 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6931 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6940 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6969 | 27 | — | 0110-giac-2.js |
| parseBlock | 6996 | 17 | — | 0110-giac-2.js |
| formPaste | 7013 | 42 | — | 0110-giac-2.js |
| splitTop | 7057 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7068 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7111 | 9 | — | 0110-giac-2.js |
| hasX | 7126 | 1 | — | 0110-giac-2.js |
| r6 | 7127 | 1 | — | 0110-giac-2.js |
| eqVars | 7128 | 4 | — | 0110-giac-2.js |
| formGraphable | 7132 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7152 | 12 | — | 0110-giac-2.js |
| around | 7164 | 1 | — | 0110-giac-2.js |
| pairText | 7165 | 1 | — | 0110-giac-2.js |
| formGraph | 7166 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7250 | 11 | — | 0120-giac-3.js |
| plotSystem | 7262 | 15 | — | 0120-giac-3.js |
| matrixRows | 7288 | 15 | — | 0120-giac-3.js |
| graphRoute | 7303 | 32 | — | 0120-giac-3.js |
| graphOf | 7335 | 23 | — | 0120-giac-3.js |
| graphLabel | 7359 | 2 | — | 0120-giac-3.js |
| plottable | 7366 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7375 | 1 | — | 0120-giac-3.js |
| beforeClose | 7377 | 4 | — | 0120-giac-3.js |
| selectBox | 7383 | 17 | — | 0120-giac-3.js |
| firstPart | 7402 | 1 | — | 0120-giac-3.js |
| referenceParts | 7416 | 1 | — | 0120-giac-3.js |
| referenceText | 7417 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7418 | 1 | — | 0120-giac-3.js |
| lineRefs | 7420 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7421 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7448 | 20 | — | 0120-giac-3.js |
| putAns | 7471 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7482 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7484 | 1 | — | 0120-giac-3.js |
| rowValue | 7515 | 8 | — | 0120-giac-3.js |
| insertText | 7526 | 1 | — | 0120-giac-3.js |
| wrapValue | 7527 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7530 | 7 | — | 0120-giac-3.js |
| roundHowText | 7538 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7544 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7550 | 1 | — | 0120-giac-3.js |
| sureZeros | 7555 | 5 | — | 0120-giac-3.js |
| farFrom | 7561 | 8 | — | 0120-giac-3.js |
| halfUlp | 7570 | 1 | — | 0120-giac-3.js |
| keptValue | 7578 | 7 | — | 0120-giac-3.js |
| applyUnc | 7587 | 1 | — | 0120-giac-3.js |
| settlePM | 7592 | 1 | — | 0120-giac-3.js |
| settleUnc | 7597 | 22 | — | 0120-giac-3.js |
| pmRight | 7636 | 1 | — | 0120-giac-3.js |
| lossKind | 7637 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7652 | 1 | — | 0120-giac-3.js |
| lossFound | 7655 | 18 | — | 0120-giac-3.js |
| settleLoss | 7675 | 34 | — | 0120-giac-3.js |
| lossPreview | 7711 | 6 | — | 0120-giac-3.js |
| decParts | 7719 | 1 | — | 0120-giac-3.js |
| sigDigits | 7721 | 1 | — | 0120-giac-3.js |
| roundSig | 7723 | 1 | — | 0120-giac-3.js |
| decAgree | 7725 | 1 | — | 0120-giac-3.js |
| curPrecision | 7727 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7731 | 1 | — | 0120-giac-3.js |
| ansBack | 7747 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7765 | 1 | — | 0120-giac-3.js |
| bigGet | 7771 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7774 | 1 | — | 0120-giac-3.js |
| bigTried | 7775 | 1 | — | 0120-giac-3.js |
| hpGet | 7776 | 1 | — | 0120-giac-3.js |
| selUnc | 7780 | 5 | — | 0120-giac-3.js |
| lineUsable | 7786 | 1 | — | 0120-giac-3.js |
| refApprox | 7788 | 6 | — | 0120-giac-3.js |
| refineRefs | 7798 | 36 | — | 0120-giac-3.js |
| askExact | 7840 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7848 | 10 | — | 0120-giac-3.js |
| knowSure | 7860 | 26 | — | 0120-giac-3.js |
| sureRefs | 7887 | 1 | — | 0120-giac-3.js |
| lineAgain | 7893 | 1 | — | 0120-giac-3.js |
| ungrouped | 7894 | 1 | — | 0120-giac-3.js |
| bigExact | 7895 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7936 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7948 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7954 | 4 | — | 0120-giac-3.js |
| insertResult | 7959 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7997 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8006 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8008 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8014 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8015 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8023 | 1 | — | 0120-giac-3.js |
| renderHistory | 8031 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8070 | 4 | — | 0120-giac-3.js |
| drawOlder | 8074 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8089 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8093 | 12 | — | 0120-giac-3.js |
| historyItem | 8106 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8169 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8195 | 16 | — | 0120-giac-3.js |
| oneItems | 8217 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8218 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8219 | 11 | — | 0120-giac-3.js |
| oneLines | 8230 | 14 | — | 0120-giac-3.js |
| edgeFade | 8246 | 6 | — | 0120-giac-3.js |
| fadeSel | 8256 | 1 | — | 0120-giac-3.js |
| fadesIn | 8257 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8270 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8279 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8305 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8356 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8357 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8365 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8399 | 93 | — | 0120-giac-3.js |
| functionOfX | 8495 | 8 | — | 0120-giac-3.js |
| outerParens | 8504 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8523 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8582 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8592 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8602 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8615 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8619 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8631 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8633 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8646 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8649 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8669 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8675 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8676 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8683 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8713 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8714 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8718 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8736 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8854 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8901 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9087 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9149 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9181 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9202 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10316 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10330 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10333 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10340 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10361 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10362 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10374 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10384 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10446 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10486 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10615 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10657 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10664 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10665 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10677 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10678 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10679 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10680 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10686 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10712 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10720 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10786 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10828 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10837 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10846 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10855 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10865 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10879 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10895 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10900 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10912 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10913 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10915 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10918 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10924 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10936 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10937 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10939 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10946 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10964 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10975 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10980 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10994 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11009 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11023 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11024 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11026 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11069 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11087 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11095 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11116 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11117 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11129 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11142 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11176 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11190 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11343 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11352 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11370 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11379 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11400 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11406 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11427 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11433 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11443 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11458 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11490 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11495 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11534 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11563 | 17 | — | 0150-a-line-of-the.js |
| panel | 11582 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11627 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11696 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11704 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11725 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11730 | 14 | — | 0160-examples.js |
| runStarter | 11744 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11754 | 1 | — | 0160-examples.js |
| useExample | 11896 | 5 | — | 0160-examples.js |
| openExamples | 11901 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11935 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11970 | 7 | — | 0170-catalogs.js |
| catName | 12014 | 1 | — | 0170-catalogs.js |
| openCatalog | 12133 | 73 | — | 0170-catalogs.js |
| catalogRow | 12206 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12240 | 11 | — | 0170-catalogs.js |
| useItem | 12251 | 5 | — | 0170-catalogs.js |
| unitText | 12293 | 5 | — | 0170-catalogs.js |
| loadSugData | 12298 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12305 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12333 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12349 | 15 | — | 0170-catalogs.js |
| unitsIn | 12366 | 14 | — | 0170-catalogs.js |
| unitNote | 12380 | 1 | — | 0170-catalogs.js |
| conversionChips | 12415 | 13 | — | 0170-catalogs.js |
| nameChips | 12430 | 40 | — | 0170-catalogs.js |
| unitCategory | 12471 | 4 | — | 0170-catalogs.js |
| showSuggest | 12475 | 11 | — | 0170-catalogs.js |
| applySuggest | 12487 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12508 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12550 | 62 | — | 0170-catalogs.js |
| argContext | 12617 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12635 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12671 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12699 | 1 | — | 0180-plot.js |
| topParts | 12701 | 12 | — | 0180-plot.js |
| topEquals | 12714 | 9 | — | 0180-plot.js |
| lineItems | 12726 | 28 | — | 0180-plot.js |
| equal2dKey | 12758 | 1 | — | 0180-plot.js |
| equal2dFor | 12759 | 9 | — | 0180-plot.js |
| plotItems | 12768 | 7 | — | 0180-plot.js |
| itemDefines | 12778 | 1 | — | 0180-plot.js |
| boxKind | 12793 | 1 | — | 0180-plot.js |
| tRange | 12795 | 1 | — | 0180-plot.js |
| sampleCurve | 12797 | 27 | — | 0180-plot.js |
| marchCells | 12826 | 48 | — | 0180-plot.js |
| gridAxis | 12874 | 1 | — | 0180-plot.js |
| computeImplicit | 12876 | 50 | — | 0180-plot.js |
| implicitWindow | 12927 | 8 | — | 0180-plot.js |
| shownExpr | 12938 | 1 | — | 0180-plot.js |
| setItems | 12939 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12979 | 1 | — | 0190-sliders.js |
| sliderLetters | 12981 | 10 | — | 0190-sliders.js |
| withSliders | 12992 | 7 | — | 0190-sliders.js |
| sliderOf | 13002 | 9 | — | 0190-sliders.js |
| sliderSet | 13011 | 5 | — | 0190-sliders.js |
| sliderValues | 13016 | 5 | — | 0190-sliders.js |
| sliderShown | 13021 | 1 | — | 0190-sliders.js |
| sliderBox | 13024 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13152 | 22 | — | 0190-sliders.js |
| sliderGif | 13176 | 39 | — | 0190-sliders.js |
| frameWithBand | 13216 | 12 | — | 0190-sliders.js |
| closedCurve | 13230 | 6 | — | 0190-sliders.js |
| selfCrossings | 13242 | 35 | — | 0190-sliders.js |
| crossesItself | 13277 | 38 | — | 0190-sliders.js |
| overlapShare | 13318 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13354 | 1 | — | 0190-sliders.js |
| curveValue | 13355 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13371 | 23 | — | 0190-sliders.js |
| computeCurves | 13394 | 12 | — | 0190-sliders.js |
| curvesBox | 13407 | 8 | — | 0190-sliders.js |
| drawCurves | 13415 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13435 | 10 | — | 0190-sliders.js |
| openPlot | 13445 | 207 | — | 0190-sliders.js |
| openPlotWith | 13660 | 30 | — | 0190-sliders.js |
| askEngine | 13695 | 4 | — | 0190-sliders.js |
| askNumber | 13704 | 4 | — | 0190-sliders.js |
| askText | 13710 | 1 | — | 0190-sliders.js |
| withoutC | 13714 | 8 | — | 0190-sliders.js |
| applyPending | 13723 | 45 | — | 0190-sliders.js |
| compute | 13768 | 98 | — | 0190-sliders.js |
| autoView | 13866 | 50 | — | 0190-sliders.js |
| ctlRoom | 13917 | 4 | — | 0190-sliders.js |
| withoutRoom | 13922 | 5 | — | 0190-sliders.js |
| gifRoom | 13928 | 5 | — | 0190-sliders.js |
| niceStep | 13933 | 6 | — | 0190-sliders.js |
| engineNum | 13940 | 3 | — | 0190-sliders.js |
| fmt | 13944 | 7 | — | 0190-sliders.js |
| gridValues | 13953 | 8 | — | 0190-sliders.js |
| viewOk | 13962 | 4 | — | 0190-sliders.js |
| draw | 13966 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14077 | 27 | — | 0190-sliders.js |
| shortValue | 14106 | 10 | — | 0190-sliders.js |
| zoom | 14116 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14147 | 134 | — | 0190-sliders.js |
| showPoint | 14281 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14307 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14355 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14356 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14361 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14377 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14381 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14382 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14397 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14426 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14436 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14457 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14520 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14531 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14542 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14552 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14578 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14594 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14615 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14629 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14648 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14666 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14668 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14681 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14710 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14715 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14728 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14736 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14738 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14758 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14781 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14787 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14794 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14813 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14844 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14856 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14869 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14871 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14876 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14882 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14883 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14885 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14886 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14893 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14904 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14932 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15000 | 62 | — | 0230-area.js |
| syncAreaBox | 15063 | 8 | — | 0230-area.js |
| setAreaOpen | 15073 | 11 | — | 0230-area.js |
| revToggled | 15086 | 11 | — | 0230-area.js |
| revFailed | 15105 | 6 | — | 0230-area.js |
| revLit | 15111 | 1 | — | 0230-area.js |
| revTo3d | 15112 | 25 | — | 0230-area.js |
| revHint | 15139 | 13 | — | 0230-area.js |
| revReady | 15154 | 7 | — | 0230-area.js |
| buildShapes | 15165 | 27 | — | 0230-area.js |
| buildShapes2d | 15192 | 1 | — | 0230-area.js |
| drawShape2d | 15195 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15207 | 23 | — | 0230-area.js |
| areaG | 15230 | 1 | — | 0230-area.js |
| areaTyped | 15234 | 1 | — | 0230-area.js |
| areaPairChanged | 15235 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15307 | 16 | — | 0230-area.js |
| findCrossings | 15327 | 35 | — | 0230-area.js |
| crossingsOver | 15365 | 12 | — | 0230-area.js |
| niceNumber | 15379 | 14 | — | 0230-area.js |
| short | 15393 | 1 | — | 0230-area.js |
| numberPart | 15395 | 4 | — | 0230-area.js |
| splitRoots | 15400 | 8 | — | 0230-area.js |
| computeArea | 15411 | 11 | — | 0230-area.js |
| areaNotDrawn | 15423 | 10 | — | 0230-area.js |
| areaKey | 15434 | 4 | — | 0230-area.js |
| showAreaMode | 15438 | 7 | — | 0230-area.js |
| setAreaMode | 15445 | 11 | — | 0230-area.js |
| revealArea | 15457 | 9 | — | 0230-area.js |
| computeAreaOnly | 15467 | 75 | — | 0230-area.js |
| seriesY | 15544 | 11 | — | 0230-area.js |
| drawArea | 15555 | 88 | — | 0230-area.js |
| fmtK | 15644 | 5 | — | 0230-area.js |
| revState | 15650 | 4 | — | 0230-area.js |
| revUndoable | 15654 | 12 | — | 0230-area.js |
| revRestore | 15666 | 7 | — | 0230-area.js |
| revOpen | 15674 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15693 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15694 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15696 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15701 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15713 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15716 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15731 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15765 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15772 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15780 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15801 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15811 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15815 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15870 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15872 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16010 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16037 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16119 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16263 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16295 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16308 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16324 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16325 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16327 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16339 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16352 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16359 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16363 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16374 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16580 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16597 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16762 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16780 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16783 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16807 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16827 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16834 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16859 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16872 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16938 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17051 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17086 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17099 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17129 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17151 | 1 | — | 0260-volume.js |
| shapeTo3d | 17153 | 7 | — | 0260-volume.js |
| buildVolume3d | 17160 | 143 | — | 0260-volume.js |
| volumeAuto | 17305 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17317 | 6 | — | 0260-volume.js |
| drawSphere | 17325 | 26 | — | 0260-volume.js |
| clearVolume | 17352 | 8 | — | 0260-volume.js |
| setVolumeShade | 17362 | 15 | — | 0260-volume.js |
| solidNow | 17385 | 7 | — | 0260-volume.js |
| showSolidValues | 17392 | 17 | — | 0260-volume.js |
| solidRefresh | 17410 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17415 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17422 | 30 | — | 0260-volume.js |
| volumeSetup | 17453 | 10 | — | 0260-volume.js |
| realRegion | 17473 | 10 | — | 0260-volume.js |
| findRealRegion | 17483 | 58 | — | 0260-volume.js |
| signChanges | 17542 | 9 | — | 0260-volume.js |
| polar | 17551 | 1 | — | 0260-volume.js |
| regionExpr | 17554 | 6 | — | 0260-volume.js |
| regionNumeric | 17562 | 10 | — | 0260-volume.js |
| regionDigits | 17573 | 1 | — | 0260-volume.js |
| regionExact | 17579 | 1 | — | 0260-volume.js |
| regionIntegral | 17582 | 9 | — | 0260-volume.js |
| aboutValue | 17592 | 1 | — | 0260-volume.js |
| computeVolume | 17595 | 32 | — | 0260-volume.js |
| encOffer | 17630 | 9 | — | 0260-volume.js |
| computeSurface | 17641 | 64 | — | 0260-volume.js |
| encD | 17728 | 1 | — | 0260-volume.js |
| encGrid | 17730 | 5 | — | 0260-volume.js |
| encParts | 17736 | 22 | — | 0260-volume.js |
| encEdge | 17760 | 14 | — | 0260-volume.js |
| nearSimples | 17775 | 12 | — | 0260-volume.js |
| nearSimple | 17787 | 1 | — | 0260-volume.js |
| shiftSq | 17789 | 1 | — | 0260-volume.js |
| encValues | 17791 | 1 | — | 0260-volume.js |
| encRound | 17793 | 39 | — | 0260-volume.js |
| encRect | 17834 | 33 | — | 0260-volume.js |
| encSum | 17869 | 28 | — | 0260-volume.js |
| encNumeric | 17899 | 6 | — | 0260-volume.js |
| encText | 17906 | 12 | — | 0260-volume.js |
| encExpr | 17920 | 13 | — | 0260-volume.js |
| encIntegral | 17935 | 20 | — | 0260-volume.js |
| encRegion | 17958 | 34 | — | 0260-volume.js |
| computeEnclosed | 17993 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18083 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18084 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18097 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18109 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18130 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18132 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18232 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18305 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18322 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18322 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18324 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18331 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18346 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18354 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18360 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18394 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18404 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18416 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18500 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18506 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18515 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18587 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18589 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18598 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18623 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18654 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18720 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18740 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18753 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18764 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18765 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18771 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18821 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18822 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18828 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18852 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18861 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18892 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18899 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18902 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18909 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18927 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18931 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18955 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18962 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18967 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18968 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19152 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19165 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19215 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19223 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19239 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19273 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19291 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19292 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19299 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19305 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19317 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19322 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19337 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19356 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19377 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19427 | 10 | — | 0290-3d-plot-1.js |
| labText | 19438 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19441 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19442 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19453 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19468 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19473 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19492 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19507 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19536 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19538 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19540 | 1 | — | 0290-3d-plot-1.js |
| digits | 19542 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19552 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19556 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19563 | 29 | — | 0290-3d-plot-1.js |
| digText | 19593 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19602 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19604 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19606 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19610 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19622 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19702 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19711 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19727 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19734 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19907 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19934 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19963 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19984 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19996 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20009 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20022 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20080 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20083 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20112 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20190 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20221 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20262 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20307 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20314 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20320 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20329 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20334 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20340 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20341 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20342 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20346 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20347 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20348 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20356 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20408 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20432 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20489 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20519 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20550 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20574 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20581 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20636 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20643 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20854 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20873 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20916 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20919 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20920 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20922 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20926 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20932 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21047 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21096 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21116 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21251 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21264 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21321 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21442 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21607 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21650 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21850 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21871 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21873 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21884 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21903 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21934 | 1 | — | 0310-3d-plot-3.js |
| pp | 21936 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21939 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21946 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21956 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21963 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22001 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22041 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22049 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22056 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22086 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22088 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22095 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22112 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22126 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22201 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22316 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22386 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22415 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22468 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22493 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22552 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22564 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22816 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22820 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23603 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23616 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23637 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23668 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23888 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23891 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23901 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23903 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23907 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23913 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23925 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23971 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23985 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24005 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24028 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24052 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24073 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24088 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24108 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24134 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24144 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24168 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24181 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24207 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24744 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24750 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24752 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24771 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24829 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24833 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24839 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24847 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24859 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25063 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25066 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25069 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25070 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25071 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25097 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25104 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25116 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25125 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25145 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25168 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25174 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25178 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25197 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25235 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25279 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25313 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25316 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25324 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25336 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25349 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25361 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25372 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25391 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25404 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25426 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25433 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25445 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25450 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25495 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25523 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25538 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25575 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25643 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25863 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25888 | 14 | — | 0380-user-definitions.js |
| noteNames | 25903 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25919 | 27 | — | 0380-user-definitions.js |
| renameDef | 25950 | 9 | — | 0380-user-definitions.js |
| defsNow | 25960 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25966 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25982 | 1 | — | 0380-user-definitions.js |
| openDefs | 25983 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26127 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26135 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26154 | 9 | — | 0390-exchange-rates.js |
| openRates | 26163 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26197 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26207 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26208 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26217 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26228 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26238 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26282 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26303 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26315 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26328 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26341 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26342 | 28 | — | 0400-history-search-selection.js |
| selKey | 26375 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26376 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26400 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26425 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26433 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26462 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26470 | 12 | — | 0400-history-search-selection.js |
| selMore | 26482 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26555 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26560 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26572 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26573 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26589 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26598 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26623 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26648 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26662 | 7 | — | 0410-memory-keys.js |
| showMemory | 26669 | 9 | — | 0410-memory-keys.js |
| memOp | 26684 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26701 | 3 | — | 0410-memory-keys.js |
| memAdd | 26704 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26755 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26772 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26782 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26788 | 5 | — | 0420-what-is-new.js |
| closeNews | 26795 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26796 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26841 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26865 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26868 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26879 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26881 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26910 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26920 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26925 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26934 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26984 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26986 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27002 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27011 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27020 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27038 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27060 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27078 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27087 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27104 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27107 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27113 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27122 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27132 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27143 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27167 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27188 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27189 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27203 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27209 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27215 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27230 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27334 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27341 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27369 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27375 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27384 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27391 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27398 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27400 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27406 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27411 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27416 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27417 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27418 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27427 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27432 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27443 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27450 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27474 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27477 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27494 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27525 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27532 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27535 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27538 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27542 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27553 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27572 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27791 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27809 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27811 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27819 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27822 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27831 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27838 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27845 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27873 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27874 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27878 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27890 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27904 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27966 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27999 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28087 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28100 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28133 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28197 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28199 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28237 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28268 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28290 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28349 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28359 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28369 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28467 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28541 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28590 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28664 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28704 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28710 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28768 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28775 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28777 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28797 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28804 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28805 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28851 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28870 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28876 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28882 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28928 | 1 | — | 0450-conversion.js |
| fuelFrom | 28929 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28932 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28951 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28953 | 5 | — | 0460-statistics-1.js |
| statNum | 28959 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28974 | 5 | — | 0460-statistics-1.js |
| statVal | 28983 | 4 | — | 0460-statistics-1.js |
| statPlain | 28995 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29006 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29018 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29030 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29043 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29050 | 4 | — | 0460-statistics-1.js |
| statMedian | 29060 | 1 | — | 0460-statistics-1.js |
| statSum | 29064 | 5 | — | 0460-statistics-1.js |
| statOne | 29070 | 17 | — | 0460-statistics-1.js |
| allSame | 29090 | 1 | — | 0460-statistics-1.js |
| statLine | 29093 | 17 | — | 0460-statistics-1.js |
| statR2 | 29112 | 10 | — | 0460-statistics-1.js |
| statModels | 29123 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29242 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29252 | 14 | — | 0460-statistics-1.js |
| slipKey | 29294 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29296 | 155 | — | 0460-statistics-1.js |
| importDecode | 29466 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29483 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29504 | 7 | — | 0460-statistics-1.js |
| importParse | 29512 | 33 | — | 0460-statistics-1.js |
| importFailText | 29545 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29556 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29571 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29646 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29670 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29676 | 2 | — | 0460-statistics-1.js |
| noteWord | 29680 | 1 | — | 0460-statistics-1.js |
| noteUses | 29682 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29696 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30367 | 9 | — | 0460-statistics-1.js |
| DISTS | 30377 | 7 | — | 0460-statistics-1.js |
| distCheck | 30386 | 7 | — | 0460-statistics-1.js |
| distPdf | 30394 | 14 | — | 0460-statistics-1.js |
| distMoments | 30429 | 7 | — | 0470-statistics-2.js |
| distRange | 30436 | 8 | — | 0470-statistics-2.js |
| distExpr | 30450 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30467 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30510 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30538 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30554 | 8 | — | 0470-statistics-2.js |
| tickNum | 30562 | 1 | — | 0470-statistics-2.js |
| binStep | 30566 | 10 | — | 0470-statistics-2.js |
| statPoly | 30577 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30598 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30600 | 1 | — | 0470-statistics-2.js |
| statsNow | 30606 | 1 | — | 0470-statistics-2.js |
| statsWith | 30613 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30625 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30648 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30662 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31400 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31787 | 1 | — | 0480-tools-1.js |
| toolMatches | 31788 | 6 | — | 0480-tools-1.js |
| toolTexts | 31799 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31812 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31821 | 4 | — | 0480-tools-1.js |
| toolMoment | 31830 | 1 | — | 0480-tools-1.js |
| toolCopy | 31831 | 1 | — | 0480-tools-1.js |
| toolKeep | 31832 | 1 | — | 0480-tools-1.js |
| toolMemo | 31834 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31835 | 1 | — | 0480-tools-1.js |
| itApi | 31836 | 8 | — | 0480-tools-1.js |
| loadCAD | 31845 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31851 | 4 | — | 0480-tools-1.js |
| cadApi | 31855 | 12 | — | 0480-tools-1.js |
| openCAD | 31867 | 4 | — | 0480-tools-1.js |
| pickCad | 31873 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31898 | 8 | — | 0480-tools-1.js |
| cadArrived | 31906 | 26 | — | 0480-tools-1.js |
| loadAR | 31933 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31936 | 4 | — | 0480-tools-1.js |
| arApi | 31942 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31949 | 3 | — | 0480-tools-1.js |
| loadTech | 31955 | 4 | — | 0480-tools-1.js |
| jsonOf | 31959 | 1 | — | 0480-tools-1.js |
| techApi | 31960 | 23 | — | 0480-tools-1.js |
| openTech | 31983 | 3 | — | 0480-tools-1.js |
| addToolLine | 31988 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32002 | 1 | — | 0480-tools-1.js |
| itKindOf | 32007 | 15 | — | 0480-tools-1.js |
| itWork | 32022 | 4 | — | 0480-tools-1.js |
| itPreview | 32027 | 8 | — | 0480-tools-1.js |
| itCommit | 32036 | 8 | — | 0480-tools-1.js |
| updateItBand | 32047 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32063 | 3 | — | 0480-tools-1.js |
| useTool | 32066 | 11 | — | 0480-tools-1.js |
| toolRow | 32077 | 5 | — | 0480-tools-1.js |
| openTools | 32082 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32148 | 2 | — | 0480-tools-1.js |
| PV | 32151 | 23 | — | 0480-tools-1.js |
| PHYS | 32176 | 144 | — | 0480-tools-1.js |
| sigDigits | 32321 | 8 | — | 0480-tools-1.js |
| sigRound | 32331 | 13 | — | 0480-tools-1.js |
| unitShow | 32345 | 1 | — | 0480-tools-1.js |
| supNum | 32346 | 1 | — | 0480-tools-1.js |
| unitDim | 32349 | 8 | — | 0480-tools-1.js |
| physValue | 32359 | 15 | — | 0480-tools-1.js |
| physParse | 32375 | 6 | — | 0480-tools-1.js |
| physSolve | 32382 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32423 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32624 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32625 | 1 | — | 0480-tools-1.js |
| prRng | 32628 | 5 | — | 0480-tools-1.js |
| prGcd | 32633 | 1 | — | 0480-tools-1.js |
| prQ | 32634 | 1 | — | 0480-tools-1.js |
| prQtext | 32635 | 1 | — | 0480-tools-1.js |
| prPoly | 32638 | 9 | — | 0480-tools-1.js |
| prMake | 32648 | 75 | — | 0480-tools-1.js |
| prSteps | 32724 | 1 | — | 0480-tools-1.js |
| prAsk | 32725 | 6 | — | 0480-tools-1.js |
| prAnswer | 32732 | 8 | — | 0480-tools-1.js |
| prParts | 32741 | 7 | — | 0480-tools-1.js |
| prJudge | 32749 | 23 | — | 0480-tools-1.js |
| prHint | 32773 | 11 | — | 0480-tools-1.js |
| prRedo | 32784 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32785 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32786 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32790 | 2 | — | 0480-tools-1.js |
| prIsIT | 32792 | 1 | — | 0480-tools-1.js |
| prSub | 32793 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32794 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32795 | 76 | — | 0480-tools-1.js |
| prAskIT | 32871 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32897 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32909 | 18 | — | 0480-tools-1.js |
| prHintIT | 32928 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32956 | 32 | — | 0480-tools-1.js |
| itGoName | 33104 | 6 | — | 0490-tools-2.js |
| itGo | 33110 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33115 | 23 | — | 0490-tools-2.js |
| openITIndex | 33138 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33152 | 13 | — | 0490-tools-2.js |
| prPrint | 33165 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33175 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33285 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33369 | 1 | — | 0490-tools-2.js |
| cardOf | 33378 | 1 | — | 0490-tools-2.js |
| levelName | 33379 | 1 | — | 0490-tools-2.js |
| openLearn | 33380 | 30 | — | 0490-tools-2.js |
| cardGraph | 33411 | 34 | — | 0490-tools-2.js |
| cardExample | 33449 | 18 | — | 0490-tools-2.js |
| cardSection | 33467 | 1 | — | 0490-tools-2.js |
| symLearned | 33484 | 1 | — | 0490-tools-2.js |
| symDictInto | 33485 | 26 | — | 0490-tools-2.js |
| symExample | 33515 | 7 | — | 0490-tools-2.js |
| symSlider | 33523 | 25 | — | 0490-tools-2.js |
| openSymCard | 33549 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33576 | 33 | — | 0490-tools-2.js |
| openCard | 33610 | 34 | — | 0490-tools-2.js |
| autoArgs | 33645 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33655 | 27 | — | 0490-tools-2.js |
| keyWhere | 33686 | 8 | — | 0490-tools-2.js |
| howShown | 33694 | 1 | — | 0490-tools-2.js |
| howGo | 33695 | 1 | — | 0490-tools-2.js |
| howRow | 33696 | 9 | — | 0490-tools-2.js |
| cardForLine | 33706 | 24 | — | 0490-tools-2.js |
| cardKeys | 33731 | 1 | — | 0490-tools-2.js |
| cardHow | 33736 | 7 | — | 0490-tools-2.js |
| lsE | 33744 | 1 | — | 0490-tools-2.js |
| lsS | 33745 | 1 | — | 0490-tools-2.js |
| ownText | 33747 | 1 | — | 0490-tools-2.js |
| lessonFill | 33758 | 10 | — | 0490-tools-2.js |
| prHow | 33770 | 1 | — | 0490-tools-2.js |
| unitSheet | 33773 | 10 | — | 0490-tools-2.js |
| newestLine | 33786 | 1 | — | 0490-tools-2.js |
| openToolId | 33787 | 1 | — | 0490-tools-2.js |
| open3dTry | 33788 | 7 | — | 0490-tools-2.js |
| needLine | 33795 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33796 | 36 | — | 0490-tools-2.js |
| openAppCard | 33832 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33851 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33856 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33864 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33876 | 8 | — | 0500-lists.js |
| openLists | 33884 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33894 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33961 | 2 | — | 0510-result-actions.js |
| copyActs | 33963 | 1 | — | 0510-result-actions.js |
| valueSheet | 33964 | 6 | — | 0510-result-actions.js |
| resultSheet | 33978 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33991 | 7 | — | 0510-result-actions.js |
| keepResult | 34005 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34178 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34383 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34420 | 11 | — | 0520-settings.js |
| fitBar | 34437 | 8 | — | 0520-settings.js |
| fitEntry | 34455 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34471 | 10 | — | 0520-settings.js |
| precisionSheet | 34482 | 14 | — | 0520-settings.js |
| cycle | 34496 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34522 | 5 | — | 0530-about.js |
| shareApp | 34528 | 6 | — | 0530-about.js |
| sendFeedback | 34536 | 9 | — | 0530-about.js |
| openAbout | 34545 | 51 | — | 0530-about.js |
| loadLicenses | 34597 | 10 | — | 0530-about.js |
| openLicenses | 34607 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34637 | 1 | — | 0540-pro.js |
| proPrompt | 34643 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34680 | 5 | — | 0540-pro.js |
| openTerms | 34688 | 1 | — | 0540-pro.js |
| cautionLine | 34694 | 4 | — | 0540-pro.js |
| joinSentences | 34699 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34704 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34716 | 1 | — | 0540-pro.js |
| PRO_LINE | 34718 | 24 | — | 0540-pro.js |
| PRO_INFO | 34743 | 32 | — | 0540-pro.js |
| proFeatures | 34779 | 7 | — | 0540-pro.js |
| proIco | 34809 | 6 | — | 0540-pro.js |
| freeFeatures | 34816 | 6 | — | 0540-pro.js |
| openPro | 34822 | 7 | — | 0540-pro.js |
| proStrip | 34833 | 18 | — | 0540-pro.js |
| fillPro | 34851 | 78 | — | 0540-pro.js |
| buyPro | 34929 | 4 | — | 0540-pro.js |
| restorePro | 34933 | 5 | — | 0540-pro.js |
| proChanged | 34939 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34955 | 30 | — | 0550-export.js |
| plainNumber | 34990 | 4 | — | 0550-export.js |
| clearHistImport | 35002 | 4 | histImport | 0550-export.js |
| importHistory | 35006 | 6 | histImport | 0550-export.js |
| csvContext | 35027 | 6 | — | 0550-export.js |
| readContext | 35033 | 13 | — | 0550-export.js |
| mapSnapshot | 35046 | 1 | — | 0550-export.js |
| fitFormOk | 35051 | 1 | — | 0550-export.js |
| histArith | 35057 | 28 | — | 0550-export.js |
| histValueOk | 35085 | 1 | — | 0550-export.js |
| histDec | 35093 | 1 | — | 0550-export.js |
| histKindCell | 35101 | 1 | — | 0550-export.js |
| histValueCell | 35108 | 1 | — | 0550-export.js |
| histSolFits | 35111 | 9 | — | 0550-export.js |
| histValueFits | 35123 | 21 | — | 0550-export.js |
| histToolFromFile | 35148 | 15 | — | 0550-export.js |
| histKeyExpr | 35164 | 1 | — | 0550-export.js |
| histFromComma | 35166 | 7 | — | 0550-export.js |
| histFromFile | 35177 | 6 | — | 0550-export.js |
| histExprFromFile | 35186 | 4 | — | 0550-export.js |
| histMinute | 35192 | 1 | — | 0550-export.js |
| histFileSame | 35205 | 23 | — | 0550-export.js |
| histAnswerKey | 35231 | 6 | — | 0550-export.js |
| histSameLine | 35240 | 2 | — | 0550-export.js |
| renumberRead | 35246 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35261 | 6 | — | 0550-export.js |
| parseHistoryFile | 35268 | 91 | — | 0550-export.js |
| histCsvKey | 35384 | 1 | — | 0550-export.js |
| readHistoryFile | 35393 | 85 | histPinned | 0550-export.js |
| historyFileText | 35482 | 1 | — | 0550-export.js |
| exportHistory | 35485 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35521 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35529 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35539 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35545 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35554 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35572 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35602 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35625 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35632 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35667 | 7 | — | 0570-back-pause.js |
| resetKeys | 35678 | 5 | — | 0570-back-pause.js |
| resetSheet | 35683 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35708 | 12 | — | 0570-back-pause.js |
| undoReady | 35722 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35726 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35728 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35731 | 7 | — | 0570-back-pause.js |
| resetAll | 35738 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35768 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35777 | 23 | — | 0570-back-pause.js |
| defsOf | 35800 | 1 | — | 0570-back-pause.js |
| namesGone | 35802 | 10 | — | 0570-back-pause.js |
| putBackLater | 35815 | 7 | — | 0570-back-pause.js |
| lostSheet | 35824 | 10 | — | 0570-back-pause.js |
| resetUndo | 35834 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35895 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35904 | 4 | — | 0570-back-pause.js |
| plainObj | 35908 | 1 | — | 0570-back-pause.js |
| keptInner | 35910 | 1 | — | 0570-back-pause.js |
| nameOk | 35912 | 1 | — | 0570-back-pause.js |
| textOk | 35913 | 1 | — | 0570-back-pause.js |
| defVarOk | 35914 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35915 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35918 | 2 | — | 0570-back-pause.js |
| backupValue | 35921 | 57 | — | 0570-back-pause.js |
| backupCheck | 35981 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36030 | 4 | — | 0570-back-pause.js |
| utf8Size | 36055 | 10 | — | 0570-back-pause.js |
| megabytes | 36065 | 1 | — | 0570-back-pause.js |
| groupedInt | 36066 | 1 | — | 0570-back-pause.js |
| backupOver | 36068 | 35 | — | 0570-back-pause.js |
| backupData | 36104 | 24 | — | 0570-back-pause.js |
| backupExport | 36128 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36165 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36179 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36197 | 13 | — | 0570-back-pause.js |
| backupArrived | 36211 | 7 | — | 0570-back-pause.js |
| backupSheet | 36219 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36249 | 1 | — | 0570-back-pause.js |
| defineEach | 36251 | 12 | — | 0570-back-pause.js |
| backupApply | 36263 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36314 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36315 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36348 | 3 | — | 0580-boot.js |
| activeSkin | 36351 | 1 | — | 0580-boot.js |
| skinFace | 36353 | 6 | — | 0580-boot.js |
| openSettingAt | 36360 | 8 | — | 0580-boot.js |
| openThemes | 36369 | 5 | — | 0580-boot.js |
| closeSkinTip | 36379 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36380 | 21 | skinTip | 0580-boot.js |
| tellBars | 36404 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36414 | 7 | — | 0580-boot.js |
| addKeyHint | 36422 | 4 | — | 0580-boot.js |
| syncKeyHints | 36426 | 6 | — | 0580-boot.js |
| fitKeyHints | 36434 | 13 | — | 0580-boot.js |
| applyTheme | 36448 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36479 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36503 | 20 | — | 0580-boot.js |
| chooseLanguage | 36526 | 5 | — | 0580-boot.js |
| langAutoLabel | 36532 | 5 | — | 0580-boot.js |
| langAutoNote | 36537 | 1 | — | 0580-boot.js |
| setLanguage | 36538 | 25 | — | 0580-boot.js |
| boot | 36587 | 28 | — | 0580-boot.js |
| startupMark | 36620 | 8 | — | 0580-boot.js |
| startEngine | 36628 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
