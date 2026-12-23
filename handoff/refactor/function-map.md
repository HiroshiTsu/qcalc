# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,650、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22771 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30657 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29688 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24158 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5036 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22515 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25594 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27555 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13392 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34167 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16325 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24810 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21601 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32418 | 187 | tools | 0480-tools-1.js |
| openWhole | 8787 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18919 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31395 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20594 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19685 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16548 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21393 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29288 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11129 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32171 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16068 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17111 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25947 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4515 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15820 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14095 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11290 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1726 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2718 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27789 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1593 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10517 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1733 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2223 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2459 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26117 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7916 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2683 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26245 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29561 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1730 | 47 | 2 | keepLine, releaseKept |
| histSel | 1708 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1735 | 7 | 2 | liveCell, liveCellOff |
| page | 2017 | 7 | 2 | setPage, settingsChanged |
| sugData | 12213 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1710 | 5 | 2 | memAdd, memOp |
| backupTip | 36278 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1708 | 4 | 2 | closeNews, showNews |
| fromBand | 1736 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5005 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5005 | 3 | 2 | commit, commitWork |
| skinTip | 36343 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1708 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1735 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1806 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1734 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5005 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11667 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12213 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34988 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3292 | 11 | 1 | startEngine |
| ansNos | 1610 | 9 | 1 | setAnsNos |
| PRO | 1159 | 6 | 1 | proChanged |
| keysFolded | 2267 | 6 | 1 | foldKeys |
| dualKeys | 2223 | 5 | 1 | applyDualKeys |
| histTouching | 1749 | 4 | 1 | histTouchEnd |
| rpnKeys | 2176 | 4 | 1 | buildKeypad |
| digitsSeen | 26993 | 4 | 1 | digitsMark |
| histReveal | 1739 | 3 | 1 | revealHistLine |
| pinch | 1866 | 3 | 1 | bindPinch |
| engineName | 34501 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1734 | 2 | 1 | showPreview |
| progEl | 2395 | 2 | 1 | progBand |
| previewTimer | 3292 | 2 | 1 | exprChanged |
| busyTimer | 5005 | 2 | 1 | commitWork |
| flashTimer | 5318 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 10 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 991 | 1 | — | 0050-number-format.js |
| answerDisplay | 993 | 1 | — | 0050-number-format.js |
| withSigns | 994 | 9 | — | 0050-number-format.js |
| mathSource | 1020 | 13 | — | 0050-number-format.js |
| commaMath | 1034 | 17 | — | 0050-number-format.js |
| decSign | 1052 | 1 | — | 0050-number-format.js |
| digitSpaces | 1064 | 25 | — | 0050-number-format.js |
| groupedRun | 1092 | 11 | — | 0050-number-format.js |
| barsProblem | 1106 | 5 | — | 0050-number-format.js |
| formatProblem | 1112 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1160 | 8 | — | 0060-pro.js |
| proOffered | 1168 | 1 | — | 0060-pro.js |
| hasPro | 1169 | 1 | — | 0060-pro.js |
| proGate | 1240 | 6 | — | 0060-pro.js |
| maxPrecision | 1246 | 1 | — | 0060-pro.js |
| try3dLeft | 1256 | 4 | — | 0060-pro.js |
| can3d | 1260 | 1 | — | 0060-pro.js |
| may3d | 1262 | 1 | — | 0060-pro.js |
| open3dOk | 1264 | 6 | — | 0060-pro.js |
| startTry3d | 1270 | 6 | — | 0060-pro.js |
| endTry3d | 1277 | 7 | — | 0060-pro.js |
| showTry3d | 1284 | 1 | — | 0060-pro.js |
| trycadLeft | 1289 | 1 | — | 0060-pro.js |
| trycadMark | 1293 | 1 | — | 0060-pro.js |
| trycadWasOn | 1294 | 1 | — | 0060-pro.js |
| cadOk | 1295 | 12 | — | 0060-pro.js |
| endTrycad | 1307 | 6 | — | 0060-pro.js |
| left3d | 1315 | 6 | — | 0060-pro.js |
| reviewApi | 1345 | 4 | — | 0060-pro.js |
| reviewRec | 1349 | 1 | — | 0060-pro.js |
| installTime | 1357 | 6 | — | 0060-pro.js |
| reviewWhy | 1364 | 22 | — | 0060-pro.js |
| reviewMoment | 1387 | 6 | — | 0060-pro.js |
| askReview | 1393 | 6 | — | 0060-pro.js |
| reviewNote | 1399 | 1 | — | 0060-pro.js |
| noteUse | 1405 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1410 | 9 | — | 0060-pro.js |
| reviewDone | 1420 | 7 | — | 0060-pro.js |
| decimalsOnly | 1434 | 1 | — | 0060-pro.js |
| optsFor | 1435 | 4 | — | 0060-pro.js |
| addNotes | 1442 | 4 | — | 0060-pro.js |
| exactBeside | 1449 | 4 | — | 0060-pro.js |
| plainerForms | 1453 | 17 | — | 0060-pro.js |
| engineOpts | 1470 | 7 | — | 0060-pro.js |
| timeLimit | 1500 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1518 | 14 | — | 0070-history.js |
| histLineCheck | 1558 | 16 | — | 0070-history.js |
| validAnsNo | 1574 | 1 | — | 0070-history.js |
| histNoOf | 1592 | 1 | — | 0070-history.js |
| numberLines | 1595 | 6 | histNo | 0070-history.js |
| ansSkip | 1609 | 1 | — | 0070-history.js |
| setAnsNos | 1618 | 4 | ansNos | 0070-history.js |
| ansOf | 1624 | 13 | — | 0070-history.js |
| ansFollowHistory | 1639 | 12 | — | 0070-history.js |
| ansNowIndex | 1652 | 6 | — | 0070-history.js |
| ansNowAt | 1659 | 6 | — | 0070-history.js |
| toAsk | 1680 | 1 | — | 0070-history.js |
| askUses | 1681 | 16 | — | 0070-history.js |
| saveHistoryNow | 1698 | 1 | — | 0070-history.js |
| trimHistory | 1701 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1760 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1766 | 1 | — | 0080-elements-1.js |
| histUser | 1767 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1768 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1794 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1809 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1820 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1842 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1848 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1867 | 1 | — | 0080-elements-1.js |
| pinchApply | 1870 | 9 | — | 0080-elements-1.js |
| freezeLong | 1883 | 9 | — | 0080-elements-1.js |
| thawLong | 1892 | 1 | — | 0080-elements-1.js |
| bindPinch | 1893 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2003 | 1 | — | 0080-elements-1.js |
| makeKey | 2042 | 44 | — | 0080-elements-1.js |
| bindPress | 2089 | 26 | — | 0080-elements-1.js |
| openVarPop | 2118 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2132 | 1 | — | 0080-elements-1.js |
| symPage | 2136 | 23 | — | 0080-elements-1.js |
| symFields | 2160 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2177 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2225 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2248 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2249 | 12 | — | 0080-elements-1.js |
| foldKeys | 2268 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2284 | 35 | — | 0080-elements-1.js |
| setPage | 2319 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2332 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2345 | 9 | — | 0080-elements-1.js |
| progOn | 2365 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2366 | 4 | — | 0080-elements-1.js |
| progType | 2371 | 7 | — | 0080-elements-1.js |
| progInt | 2379 | 5 | — | 0080-elements-1.js |
| progParts | 2384 | 11 | — | 0080-elements-1.js |
| progBand | 2396 | 10 | progEl | 0080-elements-1.js |
| progSave | 2406 | 1 | — | 0080-elements-1.js |
| rpnClean | 2422 | 10 | — | 0080-elements-1.js |
| rpnItem | 2433 | 8 | — | 0080-elements-1.js |
| rpnLine | 2442 | 1 | — | 0080-elements-1.js |
| rpnFill | 2444 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2451 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2458 | 1 | — | 0080-elements-1.js |
| rpnSave | 2460 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2461 | 1 | — | 0080-elements-1.js |
| rpnKey | 2465 | 7 | — | 0080-elements-1.js |
| rpnArg | 2475 | 14 | — | 0080-elements-1.js |
| rpnWork | 2492 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2502 | 1 | — | 0080-elements-1.js |
| rpnTake | 2503 | 15 | — | 0080-elements-1.js |
| rpnOp | 2518 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2543 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2554 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2565 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2571 | 7 | — | 0080-elements-1.js |
| rpnShown | 2582 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2595 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2626 | 6 | — | 0080-elements-1.js |
| progRefresh | 2633 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2638 | 37 | — | 0080-elements-1.js |
| offerUndo | 2684 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2689 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2707 | 8 | — | 0080-elements-1.js |
| tgt | 2719 | 1 | — | 0080-elements-1.js |
| targetChanged | 2720 | 1 | — | 0080-elements-1.js |
| boxSelected | 2722 | 1 | — | 0080-elements-1.js |
| insert | 2723 | 32 | — | 0080-elements-1.js |
| naturalKey | 2760 | 17 | — | 0080-elements-1.js |
| naturalMove | 2779 | 11 | — | 0080-elements-1.js |
| mlOn | 2797 | 1 | — | 0080-elements-1.js |
| mlSetup | 2808 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2837 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2839 | 1 | — | 0080-elements-1.js |
| mlFromField | 2842 | 12 | — | 0080-elements-1.js |
| mlChanged | 2855 | 12 | — | 0080-elements-1.js |
| mlWords | 2868 | 5 | — | 0080-elements-1.js |
| mlTeX | 2878 | 15 | — | 0080-elements-1.js |
| mlInsert | 2894 | 11 | — | 0080-elements-1.js |
| mlAction | 2906 | 9 | — | 0080-elements-1.js |
| action | 2915 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3005 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3123 | 14 | — | 0080-elements-1.js |
| autosize | 3137 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3159 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3166 | 15 | — | 0080-elements-1.js |
| revealX | 3181 | 15 | — | 0080-elements-1.js |
| focusExpr | 3196 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3214 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3247 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3265 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3276 | 6 | — | 0090-elements-2.js |
| normalizeField | 3282 | 7 | — | 0090-elements-2.js |
| noteField | 3299 | 9 | — | 0090-elements-2.js |
| stepField | 3308 | 13 | — | 0090-elements-2.js |
| syncTyping | 3323 | 1 | — | 0090-elements-2.js |
| exprChanged | 3324 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3345 | 1 | — | 0090-elements-2.js |
| asRead | 3346 | 1 | — | 0090-elements-2.js |
| treeProblem | 3348 | 16 | — | 0090-elements-2.js |
| isOpen | 3365 | 1 | — | 0090-elements-2.js |
| updateMathView | 3369 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3399 | 8 | — | 0090-elements-2.js |
| mathMarks | 3410 | 9 | — | 0090-elements-2.js |
| naturalSource | 3422 | 8 | — | 0090-elements-2.js |
| revealAt | 3430 | 10 | — | 0090-elements-2.js |
| revealIn | 3441 | 5 | — | 0090-elements-2.js |
| inputNotes | 3478 | 74 | — | 0090-elements-2.js |
| withNotes | 3554 | 10 | — | 0090-elements-2.js |
| previewFor | 3566 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3591 | 9 | — | 0090-elements-2.js |
| previewRefs | 3603 | 9 | — | 0090-elements-2.js |
| runPreview | 3612 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3649 | 16 | — | 0090-elements-2.js |
| shownText | 3666 | 6 | — | 0090-elements-2.js |
| displayResult | 3672 | 6 | — | 0090-elements-2.js |
| copyResultText | 3680 | 5 | — | 0090-elements-2.js |
| latexOf | 3688 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3722 | 20 | — | 0090-elements-2.js |
| ungroupText | 3744 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3750 | 4 | — | 0090-elements-2.js |
| resultText | 3754 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3765 | 40 | — | 0090-elements-2.js |
| supText | 3818 | 1 | — | 0090-elements-2.js |
| topApprox | 3820 | 13 | — | 0090-elements-2.js |
| resultLines | 3834 | 7 | — | 0090-elements-2.js |
| hasUnits | 3842 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3848 | 7 | — | 0090-elements-2.js |
| numberNodes | 3858 | 41 | — | 0090-elements-2.js |
| plainInto | 3900 | 14 | — | 0090-elements-2.js |
| groupText | 3920 | 14 | — | 0090-elements-2.js |
| mathWords | 3938 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4002 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4033 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4070 | 7 | — | 0090-elements-2.js |
| showResult | 4077 | 20 | — | 0090-elements-2.js |
| showReply | 4097 | 1 | — | 0090-elements-2.js |
| fitLines | 4100 | 33 | — | 0090-elements-2.js |
| isMathWord | 4136 | 1 | — | 0090-elements-2.js |
| mathResult | 4139 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4279 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4280 | 6 | — | 0090-elements-2.js |
| localMessage | 4286 | 13 | — | 0090-elements-2.js |
| sayable | 4307 | 1 | — | 0090-elements-2.js |
| POLE | 4308 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4309 | 1 | — | 0090-elements-2.js |
| typedCall | 4311 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4315 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4326 | 1 | — | 0100-giac-1.js |
| casKind | 4330 | 4 | — | 0100-giac-1.js |
| lateReply | 4334 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4336 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4347 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4348 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4358 | 7 | — | 0100-giac-1.js |
| casHint | 4366 | 13 | — | 0100-giac-1.js |
| casLoad | 4382 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4386 | 9 | — | 0100-giac-1.js |
| casFailText | 4397 | 1 | — | 0100-giac-1.js |
| casPlain | 4404 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4405 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4410 | 6 | — | 0100-giac-1.js |
| casChecks | 4419 | 1 | — | 0100-giac-1.js |
| casSame | 4420 | 1 | — | 0100-giac-1.js |
| casClose | 4420 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4421 | 1 | — | 0100-giac-1.js |
| casCheck | 4421 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4428 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4458 | 21 | — | 0100-giac-1.js |
| casAngled | 4484 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4490 | 12 | — | 0100-giac-1.js |
| casSigned | 4505 | 9 | — | 0100-giac-1.js |
| casTry | 4515 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4661 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4684 | 64 | — | 0100-giac-1.js |
| whyNone | 4749 | 6 | — | 0100-giac-1.js |
| topArgs | 4756 | 10 | — | 0100-giac-1.js |
| orderNote | 4768 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4771 | 1 | — | 0100-giac-1.js |
| engineForm | 4772 | 1 | — | 0100-giac-1.js |
| exactAgain | 4783 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4794 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4832 | 15 | — | 0100-giac-1.js |
| quantityName | 4847 | 1 | — | 0100-giac-1.js |
| dimText | 4849 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4861 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4866 | 25 | — | 0100-giac-1.js |
| showPreview | 4899 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4911 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4912 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4913 | 36 | — | 0100-giac-1.js |
| inchHint | 4952 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4963 | 1 | — | 0100-giac-1.js |
| symbolNote | 4966 | 20 | — | 0100-giac-1.js |
| inchNote | 4986 | 11 | — | 0100-giac-1.js |
| cutMessage | 4998 | 6 | — | 0100-giac-1.js |
| commit | 5017 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5033 | 3 | — | 0100-giac-1.js |
| commitWork | 5036 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5312 | 1 | — | 0100-giac-1.js |
| keptStale | 5313 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5315 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5319 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5326 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5372 | 19 | — | 0100-giac-1.js |
| releaseKept | 5393 | 31 | kept | 0100-giac-1.js |
| keptCut | 5430 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5481 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5505 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5515 | 16 | — | 0100-giac-1.js |
| definitionMade | 5531 | 24 | — | 0100-giac-1.js |
| setInput | 5555 | 11 | — | 0100-giac-1.js |
| hasAns | 5572 | 1 | — | 0110-giac-2.js |
| ansResolved | 5573 | 14 | — | 0110-giac-2.js |
| ansAgain | 5592 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5616 | 7 | — | 0110-giac-2.js |
| announce | 5648 | 7 | — | 0110-giac-2.js |
| formBoxes | 5681 | 1 | — | 0110-giac-2.js |
| cfRow | 5683 | 1 | — | 0110-giac-2.js |
| cfCol | 5684 | 1 | — | 0110-giac-2.js |
| cfOp | 5685 | 1 | — | 0110-giac-2.js |
| cfBig | 5686 | 1 | — | 0110-giac-2.js |
| cfT | 5687 | 1 | — | 0110-giac-2.js |
| cfLbl | 5688 | 1 | — | 0110-giac-2.js |
| textWidth | 5788 | 1 | — | 0110-giac-2.js |
| cfTeX | 5790 | 1 | — | 0110-giac-2.js |
| renderTeX | 5791 | 4 | — | 0110-giac-2.js |
| scanBox | 5799 | 11 | — | 0110-giac-2.js |
| boxText | 5811 | 5 | — | 0110-giac-2.js |
| isName | 5816 | 1 | — | 0110-giac-2.js |
| asUnknown | 5819 | 5 | — | 0110-giac-2.js |
| formUnknown | 5827 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5829 | 9 | — | 0110-giac-2.js |
| formVar | 5839 | 5 | — | 0110-giac-2.js |
| formValue | 5844 | 10 | — | 0110-giac-2.js |
| eqNames | 5855 | 4 | — | 0110-giac-2.js |
| countEq | 5859 | 1 | — | 0110-giac-2.js |
| formProblems | 5861 | 36 | — | 0110-giac-2.js |
| formMissing | 5898 | 9 | — | 0110-giac-2.js |
| openForm | 5908 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6031 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6093 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6117 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6167 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6171 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6206 | 7 | — | 0110-giac-2.js |
| showCellPos | 6213 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6218 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6247 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6257 | 1 | — | 0110-giac-2.js |
| buildEquations | 6258 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6292 | 2 | — | 0110-giac-2.js |
| removeEquation | 6294 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6305 | 6 | — | 0110-giac-2.js |
| eqSide | 6312 | 5 | — | 0110-giac-2.js |
| solveExpr | 6317 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6331 | 4 | — | 0110-giac-2.js |
| closeForm | 6335 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6347 | 4 | — | 0110-giac-2.js |
| focusBox | 6354 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6363 | 11 | — | 0110-giac-2.js |
| formEnter | 6377 | 17 | — | 0110-giac-2.js |
| formChanged | 6394 | 68 | — | 0110-giac-2.js |
| revealResult | 6466 | 14 | — | 0110-giac-2.js |
| formInsert | 6481 | 17 | — | 0110-giac-2.js |
| formCalculate | 6498 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6531 | 8 | — | 0110-giac-2.js |
| formRestore | 6539 | 8 | — | 0110-giac-2.js |
| formRemember | 6548 | 19 | — | 0110-giac-2.js |
| keepDraft | 6570 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6575 | 5 | — | 0110-giac-2.js |
| formStep | 6581 | 14 | — | 0110-giac-2.js |
| formClear | 6595 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6606 | 23 | — | 0110-giac-2.js |
| matrixCells | 6630 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6640 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6653 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6670 | 11 | — | 0110-giac-2.js |
| pasteValue | 6683 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6691 | 10 | — | 0110-giac-2.js |
| pastedValues | 6702 | 12 | — | 0110-giac-2.js |
| pasteText | 6716 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6722 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6789 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6798 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6827 | 27 | — | 0110-giac-2.js |
| parseBlock | 6854 | 17 | — | 0110-giac-2.js |
| formPaste | 6871 | 42 | — | 0110-giac-2.js |
| splitTop | 6915 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6926 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6969 | 9 | — | 0110-giac-2.js |
| hasX | 6984 | 1 | — | 0110-giac-2.js |
| r6 | 6985 | 1 | — | 0110-giac-2.js |
| eqVars | 6986 | 4 | — | 0110-giac-2.js |
| formGraphable | 6990 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7010 | 12 | — | 0110-giac-2.js |
| around | 7022 | 1 | — | 0110-giac-2.js |
| pairText | 7023 | 1 | — | 0110-giac-2.js |
| formGraph | 7024 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7108 | 11 | — | 0120-giac-3.js |
| plotSystem | 7120 | 15 | — | 0120-giac-3.js |
| matrixRows | 7146 | 15 | — | 0120-giac-3.js |
| graphRoute | 7161 | 39 | — | 0120-giac-3.js |
| graphOf | 7200 | 23 | — | 0120-giac-3.js |
| graphLabel | 7224 | 2 | — | 0120-giac-3.js |
| plottable | 7231 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7240 | 1 | — | 0120-giac-3.js |
| beforeClose | 7242 | 4 | — | 0120-giac-3.js |
| selectBox | 7248 | 17 | — | 0120-giac-3.js |
| firstPart | 7267 | 1 | — | 0120-giac-3.js |
| referenceParts | 7281 | 1 | — | 0120-giac-3.js |
| referenceText | 7282 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7283 | 1 | — | 0120-giac-3.js |
| lineRefs | 7285 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7286 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7313 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7334 | 20 | — | 0120-giac-3.js |
| putAns | 7357 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7368 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7370 | 1 | — | 0120-giac-3.js |
| rowValue | 7401 | 8 | — | 0120-giac-3.js |
| insertText | 7412 | 1 | — | 0120-giac-3.js |
| wrapValue | 7413 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7416 | 7 | — | 0120-giac-3.js |
| roundHowText | 7424 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7430 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7436 | 1 | — | 0120-giac-3.js |
| sureZeros | 7441 | 5 | — | 0120-giac-3.js |
| farFrom | 7447 | 8 | — | 0120-giac-3.js |
| halfUlp | 7456 | 1 | — | 0120-giac-3.js |
| keptValue | 7464 | 7 | — | 0120-giac-3.js |
| applyUnc | 7473 | 1 | — | 0120-giac-3.js |
| settlePM | 7478 | 1 | — | 0120-giac-3.js |
| settleUnc | 7483 | 22 | — | 0120-giac-3.js |
| pmRight | 7522 | 1 | — | 0120-giac-3.js |
| lossKind | 7523 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7538 | 1 | — | 0120-giac-3.js |
| lossFound | 7541 | 18 | — | 0120-giac-3.js |
| settleLoss | 7561 | 34 | — | 0120-giac-3.js |
| lossPreview | 7597 | 6 | — | 0120-giac-3.js |
| decParts | 7605 | 1 | — | 0120-giac-3.js |
| sigDigits | 7607 | 1 | — | 0120-giac-3.js |
| roundSig | 7609 | 1 | — | 0120-giac-3.js |
| decAgree | 7611 | 1 | — | 0120-giac-3.js |
| curPrecision | 7613 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7617 | 1 | — | 0120-giac-3.js |
| ansBack | 7633 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7651 | 1 | — | 0120-giac-3.js |
| bigGet | 7657 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7660 | 1 | — | 0120-giac-3.js |
| bigTried | 7661 | 1 | — | 0120-giac-3.js |
| hpGet | 7662 | 1 | — | 0120-giac-3.js |
| selUnc | 7666 | 5 | — | 0120-giac-3.js |
| lineUsable | 7672 | 1 | — | 0120-giac-3.js |
| refApprox | 7674 | 6 | — | 0120-giac-3.js |
| refineRefs | 7684 | 36 | — | 0120-giac-3.js |
| askExact | 7726 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7734 | 10 | — | 0120-giac-3.js |
| knowSure | 7746 | 26 | — | 0120-giac-3.js |
| sureRefs | 7773 | 1 | — | 0120-giac-3.js |
| lineAgain | 7779 | 1 | — | 0120-giac-3.js |
| ungrouped | 7780 | 1 | — | 0120-giac-3.js |
| bigExact | 7781 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7822 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7834 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7840 | 4 | — | 0120-giac-3.js |
| insertResult | 7845 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7883 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7892 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7894 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7900 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7901 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7909 | 1 | — | 0120-giac-3.js |
| renderHistory | 7917 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7956 | 4 | — | 0120-giac-3.js |
| drawOlder | 7960 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7975 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7979 | 12 | — | 0120-giac-3.js |
| historyItem | 7992 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8055 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8081 | 16 | — | 0120-giac-3.js |
| oneItems | 8103 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8104 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8105 | 11 | — | 0120-giac-3.js |
| oneLines | 8116 | 14 | — | 0120-giac-3.js |
| edgeFade | 8132 | 6 | — | 0120-giac-3.js |
| fadeSel | 8142 | 1 | — | 0120-giac-3.js |
| fadesIn | 8143 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8156 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8165 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8191 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8242 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8243 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8251 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8285 | 93 | — | 0120-giac-3.js |
| functionOfX | 8381 | 8 | — | 0120-giac-3.js |
| outerParens | 8390 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8409 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8468 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8478 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8488 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8501 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8505 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8517 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8519 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8532 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8535 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8555 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8561 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8569 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8599 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8600 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8604 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8622 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8740 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8787 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8973 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9035 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9067 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9088 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10202 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10216 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10225 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10226 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10243 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10247 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10248 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10260 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10270 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10332 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10372 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10501 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10543 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10550 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10551 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10563 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10564 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10565 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10566 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10572 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10598 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10606 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10672 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10714 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10723 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10732 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10741 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10751 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10765 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10781 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10786 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10798 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10799 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10801 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10804 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10810 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10823 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10824 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10826 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10833 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10851 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10862 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10867 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10881 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10896 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10910 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10911 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10960 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10962 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11005 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11023 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11031 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11052 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11053 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11065 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11081 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11115 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11129 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11282 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11291 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11309 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11318 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11339 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11345 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11366 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11372 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11382 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11397 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11429 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11434 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11473 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11502 | 17 | — | 0150-a-line-of-the.js |
| panel | 11521 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11566 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11639 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11647 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11668 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11673 | 14 | — | 0160-examples.js |
| runStarter | 11687 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11697 | 1 | — | 0160-examples.js |
| useExample | 11839 | 5 | — | 0160-examples.js |
| openExamples | 11844 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11878 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11916 | 7 | — | 0170-catalogs.js |
| catName | 11960 | 1 | — | 0170-catalogs.js |
| openCatalog | 12079 | 73 | — | 0170-catalogs.js |
| catalogRow | 12152 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12186 | 11 | — | 0170-catalogs.js |
| useItem | 12197 | 5 | — | 0170-catalogs.js |
| unitText | 12239 | 5 | — | 0170-catalogs.js |
| loadSugData | 12244 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12251 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12279 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12295 | 15 | — | 0170-catalogs.js |
| unitsIn | 12312 | 14 | — | 0170-catalogs.js |
| unitNote | 12326 | 1 | — | 0170-catalogs.js |
| conversionChips | 12361 | 13 | — | 0170-catalogs.js |
| nameChips | 12376 | 40 | — | 0170-catalogs.js |
| unitCategory | 12417 | 4 | — | 0170-catalogs.js |
| showSuggest | 12421 | 11 | — | 0170-catalogs.js |
| applySuggest | 12433 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12454 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12496 | 62 | — | 0170-catalogs.js |
| argContext | 12563 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12581 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12617 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12645 | 1 | — | 0180-plot.js |
| topParts | 12647 | 12 | — | 0180-plot.js |
| topEquals | 12660 | 9 | — | 0180-plot.js |
| polarText | 12670 | 1 | — | 0180-plot.js |
| lineItems | 12672 | 28 | — | 0180-plot.js |
| equal2dKey | 12704 | 1 | — | 0180-plot.js |
| equal2dFor | 12705 | 9 | — | 0180-plot.js |
| plotItems | 12714 | 7 | — | 0180-plot.js |
| itemDefines | 12724 | 1 | — | 0180-plot.js |
| boxKind | 12739 | 1 | — | 0180-plot.js |
| tRange | 12741 | 1 | — | 0180-plot.js |
| sampleCurve | 12743 | 27 | — | 0180-plot.js |
| marchCells | 12772 | 48 | — | 0180-plot.js |
| gridAxis | 12820 | 1 | — | 0180-plot.js |
| computeImplicit | 12822 | 50 | — | 0180-plot.js |
| implicitWindow | 12873 | 8 | — | 0180-plot.js |
| shownExpr | 12884 | 1 | — | 0180-plot.js |
| setItems | 12885 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12925 | 1 | — | 0190-sliders.js |
| sliderLetters | 12927 | 10 | — | 0190-sliders.js |
| withSliders | 12938 | 8 | — | 0190-sliders.js |
| sliderOf | 12949 | 9 | — | 0190-sliders.js |
| sliderSet | 12958 | 5 | — | 0190-sliders.js |
| sliderValues | 12963 | 5 | — | 0190-sliders.js |
| sliderShown | 12968 | 1 | — | 0190-sliders.js |
| sliderBox | 12971 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13099 | 22 | — | 0190-sliders.js |
| sliderGif | 13123 | 39 | — | 0190-sliders.js |
| frameWithBand | 13163 | 12 | — | 0190-sliders.js |
| closedCurve | 13177 | 6 | — | 0190-sliders.js |
| selfCrossings | 13189 | 35 | — | 0190-sliders.js |
| crossesItself | 13224 | 38 | — | 0190-sliders.js |
| overlapShare | 13265 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13301 | 1 | — | 0190-sliders.js |
| curveValue | 13302 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13318 | 23 | — | 0190-sliders.js |
| computeCurves | 13341 | 12 | — | 0190-sliders.js |
| curvesBox | 13354 | 8 | — | 0190-sliders.js |
| drawCurves | 13362 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13382 | 10 | — | 0190-sliders.js |
| openPlot | 13392 | 207 | — | 0190-sliders.js |
| openPlotWith | 13607 | 30 | — | 0190-sliders.js |
| askEngine | 13642 | 4 | — | 0190-sliders.js |
| askNumber | 13651 | 4 | — | 0190-sliders.js |
| askText | 13657 | 1 | — | 0190-sliders.js |
| withoutC | 13661 | 8 | — | 0190-sliders.js |
| applyPending | 13670 | 45 | — | 0190-sliders.js |
| compute | 13715 | 98 | — | 0190-sliders.js |
| autoView | 13813 | 50 | — | 0190-sliders.js |
| ctlRoom | 13864 | 4 | — | 0190-sliders.js |
| withoutRoom | 13869 | 5 | — | 0190-sliders.js |
| gifRoom | 13875 | 5 | — | 0190-sliders.js |
| niceStep | 13880 | 6 | — | 0190-sliders.js |
| engineNum | 13888 | 3 | — | 0190-sliders.js |
| fmt | 13892 | 7 | — | 0190-sliders.js |
| gridValues | 13901 | 8 | — | 0190-sliders.js |
| viewOk | 13910 | 4 | — | 0190-sliders.js |
| draw | 13914 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14025 | 27 | — | 0190-sliders.js |
| shortValue | 14054 | 10 | — | 0190-sliders.js |
| zoom | 14064 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14095 | 134 | — | 0190-sliders.js |
| showPoint | 14229 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14255 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14303 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14304 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14309 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14325 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14329 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14330 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14345 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14374 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14384 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14405 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14457 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14468 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14479 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14490 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14500 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14526 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14542 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14563 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14577 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14596 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14616 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14629 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14658 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14663 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14686 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14706 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14729 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14735 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14742 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14761 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14792 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14804 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14817 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14819 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14824 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14831 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14834 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14841 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14852 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14880 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14948 | 62 | — | 0230-area.js |
| syncAreaBox | 15011 | 8 | — | 0230-area.js |
| setAreaOpen | 15021 | 11 | — | 0230-area.js |
| revToggled | 15034 | 11 | — | 0230-area.js |
| revFailed | 15053 | 6 | — | 0230-area.js |
| revLit | 15059 | 1 | — | 0230-area.js |
| revTo3d | 15060 | 25 | — | 0230-area.js |
| revHint | 15087 | 13 | — | 0230-area.js |
| revReady | 15102 | 7 | — | 0230-area.js |
| buildShapes | 15113 | 27 | — | 0230-area.js |
| buildShapes2d | 15140 | 1 | — | 0230-area.js |
| drawShape2d | 15143 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15155 | 23 | — | 0230-area.js |
| areaG | 15178 | 1 | — | 0230-area.js |
| areaTyped | 15182 | 1 | — | 0230-area.js |
| areaPairChanged | 15183 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15255 | 16 | — | 0230-area.js |
| findCrossings | 15275 | 35 | — | 0230-area.js |
| crossingsOver | 15313 | 12 | — | 0230-area.js |
| niceNumber | 15327 | 14 | — | 0230-area.js |
| short | 15341 | 1 | — | 0230-area.js |
| numberPart | 15343 | 4 | — | 0230-area.js |
| splitRoots | 15348 | 8 | — | 0230-area.js |
| computeArea | 15359 | 11 | — | 0230-area.js |
| areaNotDrawn | 15371 | 10 | — | 0230-area.js |
| areaKey | 15382 | 4 | — | 0230-area.js |
| showAreaMode | 15386 | 7 | — | 0230-area.js |
| setAreaMode | 15393 | 11 | — | 0230-area.js |
| revealArea | 15405 | 9 | — | 0230-area.js |
| computeAreaOnly | 15415 | 75 | — | 0230-area.js |
| seriesY | 15492 | 11 | — | 0230-area.js |
| drawArea | 15503 | 88 | — | 0230-area.js |
| fmtK | 15592 | 5 | — | 0230-area.js |
| revState | 15598 | 4 | — | 0230-area.js |
| revUndoable | 15602 | 12 | — | 0230-area.js |
| revRestore | 15614 | 7 | — | 0230-area.js |
| revOpen | 15622 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15642 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15649 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15661 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15664 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15679 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15713 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15720 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15728 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15749 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15759 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15763 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15818 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15820 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15958 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15985 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16068 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16214 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16246 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16259 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16275 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16276 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16278 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16290 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16303 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16310 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16314 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16325 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16531 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16548 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16713 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16731 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16734 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16758 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16778 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16785 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16810 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16823 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16889 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17002 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17037 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17050 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17080 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17102 | 1 | — | 0260-volume.js |
| shapeTo3d | 17104 | 7 | — | 0260-volume.js |
| buildVolume3d | 17111 | 143 | — | 0260-volume.js |
| volumeAuto | 17256 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17268 | 6 | — | 0260-volume.js |
| drawSphere | 17276 | 26 | — | 0260-volume.js |
| clearVolume | 17303 | 8 | — | 0260-volume.js |
| setVolumeShade | 17313 | 15 | — | 0260-volume.js |
| solidNow | 17336 | 7 | — | 0260-volume.js |
| showSolidValues | 17343 | 17 | — | 0260-volume.js |
| solidRefresh | 17361 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17366 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17373 | 30 | — | 0260-volume.js |
| volumeSetup | 17404 | 10 | — | 0260-volume.js |
| realRegion | 17424 | 10 | — | 0260-volume.js |
| findRealRegion | 17434 | 58 | — | 0260-volume.js |
| signChanges | 17493 | 9 | — | 0260-volume.js |
| polar | 17502 | 1 | — | 0260-volume.js |
| regionExpr | 17505 | 6 | — | 0260-volume.js |
| regionNumeric | 17513 | 10 | — | 0260-volume.js |
| regionDigits | 17524 | 1 | — | 0260-volume.js |
| regionExact | 17530 | 1 | — | 0260-volume.js |
| regionIntegral | 17533 | 9 | — | 0260-volume.js |
| aboutValue | 17543 | 1 | — | 0260-volume.js |
| computeVolume | 17546 | 32 | — | 0260-volume.js |
| encOffer | 17581 | 9 | — | 0260-volume.js |
| computeSurface | 17592 | 64 | — | 0260-volume.js |
| encD | 17679 | 1 | — | 0260-volume.js |
| encGrid | 17681 | 5 | — | 0260-volume.js |
| encParts | 17687 | 22 | — | 0260-volume.js |
| encEdge | 17711 | 14 | — | 0260-volume.js |
| nearSimples | 17726 | 12 | — | 0260-volume.js |
| nearSimple | 17738 | 1 | — | 0260-volume.js |
| shiftSq | 17740 | 1 | — | 0260-volume.js |
| encValues | 17742 | 1 | — | 0260-volume.js |
| encRound | 17744 | 39 | — | 0260-volume.js |
| encRect | 17785 | 33 | — | 0260-volume.js |
| encSum | 17820 | 28 | — | 0260-volume.js |
| encNumeric | 17850 | 6 | — | 0260-volume.js |
| encText | 17857 | 12 | — | 0260-volume.js |
| encExpr | 17871 | 13 | — | 0260-volume.js |
| encIntegral | 17886 | 20 | — | 0260-volume.js |
| encRegion | 17909 | 34 | — | 0260-volume.js |
| computeEnclosed | 17944 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18034 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18035 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18048 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18060 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18081 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18083 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18183 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18256 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18275 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18282 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18297 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18305 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18311 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18345 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18355 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18367 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18451 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18457 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18466 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18538 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18540 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18549 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18574 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18605 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18671 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18691 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18704 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18715 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18716 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18722 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18772 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18773 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18779 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18803 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18812 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18843 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18850 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18853 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18860 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18878 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18882 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18906 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18913 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18918 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18919 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19103 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19116 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19166 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19174 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19190 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19224 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19242 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19243 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19250 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19256 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19268 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19273 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19288 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19307 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19328 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19378 | 10 | — | 0290-3d-plot-1.js |
| labText | 19389 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19392 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19393 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19404 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19419 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19424 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19443 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19458 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19487 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19489 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19491 | 1 | — | 0290-3d-plot-1.js |
| digits | 19493 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19503 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19507 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19514 | 29 | — | 0290-3d-plot-1.js |
| digText | 19544 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19553 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19555 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19557 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19561 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19573 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19653 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19662 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19678 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19685 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19858 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19885 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19914 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19935 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19947 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19960 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19973 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20031 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20034 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20063 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20141 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20172 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20213 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20258 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20265 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20271 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20280 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20285 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20291 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20293 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20297 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20298 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20299 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20307 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20359 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20383 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20440 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20470 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20501 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20525 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20532 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20587 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20594 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20805 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20824 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20867 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20870 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20871 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20873 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20877 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20883 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20998 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21047 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21067 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21202 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21215 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21272 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21393 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21558 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21601 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21801 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21822 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21824 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21835 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21854 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21885 | 1 | — | 0310-3d-plot-3.js |
| pp | 21887 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21890 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21897 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21907 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21914 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21952 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21992 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22000 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22007 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22037 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22039 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22046 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22063 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22077 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22152 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22267 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22337 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22366 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22419 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22444 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22503 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22515 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22767 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22771 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23554 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23567 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23588 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23619 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23842 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23858 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23864 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23876 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23922 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23936 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23956 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23979 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24003 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24024 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24039 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24059 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24085 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24095 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24119 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24132 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24158 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24695 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24701 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24703 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24722 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24780 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24784 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24790 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24798 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24810 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25014 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25017 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25022 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25048 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25055 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25067 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25076 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25096 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25119 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25125 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25129 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25148 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25186 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25230 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25264 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25266 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25267 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25275 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25287 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25300 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25312 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25323 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25342 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25355 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25377 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25384 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25396 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25401 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25446 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25474 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25489 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25526 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25594 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25814 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25839 | 14 | — | 0380-user-definitions.js |
| noteNames | 25854 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25873 | 8 | — | 0380-user-definitions.js |
| noArgument | 25882 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25883 | 27 | — | 0380-user-definitions.js |
| renameDef | 25914 | 9 | — | 0380-user-definitions.js |
| defsNow | 25924 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25930 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25946 | 1 | — | 0380-user-definitions.js |
| openDefs | 25947 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26091 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26099 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26118 | 9 | — | 0390-exchange-rates.js |
| openRates | 26127 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26161 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26171 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26172 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26181 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26192 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26202 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26246 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26267 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26279 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26292 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26305 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26306 | 28 | — | 0400-history-search-selection.js |
| selKey | 26339 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26340 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26364 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26389 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26397 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26426 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26434 | 12 | — | 0400-history-search-selection.js |
| selMore | 26446 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26519 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26524 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26536 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26537 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26553 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26562 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26587 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26612 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26626 | 7 | — | 0410-memory-keys.js |
| showMemory | 26633 | 9 | — | 0410-memory-keys.js |
| memOp | 26648 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26665 | 3 | — | 0410-memory-keys.js |
| memAdd | 26668 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26727 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26765 | 5 | — | 0420-what-is-new.js |
| closeNews | 26772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26773 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26824 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26848 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26851 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26862 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26864 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26893 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26903 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26908 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26917 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26967 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26969 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26985 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26994 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27003 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27021 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27043 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27061 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27070 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27090 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27105 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27126 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27150 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27171 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27172 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27186 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27198 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27213 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27317 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27324 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27352 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27358 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27367 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27374 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27381 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27383 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27389 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27394 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27399 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27400 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27401 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27410 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27415 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27426 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27433 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27457 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27460 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27477 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27508 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27515 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27518 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27521 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27525 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27536 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27555 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27774 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27792 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27794 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27802 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27805 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27814 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27821 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27828 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27856 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27857 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27861 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27873 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27887 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27949 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27982 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28070 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28083 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28116 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28180 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28182 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28220 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28251 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28273 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28332 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28342 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28352 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28450 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28524 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28573 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28647 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28687 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28693 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28751 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28760 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28788 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28834 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28849 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28853 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28859 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28865 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28911 | 1 | — | 0450-conversion.js |
| fuelFrom | 28912 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28915 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28934 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28936 | 5 | — | 0460-statistics-1.js |
| statNum | 28942 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28957 | 5 | — | 0460-statistics-1.js |
| statVal | 28966 | 4 | — | 0460-statistics-1.js |
| statPlain | 28978 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28989 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29001 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29013 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29026 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29033 | 4 | — | 0460-statistics-1.js |
| statMedian | 29043 | 1 | — | 0460-statistics-1.js |
| statSum | 29047 | 5 | — | 0460-statistics-1.js |
| statOne | 29053 | 17 | — | 0460-statistics-1.js |
| allSame | 29073 | 1 | — | 0460-statistics-1.js |
| statLine | 29076 | 17 | — | 0460-statistics-1.js |
| statR2 | 29095 | 10 | — | 0460-statistics-1.js |
| statModels | 29106 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29225 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29238 | 20 | — | 0460-statistics-1.js |
| slipKey | 29286 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29288 | 155 | — | 0460-statistics-1.js |
| importDecode | 29458 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29475 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29496 | 7 | — | 0460-statistics-1.js |
| importParse | 29504 | 33 | — | 0460-statistics-1.js |
| importFailText | 29537 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29548 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29563 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29638 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29662 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29668 | 2 | — | 0460-statistics-1.js |
| noteWord | 29672 | 1 | — | 0460-statistics-1.js |
| noteUses | 29674 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29688 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30362 | 9 | — | 0460-statistics-1.js |
| DISTS | 30372 | 7 | — | 0460-statistics-1.js |
| distCheck | 30381 | 7 | — | 0460-statistics-1.js |
| distPdf | 30389 | 14 | — | 0460-statistics-1.js |
| distMoments | 30424 | 7 | — | 0470-statistics-2.js |
| distRange | 30431 | 8 | — | 0470-statistics-2.js |
| distExpr | 30445 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30462 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30505 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30533 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30549 | 8 | — | 0470-statistics-2.js |
| tickNum | 30557 | 1 | — | 0470-statistics-2.js |
| binStep | 30561 | 10 | — | 0470-statistics-2.js |
| statPoly | 30572 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30593 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30595 | 1 | — | 0470-statistics-2.js |
| statsNow | 30601 | 1 | — | 0470-statistics-2.js |
| statsWith | 30608 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30620 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30643 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30657 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31395 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31782 | 1 | — | 0480-tools-1.js |
| toolMatches | 31783 | 6 | — | 0480-tools-1.js |
| toolTexts | 31794 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31807 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31816 | 4 | — | 0480-tools-1.js |
| toolMoment | 31825 | 1 | — | 0480-tools-1.js |
| toolCopy | 31826 | 1 | — | 0480-tools-1.js |
| toolKeep | 31827 | 1 | — | 0480-tools-1.js |
| toolMemo | 31829 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31830 | 1 | — | 0480-tools-1.js |
| itApi | 31831 | 8 | — | 0480-tools-1.js |
| loadCAD | 31840 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31846 | 4 | — | 0480-tools-1.js |
| cadApi | 31850 | 12 | — | 0480-tools-1.js |
| openCAD | 31862 | 4 | — | 0480-tools-1.js |
| pickCad | 31868 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31893 | 8 | — | 0480-tools-1.js |
| cadArrived | 31901 | 26 | — | 0480-tools-1.js |
| loadAR | 31928 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31931 | 4 | — | 0480-tools-1.js |
| arApi | 31937 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31944 | 3 | — | 0480-tools-1.js |
| loadTech | 31950 | 4 | — | 0480-tools-1.js |
| jsonOf | 31954 | 1 | — | 0480-tools-1.js |
| techApi | 31955 | 23 | — | 0480-tools-1.js |
| openTech | 31978 | 3 | — | 0480-tools-1.js |
| addToolLine | 31983 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31997 | 1 | — | 0480-tools-1.js |
| itKindOf | 32002 | 15 | — | 0480-tools-1.js |
| itWork | 32017 | 4 | — | 0480-tools-1.js |
| itPreview | 32022 | 8 | — | 0480-tools-1.js |
| itCommit | 32031 | 8 | — | 0480-tools-1.js |
| updateItBand | 32042 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32058 | 3 | — | 0480-tools-1.js |
| useTool | 32061 | 11 | — | 0480-tools-1.js |
| toolRow | 32072 | 5 | — | 0480-tools-1.js |
| openTools | 32077 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32143 | 2 | — | 0480-tools-1.js |
| PV | 32146 | 23 | — | 0480-tools-1.js |
| PHYS | 32171 | 144 | — | 0480-tools-1.js |
| sigDigits | 32316 | 8 | — | 0480-tools-1.js |
| sigRound | 32326 | 13 | — | 0480-tools-1.js |
| unitShow | 32340 | 1 | — | 0480-tools-1.js |
| supNum | 32341 | 1 | — | 0480-tools-1.js |
| unitDim | 32344 | 8 | — | 0480-tools-1.js |
| physValue | 32354 | 15 | — | 0480-tools-1.js |
| physParse | 32370 | 6 | — | 0480-tools-1.js |
| physSolve | 32377 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32418 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 32613 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32614 | 1 | — | 0480-tools-1.js |
| prRng | 32617 | 5 | — | 0480-tools-1.js |
| prGcd | 32622 | 1 | — | 0480-tools-1.js |
| prQ | 32623 | 1 | — | 0480-tools-1.js |
| prQtext | 32624 | 1 | — | 0480-tools-1.js |
| prPoly | 32627 | 9 | — | 0480-tools-1.js |
| prMake | 32637 | 75 | — | 0480-tools-1.js |
| prSteps | 32713 | 1 | — | 0480-tools-1.js |
| prAsk | 32714 | 6 | — | 0480-tools-1.js |
| prAnswer | 32721 | 8 | — | 0480-tools-1.js |
| prParts | 32730 | 7 | — | 0480-tools-1.js |
| prJudge | 32738 | 23 | — | 0480-tools-1.js |
| prHint | 32762 | 11 | — | 0480-tools-1.js |
| prRedo | 32773 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32774 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32775 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32779 | 2 | — | 0480-tools-1.js |
| prIsIT | 32781 | 1 | — | 0480-tools-1.js |
| prSub | 32782 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32783 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32784 | 76 | — | 0480-tools-1.js |
| prAskIT | 32860 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32886 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32898 | 18 | — | 0480-tools-1.js |
| prHintIT | 32917 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32945 | 32 | — | 0480-tools-1.js |
| itGoName | 33093 | 6 | — | 0490-tools-2.js |
| itGo | 33099 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33104 | 23 | — | 0490-tools-2.js |
| openITIndex | 33127 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33141 | 13 | — | 0490-tools-2.js |
| prPrint | 33154 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33164 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33274 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33358 | 1 | — | 0490-tools-2.js |
| cardOf | 33367 | 1 | — | 0490-tools-2.js |
| levelName | 33368 | 1 | — | 0490-tools-2.js |
| openLearn | 33369 | 30 | — | 0490-tools-2.js |
| cardGraph | 33400 | 34 | — | 0490-tools-2.js |
| cardExample | 33438 | 18 | — | 0490-tools-2.js |
| cardSection | 33456 | 1 | — | 0490-tools-2.js |
| symLearned | 33473 | 1 | — | 0490-tools-2.js |
| symDictInto | 33474 | 26 | — | 0490-tools-2.js |
| symExample | 33504 | 7 | — | 0490-tools-2.js |
| symSlider | 33512 | 25 | — | 0490-tools-2.js |
| openSymCard | 33538 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33565 | 33 | — | 0490-tools-2.js |
| openCard | 33599 | 34 | — | 0490-tools-2.js |
| autoArgs | 33634 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33644 | 27 | — | 0490-tools-2.js |
| keyWhere | 33675 | 8 | — | 0490-tools-2.js |
| howShown | 33683 | 1 | — | 0490-tools-2.js |
| howGo | 33684 | 1 | — | 0490-tools-2.js |
| howRow | 33685 | 9 | — | 0490-tools-2.js |
| cardForLine | 33695 | 24 | — | 0490-tools-2.js |
| cardKeys | 33720 | 1 | — | 0490-tools-2.js |
| cardHow | 33725 | 7 | — | 0490-tools-2.js |
| lsE | 33733 | 1 | — | 0490-tools-2.js |
| lsS | 33734 | 1 | — | 0490-tools-2.js |
| ownText | 33736 | 1 | — | 0490-tools-2.js |
| lessonFill | 33747 | 10 | — | 0490-tools-2.js |
| prHow | 33759 | 1 | — | 0490-tools-2.js |
| unitSheet | 33762 | 10 | — | 0490-tools-2.js |
| newestLine | 33775 | 1 | — | 0490-tools-2.js |
| openToolId | 33776 | 1 | — | 0490-tools-2.js |
| open3dTry | 33777 | 7 | — | 0490-tools-2.js |
| needLine | 33784 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33785 | 36 | — | 0490-tools-2.js |
| openAppCard | 33821 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33840 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33845 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33853 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33865 | 8 | — | 0500-lists.js |
| openLists | 33873 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33883 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33950 | 2 | — | 0510-result-actions.js |
| copyActs | 33952 | 1 | — | 0510-result-actions.js |
| valueSheet | 33953 | 6 | — | 0510-result-actions.js |
| resultSheet | 33967 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33980 | 7 | — | 0510-result-actions.js |
| keepResult | 33994 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34167 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34372 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34409 | 11 | — | 0520-settings.js |
| fitBar | 34426 | 8 | — | 0520-settings.js |
| fitEntry | 34444 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34460 | 10 | — | 0520-settings.js |
| precisionSheet | 34471 | 14 | — | 0520-settings.js |
| cycle | 34485 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34511 | 5 | — | 0530-about.js |
| shareApp | 34517 | 6 | — | 0530-about.js |
| sendFeedback | 34525 | 9 | — | 0530-about.js |
| openAbout | 34534 | 51 | — | 0530-about.js |
| loadLicenses | 34586 | 10 | — | 0530-about.js |
| openLicenses | 34596 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34626 | 1 | — | 0540-pro.js |
| proPrompt | 34632 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34669 | 5 | — | 0540-pro.js |
| openTerms | 34677 | 1 | — | 0540-pro.js |
| cautionLine | 34683 | 4 | — | 0540-pro.js |
| joinSentences | 34688 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34693 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34705 | 1 | — | 0540-pro.js |
| PRO_LINE | 34707 | 24 | — | 0540-pro.js |
| PRO_INFO | 34732 | 32 | — | 0540-pro.js |
| proFeatures | 34768 | 7 | — | 0540-pro.js |
| proIco | 34798 | 6 | — | 0540-pro.js |
| freeFeatures | 34805 | 6 | — | 0540-pro.js |
| openPro | 34811 | 7 | — | 0540-pro.js |
| proStrip | 34822 | 18 | — | 0540-pro.js |
| fillPro | 34840 | 78 | — | 0540-pro.js |
| buyPro | 34918 | 4 | — | 0540-pro.js |
| restorePro | 34922 | 5 | — | 0540-pro.js |
| proChanged | 34928 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34944 | 30 | — | 0550-export.js |
| plainNumber | 34979 | 4 | — | 0550-export.js |
| clearHistImport | 34991 | 4 | histImport | 0550-export.js |
| importHistory | 34995 | 6 | histImport | 0550-export.js |
| csvContext | 35016 | 6 | — | 0550-export.js |
| readContext | 35022 | 13 | — | 0550-export.js |
| mapSnapshot | 35035 | 1 | — | 0550-export.js |
| fitFormOk | 35040 | 1 | — | 0550-export.js |
| histArith | 35041 | 1 | — | 0550-export.js |
| histValueOk | 35042 | 1 | — | 0550-export.js |
| saysExact | 35045 | 1 | — | 0550-export.js |
| keptValueOk | 35046 | 1 | — | 0550-export.js |
| histDec | 35054 | 1 | — | 0550-export.js |
| histKindCell | 35062 | 1 | — | 0550-export.js |
| histValueCell | 35069 | 1 | — | 0550-export.js |
| histSolFits | 35072 | 9 | — | 0550-export.js |
| histValueFits | 35084 | 21 | — | 0550-export.js |
| histToolFromFile | 35109 | 15 | — | 0550-export.js |
| exprForm | 35128 | 1 | — | 0550-export.js |
| histKeyExpr | 35129 | 1 | — | 0550-export.js |
| histFromComma | 35131 | 7 | — | 0550-export.js |
| histFromFile | 35142 | 6 | — | 0550-export.js |
| histExprFromFile | 35151 | 4 | — | 0550-export.js |
| histMinute | 35157 | 1 | — | 0550-export.js |
| histFileSame | 35170 | 23 | — | 0550-export.js |
| histAnswerKey | 35196 | 6 | — | 0550-export.js |
| histSameLine | 35205 | 2 | — | 0550-export.js |
| renumberRead | 35211 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35226 | 6 | — | 0550-export.js |
| parseHistoryFile | 35233 | 91 | — | 0550-export.js |
| histCsvKey | 35349 | 1 | — | 0550-export.js |
| readHistoryFile | 35358 | 85 | histPinned | 0550-export.js |
| historyFileText | 35447 | 1 | — | 0550-export.js |
| exportHistory | 35450 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35481 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35486 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35494 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35504 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35510 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35519 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35537 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35567 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35590 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35597 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35632 | 7 | — | 0570-back-pause.js |
| resetKeys | 35643 | 5 | — | 0570-back-pause.js |
| resetSheet | 35648 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35673 | 12 | — | 0570-back-pause.js |
| undoReady | 35687 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35691 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35693 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35696 | 7 | — | 0570-back-pause.js |
| resetAll | 35703 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35733 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35742 | 23 | — | 0570-back-pause.js |
| defsOf | 35765 | 1 | — | 0570-back-pause.js |
| namesGone | 35767 | 10 | — | 0570-back-pause.js |
| putBackLater | 35780 | 7 | — | 0570-back-pause.js |
| lostSheet | 35789 | 10 | — | 0570-back-pause.js |
| resetUndo | 35799 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35860 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35869 | 4 | — | 0570-back-pause.js |
| plainObj | 35873 | 1 | — | 0570-back-pause.js |
| keptInner | 35875 | 1 | — | 0570-back-pause.js |
| nameOk | 35877 | 1 | — | 0570-back-pause.js |
| textOk | 35878 | 1 | — | 0570-back-pause.js |
| defVarOk | 35879 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35880 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35883 | 2 | — | 0570-back-pause.js |
| backupValue | 35886 | 57 | — | 0570-back-pause.js |
| backupCheck | 35946 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35995 | 4 | — | 0570-back-pause.js |
| utf8Size | 36020 | 10 | — | 0570-back-pause.js |
| megabytes | 36030 | 1 | — | 0570-back-pause.js |
| groupedInt | 36031 | 1 | — | 0570-back-pause.js |
| backupOver | 36033 | 35 | — | 0570-back-pause.js |
| backupData | 36069 | 24 | — | 0570-back-pause.js |
| backupExport | 36093 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36130 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36144 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36162 | 13 | — | 0570-back-pause.js |
| backupArrived | 36176 | 7 | — | 0570-back-pause.js |
| backupSheet | 36184 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36214 | 1 | — | 0570-back-pause.js |
| defineEach | 36216 | 12 | — | 0570-back-pause.js |
| backupApply | 36228 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36279 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36280 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36313 | 3 | — | 0580-boot.js |
| activeSkin | 36316 | 1 | — | 0580-boot.js |
| skinFace | 36318 | 6 | — | 0580-boot.js |
| openSettingAt | 36325 | 8 | — | 0580-boot.js |
| openThemes | 36334 | 5 | — | 0580-boot.js |
| closeSkinTip | 36344 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36345 | 21 | skinTip | 0580-boot.js |
| tellBars | 36369 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36379 | 7 | — | 0580-boot.js |
| addKeyHint | 36387 | 4 | — | 0580-boot.js |
| syncKeyHints | 36391 | 6 | — | 0580-boot.js |
| fitKeyHints | 36399 | 13 | — | 0580-boot.js |
| applyTheme | 36413 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36444 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36468 | 20 | — | 0580-boot.js |
| chooseLanguage | 36491 | 5 | — | 0580-boot.js |
| langAutoLabel | 36497 | 5 | — | 0580-boot.js |
| langAutoNote | 36502 | 1 | — | 0580-boot.js |
| setLanguage | 36503 | 25 | — | 0580-boot.js |
| boot | 36552 | 28 | — | 0580-boot.js |
| startupMark | 36585 | 8 | — | 0580-boot.js |
| startEngine | 36593 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
