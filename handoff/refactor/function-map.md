# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,569、ページの関数の一番上の関数 1,609、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22704 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30546 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29580 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24091 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5007 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22448 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25527 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27456 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13329 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34062 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16258 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24743 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21534 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32307 | 193 | tools | 0480-tools-1.js |
| openWhole | 8736 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18852 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31284 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20527 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19618 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16481 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21326 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29180 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11074 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32060 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17044 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25867 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16003 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4486 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15756 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14031 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11235 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27690 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10466 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26037 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7865 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26165 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29453 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12151 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36197 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4976 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4976 | 3 | 2 | commit, commitWork |
| skinTip | 36262 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4976 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11608 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12151 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34883 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26894 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34396 | 3 | 1 | startEngine |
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
| graphRoute | 7131 | 39 | — | 0120-giac-3.js |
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
| askUsesOf | 10759 | 8 | — | 0150-a-line-of-the.js |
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
| redrawEntries | 11013 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11026 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11060 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11074 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11227 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11236 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11254 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11263 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11284 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11290 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11311 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11317 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11327 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11342 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11374 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11379 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11418 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11447 | 17 | — | 0150-a-line-of-the.js |
| panel | 11466 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11511 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11580 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11588 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11609 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11614 | 14 | — | 0160-examples.js |
| runStarter | 11628 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11638 | 1 | — | 0160-examples.js |
| useExample | 11780 | 5 | — | 0160-examples.js |
| openExamples | 11785 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11819 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11854 | 7 | — | 0170-catalogs.js |
| catName | 11898 | 1 | — | 0170-catalogs.js |
| openCatalog | 12017 | 73 | — | 0170-catalogs.js |
| catalogRow | 12090 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12124 | 11 | — | 0170-catalogs.js |
| useItem | 12135 | 5 | — | 0170-catalogs.js |
| unitText | 12177 | 5 | — | 0170-catalogs.js |
| loadSugData | 12182 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12189 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12217 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12233 | 15 | — | 0170-catalogs.js |
| unitsIn | 12250 | 14 | — | 0170-catalogs.js |
| unitNote | 12264 | 1 | — | 0170-catalogs.js |
| conversionChips | 12299 | 13 | — | 0170-catalogs.js |
| nameChips | 12314 | 40 | — | 0170-catalogs.js |
| unitCategory | 12355 | 4 | — | 0170-catalogs.js |
| showSuggest | 12359 | 11 | — | 0170-catalogs.js |
| applySuggest | 12371 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12392 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12434 | 62 | — | 0170-catalogs.js |
| argContext | 12501 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12519 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12555 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12583 | 1 | — | 0180-plot.js |
| topParts | 12585 | 12 | — | 0180-plot.js |
| topEquals | 12598 | 9 | — | 0180-plot.js |
| lineItems | 12610 | 28 | — | 0180-plot.js |
| equal2dKey | 12642 | 1 | — | 0180-plot.js |
| equal2dFor | 12643 | 9 | — | 0180-plot.js |
| plotItems | 12652 | 7 | — | 0180-plot.js |
| itemDefines | 12662 | 1 | — | 0180-plot.js |
| boxKind | 12677 | 1 | — | 0180-plot.js |
| tRange | 12679 | 1 | — | 0180-plot.js |
| sampleCurve | 12681 | 27 | — | 0180-plot.js |
| marchCells | 12710 | 48 | — | 0180-plot.js |
| gridAxis | 12758 | 1 | — | 0180-plot.js |
| computeImplicit | 12760 | 50 | — | 0180-plot.js |
| implicitWindow | 12811 | 8 | — | 0180-plot.js |
| shownExpr | 12822 | 1 | — | 0180-plot.js |
| setItems | 12823 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12863 | 1 | — | 0190-sliders.js |
| sliderLetters | 12865 | 10 | — | 0190-sliders.js |
| withSliders | 12876 | 7 | — | 0190-sliders.js |
| sliderOf | 12886 | 9 | — | 0190-sliders.js |
| sliderSet | 12895 | 5 | — | 0190-sliders.js |
| sliderValues | 12900 | 5 | — | 0190-sliders.js |
| sliderShown | 12905 | 1 | — | 0190-sliders.js |
| sliderBox | 12908 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13036 | 22 | — | 0190-sliders.js |
| sliderGif | 13060 | 39 | — | 0190-sliders.js |
| frameWithBand | 13100 | 12 | — | 0190-sliders.js |
| closedCurve | 13114 | 6 | — | 0190-sliders.js |
| selfCrossings | 13126 | 35 | — | 0190-sliders.js |
| crossesItself | 13161 | 38 | — | 0190-sliders.js |
| overlapShare | 13202 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13238 | 1 | — | 0190-sliders.js |
| curveValue | 13239 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13255 | 23 | — | 0190-sliders.js |
| computeCurves | 13278 | 12 | — | 0190-sliders.js |
| curvesBox | 13291 | 8 | — | 0190-sliders.js |
| drawCurves | 13299 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13319 | 10 | — | 0190-sliders.js |
| openPlot | 13329 | 207 | — | 0190-sliders.js |
| openPlotWith | 13544 | 30 | — | 0190-sliders.js |
| askEngine | 13579 | 4 | — | 0190-sliders.js |
| askNumber | 13588 | 4 | — | 0190-sliders.js |
| askText | 13594 | 1 | — | 0190-sliders.js |
| withoutC | 13598 | 8 | — | 0190-sliders.js |
| applyPending | 13607 | 45 | — | 0190-sliders.js |
| compute | 13652 | 98 | — | 0190-sliders.js |
| autoView | 13750 | 50 | — | 0190-sliders.js |
| ctlRoom | 13801 | 4 | — | 0190-sliders.js |
| withoutRoom | 13806 | 5 | — | 0190-sliders.js |
| gifRoom | 13812 | 5 | — | 0190-sliders.js |
| niceStep | 13817 | 6 | — | 0190-sliders.js |
| engineNum | 13824 | 3 | — | 0190-sliders.js |
| fmt | 13828 | 7 | — | 0190-sliders.js |
| gridValues | 13837 | 8 | — | 0190-sliders.js |
| viewOk | 13846 | 4 | — | 0190-sliders.js |
| draw | 13850 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13961 | 27 | — | 0190-sliders.js |
| shortValue | 13990 | 10 | — | 0190-sliders.js |
| zoom | 14000 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14031 | 134 | — | 0190-sliders.js |
| showPoint | 14165 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14191 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14239 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14240 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14245 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14261 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14265 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14266 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14281 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14310 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14320 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14341 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14393 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14398 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14404 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14415 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14426 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14436 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14462 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14478 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14499 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14513 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14532 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14552 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14565 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14594 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14599 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14622 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14642 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14665 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14671 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14678 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14697 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14728 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14740 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14753 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14755 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14760 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14766 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14767 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14769 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14770 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14777 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14788 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14816 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14884 | 62 | — | 0230-area.js |
| syncAreaBox | 14947 | 8 | — | 0230-area.js |
| setAreaOpen | 14957 | 11 | — | 0230-area.js |
| revToggled | 14970 | 11 | — | 0230-area.js |
| revFailed | 14989 | 6 | — | 0230-area.js |
| revLit | 14995 | 1 | — | 0230-area.js |
| revTo3d | 14996 | 25 | — | 0230-area.js |
| revHint | 15023 | 13 | — | 0230-area.js |
| revReady | 15038 | 7 | — | 0230-area.js |
| buildShapes | 15049 | 27 | — | 0230-area.js |
| buildShapes2d | 15076 | 1 | — | 0230-area.js |
| drawShape2d | 15079 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15091 | 23 | — | 0230-area.js |
| areaG | 15114 | 1 | — | 0230-area.js |
| areaTyped | 15118 | 1 | — | 0230-area.js |
| areaPairChanged | 15119 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15191 | 16 | — | 0230-area.js |
| findCrossings | 15211 | 35 | — | 0230-area.js |
| crossingsOver | 15249 | 12 | — | 0230-area.js |
| niceNumber | 15263 | 14 | — | 0230-area.js |
| short | 15277 | 1 | — | 0230-area.js |
| numberPart | 15279 | 4 | — | 0230-area.js |
| splitRoots | 15284 | 8 | — | 0230-area.js |
| computeArea | 15295 | 11 | — | 0230-area.js |
| areaNotDrawn | 15307 | 10 | — | 0230-area.js |
| areaKey | 15318 | 4 | — | 0230-area.js |
| showAreaMode | 15322 | 7 | — | 0230-area.js |
| setAreaMode | 15329 | 11 | — | 0230-area.js |
| revealArea | 15341 | 9 | — | 0230-area.js |
| computeAreaOnly | 15351 | 75 | — | 0230-area.js |
| seriesY | 15428 | 11 | — | 0230-area.js |
| drawArea | 15439 | 88 | — | 0230-area.js |
| fmtK | 15528 | 5 | — | 0230-area.js |
| revState | 15534 | 4 | — | 0230-area.js |
| revUndoable | 15538 | 12 | — | 0230-area.js |
| revRestore | 15550 | 7 | — | 0230-area.js |
| revOpen | 15558 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15577 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15578 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15580 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15585 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15597 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15600 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15615 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15649 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15656 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15664 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15685 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15695 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15699 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15754 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15756 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15894 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15921 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16003 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16147 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16179 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16192 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16208 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16209 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16211 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16223 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16236 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16243 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16247 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16258 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16464 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16481 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16646 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16664 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16667 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16691 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16711 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16718 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16743 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16756 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16822 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16935 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16970 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16983 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17013 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17035 | 1 | — | 0260-volume.js |
| shapeTo3d | 17037 | 7 | — | 0260-volume.js |
| buildVolume3d | 17044 | 143 | — | 0260-volume.js |
| volumeAuto | 17189 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17201 | 6 | — | 0260-volume.js |
| drawSphere | 17209 | 26 | — | 0260-volume.js |
| clearVolume | 17236 | 8 | — | 0260-volume.js |
| setVolumeShade | 17246 | 15 | — | 0260-volume.js |
| solidNow | 17269 | 7 | — | 0260-volume.js |
| showSolidValues | 17276 | 17 | — | 0260-volume.js |
| solidRefresh | 17294 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17299 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17306 | 30 | — | 0260-volume.js |
| volumeSetup | 17337 | 10 | — | 0260-volume.js |
| realRegion | 17357 | 10 | — | 0260-volume.js |
| findRealRegion | 17367 | 58 | — | 0260-volume.js |
| signChanges | 17426 | 9 | — | 0260-volume.js |
| polar | 17435 | 1 | — | 0260-volume.js |
| regionExpr | 17438 | 6 | — | 0260-volume.js |
| regionNumeric | 17446 | 10 | — | 0260-volume.js |
| regionDigits | 17457 | 1 | — | 0260-volume.js |
| regionExact | 17463 | 1 | — | 0260-volume.js |
| regionIntegral | 17466 | 9 | — | 0260-volume.js |
| aboutValue | 17476 | 1 | — | 0260-volume.js |
| computeVolume | 17479 | 32 | — | 0260-volume.js |
| encOffer | 17514 | 9 | — | 0260-volume.js |
| computeSurface | 17525 | 64 | — | 0260-volume.js |
| encD | 17612 | 1 | — | 0260-volume.js |
| encGrid | 17614 | 5 | — | 0260-volume.js |
| encParts | 17620 | 22 | — | 0260-volume.js |
| encEdge | 17644 | 14 | — | 0260-volume.js |
| nearSimples | 17659 | 12 | — | 0260-volume.js |
| nearSimple | 17671 | 1 | — | 0260-volume.js |
| shiftSq | 17673 | 1 | — | 0260-volume.js |
| encValues | 17675 | 1 | — | 0260-volume.js |
| encRound | 17677 | 39 | — | 0260-volume.js |
| encRect | 17718 | 33 | — | 0260-volume.js |
| encSum | 17753 | 28 | — | 0260-volume.js |
| encNumeric | 17783 | 6 | — | 0260-volume.js |
| encText | 17790 | 12 | — | 0260-volume.js |
| encExpr | 17804 | 13 | — | 0260-volume.js |
| encIntegral | 17819 | 20 | — | 0260-volume.js |
| encRegion | 17842 | 34 | — | 0260-volume.js |
| computeEnclosed | 17877 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17967 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17968 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17981 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17993 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18014 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18016 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18116 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18189 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18206 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18206 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18208 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18215 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18230 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18238 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18244 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18278 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18288 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18300 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18384 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18390 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18399 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18471 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18473 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18482 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18507 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18538 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18604 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18624 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18637 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18648 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18649 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18655 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18705 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18706 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18712 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18736 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18745 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18776 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18783 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18786 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18793 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18811 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18815 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18839 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18846 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18851 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18852 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19036 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19049 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19099 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19107 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19123 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19157 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19175 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19176 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19183 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19189 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19201 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19206 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19221 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19240 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19261 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19311 | 10 | — | 0290-3d-plot-1.js |
| labText | 19322 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19325 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19326 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19337 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19352 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19357 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19376 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19391 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19420 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19422 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19424 | 1 | — | 0290-3d-plot-1.js |
| digits | 19426 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19436 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19440 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19447 | 29 | — | 0290-3d-plot-1.js |
| digText | 19477 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19486 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19488 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19490 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19494 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19506 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19586 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19595 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19611 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19618 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19791 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19818 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19847 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19868 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19880 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19893 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19906 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19964 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19967 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19996 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20074 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20105 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20146 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20191 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20198 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20204 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20213 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20218 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20224 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20225 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20226 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20230 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20231 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20232 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20240 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20292 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20316 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20373 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20403 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20434 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20458 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20465 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20520 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20527 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20738 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20757 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20800 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20803 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20804 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20806 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20810 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20816 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20931 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20980 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21000 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21135 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21148 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21205 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21326 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21491 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21534 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21734 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21755 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21757 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21768 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21787 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21818 | 1 | — | 0310-3d-plot-3.js |
| pp | 21820 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21823 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21830 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21840 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21847 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21885 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21925 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21933 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21940 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21970 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21972 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21979 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21996 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22010 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22085 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22200 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22270 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22299 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22352 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22377 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22436 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22448 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22700 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22704 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23487 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23500 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23521 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23552 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23772 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23773 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23775 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23784 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23785 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23787 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23791 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23797 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23809 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23855 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23869 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23889 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23912 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23936 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23957 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23972 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23992 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24018 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24028 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24052 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24065 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24091 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24628 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24634 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24636 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24655 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24713 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24717 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24723 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24731 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24743 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24947 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24950 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24953 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24954 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24955 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24981 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24988 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25000 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25009 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25029 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25052 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25058 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25062 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25081 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25119 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25163 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25197 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25199 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25200 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25206 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25208 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25220 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25233 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25245 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25256 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25275 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25288 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25310 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25317 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25329 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25334 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25379 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25407 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25422 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25459 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25527 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25747 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25772 | 14 | — | 0380-user-definitions.js |
| noteNames | 25787 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25803 | 27 | — | 0380-user-definitions.js |
| renameDef | 25834 | 9 | — | 0380-user-definitions.js |
| defsNow | 25844 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25850 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25866 | 1 | — | 0380-user-definitions.js |
| openDefs | 25867 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26011 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26019 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26038 | 9 | — | 0390-exchange-rates.js |
| openRates | 26047 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26081 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26091 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26092 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26101 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26112 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26122 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26166 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26187 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26199 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26212 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26225 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26226 | 28 | — | 0400-history-search-selection.js |
| selKey | 26259 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26260 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26284 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26309 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26317 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26346 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26354 | 12 | — | 0400-history-search-selection.js |
| selMore | 26366 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26439 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26444 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26456 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26457 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26473 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26482 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26507 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26532 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26546 | 7 | — | 0410-memory-keys.js |
| showMemory | 26553 | 9 | — | 0410-memory-keys.js |
| memOp | 26568 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26585 | 3 | — | 0410-memory-keys.js |
| memAdd | 26588 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26639 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26656 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26666 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26672 | 5 | — | 0420-what-is-new.js |
| closeNews | 26679 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26680 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26725 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26748 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26749 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26752 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26763 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26765 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26794 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26804 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26809 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26818 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26868 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26870 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26886 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26895 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26904 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26922 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26944 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26962 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26971 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26988 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26997 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27006 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27016 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27027 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27051 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27072 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27073 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27087 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27093 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27099 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27114 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27218 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27225 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27253 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27259 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27268 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27275 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27282 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27284 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27290 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27295 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27300 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27301 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27302 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27311 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27316 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27327 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27334 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27358 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27361 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27378 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27409 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27416 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27419 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27422 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27426 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27437 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27456 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27675 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27693 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27695 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27703 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27706 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27715 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27722 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27729 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27757 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27758 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27762 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27774 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27788 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27850 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27883 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27971 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27984 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28017 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28081 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28083 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28121 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28152 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28174 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28233 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28243 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28253 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28351 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28425 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28474 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28548 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28588 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28594 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28652 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28659 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28661 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28682 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28689 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28735 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28750 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28754 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28760 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28766 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28812 | 1 | — | 0450-conversion.js |
| fuelFrom | 28813 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28816 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28835 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28837 | 5 | — | 0460-statistics-1.js |
| statNum | 28843 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28858 | 5 | — | 0460-statistics-1.js |
| statVal | 28867 | 4 | — | 0460-statistics-1.js |
| statPlain | 28879 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28890 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28902 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28914 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28927 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28934 | 4 | — | 0460-statistics-1.js |
| statMedian | 28944 | 1 | — | 0460-statistics-1.js |
| statSum | 28948 | 5 | — | 0460-statistics-1.js |
| statOne | 28954 | 17 | — | 0460-statistics-1.js |
| allSame | 28974 | 1 | — | 0460-statistics-1.js |
| statLine | 28977 | 17 | — | 0460-statistics-1.js |
| statR2 | 28996 | 10 | — | 0460-statistics-1.js |
| statModels | 29007 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29126 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29136 | 14 | — | 0460-statistics-1.js |
| slipKey | 29178 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29180 | 155 | — | 0460-statistics-1.js |
| importDecode | 29350 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29367 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29388 | 7 | — | 0460-statistics-1.js |
| importParse | 29396 | 33 | — | 0460-statistics-1.js |
| importFailText | 29429 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29440 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29455 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29530 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29554 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29560 | 2 | — | 0460-statistics-1.js |
| noteWord | 29564 | 1 | — | 0460-statistics-1.js |
| noteUses | 29566 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29580 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30251 | 9 | — | 0460-statistics-1.js |
| DISTS | 30261 | 7 | — | 0460-statistics-1.js |
| distCheck | 30270 | 7 | — | 0460-statistics-1.js |
| distPdf | 30278 | 14 | — | 0460-statistics-1.js |
| distMoments | 30313 | 7 | — | 0470-statistics-2.js |
| distRange | 30320 | 8 | — | 0470-statistics-2.js |
| distExpr | 30334 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30351 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30394 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30422 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30438 | 8 | — | 0470-statistics-2.js |
| tickNum | 30446 | 1 | — | 0470-statistics-2.js |
| binStep | 30450 | 10 | — | 0470-statistics-2.js |
| statPoly | 30461 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30482 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30484 | 1 | — | 0470-statistics-2.js |
| statsNow | 30490 | 1 | — | 0470-statistics-2.js |
| statsWith | 30497 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30509 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30532 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30546 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31284 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31671 | 1 | — | 0480-tools-1.js |
| toolMatches | 31672 | 6 | — | 0480-tools-1.js |
| toolTexts | 31683 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31696 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31705 | 4 | — | 0480-tools-1.js |
| toolMoment | 31714 | 1 | — | 0480-tools-1.js |
| toolCopy | 31715 | 1 | — | 0480-tools-1.js |
| toolKeep | 31716 | 1 | — | 0480-tools-1.js |
| toolMemo | 31718 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31719 | 1 | — | 0480-tools-1.js |
| itApi | 31720 | 8 | — | 0480-tools-1.js |
| loadCAD | 31729 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31735 | 4 | — | 0480-tools-1.js |
| cadApi | 31739 | 12 | — | 0480-tools-1.js |
| openCAD | 31751 | 4 | — | 0480-tools-1.js |
| pickCad | 31757 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31782 | 8 | — | 0480-tools-1.js |
| cadArrived | 31790 | 26 | — | 0480-tools-1.js |
| loadAR | 31817 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31820 | 4 | — | 0480-tools-1.js |
| arApi | 31826 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31833 | 3 | — | 0480-tools-1.js |
| loadTech | 31839 | 4 | — | 0480-tools-1.js |
| jsonOf | 31843 | 1 | — | 0480-tools-1.js |
| techApi | 31844 | 23 | — | 0480-tools-1.js |
| openTech | 31867 | 3 | — | 0480-tools-1.js |
| addToolLine | 31872 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31886 | 1 | — | 0480-tools-1.js |
| itKindOf | 31891 | 15 | — | 0480-tools-1.js |
| itWork | 31906 | 4 | — | 0480-tools-1.js |
| itPreview | 31911 | 8 | — | 0480-tools-1.js |
| itCommit | 31920 | 8 | — | 0480-tools-1.js |
| updateItBand | 31931 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31947 | 3 | — | 0480-tools-1.js |
| useTool | 31950 | 11 | — | 0480-tools-1.js |
| toolRow | 31961 | 5 | — | 0480-tools-1.js |
| openTools | 31966 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32032 | 2 | — | 0480-tools-1.js |
| PV | 32035 | 23 | — | 0480-tools-1.js |
| PHYS | 32060 | 144 | — | 0480-tools-1.js |
| sigDigits | 32205 | 8 | — | 0480-tools-1.js |
| sigRound | 32215 | 13 | — | 0480-tools-1.js |
| unitShow | 32229 | 1 | — | 0480-tools-1.js |
| supNum | 32230 | 1 | — | 0480-tools-1.js |
| unitDim | 32233 | 8 | — | 0480-tools-1.js |
| physValue | 32243 | 15 | — | 0480-tools-1.js |
| physParse | 32259 | 6 | — | 0480-tools-1.js |
| physSolve | 32266 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32307 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32508 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32509 | 1 | — | 0480-tools-1.js |
| prRng | 32512 | 5 | — | 0480-tools-1.js |
| prGcd | 32517 | 1 | — | 0480-tools-1.js |
| prQ | 32518 | 1 | — | 0480-tools-1.js |
| prQtext | 32519 | 1 | — | 0480-tools-1.js |
| prPoly | 32522 | 9 | — | 0480-tools-1.js |
| prMake | 32532 | 75 | — | 0480-tools-1.js |
| prSteps | 32608 | 1 | — | 0480-tools-1.js |
| prAsk | 32609 | 6 | — | 0480-tools-1.js |
| prAnswer | 32616 | 8 | — | 0480-tools-1.js |
| prParts | 32625 | 7 | — | 0480-tools-1.js |
| prJudge | 32633 | 23 | — | 0480-tools-1.js |
| prHint | 32657 | 11 | — | 0480-tools-1.js |
| prRedo | 32668 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32669 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32670 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32674 | 2 | — | 0480-tools-1.js |
| prIsIT | 32676 | 1 | — | 0480-tools-1.js |
| prSub | 32677 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32678 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32679 | 76 | — | 0480-tools-1.js |
| prAskIT | 32755 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32781 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32793 | 18 | — | 0480-tools-1.js |
| prHintIT | 32812 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32840 | 32 | — | 0480-tools-1.js |
| itGoName | 32988 | 6 | — | 0490-tools-2.js |
| itGo | 32994 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32999 | 23 | — | 0490-tools-2.js |
| openITIndex | 33022 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33036 | 13 | — | 0490-tools-2.js |
| prPrint | 33049 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33059 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33169 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33253 | 1 | — | 0490-tools-2.js |
| cardOf | 33262 | 1 | — | 0490-tools-2.js |
| levelName | 33263 | 1 | — | 0490-tools-2.js |
| openLearn | 33264 | 30 | — | 0490-tools-2.js |
| cardGraph | 33295 | 34 | — | 0490-tools-2.js |
| cardExample | 33333 | 18 | — | 0490-tools-2.js |
| cardSection | 33351 | 1 | — | 0490-tools-2.js |
| symLearned | 33368 | 1 | — | 0490-tools-2.js |
| symDictInto | 33369 | 26 | — | 0490-tools-2.js |
| symExample | 33399 | 7 | — | 0490-tools-2.js |
| symSlider | 33407 | 25 | — | 0490-tools-2.js |
| openSymCard | 33433 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33460 | 33 | — | 0490-tools-2.js |
| openCard | 33494 | 34 | — | 0490-tools-2.js |
| autoArgs | 33529 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33539 | 27 | — | 0490-tools-2.js |
| keyWhere | 33570 | 8 | — | 0490-tools-2.js |
| howShown | 33578 | 1 | — | 0490-tools-2.js |
| howGo | 33579 | 1 | — | 0490-tools-2.js |
| howRow | 33580 | 9 | — | 0490-tools-2.js |
| cardForLine | 33590 | 24 | — | 0490-tools-2.js |
| cardKeys | 33615 | 1 | — | 0490-tools-2.js |
| cardHow | 33620 | 7 | — | 0490-tools-2.js |
| lsE | 33628 | 1 | — | 0490-tools-2.js |
| lsS | 33629 | 1 | — | 0490-tools-2.js |
| ownText | 33631 | 1 | — | 0490-tools-2.js |
| lessonFill | 33642 | 10 | — | 0490-tools-2.js |
| prHow | 33654 | 1 | — | 0490-tools-2.js |
| unitSheet | 33657 | 10 | — | 0490-tools-2.js |
| newestLine | 33670 | 1 | — | 0490-tools-2.js |
| openToolId | 33671 | 1 | — | 0490-tools-2.js |
| open3dTry | 33672 | 7 | — | 0490-tools-2.js |
| needLine | 33679 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33680 | 36 | — | 0490-tools-2.js |
| openAppCard | 33716 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33735 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33740 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33748 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33760 | 8 | — | 0500-lists.js |
| openLists | 33768 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33778 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33845 | 2 | — | 0510-result-actions.js |
| copyActs | 33847 | 1 | — | 0510-result-actions.js |
| valueSheet | 33848 | 6 | — | 0510-result-actions.js |
| resultSheet | 33862 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33875 | 7 | — | 0510-result-actions.js |
| keepResult | 33889 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34062 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34267 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34304 | 11 | — | 0520-settings.js |
| fitBar | 34321 | 8 | — | 0520-settings.js |
| fitEntry | 34339 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34355 | 10 | — | 0520-settings.js |
| precisionSheet | 34366 | 14 | — | 0520-settings.js |
| cycle | 34380 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34406 | 5 | — | 0530-about.js |
| shareApp | 34412 | 6 | — | 0530-about.js |
| sendFeedback | 34420 | 9 | — | 0530-about.js |
| openAbout | 34429 | 51 | — | 0530-about.js |
| loadLicenses | 34481 | 10 | — | 0530-about.js |
| openLicenses | 34491 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34521 | 1 | — | 0540-pro.js |
| proPrompt | 34527 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34564 | 5 | — | 0540-pro.js |
| openTerms | 34572 | 1 | — | 0540-pro.js |
| cautionLine | 34578 | 4 | — | 0540-pro.js |
| joinSentences | 34583 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34588 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34600 | 1 | — | 0540-pro.js |
| PRO_LINE | 34602 | 24 | — | 0540-pro.js |
| PRO_INFO | 34627 | 32 | — | 0540-pro.js |
| proFeatures | 34663 | 7 | — | 0540-pro.js |
| proIco | 34693 | 6 | — | 0540-pro.js |
| freeFeatures | 34700 | 6 | — | 0540-pro.js |
| openPro | 34706 | 7 | — | 0540-pro.js |
| proStrip | 34717 | 18 | — | 0540-pro.js |
| fillPro | 34735 | 78 | — | 0540-pro.js |
| buyPro | 34813 | 4 | — | 0540-pro.js |
| restorePro | 34817 | 5 | — | 0540-pro.js |
| proChanged | 34823 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34839 | 30 | — | 0550-export.js |
| plainNumber | 34874 | 4 | — | 0550-export.js |
| clearHistImport | 34886 | 4 | histImport | 0550-export.js |
| importHistory | 34890 | 6 | histImport | 0550-export.js |
| csvContext | 34911 | 6 | — | 0550-export.js |
| readContext | 34917 | 13 | — | 0550-export.js |
| mapSnapshot | 34930 | 1 | — | 0550-export.js |
| fitFormOk | 34935 | 1 | — | 0550-export.js |
| histArith | 34941 | 28 | — | 0550-export.js |
| histValueOk | 34969 | 1 | — | 0550-export.js |
| histDec | 34977 | 1 | — | 0550-export.js |
| histKindCell | 34985 | 1 | — | 0550-export.js |
| histValueCell | 34992 | 1 | — | 0550-export.js |
| histSolFits | 34995 | 9 | — | 0550-export.js |
| histValueFits | 35007 | 21 | — | 0550-export.js |
| histToolFromFile | 35032 | 15 | — | 0550-export.js |
| histKeyExpr | 35048 | 1 | — | 0550-export.js |
| histFromComma | 35050 | 7 | — | 0550-export.js |
| histFromFile | 35061 | 6 | — | 0550-export.js |
| histExprFromFile | 35070 | 4 | — | 0550-export.js |
| histMinute | 35076 | 1 | — | 0550-export.js |
| histFileSame | 35089 | 23 | — | 0550-export.js |
| histAnswerKey | 35115 | 6 | — | 0550-export.js |
| histSameLine | 35124 | 2 | — | 0550-export.js |
| renumberRead | 35130 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35145 | 6 | — | 0550-export.js |
| parseHistoryFile | 35152 | 91 | — | 0550-export.js |
| histCsvKey | 35268 | 1 | — | 0550-export.js |
| readHistoryFile | 35277 | 85 | histPinned | 0550-export.js |
| historyFileText | 35366 | 1 | — | 0550-export.js |
| exportHistory | 35369 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35400 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35405 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35413 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35423 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35429 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35438 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35456 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35486 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35509 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35516 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35551 | 7 | — | 0570-back-pause.js |
| resetKeys | 35562 | 5 | — | 0570-back-pause.js |
| resetSheet | 35567 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35592 | 12 | — | 0570-back-pause.js |
| undoReady | 35606 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35610 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35612 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35615 | 7 | — | 0570-back-pause.js |
| resetAll | 35622 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35652 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35661 | 23 | — | 0570-back-pause.js |
| defsOf | 35684 | 1 | — | 0570-back-pause.js |
| namesGone | 35686 | 10 | — | 0570-back-pause.js |
| putBackLater | 35699 | 7 | — | 0570-back-pause.js |
| lostSheet | 35708 | 10 | — | 0570-back-pause.js |
| resetUndo | 35718 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35779 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35788 | 4 | — | 0570-back-pause.js |
| plainObj | 35792 | 1 | — | 0570-back-pause.js |
| keptInner | 35794 | 1 | — | 0570-back-pause.js |
| nameOk | 35796 | 1 | — | 0570-back-pause.js |
| textOk | 35797 | 1 | — | 0570-back-pause.js |
| defVarOk | 35798 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35799 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35802 | 2 | — | 0570-back-pause.js |
| backupValue | 35805 | 57 | — | 0570-back-pause.js |
| backupCheck | 35865 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35914 | 4 | — | 0570-back-pause.js |
| utf8Size | 35939 | 10 | — | 0570-back-pause.js |
| megabytes | 35949 | 1 | — | 0570-back-pause.js |
| groupedInt | 35950 | 1 | — | 0570-back-pause.js |
| backupOver | 35952 | 35 | — | 0570-back-pause.js |
| backupData | 35988 | 24 | — | 0570-back-pause.js |
| backupExport | 36012 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36049 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36063 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36081 | 13 | — | 0570-back-pause.js |
| backupArrived | 36095 | 7 | — | 0570-back-pause.js |
| backupSheet | 36103 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36133 | 1 | — | 0570-back-pause.js |
| defineEach | 36135 | 12 | — | 0570-back-pause.js |
| backupApply | 36147 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36198 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36199 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36232 | 3 | — | 0580-boot.js |
| activeSkin | 36235 | 1 | — | 0580-boot.js |
| skinFace | 36237 | 6 | — | 0580-boot.js |
| openSettingAt | 36244 | 8 | — | 0580-boot.js |
| openThemes | 36253 | 5 | — | 0580-boot.js |
| closeSkinTip | 36263 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36264 | 21 | skinTip | 0580-boot.js |
| tellBars | 36288 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36298 | 7 | — | 0580-boot.js |
| addKeyHint | 36306 | 4 | — | 0580-boot.js |
| syncKeyHints | 36310 | 6 | — | 0580-boot.js |
| fitKeyHints | 36318 | 13 | — | 0580-boot.js |
| applyTheme | 36332 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36363 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36387 | 20 | — | 0580-boot.js |
| chooseLanguage | 36410 | 5 | — | 0580-boot.js |
| langAutoLabel | 36416 | 5 | — | 0580-boot.js |
| langAutoNote | 36421 | 1 | — | 0580-boot.js |
| setLanguage | 36422 | 25 | — | 0580-boot.js |
| boot | 36471 | 28 | — | 0580-boot.js |
| startupMark | 36504 | 8 | — | 0580-boot.js |
| startEngine | 36512 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
