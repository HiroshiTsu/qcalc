# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,576、ページの関数の一番上の関数 1,610、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22697 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30553 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29587 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24084 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5007 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22441 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25520 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27463 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13322 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34069 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16251 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24736 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21527 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32314 | 193 | tools | 0480-tools-1.js |
| openWhole | 8729 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18845 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31291 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20520 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19611 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16474 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21319 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29187 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11067 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32067 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17037 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25860 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 15996 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4486 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15749 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14024 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11228 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27697 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10459 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26030 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7858 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26158 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29460 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 47 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12144 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36204 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4976 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4976 | 3 | 2 | commit, commitWork |
| skinTip | 36269 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4976 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11601 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12144 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34890 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26901 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34403 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 4976 | 2 | 1 | commitWork |
| flashTimer | 5289 | 2 | 1 | flashRecorded |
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
| casChecks | 4390 | 1 | — | 0100-giac-1.js |
| casSame | 4391 | 1 | — | 0100-giac-1.js |
| casClose | 4391 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4392 | 1 | — | 0100-giac-1.js |
| casCheck | 4392 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4399 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4429 | 21 | — | 0100-giac-1.js |
| casAngled | 4455 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4461 | 12 | — | 0100-giac-1.js |
| casSigned | 4476 | 9 | — | 0100-giac-1.js |
| casTry | 4486 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4632 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4655 | 64 | — | 0100-giac-1.js |
| whyNone | 4720 | 6 | — | 0100-giac-1.js |
| topArgs | 4727 | 10 | — | 0100-giac-1.js |
| orderNote | 4739 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4742 | 1 | — | 0100-giac-1.js |
| engineForm | 4743 | 1 | — | 0100-giac-1.js |
| exactAgain | 4754 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4765 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4803 | 15 | — | 0100-giac-1.js |
| quantityName | 4818 | 1 | — | 0100-giac-1.js |
| dimText | 4820 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4832 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4837 | 25 | — | 0100-giac-1.js |
| showPreview | 4870 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4882 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4883 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4884 | 36 | — | 0100-giac-1.js |
| inchHint | 4923 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4934 | 1 | — | 0100-giac-1.js |
| symbolNote | 4937 | 20 | — | 0100-giac-1.js |
| inchNote | 4957 | 11 | — | 0100-giac-1.js |
| cutMessage | 4969 | 6 | — | 0100-giac-1.js |
| commit | 4988 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5004 | 3 | — | 0100-giac-1.js |
| commitWork | 5007 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5283 | 1 | — | 0100-giac-1.js |
| keptStale | 5284 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5286 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5290 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5297 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5343 | 19 | — | 0100-giac-1.js |
| releaseKept | 5364 | 31 | kept | 0100-giac-1.js |
| keptCut | 5401 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5452 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5476 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5486 | 16 | — | 0100-giac-1.js |
| definitionMade | 5502 | 24 | — | 0100-giac-1.js |
| setInput | 5526 | 11 | — | 0100-giac-1.js |
| hasAns | 5543 | 1 | — | 0110-giac-2.js |
| ansResolved | 5544 | 14 | — | 0110-giac-2.js |
| ansAgain | 5563 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5587 | 7 | — | 0110-giac-2.js |
| announce | 5619 | 7 | — | 0110-giac-2.js |
| formBoxes | 5652 | 1 | — | 0110-giac-2.js |
| cfRow | 5654 | 1 | — | 0110-giac-2.js |
| cfCol | 5655 | 1 | — | 0110-giac-2.js |
| cfOp | 5656 | 1 | — | 0110-giac-2.js |
| cfBig | 5657 | 1 | — | 0110-giac-2.js |
| cfT | 5658 | 1 | — | 0110-giac-2.js |
| cfLbl | 5659 | 1 | — | 0110-giac-2.js |
| textWidth | 5759 | 1 | — | 0110-giac-2.js |
| cfTeX | 5761 | 1 | — | 0110-giac-2.js |
| renderTeX | 5762 | 4 | — | 0110-giac-2.js |
| scanBox | 5770 | 11 | — | 0110-giac-2.js |
| boxText | 5782 | 5 | — | 0110-giac-2.js |
| isName | 5787 | 1 | — | 0110-giac-2.js |
| asUnknown | 5790 | 5 | — | 0110-giac-2.js |
| formUnknown | 5798 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5800 | 9 | — | 0110-giac-2.js |
| formVar | 5810 | 5 | — | 0110-giac-2.js |
| formValue | 5815 | 10 | — | 0110-giac-2.js |
| eqNames | 5826 | 4 | — | 0110-giac-2.js |
| countEq | 5830 | 1 | — | 0110-giac-2.js |
| formProblems | 5832 | 36 | — | 0110-giac-2.js |
| formMissing | 5869 | 9 | — | 0110-giac-2.js |
| openForm | 5879 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6002 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6064 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6088 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6138 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6142 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6177 | 7 | — | 0110-giac-2.js |
| showCellPos | 6184 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6189 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6217 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6227 | 1 | — | 0110-giac-2.js |
| buildEquations | 6228 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6262 | 2 | — | 0110-giac-2.js |
| removeEquation | 6264 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6275 | 6 | — | 0110-giac-2.js |
| eqSide | 6282 | 5 | — | 0110-giac-2.js |
| solveExpr | 6287 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6301 | 4 | — | 0110-giac-2.js |
| closeForm | 6305 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6317 | 4 | — | 0110-giac-2.js |
| focusBox | 6324 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6333 | 11 | — | 0110-giac-2.js |
| formEnter | 6347 | 17 | — | 0110-giac-2.js |
| formChanged | 6364 | 68 | — | 0110-giac-2.js |
| revealResult | 6436 | 14 | — | 0110-giac-2.js |
| formInsert | 6451 | 17 | — | 0110-giac-2.js |
| formCalculate | 6468 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6501 | 8 | — | 0110-giac-2.js |
| formRestore | 6509 | 8 | — | 0110-giac-2.js |
| formRemember | 6518 | 19 | — | 0110-giac-2.js |
| keepDraft | 6540 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6545 | 5 | — | 0110-giac-2.js |
| formStep | 6551 | 14 | — | 0110-giac-2.js |
| formClear | 6565 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6576 | 23 | — | 0110-giac-2.js |
| matrixCells | 6600 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6610 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6623 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6640 | 11 | — | 0110-giac-2.js |
| pasteValue | 6653 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6661 | 10 | — | 0110-giac-2.js |
| pastedValues | 6672 | 12 | — | 0110-giac-2.js |
| pasteText | 6686 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6692 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6759 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6768 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6797 | 27 | — | 0110-giac-2.js |
| parseBlock | 6824 | 17 | — | 0110-giac-2.js |
| formPaste | 6841 | 42 | — | 0110-giac-2.js |
| splitTop | 6885 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6896 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6939 | 9 | — | 0110-giac-2.js |
| hasX | 6954 | 1 | — | 0110-giac-2.js |
| r6 | 6955 | 1 | — | 0110-giac-2.js |
| eqVars | 6956 | 4 | — | 0110-giac-2.js |
| formGraphable | 6960 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6980 | 12 | — | 0110-giac-2.js |
| around | 6992 | 1 | — | 0110-giac-2.js |
| pairText | 6993 | 1 | — | 0110-giac-2.js |
| formGraph | 6994 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7078 | 11 | — | 0120-giac-3.js |
| plotSystem | 7090 | 15 | — | 0120-giac-3.js |
| matrixRows | 7116 | 15 | — | 0120-giac-3.js |
| graphRoute | 7131 | 32 | — | 0120-giac-3.js |
| graphOf | 7163 | 23 | — | 0120-giac-3.js |
| graphLabel | 7187 | 2 | — | 0120-giac-3.js |
| plottable | 7194 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7203 | 1 | — | 0120-giac-3.js |
| beforeClose | 7205 | 4 | — | 0120-giac-3.js |
| selectBox | 7211 | 17 | — | 0120-giac-3.js |
| firstPart | 7230 | 1 | — | 0120-giac-3.js |
| referenceParts | 7244 | 1 | — | 0120-giac-3.js |
| referenceText | 7245 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7246 | 1 | — | 0120-giac-3.js |
| lineRefs | 7248 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7249 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7276 | 20 | — | 0120-giac-3.js |
| putAns | 7299 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7310 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7312 | 1 | — | 0120-giac-3.js |
| rowValue | 7343 | 8 | — | 0120-giac-3.js |
| insertText | 7354 | 1 | — | 0120-giac-3.js |
| wrapValue | 7355 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7358 | 7 | — | 0120-giac-3.js |
| roundHowText | 7366 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7372 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7378 | 1 | — | 0120-giac-3.js |
| sureZeros | 7383 | 5 | — | 0120-giac-3.js |
| farFrom | 7389 | 8 | — | 0120-giac-3.js |
| halfUlp | 7398 | 1 | — | 0120-giac-3.js |
| keptValue | 7406 | 7 | — | 0120-giac-3.js |
| applyUnc | 7415 | 1 | — | 0120-giac-3.js |
| settlePM | 7420 | 1 | — | 0120-giac-3.js |
| settleUnc | 7425 | 22 | — | 0120-giac-3.js |
| pmRight | 7464 | 1 | — | 0120-giac-3.js |
| lossKind | 7465 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7480 | 1 | — | 0120-giac-3.js |
| lossFound | 7483 | 18 | — | 0120-giac-3.js |
| settleLoss | 7503 | 34 | — | 0120-giac-3.js |
| lossPreview | 7539 | 6 | — | 0120-giac-3.js |
| decParts | 7547 | 1 | — | 0120-giac-3.js |
| sigDigits | 7549 | 1 | — | 0120-giac-3.js |
| roundSig | 7551 | 1 | — | 0120-giac-3.js |
| decAgree | 7553 | 1 | — | 0120-giac-3.js |
| curPrecision | 7555 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7559 | 1 | — | 0120-giac-3.js |
| ansBack | 7575 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7593 | 1 | — | 0120-giac-3.js |
| bigGet | 7599 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7602 | 1 | — | 0120-giac-3.js |
| bigTried | 7603 | 1 | — | 0120-giac-3.js |
| hpGet | 7604 | 1 | — | 0120-giac-3.js |
| selUnc | 7608 | 5 | — | 0120-giac-3.js |
| lineUsable | 7614 | 1 | — | 0120-giac-3.js |
| refApprox | 7616 | 6 | — | 0120-giac-3.js |
| refineRefs | 7626 | 36 | — | 0120-giac-3.js |
| askExact | 7668 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7676 | 10 | — | 0120-giac-3.js |
| knowSure | 7688 | 26 | — | 0120-giac-3.js |
| sureRefs | 7715 | 1 | — | 0120-giac-3.js |
| lineAgain | 7721 | 1 | — | 0120-giac-3.js |
| ungrouped | 7722 | 1 | — | 0120-giac-3.js |
| bigExact | 7723 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7764 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7776 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7782 | 4 | — | 0120-giac-3.js |
| insertResult | 7787 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7825 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7834 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7836 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7842 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7843 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7851 | 1 | — | 0120-giac-3.js |
| renderHistory | 7859 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7898 | 4 | — | 0120-giac-3.js |
| drawOlder | 7902 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7917 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7921 | 12 | — | 0120-giac-3.js |
| historyItem | 7934 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7997 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8023 | 16 | — | 0120-giac-3.js |
| oneItems | 8045 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8046 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8047 | 11 | — | 0120-giac-3.js |
| oneLines | 8058 | 14 | — | 0120-giac-3.js |
| edgeFade | 8074 | 6 | — | 0120-giac-3.js |
| fadeSel | 8084 | 1 | — | 0120-giac-3.js |
| fadesIn | 8085 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8098 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8107 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8133 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8184 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8185 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8193 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8227 | 93 | — | 0120-giac-3.js |
| functionOfX | 8323 | 8 | — | 0120-giac-3.js |
| outerParens | 8332 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8351 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8410 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8420 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8430 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8443 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8447 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8459 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8461 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8474 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8477 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8497 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8503 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8504 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8511 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8541 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8542 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8546 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8564 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8682 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8729 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8915 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8977 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9009 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9030 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10144 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10158 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10161 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10168 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10185 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10189 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10190 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10202 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10212 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10274 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10314 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10443 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10485 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10492 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10493 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10505 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10506 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10507 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10508 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10514 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10540 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10548 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10614 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10656 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10665 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10674 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10683 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10693 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10707 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10723 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10728 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10740 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10741 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10743 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10746 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10752 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10764 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10765 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10767 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10774 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10792 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10803 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10808 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10822 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10837 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10851 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10852 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10901 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10903 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10946 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10964 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10972 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10993 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10994 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11006 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11019 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11053 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11067 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11220 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11229 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11247 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11256 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11277 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11283 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11304 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11310 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11320 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11335 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11367 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11372 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11411 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11440 | 17 | — | 0150-a-line-of-the.js |
| panel | 11459 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11504 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11573 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11581 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11602 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11607 | 14 | — | 0160-examples.js |
| runStarter | 11621 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11631 | 1 | — | 0160-examples.js |
| useExample | 11773 | 5 | — | 0160-examples.js |
| openExamples | 11778 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11812 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11847 | 7 | — | 0170-catalogs.js |
| catName | 11891 | 1 | — | 0170-catalogs.js |
| openCatalog | 12010 | 73 | — | 0170-catalogs.js |
| catalogRow | 12083 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12117 | 11 | — | 0170-catalogs.js |
| useItem | 12128 | 5 | — | 0170-catalogs.js |
| unitText | 12170 | 5 | — | 0170-catalogs.js |
| loadSugData | 12175 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12182 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12210 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12226 | 15 | — | 0170-catalogs.js |
| unitsIn | 12243 | 14 | — | 0170-catalogs.js |
| unitNote | 12257 | 1 | — | 0170-catalogs.js |
| conversionChips | 12292 | 13 | — | 0170-catalogs.js |
| nameChips | 12307 | 40 | — | 0170-catalogs.js |
| unitCategory | 12348 | 4 | — | 0170-catalogs.js |
| showSuggest | 12352 | 11 | — | 0170-catalogs.js |
| applySuggest | 12364 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12385 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12427 | 62 | — | 0170-catalogs.js |
| argContext | 12494 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12512 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12548 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12576 | 1 | — | 0180-plot.js |
| topParts | 12578 | 12 | — | 0180-plot.js |
| topEquals | 12591 | 9 | — | 0180-plot.js |
| lineItems | 12603 | 28 | — | 0180-plot.js |
| equal2dKey | 12635 | 1 | — | 0180-plot.js |
| equal2dFor | 12636 | 9 | — | 0180-plot.js |
| plotItems | 12645 | 7 | — | 0180-plot.js |
| itemDefines | 12655 | 1 | — | 0180-plot.js |
| boxKind | 12670 | 1 | — | 0180-plot.js |
| tRange | 12672 | 1 | — | 0180-plot.js |
| sampleCurve | 12674 | 27 | — | 0180-plot.js |
| marchCells | 12703 | 48 | — | 0180-plot.js |
| gridAxis | 12751 | 1 | — | 0180-plot.js |
| computeImplicit | 12753 | 50 | — | 0180-plot.js |
| implicitWindow | 12804 | 8 | — | 0180-plot.js |
| shownExpr | 12815 | 1 | — | 0180-plot.js |
| setItems | 12816 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12856 | 1 | — | 0190-sliders.js |
| sliderLetters | 12858 | 10 | — | 0190-sliders.js |
| withSliders | 12869 | 7 | — | 0190-sliders.js |
| sliderOf | 12879 | 9 | — | 0190-sliders.js |
| sliderSet | 12888 | 5 | — | 0190-sliders.js |
| sliderValues | 12893 | 5 | — | 0190-sliders.js |
| sliderShown | 12898 | 1 | — | 0190-sliders.js |
| sliderBox | 12901 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13029 | 22 | — | 0190-sliders.js |
| sliderGif | 13053 | 39 | — | 0190-sliders.js |
| frameWithBand | 13093 | 12 | — | 0190-sliders.js |
| closedCurve | 13107 | 6 | — | 0190-sliders.js |
| selfCrossings | 13119 | 35 | — | 0190-sliders.js |
| crossesItself | 13154 | 38 | — | 0190-sliders.js |
| overlapShare | 13195 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13231 | 1 | — | 0190-sliders.js |
| curveValue | 13232 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13248 | 23 | — | 0190-sliders.js |
| computeCurves | 13271 | 12 | — | 0190-sliders.js |
| curvesBox | 13284 | 8 | — | 0190-sliders.js |
| drawCurves | 13292 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13312 | 10 | — | 0190-sliders.js |
| openPlot | 13322 | 207 | — | 0190-sliders.js |
| openPlotWith | 13537 | 30 | — | 0190-sliders.js |
| askEngine | 13572 | 4 | — | 0190-sliders.js |
| askNumber | 13581 | 4 | — | 0190-sliders.js |
| askText | 13587 | 1 | — | 0190-sliders.js |
| withoutC | 13591 | 8 | — | 0190-sliders.js |
| applyPending | 13600 | 45 | — | 0190-sliders.js |
| compute | 13645 | 98 | — | 0190-sliders.js |
| autoView | 13743 | 50 | — | 0190-sliders.js |
| ctlRoom | 13794 | 4 | — | 0190-sliders.js |
| withoutRoom | 13799 | 5 | — | 0190-sliders.js |
| gifRoom | 13805 | 5 | — | 0190-sliders.js |
| niceStep | 13810 | 6 | — | 0190-sliders.js |
| engineNum | 13817 | 3 | — | 0190-sliders.js |
| fmt | 13821 | 7 | — | 0190-sliders.js |
| gridValues | 13830 | 8 | — | 0190-sliders.js |
| viewOk | 13839 | 4 | — | 0190-sliders.js |
| draw | 13843 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13954 | 27 | — | 0190-sliders.js |
| shortValue | 13983 | 10 | — | 0190-sliders.js |
| zoom | 13993 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14024 | 134 | — | 0190-sliders.js |
| showPoint | 14158 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14184 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14232 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14233 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14238 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14254 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14258 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14259 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14274 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14303 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14313 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14334 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14386 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14393 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14397 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14408 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14419 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14429 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14455 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14471 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14492 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14506 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14525 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14543 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14545 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14558 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14585 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14587 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14592 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14615 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14635 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14658 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14664 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14671 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14690 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14721 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14733 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14746 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14748 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14753 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14759 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14760 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14762 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14763 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14770 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14781 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14809 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14877 | 62 | — | 0230-area.js |
| syncAreaBox | 14940 | 8 | — | 0230-area.js |
| setAreaOpen | 14950 | 11 | — | 0230-area.js |
| revToggled | 14963 | 11 | — | 0230-area.js |
| revFailed | 14982 | 6 | — | 0230-area.js |
| revLit | 14988 | 1 | — | 0230-area.js |
| revTo3d | 14989 | 25 | — | 0230-area.js |
| revHint | 15016 | 13 | — | 0230-area.js |
| revReady | 15031 | 7 | — | 0230-area.js |
| buildShapes | 15042 | 27 | — | 0230-area.js |
| buildShapes2d | 15069 | 1 | — | 0230-area.js |
| drawShape2d | 15072 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15084 | 23 | — | 0230-area.js |
| areaG | 15107 | 1 | — | 0230-area.js |
| areaTyped | 15111 | 1 | — | 0230-area.js |
| areaPairChanged | 15112 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15184 | 16 | — | 0230-area.js |
| findCrossings | 15204 | 35 | — | 0230-area.js |
| crossingsOver | 15242 | 12 | — | 0230-area.js |
| niceNumber | 15256 | 14 | — | 0230-area.js |
| short | 15270 | 1 | — | 0230-area.js |
| numberPart | 15272 | 4 | — | 0230-area.js |
| splitRoots | 15277 | 8 | — | 0230-area.js |
| computeArea | 15288 | 11 | — | 0230-area.js |
| areaNotDrawn | 15300 | 10 | — | 0230-area.js |
| areaKey | 15311 | 4 | — | 0230-area.js |
| showAreaMode | 15315 | 7 | — | 0230-area.js |
| setAreaMode | 15322 | 11 | — | 0230-area.js |
| revealArea | 15334 | 9 | — | 0230-area.js |
| computeAreaOnly | 15344 | 75 | — | 0230-area.js |
| seriesY | 15421 | 11 | — | 0230-area.js |
| drawArea | 15432 | 88 | — | 0230-area.js |
| fmtK | 15521 | 5 | — | 0230-area.js |
| revState | 15527 | 4 | — | 0230-area.js |
| revUndoable | 15531 | 12 | — | 0230-area.js |
| revRestore | 15543 | 7 | — | 0230-area.js |
| revOpen | 15551 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15570 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15571 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15573 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15578 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15590 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15593 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15608 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15642 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15649 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15657 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15678 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15688 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15692 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15747 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15749 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15887 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15914 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15996 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16140 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16172 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16185 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16201 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16202 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16204 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16216 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16229 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16236 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16240 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16251 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16457 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16474 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16639 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16657 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16660 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16684 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16704 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16711 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16736 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16749 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16815 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16928 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16963 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16976 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17006 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17028 | 1 | — | 0260-volume.js |
| shapeTo3d | 17030 | 7 | — | 0260-volume.js |
| buildVolume3d | 17037 | 143 | — | 0260-volume.js |
| volumeAuto | 17182 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17194 | 6 | — | 0260-volume.js |
| drawSphere | 17202 | 26 | — | 0260-volume.js |
| clearVolume | 17229 | 8 | — | 0260-volume.js |
| setVolumeShade | 17239 | 15 | — | 0260-volume.js |
| solidNow | 17262 | 7 | — | 0260-volume.js |
| showSolidValues | 17269 | 17 | — | 0260-volume.js |
| solidRefresh | 17287 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17292 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17299 | 30 | — | 0260-volume.js |
| volumeSetup | 17330 | 10 | — | 0260-volume.js |
| realRegion | 17350 | 10 | — | 0260-volume.js |
| findRealRegion | 17360 | 58 | — | 0260-volume.js |
| signChanges | 17419 | 9 | — | 0260-volume.js |
| polar | 17428 | 1 | — | 0260-volume.js |
| regionExpr | 17431 | 6 | — | 0260-volume.js |
| regionNumeric | 17439 | 10 | — | 0260-volume.js |
| regionDigits | 17450 | 1 | — | 0260-volume.js |
| regionExact | 17456 | 1 | — | 0260-volume.js |
| regionIntegral | 17459 | 9 | — | 0260-volume.js |
| aboutValue | 17469 | 1 | — | 0260-volume.js |
| computeVolume | 17472 | 32 | — | 0260-volume.js |
| encOffer | 17507 | 9 | — | 0260-volume.js |
| computeSurface | 17518 | 64 | — | 0260-volume.js |
| encD | 17605 | 1 | — | 0260-volume.js |
| encGrid | 17607 | 5 | — | 0260-volume.js |
| encParts | 17613 | 22 | — | 0260-volume.js |
| encEdge | 17637 | 14 | — | 0260-volume.js |
| nearSimples | 17652 | 12 | — | 0260-volume.js |
| nearSimple | 17664 | 1 | — | 0260-volume.js |
| shiftSq | 17666 | 1 | — | 0260-volume.js |
| encValues | 17668 | 1 | — | 0260-volume.js |
| encRound | 17670 | 39 | — | 0260-volume.js |
| encRect | 17711 | 33 | — | 0260-volume.js |
| encSum | 17746 | 28 | — | 0260-volume.js |
| encNumeric | 17776 | 6 | — | 0260-volume.js |
| encText | 17783 | 12 | — | 0260-volume.js |
| encExpr | 17797 | 13 | — | 0260-volume.js |
| encIntegral | 17812 | 20 | — | 0260-volume.js |
| encRegion | 17835 | 34 | — | 0260-volume.js |
| computeEnclosed | 17870 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17960 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17961 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17974 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17986 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18007 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18009 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18109 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18182 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18199 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18199 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18201 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18208 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18223 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18231 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18237 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18271 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18281 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18293 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18377 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18383 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18392 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18464 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18466 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18475 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18500 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18531 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18597 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18617 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18630 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18641 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18642 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18648 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18698 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18699 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18705 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18729 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18738 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18769 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18776 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18779 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18786 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18804 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18808 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18832 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18839 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18844 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18845 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19029 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19042 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19092 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19100 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19116 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19150 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19168 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19169 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19176 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19182 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19194 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19199 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19214 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19233 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19254 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19304 | 10 | — | 0290-3d-plot-1.js |
| labText | 19315 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19318 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19319 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19330 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19345 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19350 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19369 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19384 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19413 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19415 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19417 | 1 | — | 0290-3d-plot-1.js |
| digits | 19419 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19429 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19433 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19440 | 29 | — | 0290-3d-plot-1.js |
| digText | 19470 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19479 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19481 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19483 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19487 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19499 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19579 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19588 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19604 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19611 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19784 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19811 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19840 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19861 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19873 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19886 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19899 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19957 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19960 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19989 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20067 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20098 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20139 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20184 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20191 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20197 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20206 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20211 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20217 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20218 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20219 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20223 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20224 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20225 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20233 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20285 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20309 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20366 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20396 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20427 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20451 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20458 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20513 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20520 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20731 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20750 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20793 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20796 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20797 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20799 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20803 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20809 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20924 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20973 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20993 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21128 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21141 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21198 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21319 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21484 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21527 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21727 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21748 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21750 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21761 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21780 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21811 | 1 | — | 0310-3d-plot-3.js |
| pp | 21813 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21816 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21823 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21833 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21840 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21878 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21918 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21926 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21933 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21963 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21965 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21972 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21989 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22003 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22078 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22193 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22263 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22292 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22345 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22370 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22429 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22441 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22693 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22697 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23480 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23493 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23514 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23545 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23765 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23766 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23768 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23777 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23778 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23780 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23783 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23784 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23790 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23801 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23802 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23848 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23862 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23882 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23905 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23929 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23950 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23965 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23985 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24011 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24021 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24045 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24058 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24084 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24621 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24627 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24629 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24648 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24706 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24710 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24716 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24724 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24736 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24940 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24943 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24946 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24947 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24948 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24974 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24981 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24993 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25002 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25022 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25045 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25051 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25055 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25074 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25112 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25156 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25190 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25192 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25193 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25199 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25201 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25213 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25226 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25238 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25249 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25268 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25281 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25303 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25310 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25322 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25327 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25372 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25400 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25415 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25452 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25520 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25740 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25765 | 14 | — | 0380-user-definitions.js |
| noteNames | 25780 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25796 | 27 | — | 0380-user-definitions.js |
| renameDef | 25827 | 9 | — | 0380-user-definitions.js |
| defsNow | 25837 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25843 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25859 | 1 | — | 0380-user-definitions.js |
| openDefs | 25860 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26004 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26012 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26031 | 9 | — | 0390-exchange-rates.js |
| openRates | 26040 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26074 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26084 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26085 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26094 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26105 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26115 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26159 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26180 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26192 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26205 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26218 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26219 | 28 | — | 0400-history-search-selection.js |
| selKey | 26252 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26253 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26277 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26302 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26310 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26339 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26347 | 12 | — | 0400-history-search-selection.js |
| selMore | 26359 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26432 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26437 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26449 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26450 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26466 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26475 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26500 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26525 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26539 | 7 | — | 0410-memory-keys.js |
| showMemory | 26546 | 9 | — | 0410-memory-keys.js |
| memOp | 26561 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26578 | 3 | — | 0410-memory-keys.js |
| memAdd | 26581 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26635 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26640 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26657 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26667 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26673 | 5 | — | 0420-what-is-new.js |
| closeNews | 26680 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26681 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26732 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26755 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26756 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26759 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26770 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26772 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26801 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26811 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26816 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26825 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26875 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26877 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26893 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26902 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26911 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26929 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26951 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26969 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26978 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26995 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26998 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27004 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27013 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27023 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27034 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27058 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27079 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27080 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27094 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27100 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27106 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27121 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27225 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27232 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27260 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27266 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27275 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27282 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27289 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27291 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27297 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27302 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27307 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27308 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27309 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27318 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27323 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27334 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27341 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27365 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27368 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27385 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27416 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27423 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27426 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27429 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27433 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27444 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27463 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27682 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27700 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27702 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27710 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27713 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27722 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27729 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27736 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27764 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27765 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27769 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27781 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27795 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27857 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27890 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27978 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27991 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28024 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28088 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28090 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28128 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28159 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28181 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28240 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28250 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28260 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28358 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28432 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28481 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28555 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28595 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28601 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28659 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28666 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28668 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28689 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28690 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28696 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28742 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28761 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28767 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28773 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28819 | 1 | — | 0450-conversion.js |
| fuelFrom | 28820 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28823 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28842 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28844 | 5 | — | 0460-statistics-1.js |
| statNum | 28850 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28865 | 5 | — | 0460-statistics-1.js |
| statVal | 28874 | 4 | — | 0460-statistics-1.js |
| statPlain | 28886 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28897 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28909 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28921 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28934 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28941 | 4 | — | 0460-statistics-1.js |
| statMedian | 28951 | 1 | — | 0460-statistics-1.js |
| statSum | 28955 | 5 | — | 0460-statistics-1.js |
| statOne | 28961 | 17 | — | 0460-statistics-1.js |
| allSame | 28981 | 1 | — | 0460-statistics-1.js |
| statLine | 28984 | 17 | — | 0460-statistics-1.js |
| statR2 | 29003 | 10 | — | 0460-statistics-1.js |
| statModels | 29014 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29133 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29143 | 14 | — | 0460-statistics-1.js |
| slipKey | 29185 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29187 | 155 | — | 0460-statistics-1.js |
| importDecode | 29357 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29374 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29395 | 7 | — | 0460-statistics-1.js |
| importParse | 29403 | 33 | — | 0460-statistics-1.js |
| importFailText | 29436 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29447 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29462 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29537 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29561 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29567 | 2 | — | 0460-statistics-1.js |
| noteWord | 29571 | 1 | — | 0460-statistics-1.js |
| noteUses | 29573 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29587 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30258 | 9 | — | 0460-statistics-1.js |
| DISTS | 30268 | 7 | — | 0460-statistics-1.js |
| distCheck | 30277 | 7 | — | 0460-statistics-1.js |
| distPdf | 30285 | 14 | — | 0460-statistics-1.js |
| distMoments | 30320 | 7 | — | 0470-statistics-2.js |
| distRange | 30327 | 8 | — | 0470-statistics-2.js |
| distExpr | 30341 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30358 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30401 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30429 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30445 | 8 | — | 0470-statistics-2.js |
| tickNum | 30453 | 1 | — | 0470-statistics-2.js |
| binStep | 30457 | 10 | — | 0470-statistics-2.js |
| statPoly | 30468 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30489 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30491 | 1 | — | 0470-statistics-2.js |
| statsNow | 30497 | 1 | — | 0470-statistics-2.js |
| statsWith | 30504 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30516 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30539 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30553 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31291 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31678 | 1 | — | 0480-tools-1.js |
| toolMatches | 31679 | 6 | — | 0480-tools-1.js |
| toolTexts | 31690 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31703 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31712 | 4 | — | 0480-tools-1.js |
| toolMoment | 31721 | 1 | — | 0480-tools-1.js |
| toolCopy | 31722 | 1 | — | 0480-tools-1.js |
| toolKeep | 31723 | 1 | — | 0480-tools-1.js |
| toolMemo | 31725 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31726 | 1 | — | 0480-tools-1.js |
| itApi | 31727 | 8 | — | 0480-tools-1.js |
| loadCAD | 31736 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31742 | 4 | — | 0480-tools-1.js |
| cadApi | 31746 | 12 | — | 0480-tools-1.js |
| openCAD | 31758 | 4 | — | 0480-tools-1.js |
| pickCad | 31764 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31789 | 8 | — | 0480-tools-1.js |
| cadArrived | 31797 | 26 | — | 0480-tools-1.js |
| loadAR | 31824 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31827 | 4 | — | 0480-tools-1.js |
| arApi | 31833 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31840 | 3 | — | 0480-tools-1.js |
| loadTech | 31846 | 4 | — | 0480-tools-1.js |
| jsonOf | 31850 | 1 | — | 0480-tools-1.js |
| techApi | 31851 | 23 | — | 0480-tools-1.js |
| openTech | 31874 | 3 | — | 0480-tools-1.js |
| addToolLine | 31879 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31893 | 1 | — | 0480-tools-1.js |
| itKindOf | 31898 | 15 | — | 0480-tools-1.js |
| itWork | 31913 | 4 | — | 0480-tools-1.js |
| itPreview | 31918 | 8 | — | 0480-tools-1.js |
| itCommit | 31927 | 8 | — | 0480-tools-1.js |
| updateItBand | 31938 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31954 | 3 | — | 0480-tools-1.js |
| useTool | 31957 | 11 | — | 0480-tools-1.js |
| toolRow | 31968 | 5 | — | 0480-tools-1.js |
| openTools | 31973 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32039 | 2 | — | 0480-tools-1.js |
| PV | 32042 | 23 | — | 0480-tools-1.js |
| PHYS | 32067 | 144 | — | 0480-tools-1.js |
| sigDigits | 32212 | 8 | — | 0480-tools-1.js |
| sigRound | 32222 | 13 | — | 0480-tools-1.js |
| unitShow | 32236 | 1 | — | 0480-tools-1.js |
| supNum | 32237 | 1 | — | 0480-tools-1.js |
| unitDim | 32240 | 8 | — | 0480-tools-1.js |
| physValue | 32250 | 15 | — | 0480-tools-1.js |
| physParse | 32266 | 6 | — | 0480-tools-1.js |
| physSolve | 32273 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32314 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32515 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32516 | 1 | — | 0480-tools-1.js |
| prRng | 32519 | 5 | — | 0480-tools-1.js |
| prGcd | 32524 | 1 | — | 0480-tools-1.js |
| prQ | 32525 | 1 | — | 0480-tools-1.js |
| prQtext | 32526 | 1 | — | 0480-tools-1.js |
| prPoly | 32529 | 9 | — | 0480-tools-1.js |
| prMake | 32539 | 75 | — | 0480-tools-1.js |
| prSteps | 32615 | 1 | — | 0480-tools-1.js |
| prAsk | 32616 | 6 | — | 0480-tools-1.js |
| prAnswer | 32623 | 8 | — | 0480-tools-1.js |
| prParts | 32632 | 7 | — | 0480-tools-1.js |
| prJudge | 32640 | 23 | — | 0480-tools-1.js |
| prHint | 32664 | 11 | — | 0480-tools-1.js |
| prRedo | 32675 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32676 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32677 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32681 | 2 | — | 0480-tools-1.js |
| prIsIT | 32683 | 1 | — | 0480-tools-1.js |
| prSub | 32684 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32685 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32686 | 76 | — | 0480-tools-1.js |
| prAskIT | 32762 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32788 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32800 | 18 | — | 0480-tools-1.js |
| prHintIT | 32819 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32847 | 32 | — | 0480-tools-1.js |
| itGoName | 32995 | 6 | — | 0490-tools-2.js |
| itGo | 33001 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33006 | 23 | — | 0490-tools-2.js |
| openITIndex | 33029 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33043 | 13 | — | 0490-tools-2.js |
| prPrint | 33056 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33066 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33176 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33260 | 1 | — | 0490-tools-2.js |
| cardOf | 33269 | 1 | — | 0490-tools-2.js |
| levelName | 33270 | 1 | — | 0490-tools-2.js |
| openLearn | 33271 | 30 | — | 0490-tools-2.js |
| cardGraph | 33302 | 34 | — | 0490-tools-2.js |
| cardExample | 33340 | 18 | — | 0490-tools-2.js |
| cardSection | 33358 | 1 | — | 0490-tools-2.js |
| symLearned | 33375 | 1 | — | 0490-tools-2.js |
| symDictInto | 33376 | 26 | — | 0490-tools-2.js |
| symExample | 33406 | 7 | — | 0490-tools-2.js |
| symSlider | 33414 | 25 | — | 0490-tools-2.js |
| openSymCard | 33440 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33467 | 33 | — | 0490-tools-2.js |
| openCard | 33501 | 34 | — | 0490-tools-2.js |
| autoArgs | 33536 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33546 | 27 | — | 0490-tools-2.js |
| keyWhere | 33577 | 8 | — | 0490-tools-2.js |
| howShown | 33585 | 1 | — | 0490-tools-2.js |
| howGo | 33586 | 1 | — | 0490-tools-2.js |
| howRow | 33587 | 9 | — | 0490-tools-2.js |
| cardForLine | 33597 | 24 | — | 0490-tools-2.js |
| cardKeys | 33622 | 1 | — | 0490-tools-2.js |
| cardHow | 33627 | 7 | — | 0490-tools-2.js |
| lsE | 33635 | 1 | — | 0490-tools-2.js |
| lsS | 33636 | 1 | — | 0490-tools-2.js |
| ownText | 33638 | 1 | — | 0490-tools-2.js |
| lessonFill | 33649 | 10 | — | 0490-tools-2.js |
| prHow | 33661 | 1 | — | 0490-tools-2.js |
| unitSheet | 33664 | 10 | — | 0490-tools-2.js |
| newestLine | 33677 | 1 | — | 0490-tools-2.js |
| openToolId | 33678 | 1 | — | 0490-tools-2.js |
| open3dTry | 33679 | 7 | — | 0490-tools-2.js |
| needLine | 33686 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33687 | 36 | — | 0490-tools-2.js |
| openAppCard | 33723 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33742 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33747 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33755 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33767 | 8 | — | 0500-lists.js |
| openLists | 33775 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33785 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33852 | 2 | — | 0510-result-actions.js |
| copyActs | 33854 | 1 | — | 0510-result-actions.js |
| valueSheet | 33855 | 6 | — | 0510-result-actions.js |
| resultSheet | 33869 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33882 | 7 | — | 0510-result-actions.js |
| keepResult | 33896 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34069 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34274 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34311 | 11 | — | 0520-settings.js |
| fitBar | 34328 | 8 | — | 0520-settings.js |
| fitEntry | 34346 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34362 | 10 | — | 0520-settings.js |
| precisionSheet | 34373 | 14 | — | 0520-settings.js |
| cycle | 34387 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34413 | 5 | — | 0530-about.js |
| shareApp | 34419 | 6 | — | 0530-about.js |
| sendFeedback | 34427 | 9 | — | 0530-about.js |
| openAbout | 34436 | 51 | — | 0530-about.js |
| loadLicenses | 34488 | 10 | — | 0530-about.js |
| openLicenses | 34498 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34528 | 1 | — | 0540-pro.js |
| proPrompt | 34534 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34571 | 5 | — | 0540-pro.js |
| openTerms | 34579 | 1 | — | 0540-pro.js |
| cautionLine | 34585 | 4 | — | 0540-pro.js |
| joinSentences | 34590 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34595 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34607 | 1 | — | 0540-pro.js |
| PRO_LINE | 34609 | 24 | — | 0540-pro.js |
| PRO_INFO | 34634 | 32 | — | 0540-pro.js |
| proFeatures | 34670 | 7 | — | 0540-pro.js |
| proIco | 34700 | 6 | — | 0540-pro.js |
| freeFeatures | 34707 | 6 | — | 0540-pro.js |
| openPro | 34713 | 7 | — | 0540-pro.js |
| proStrip | 34724 | 18 | — | 0540-pro.js |
| fillPro | 34742 | 78 | — | 0540-pro.js |
| buyPro | 34820 | 4 | — | 0540-pro.js |
| restorePro | 34824 | 5 | — | 0540-pro.js |
| proChanged | 34830 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34846 | 30 | — | 0550-export.js |
| plainNumber | 34881 | 4 | — | 0550-export.js |
| clearHistImport | 34893 | 4 | histImport | 0550-export.js |
| importHistory | 34897 | 6 | histImport | 0550-export.js |
| csvContext | 34918 | 6 | — | 0550-export.js |
| readContext | 34924 | 13 | — | 0550-export.js |
| mapSnapshot | 34937 | 1 | — | 0550-export.js |
| fitFormOk | 34942 | 1 | — | 0550-export.js |
| histArith | 34948 | 28 | — | 0550-export.js |
| histValueOk | 34976 | 1 | — | 0550-export.js |
| histDec | 34984 | 1 | — | 0550-export.js |
| histKindCell | 34992 | 1 | — | 0550-export.js |
| histValueCell | 34999 | 1 | — | 0550-export.js |
| histSolFits | 35002 | 9 | — | 0550-export.js |
| histValueFits | 35014 | 21 | — | 0550-export.js |
| histToolFromFile | 35039 | 15 | — | 0550-export.js |
| histKeyExpr | 35055 | 1 | — | 0550-export.js |
| histFromComma | 35057 | 7 | — | 0550-export.js |
| histFromFile | 35068 | 6 | — | 0550-export.js |
| histExprFromFile | 35077 | 4 | — | 0550-export.js |
| histMinute | 35083 | 1 | — | 0550-export.js |
| histFileSame | 35096 | 23 | — | 0550-export.js |
| histAnswerKey | 35122 | 6 | — | 0550-export.js |
| histSameLine | 35131 | 2 | — | 0550-export.js |
| renumberRead | 35137 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35152 | 6 | — | 0550-export.js |
| parseHistoryFile | 35159 | 91 | — | 0550-export.js |
| histCsvKey | 35275 | 1 | — | 0550-export.js |
| readHistoryFile | 35284 | 85 | histPinned | 0550-export.js |
| historyFileText | 35373 | 1 | — | 0550-export.js |
| exportHistory | 35376 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35407 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35412 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35420 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35430 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35436 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35445 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35463 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35493 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35516 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35523 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35558 | 7 | — | 0570-back-pause.js |
| resetKeys | 35569 | 5 | — | 0570-back-pause.js |
| resetSheet | 35574 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35599 | 12 | — | 0570-back-pause.js |
| undoReady | 35613 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35617 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35619 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35622 | 7 | — | 0570-back-pause.js |
| resetAll | 35629 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35659 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35668 | 23 | — | 0570-back-pause.js |
| defsOf | 35691 | 1 | — | 0570-back-pause.js |
| namesGone | 35693 | 10 | — | 0570-back-pause.js |
| putBackLater | 35706 | 7 | — | 0570-back-pause.js |
| lostSheet | 35715 | 10 | — | 0570-back-pause.js |
| resetUndo | 35725 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35786 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35795 | 4 | — | 0570-back-pause.js |
| plainObj | 35799 | 1 | — | 0570-back-pause.js |
| keptInner | 35801 | 1 | — | 0570-back-pause.js |
| nameOk | 35803 | 1 | — | 0570-back-pause.js |
| textOk | 35804 | 1 | — | 0570-back-pause.js |
| defVarOk | 35805 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35806 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35809 | 2 | — | 0570-back-pause.js |
| backupValue | 35812 | 57 | — | 0570-back-pause.js |
| backupCheck | 35872 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35921 | 4 | — | 0570-back-pause.js |
| utf8Size | 35946 | 10 | — | 0570-back-pause.js |
| megabytes | 35956 | 1 | — | 0570-back-pause.js |
| groupedInt | 35957 | 1 | — | 0570-back-pause.js |
| backupOver | 35959 | 35 | — | 0570-back-pause.js |
| backupData | 35995 | 24 | — | 0570-back-pause.js |
| backupExport | 36019 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36056 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36070 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36088 | 13 | — | 0570-back-pause.js |
| backupArrived | 36102 | 7 | — | 0570-back-pause.js |
| backupSheet | 36110 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36140 | 1 | — | 0570-back-pause.js |
| defineEach | 36142 | 12 | — | 0570-back-pause.js |
| backupApply | 36154 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36205 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36206 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36239 | 3 | — | 0580-boot.js |
| activeSkin | 36242 | 1 | — | 0580-boot.js |
| skinFace | 36244 | 6 | — | 0580-boot.js |
| openSettingAt | 36251 | 8 | — | 0580-boot.js |
| openThemes | 36260 | 5 | — | 0580-boot.js |
| closeSkinTip | 36270 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36271 | 21 | skinTip | 0580-boot.js |
| tellBars | 36295 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36305 | 7 | — | 0580-boot.js |
| addKeyHint | 36313 | 4 | — | 0580-boot.js |
| syncKeyHints | 36317 | 6 | — | 0580-boot.js |
| fitKeyHints | 36325 | 13 | — | 0580-boot.js |
| applyTheme | 36339 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36370 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36394 | 20 | — | 0580-boot.js |
| chooseLanguage | 36417 | 5 | — | 0580-boot.js |
| langAutoLabel | 36423 | 5 | — | 0580-boot.js |
| langAutoNote | 36428 | 1 | — | 0580-boot.js |
| setLanguage | 36429 | 25 | — | 0580-boot.js |
| boot | 36478 | 28 | — | 0580-boot.js |
| startupMark | 36511 | 8 | — | 0580-boot.js |
| startEngine | 36519 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
