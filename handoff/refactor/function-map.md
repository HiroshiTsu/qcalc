# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,501、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22703 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30507 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29536 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24088 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22447 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5148 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27395 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25514 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33998 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16259 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13373 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21533 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24732 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32253 | 193 | tools | 0480-tools-1.js |
| openWhole | 8849 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18852 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20526 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31245 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19617 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16482 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21325 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29136 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11157 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25823 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32011 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17047 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16004 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15758 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14053 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20999 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11319 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1582 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2573 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27628 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1456 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10591 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1589 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2079 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2314 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25996 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7985 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2538 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26124 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29409 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1586 | 46 | 2 | keepLine, releaseKept |
| histSel | 1564 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1591 | 7 | 2 | liveCell, liveCellOff |
| page | 1873 | 7 | 2 | setPage, settingsChanged |
| sugData | 12230 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36129 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1564 | 4 | 2 | closeNews, showNews |
| memory | 1566 | 4 | 2 | memAdd, memOp |
| fromBand | 1592 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5125 | 3 | 2 | commit, commitWork |
| stopping | 5125 | 3 | 2 | commit, commitWork |
| skinTip | 36194 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1564 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1591 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1662 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1590 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5125 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11690 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12230 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34818 | 1 | 2 | clearHistImport, importHistory |
| S | 726 | 79 | 1 | openSettings |
| NF | 797 | 45 | 1 | applyNumFmt |
| commaMode | 797 | 35 | 1 | applyNumFmt |
| engineReady | 3133 | 11 | 1 | startEngine |
| ansNos | 1473 | 8 | 1 | setAnsNos |
| PRO | 1032 | 6 | 1 | proChanged |
| keysFolded | 2123 | 6 | 1 | foldKeys |
| dualKeys | 2079 | 5 | 1 | applyDualKeys |
| histTouching | 1605 | 4 | 1 | histTouchEnd |
| rpnKeys | 2032 | 4 | 1 | buildKeypad |
| digitsSeen | 26839 | 4 | 1 | digitsMark |
| histReveal | 1595 | 3 | 1 | revealHistLine |
| pinch | 1722 | 3 | 1 | bindPinch |
| engineName | 34331 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1590 | 2 | 1 | showPreview |
| progEl | 2251 | 2 | 1 | progBand |
| previewTimer | 3133 | 2 | 1 | exprChanged |
| busyTimer | 5125 | 2 | 1 | commitWork |
| flashTimer | 5419 | 2 | 1 | flashRecorded |
| heldTimer | 358 | 1 | 1 | heldNote |
| fitScales | 677 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 328 | 1 | — | 0020-helpers.js |
| trf | 331 | 1 | — | 0020-helpers.js |
| debounce | 336 | 1 | — | 0020-helpers.js |
| vibrate | 337 | 1 | — | 0020-helpers.js |
| own | 341 | 1 | — | 0020-helpers.js |
| toast | 346 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 359 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 364 | 4 | — | 0020-helpers.js |
| copyText | 370 | 4 | — | 0020-helpers.js |
| openUrl | 374 | 4 | — | 0020-helpers.js |
| manualLang | 388 | 1 | — | 0020-helpers.js |
| manualUrl | 389 | 1 | — | 0020-helpers.js |
| manualPdf | 390 | 1 | — | 0020-helpers.js |
| loadManual | 391 | 11 | — | 0020-helpers.js |
| openManualWeb | 403 | 4 | — | 0020-helpers.js |
| openManual | 408 | 13 | — | 0020-helpers.js |
| renderManual | 421 | 32 | — | 0020-helpers.js |
| manualGo | 453 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 522 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 655 | 1 | — | 0040-settings.js |
| clampText | 656 | 1 | — | 0040-settings.js |
| textFactor | 657 | 1 | — | 0040-settings.js |
| textScale | 658 | 1 | — | 0040-settings.js |
| histScale | 659 | 1 | — | 0040-settings.js |
| wrapMode | 667 | 1 | — | 0040-settings.js |
| wrapChars | 668 | 1 | — | 0040-settings.js |
| applyWrap | 669 | 5 | — | 0040-settings.js |
| applyTextSize | 678 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 694 | 5 | refitT | 0040-settings.js |
| setTextFactor | 701 | 8 | — | 0040-settings.js |
| saveSettings | 759 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 779 | 4 | — | 0050-number-format.js |
| localeFormat | 786 | 11 | — | 0050-number-format.js |
| groupLike | 804 | 14 | — | 0050-number-format.js |
| applyNumFmt | 819 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 841 | 13 | — | 0050-number-format.js |
| isDigit | 854 | 1 | — | 0050-number-format.js |
| ungroupDots | 860 | 4 | — | 0050-number-format.js |
| toInternal | 864 | 10 | — | 0050-number-format.js |
| toDisplay | 875 | 8 | — | 0050-number-format.js |
| mathSource | 899 | 13 | — | 0050-number-format.js |
| commaMath | 913 | 17 | — | 0050-number-format.js |
| decSign | 931 | 1 | — | 0050-number-format.js |
| digitSpaces | 943 | 22 | — | 0050-number-format.js |
| groupedRun | 968 | 11 | — | 0050-number-format.js |
| inverseProblem | 982 | 5 | — | 0050-number-format.js |
| formatProblem | 988 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1033 | 8 | — | 0060-pro.js |
| proOffered | 1041 | 1 | — | 0060-pro.js |
| hasPro | 1042 | 1 | — | 0060-pro.js |
| proGate | 1113 | 6 | — | 0060-pro.js |
| maxPrecision | 1119 | 1 | — | 0060-pro.js |
| try3dLeft | 1129 | 4 | — | 0060-pro.js |
| can3d | 1133 | 1 | — | 0060-pro.js |
| may3d | 1135 | 1 | — | 0060-pro.js |
| open3dOk | 1137 | 6 | — | 0060-pro.js |
| startTry3d | 1143 | 6 | — | 0060-pro.js |
| endTry3d | 1150 | 7 | — | 0060-pro.js |
| showTry3d | 1157 | 1 | — | 0060-pro.js |
| trycadLeft | 1162 | 1 | — | 0060-pro.js |
| trycadMark | 1166 | 1 | — | 0060-pro.js |
| trycadWasOn | 1167 | 1 | — | 0060-pro.js |
| cadOk | 1168 | 12 | — | 0060-pro.js |
| endTrycad | 1180 | 6 | — | 0060-pro.js |
| left3d | 1188 | 6 | — | 0060-pro.js |
| reviewApi | 1218 | 4 | — | 0060-pro.js |
| reviewRec | 1222 | 1 | — | 0060-pro.js |
| installTime | 1230 | 6 | — | 0060-pro.js |
| reviewWhy | 1237 | 22 | — | 0060-pro.js |
| reviewMoment | 1260 | 6 | — | 0060-pro.js |
| askReview | 1266 | 6 | — | 0060-pro.js |
| reviewNote | 1272 | 1 | — | 0060-pro.js |
| noteUse | 1278 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1283 | 9 | — | 0060-pro.js |
| reviewDone | 1293 | 7 | — | 0060-pro.js |
| decimalsOnly | 1307 | 1 | — | 0060-pro.js |
| optsFor | 1308 | 4 | — | 0060-pro.js |
| addNotes | 1315 | 4 | — | 0060-pro.js |
| exactBeside | 1322 | 4 | — | 0060-pro.js |
| plainerForms | 1326 | 16 | — | 0060-pro.js |
| engineOpts | 1342 | 7 | — | 0060-pro.js |
| timeLimit | 1363 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1381 | 14 | — | 0070-history.js |
| histLineCheck | 1421 | 16 | — | 0070-history.js |
| validAnsNo | 1437 | 1 | — | 0070-history.js |
| histNoOf | 1455 | 1 | — | 0070-history.js |
| numberLines | 1458 | 6 | histNo | 0070-history.js |
| ansSkip | 1472 | 1 | — | 0070-history.js |
| setAnsNos | 1481 | 4 | ansNos | 0070-history.js |
| ansOf | 1487 | 13 | — | 0070-history.js |
| ansFollowHistory | 1502 | 12 | — | 0070-history.js |
| ansNowIndex | 1515 | 6 | — | 0070-history.js |
| toAsk | 1536 | 1 | — | 0070-history.js |
| askUses | 1537 | 16 | — | 0070-history.js |
| saveHistoryNow | 1554 | 1 | — | 0070-history.js |
| trimHistory | 1557 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1616 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1622 | 1 | — | 0080-elements-1.js |
| histUser | 1623 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1624 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1650 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1665 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1676 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1698 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1704 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1723 | 1 | — | 0080-elements-1.js |
| pinchApply | 1726 | 9 | — | 0080-elements-1.js |
| freezeLong | 1739 | 9 | — | 0080-elements-1.js |
| thawLong | 1748 | 1 | — | 0080-elements-1.js |
| bindPinch | 1749 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1859 | 1 | — | 0080-elements-1.js |
| makeKey | 1898 | 44 | — | 0080-elements-1.js |
| bindPress | 1945 | 26 | — | 0080-elements-1.js |
| openVarPop | 1974 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1988 | 1 | — | 0080-elements-1.js |
| symPage | 1992 | 23 | — | 0080-elements-1.js |
| symFields | 2016 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2033 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2081 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2104 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2105 | 12 | — | 0080-elements-1.js |
| foldKeys | 2124 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2140 | 35 | — | 0080-elements-1.js |
| setPage | 2175 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2188 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2201 | 9 | — | 0080-elements-1.js |
| progOn | 2221 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2222 | 4 | — | 0080-elements-1.js |
| progType | 2227 | 7 | — | 0080-elements-1.js |
| progInt | 2235 | 5 | — | 0080-elements-1.js |
| progParts | 2240 | 11 | — | 0080-elements-1.js |
| progBand | 2252 | 10 | progEl | 0080-elements-1.js |
| progSave | 2262 | 1 | — | 0080-elements-1.js |
| rpnClean | 2278 | 9 | — | 0080-elements-1.js |
| rpnItem | 2288 | 8 | — | 0080-elements-1.js |
| rpnLine | 2297 | 1 | — | 0080-elements-1.js |
| rpnFill | 2299 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2306 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2313 | 1 | — | 0080-elements-1.js |
| rpnSave | 2315 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2316 | 1 | — | 0080-elements-1.js |
| rpnKey | 2320 | 7 | — | 0080-elements-1.js |
| rpnArg | 2330 | 14 | — | 0080-elements-1.js |
| rpnWork | 2347 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2357 | 1 | — | 0080-elements-1.js |
| rpnTake | 2358 | 15 | — | 0080-elements-1.js |
| rpnOp | 2373 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2398 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2409 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2420 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2426 | 7 | — | 0080-elements-1.js |
| rpnShown | 2437 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2450 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2481 | 6 | — | 0080-elements-1.js |
| progRefresh | 2488 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2493 | 37 | — | 0080-elements-1.js |
| offerUndo | 2539 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2544 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2562 | 8 | — | 0080-elements-1.js |
| tgt | 2574 | 1 | — | 0080-elements-1.js |
| targetChanged | 2575 | 1 | — | 0080-elements-1.js |
| boxSelected | 2577 | 1 | — | 0080-elements-1.js |
| insert | 2578 | 32 | — | 0080-elements-1.js |
| naturalKey | 2615 | 17 | — | 0080-elements-1.js |
| naturalMove | 2634 | 11 | — | 0080-elements-1.js |
| mlOn | 2652 | 1 | — | 0080-elements-1.js |
| mlLoad | 2653 | 10 | — | 0080-elements-1.js |
| mlSetup | 2664 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2693 | 1 | — | 0080-elements-1.js |
| mlFromField | 2696 | 12 | — | 0080-elements-1.js |
| mlChanged | 2709 | 12 | — | 0080-elements-1.js |
| mlWords | 2722 | 5 | — | 0080-elements-1.js |
| mlTeX | 2732 | 15 | — | 0080-elements-1.js |
| mlInsert | 2748 | 11 | — | 0080-elements-1.js |
| mlAction | 2760 | 9 | — | 0080-elements-1.js |
| action | 2769 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2859 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2977 | 14 | — | 0080-elements-1.js |
| autosize | 2991 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3013 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3020 | 15 | — | 0080-elements-1.js |
| revealX | 3035 | 15 | — | 0080-elements-1.js |
| focusExpr | 3050 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3068 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3100 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3116 | 7 | — | 0090-elements-2.js |
| normalizeField | 3123 | 7 | — | 0090-elements-2.js |
| noteField | 3140 | 9 | — | 0090-elements-2.js |
| stepField | 3149 | 13 | — | 0090-elements-2.js |
| syncTyping | 3164 | 1 | — | 0090-elements-2.js |
| exprChanged | 3165 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3186 | 1 | — | 0090-elements-2.js |
| updateMathView | 3190 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3220 | 8 | — | 0090-elements-2.js |
| mathMarks | 3231 | 9 | — | 0090-elements-2.js |
| naturalSource | 3243 | 8 | — | 0090-elements-2.js |
| revealAt | 3251 | 10 | — | 0090-elements-2.js |
| revealIn | 3262 | 5 | — | 0090-elements-2.js |
| inputNotes | 3300 | 90 | — | 0090-elements-2.js |
| withNotes | 3391 | 10 | — | 0090-elements-2.js |
| previewFor | 3403 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3430 | 9 | — | 0090-elements-2.js |
| previewRefs | 3442 | 9 | — | 0090-elements-2.js |
| runPreview | 3451 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3487 | 16 | — | 0090-elements-2.js |
| shownText | 3504 | 6 | — | 0090-elements-2.js |
| displayResult | 3510 | 6 | — | 0090-elements-2.js |
| copyResultText | 3518 | 5 | — | 0090-elements-2.js |
| latexOf | 3526 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3560 | 20 | — | 0090-elements-2.js |
| ungroupText | 3582 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3588 | 4 | — | 0090-elements-2.js |
| resultText | 3592 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3603 | 40 | — | 0090-elements-2.js |
| supText | 3656 | 1 | — | 0090-elements-2.js |
| topApprox | 3658 | 13 | — | 0090-elements-2.js |
| resultLines | 3672 | 7 | — | 0090-elements-2.js |
| hasUnits | 3680 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3686 | 7 | — | 0090-elements-2.js |
| numberNodes | 3696 | 41 | — | 0090-elements-2.js |
| plainInto | 3738 | 14 | — | 0090-elements-2.js |
| groupText | 3758 | 14 | — | 0090-elements-2.js |
| mathWords | 3776 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3840 | 8 | — | 0090-elements-2.js |
| mjLoad | 3854 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3874 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3911 | 7 | — | 0090-elements-2.js |
| showResult | 3918 | 20 | — | 0090-elements-2.js |
| showReply | 3938 | 1 | — | 0090-elements-2.js |
| fitLines | 3941 | 27 | — | 0090-elements-2.js |
| isMathWord | 3971 | 1 | — | 0090-elements-2.js |
| mathResult | 3974 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4115 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4116 | 6 | — | 0090-elements-2.js |
| endsOpen | 4123 | 1 | — | 0090-elements-2.js |
| localMessage | 4124 | 13 | — | 0090-elements-2.js |
| sayable | 4145 | 1 | — | 0090-elements-2.js |
| POLE | 4146 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4147 | 1 | — | 0090-elements-2.js |
| typedCall | 4149 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4160 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4173 | 1 | — | 0100-giac-1.js |
| casKind | 4174 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4193 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4205 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4215 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4225 | 10 | — | 0100-giac-1.js |
| casHint | 4236 | 13 | — | 0100-giac-1.js |
| casLoad | 4252 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4256 | 9 | — | 0100-giac-1.js |
| casFailText | 4267 | 1 | — | 0100-giac-1.js |
| casPlain | 4274 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4275 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4280 | 6 | — | 0100-giac-1.js |
| casSame | 4288 | 5 | — | 0100-giac-1.js |
| casNum | 4309 | 6 | — | 0100-giac-1.js |
| casClose | 4317 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4322 | 1 | — | 0100-giac-1.js |
| listOf | 4323 | 1 | — | 0100-giac-1.js |
| casCheck | 4324 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4432 | 5 | — | 0100-giac-1.js |
| casDefinite | 4442 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4494 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4526 | 23 | — | 0100-giac-1.js |
| topSplit | 4550 | 9 | — | 0100-giac-1.js |
| casAngled | 4565 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4571 | 12 | — | 0100-giac-1.js |
| casTry | 4583 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4718 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4737 | 65 | — | 0100-giac-1.js |
| topArgs | 4803 | 10 | — | 0100-giac-1.js |
| engineForm | 4817 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4818 | 75 | — | 0100-giac-1.js |
| exactAgain | 4904 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4915 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4952 | 15 | — | 0100-giac-1.js |
| quantityName | 4967 | 1 | — | 0100-giac-1.js |
| dimText | 4969 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4981 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4986 | 25 | — | 0100-giac-1.js |
| showPreview | 5019 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5031 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5032 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5033 | 36 | — | 0100-giac-1.js |
| inchHint | 5072 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5083 | 1 | — | 0100-giac-1.js |
| symbolNote | 5086 | 20 | — | 0100-giac-1.js |
| inchNote | 5106 | 11 | — | 0100-giac-1.js |
| cutMessage | 5118 | 6 | — | 0100-giac-1.js |
| commit | 5136 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5148 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5413 | 1 | — | 0100-giac-1.js |
| keptStale | 5414 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5416 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5420 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5427 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5471 | 19 | — | 0100-giac-1.js |
| releaseKept | 5492 | 31 | kept | 0100-giac-1.js |
| keptCut | 5528 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5576 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5600 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5610 | 16 | — | 0100-giac-1.js |
| definitionMade | 5626 | 27 | — | 0100-giac-1.js |
| setInput | 5653 | 8 | — | 0100-giac-1.js |
| hasAns | 5667 | 1 | — | 0110-giac-2.js |
| ansResolved | 5668 | 13 | — | 0110-giac-2.js |
| ansAgain | 5686 | 22 | ansLater | 0110-giac-2.js |
| announce | 5731 | 7 | — | 0110-giac-2.js |
| formBoxes | 5764 | 1 | — | 0110-giac-2.js |
| cfRow | 5766 | 1 | — | 0110-giac-2.js |
| cfCol | 5767 | 1 | — | 0110-giac-2.js |
| cfOp | 5768 | 1 | — | 0110-giac-2.js |
| cfBig | 5769 | 1 | — | 0110-giac-2.js |
| cfT | 5770 | 1 | — | 0110-giac-2.js |
| cfLbl | 5771 | 1 | — | 0110-giac-2.js |
| textWidth | 5871 | 1 | — | 0110-giac-2.js |
| cfTeX | 5873 | 1 | — | 0110-giac-2.js |
| renderTeX | 5874 | 4 | — | 0110-giac-2.js |
| scanBox | 5882 | 11 | — | 0110-giac-2.js |
| boxText | 5894 | 5 | — | 0110-giac-2.js |
| isName | 5899 | 1 | — | 0110-giac-2.js |
| asUnknown | 5902 | 5 | — | 0110-giac-2.js |
| formUnknown | 5910 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5912 | 9 | — | 0110-giac-2.js |
| formVar | 5922 | 5 | — | 0110-giac-2.js |
| formValue | 5927 | 10 | — | 0110-giac-2.js |
| eqNames | 5938 | 4 | — | 0110-giac-2.js |
| countEq | 5942 | 1 | — | 0110-giac-2.js |
| formProblems | 5944 | 36 | — | 0110-giac-2.js |
| formMissing | 5981 | 9 | — | 0110-giac-2.js |
| openForm | 5991 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6114 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6176 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6200 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6250 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6254 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6289 | 7 | — | 0110-giac-2.js |
| showCellPos | 6296 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6301 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6329 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6339 | 1 | — | 0110-giac-2.js |
| buildEquations | 6340 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6374 | 2 | — | 0110-giac-2.js |
| removeEquation | 6376 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6387 | 6 | — | 0110-giac-2.js |
| eqSide | 6394 | 5 | — | 0110-giac-2.js |
| solveExpr | 6399 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6413 | 4 | — | 0110-giac-2.js |
| closeForm | 6417 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6429 | 4 | — | 0110-giac-2.js |
| focusBox | 6436 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6445 | 11 | — | 0110-giac-2.js |
| formEnter | 6459 | 17 | — | 0110-giac-2.js |
| formChanged | 6476 | 67 | — | 0110-giac-2.js |
| revealResult | 6547 | 14 | — | 0110-giac-2.js |
| formInsert | 6562 | 17 | — | 0110-giac-2.js |
| formCalculate | 6579 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6612 | 8 | — | 0110-giac-2.js |
| formRestore | 6620 | 8 | — | 0110-giac-2.js |
| formRemember | 6629 | 19 | — | 0110-giac-2.js |
| keepDraft | 6651 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6656 | 5 | — | 0110-giac-2.js |
| formStep | 6662 | 14 | — | 0110-giac-2.js |
| formClear | 6676 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6687 | 23 | — | 0110-giac-2.js |
| matrixCells | 6711 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6721 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6734 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6751 | 11 | — | 0110-giac-2.js |
| pasteValue | 6764 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6772 | 10 | — | 0110-giac-2.js |
| pastedValues | 6783 | 12 | — | 0110-giac-2.js |
| pasteText | 6797 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6803 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6870 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6879 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6908 | 27 | — | 0110-giac-2.js |
| parseBlock | 6935 | 17 | — | 0110-giac-2.js |
| formPaste | 6952 | 42 | — | 0110-giac-2.js |
| splitTop | 6996 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7007 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7050 | 8 | — | 0110-giac-2.js |
| hasX | 7064 | 1 | — | 0110-giac-2.js |
| hasVar | 7065 | 1 | — | 0110-giac-2.js |
| r6 | 7066 | 1 | — | 0110-giac-2.js |
| eqVars | 7067 | 4 | — | 0110-giac-2.js |
| formGraphable | 7071 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7091 | 11 | — | 0110-giac-2.js |
| around | 7102 | 1 | — | 0110-giac-2.js |
| pairText | 7103 | 1 | — | 0110-giac-2.js |
| formGraph | 7104 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7188 | 11 | — | 0120-giac-3.js |
| plotSystem | 7200 | 15 | — | 0120-giac-3.js |
| matrixRows | 7226 | 15 | — | 0120-giac-3.js |
| graphRoute | 7241 | 32 | — | 0120-giac-3.js |
| graphOf | 7273 | 23 | — | 0120-giac-3.js |
| graphLabel | 7297 | 2 | — | 0120-giac-3.js |
| plottable | 7304 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7313 | 1 | — | 0120-giac-3.js |
| beforeClose | 7315 | 4 | — | 0120-giac-3.js |
| selectBox | 7321 | 17 | — | 0120-giac-3.js |
| firstPart | 7340 | 5 | — | 0120-giac-3.js |
| referenceParts | 7358 | 1 | — | 0120-giac-3.js |
| referenceText | 7359 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7360 | 1 | — | 0120-giac-3.js |
| lineRefs | 7362 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7363 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7385 | 16 | — | 0120-giac-3.js |
| rowValue | 7431 | 7 | — | 0120-giac-3.js |
| insertText | 7441 | 7 | — | 0120-giac-3.js |
| wrapValue | 7448 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7462 | 7 | — | 0120-giac-3.js |
| roundHowText | 7470 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7476 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7501 | 4 | — | 0120-giac-3.js |
| halfUlp | 7506 | 5 | — | 0120-giac-3.js |
| keptValue | 7518 | 7 | — | 0120-giac-3.js |
| applyUnc | 7527 | 10 | — | 0120-giac-3.js |
| settlePM | 7541 | 1 | — | 0120-giac-3.js |
| settleUnc | 7546 | 21 | — | 0120-giac-3.js |
| pmRight | 7585 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7586 | 1 | — | 0120-giac-3.js |
| lossKind | 7587 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7602 | 1 | — | 0120-giac-3.js |
| lossFound | 7605 | 17 | — | 0120-giac-3.js |
| settleLoss | 7624 | 31 | — | 0120-giac-3.js |
| lossPreview | 7657 | 6 | — | 0120-giac-3.js |
| decParts | 7665 | 6 | — | 0120-giac-3.js |
| sigDigits | 7672 | 1 | — | 0120-giac-3.js |
| roundSig | 7674 | 12 | — | 0120-giac-3.js |
| decAgree | 7687 | 7 | — | 0120-giac-3.js |
| curPrecision | 7695 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7699 | 1 | — | 0120-giac-3.js |
| ansBack | 7715 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7733 | 1 | — | 0120-giac-3.js |
| bigGet | 7739 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7742 | 1 | — | 0120-giac-3.js |
| bigTried | 7743 | 1 | — | 0120-giac-3.js |
| hpGet | 7744 | 1 | — | 0120-giac-3.js |
| selUnc | 7748 | 5 | — | 0120-giac-3.js |
| lineUsable | 7754 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7756 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7760 | 5 | — | 0120-giac-3.js |
| refApprox | 7766 | 12 | — | 0120-giac-3.js |
| refineRefs | 7782 | 31 | — | 0120-giac-3.js |
| askExact | 7817 | 5 | — | 0120-giac-3.js |
| knowSure | 7824 | 17 | — | 0120-giac-3.js |
| sureRefs | 7842 | 1 | — | 0120-giac-3.js |
| lineAgain | 7848 | 1 | — | 0120-giac-3.js |
| bigExact | 7849 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7891 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7903 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7909 | 4 | — | 0120-giac-3.js |
| insertResult | 7914 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7952 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7961 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7963 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7969 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7970 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7978 | 1 | — | 0120-giac-3.js |
| renderHistory | 7986 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8025 | 4 | — | 0120-giac-3.js |
| drawOlder | 8029 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8044 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8048 | 12 | — | 0120-giac-3.js |
| historyItem | 8061 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8124 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8150 | 16 | — | 0120-giac-3.js |
| oneItems | 8172 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8173 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8174 | 11 | — | 0120-giac-3.js |
| oneLines | 8185 | 14 | — | 0120-giac-3.js |
| edgeFade | 8201 | 6 | — | 0120-giac-3.js |
| fadeSel | 8211 | 1 | — | 0120-giac-3.js |
| fadesIn | 8212 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8225 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8234 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8260 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8311 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8312 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8320 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8354 | 92 | — | 0120-giac-3.js |
| functionOfX | 8449 | 8 | — | 0120-giac-3.js |
| outerParens | 8458 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8477 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8536 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8546 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8556 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8569 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8573 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8585 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8598 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8601 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8621 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8627 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8628 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8635 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8664 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8665 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8669 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8689 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8802 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8849 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9038 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9103 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9135 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9155 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10267 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10279 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10302 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10305 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10309 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10326 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10330 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10331 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10343 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10354 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10416 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10455 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10575 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10617 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10624 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10625 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10638 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10639 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10640 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10646 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10672 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10680 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10746 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10788 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10797 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10806 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10815 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10825 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10839 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10855 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10860 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10872 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10873 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10874 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10876 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10879 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10886 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10898 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10899 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10901 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10910 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10913 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10924 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10925 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10942 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10958 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10973 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10987 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10988 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10990 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11037 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11055 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11063 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11084 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11085 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11096 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11109 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11143 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11157 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11311 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11320 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11338 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11347 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11368 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11374 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11395 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11401 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11411 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11426 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11458 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11463 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11502 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11531 | 17 | — | 0150-a-line-of-the.js |
| panel | 11550 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11595 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11662 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11670 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11691 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11696 | 14 | — | 0160-examples.js |
| runStarter | 11710 | 6 | nextOpts | 0160-examples.js |
| useExample | 11860 | 5 | — | 0160-examples.js |
| openExamples | 11865 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11899 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11934 | 7 | — | 0170-catalogs.js |
| catName | 11978 | 1 | — | 0170-catalogs.js |
| openCatalog | 12097 | 73 | — | 0170-catalogs.js |
| catalogRow | 12170 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12203 | 11 | — | 0170-catalogs.js |
| useItem | 12214 | 5 | — | 0170-catalogs.js |
| unitText | 12256 | 5 | — | 0170-catalogs.js |
| loadSugData | 12261 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12268 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12296 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12312 | 15 | — | 0170-catalogs.js |
| unitsIn | 12329 | 14 | — | 0170-catalogs.js |
| unitNote | 12343 | 1 | — | 0170-catalogs.js |
| conversionChips | 12345 | 13 | — | 0170-catalogs.js |
| nameChips | 12360 | 40 | — | 0170-catalogs.js |
| unitCategory | 12401 | 4 | — | 0170-catalogs.js |
| showSuggest | 12405 | 11 | — | 0170-catalogs.js |
| applySuggest | 12417 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12438 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12480 | 62 | — | 0170-catalogs.js |
| argContext | 12547 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12565 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12601 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12629 | 1 | — | 0180-plot.js |
| topParts | 12631 | 12 | — | 0180-plot.js |
| topEquals | 12644 | 9 | — | 0180-plot.js |
| lineItems | 12656 | 28 | — | 0180-plot.js |
| equal2dKey | 12688 | 1 | — | 0180-plot.js |
| equal2dFor | 12689 | 9 | — | 0180-plot.js |
| plotItems | 12698 | 7 | — | 0180-plot.js |
| itemDefines | 12708 | 1 | — | 0180-plot.js |
| boxKind | 12722 | 1 | — | 0180-plot.js |
| tRange | 12724 | 1 | — | 0180-plot.js |
| sampleCurve | 12726 | 27 | — | 0180-plot.js |
| marchCells | 12755 | 48 | — | 0180-plot.js |
| gridAxis | 12803 | 1 | — | 0180-plot.js |
| computeImplicit | 12805 | 50 | — | 0180-plot.js |
| implicitWindow | 12856 | 8 | — | 0180-plot.js |
| shownExpr | 12867 | 1 | — | 0180-plot.js |
| setItems | 12868 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12909 | 1 | — | 0190-sliders.js |
| sliderLetters | 12911 | 13 | — | 0190-sliders.js |
| withSliders | 12925 | 4 | — | 0190-sliders.js |
| sliderOf | 12932 | 9 | — | 0190-sliders.js |
| sliderSet | 12941 | 5 | — | 0190-sliders.js |
| sliderValues | 12946 | 5 | — | 0190-sliders.js |
| sliderShown | 12951 | 1 | — | 0190-sliders.js |
| sliderBox | 12954 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13080 | 22 | — | 0190-sliders.js |
| sliderGif | 13104 | 39 | — | 0190-sliders.js |
| frameWithBand | 13144 | 12 | — | 0190-sliders.js |
| closedCurve | 13158 | 6 | — | 0190-sliders.js |
| selfCrossings | 13170 | 35 | — | 0190-sliders.js |
| crossesItself | 13205 | 38 | — | 0190-sliders.js |
| overlapShare | 13246 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13282 | 1 | — | 0190-sliders.js |
| curveValue | 13283 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13299 | 23 | — | 0190-sliders.js |
| computeCurves | 13322 | 12 | — | 0190-sliders.js |
| curvesBox | 13335 | 8 | — | 0190-sliders.js |
| drawCurves | 13343 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13363 | 10 | — | 0190-sliders.js |
| openPlot | 13373 | 200 | — | 0190-sliders.js |
| openPlotWith | 13581 | 30 | — | 0190-sliders.js |
| askEngine | 13617 | 4 | — | 0190-sliders.js |
| numValue | 13625 | 4 | — | 0190-sliders.js |
| exactText | 13630 | 4 | — | 0190-sliders.js |
| applyPending | 13635 | 45 | — | 0190-sliders.js |
| compute | 13680 | 92 | — | 0190-sliders.js |
| autoView | 13772 | 50 | — | 0190-sliders.js |
| ctlRoom | 13823 | 4 | — | 0190-sliders.js |
| withoutRoom | 13828 | 5 | — | 0190-sliders.js |
| gifRoom | 13834 | 5 | — | 0190-sliders.js |
| niceStep | 13839 | 6 | — | 0190-sliders.js |
| engineNum | 13846 | 3 | — | 0190-sliders.js |
| fmt | 13850 | 7 | — | 0190-sliders.js |
| gridValues | 13859 | 8 | — | 0190-sliders.js |
| viewOk | 13868 | 4 | — | 0190-sliders.js |
| draw | 13872 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13983 | 27 | — | 0190-sliders.js |
| shortValue | 14012 | 10 | — | 0190-sliders.js |
| zoom | 14022 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14053 | 134 | — | 0190-sliders.js |
| showPoint | 14187 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14213 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14262 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14263 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14268 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14284 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14288 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14289 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14304 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14333 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14343 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14364 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14423 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14432 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14443 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14454 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14465 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14490 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14505 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14526 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14533 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14540 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14559 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14577 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14579 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14592 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14619 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14621 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14626 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14649 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14668 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14691 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14697 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14705 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14724 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14755 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14767 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14780 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14782 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14787 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14793 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14794 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14796 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14797 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14804 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14822 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14849 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14917 | 56 | — | 0230-area.js |
| syncAreaBox | 14974 | 8 | — | 0230-area.js |
| setAreaOpen | 14984 | 11 | — | 0230-area.js |
| revToggled | 14997 | 11 | — | 0230-area.js |
| revFailed | 15016 | 6 | — | 0230-area.js |
| revLit | 15022 | 1 | — | 0230-area.js |
| revTo3d | 15023 | 25 | — | 0230-area.js |
| revHint | 15050 | 13 | — | 0230-area.js |
| revReady | 15065 | 7 | — | 0230-area.js |
| buildShapes | 15076 | 27 | — | 0230-area.js |
| buildShapes2d | 15103 | 1 | — | 0230-area.js |
| drawShape2d | 15106 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15117 | 19 | — | 0230-area.js |
| areaG | 15136 | 1 | — | 0230-area.js |
| areaTyped | 15140 | 1 | — | 0230-area.js |
| areaPairChanged | 15141 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15208 | 16 | — | 0230-area.js |
| findCrossings | 15228 | 34 | — | 0230-area.js |
| crossingsOver | 15265 | 12 | — | 0230-area.js |
| niceNumber | 15279 | 14 | — | 0230-area.js |
| short | 15293 | 1 | — | 0230-area.js |
| numberPart | 15295 | 4 | — | 0230-area.js |
| splitRoots | 15300 | 8 | — | 0230-area.js |
| computeArea | 15311 | 10 | — | 0230-area.js |
| areaKey | 15322 | 4 | — | 0230-area.js |
| showAreaMode | 15326 | 7 | — | 0230-area.js |
| setAreaMode | 15333 | 11 | — | 0230-area.js |
| revealArea | 15345 | 9 | — | 0230-area.js |
| computeAreaOnly | 15355 | 75 | — | 0230-area.js |
| seriesY | 15432 | 11 | — | 0230-area.js |
| drawArea | 15443 | 88 | — | 0230-area.js |
| fmtK | 15532 | 5 | — | 0230-area.js |
| revState | 15538 | 4 | — | 0230-area.js |
| revUndoable | 15542 | 12 | — | 0230-area.js |
| revRestore | 15554 | 7 | — | 0230-area.js |
| revOpen | 15562 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15581 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15582 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15584 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15589 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15601 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15604 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15618 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15652 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15659 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15667 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15687 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15697 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15701 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15756 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15758 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15896 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15923 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16004 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16148 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16180 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16193 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16209 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16210 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16212 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16224 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16237 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16244 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16248 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16259 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16465 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16482 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16648 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16666 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16669 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16693 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16713 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16720 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16745 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16758 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16824 | 112 | — | 0240-solids-of-revolution.js |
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
| drawSphere | 17212 | 25 | — | 0260-volume.js |
| clearVolume | 17238 | 8 | — | 0260-volume.js |
| setVolumeShade | 17248 | 15 | — | 0260-volume.js |
| solidNow | 17271 | 7 | — | 0260-volume.js |
| showSolidValues | 17278 | 17 | — | 0260-volume.js |
| solidRefresh | 17296 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17301 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17308 | 30 | — | 0260-volume.js |
| volumeSetup | 17339 | 10 | — | 0260-volume.js |
| realRegion | 17359 | 10 | — | 0260-volume.js |
| findRealRegion | 17369 | 58 | — | 0260-volume.js |
| signChanges | 17428 | 9 | — | 0260-volume.js |
| polar | 17437 | 1 | — | 0260-volume.js |
| regionExpr | 17440 | 6 | — | 0260-volume.js |
| regionNumeric | 17448 | 10 | — | 0260-volume.js |
| regionDigits | 17459 | 1 | — | 0260-volume.js |
| regionExact | 17465 | 1 | — | 0260-volume.js |
| regionIntegral | 17468 | 9 | — | 0260-volume.js |
| aboutValue | 17478 | 1 | — | 0260-volume.js |
| computeVolume | 17481 | 32 | — | 0260-volume.js |
| encOffer | 17516 | 9 | — | 0260-volume.js |
| computeSurface | 17527 | 64 | — | 0260-volume.js |
| encD | 17614 | 1 | — | 0260-volume.js |
| encGrid | 17616 | 5 | — | 0260-volume.js |
| encParts | 17622 | 22 | — | 0260-volume.js |
| encEdge | 17646 | 14 | — | 0260-volume.js |
| nearSimples | 17661 | 12 | — | 0260-volume.js |
| nearSimple | 17673 | 1 | — | 0260-volume.js |
| shiftSq | 17675 | 1 | — | 0260-volume.js |
| encValues | 17677 | 1 | — | 0260-volume.js |
| encRound | 17679 | 39 | — | 0260-volume.js |
| encRect | 17720 | 33 | — | 0260-volume.js |
| encSum | 17755 | 28 | — | 0260-volume.js |
| encNumeric | 17785 | 6 | — | 0260-volume.js |
| encText | 17792 | 12 | — | 0260-volume.js |
| encExpr | 17806 | 13 | — | 0260-volume.js |
| encIntegral | 17821 | 20 | — | 0260-volume.js |
| encRegion | 17844 | 34 | — | 0260-volume.js |
| computeEnclosed | 17879 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17969 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17970 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17983 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17995 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18016 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18018 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18117 | 69 | — | 0270-regions-given-by-formulas.js |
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
| sampleExprs | 18472 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18474 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18483 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18508 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18539 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18605 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18625 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18638 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18649 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18650 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18656 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18706 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18707 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18713 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18737 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18746 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18777 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18784 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18787 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18794 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18812 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18816 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18839 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18846 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18851 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18852 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19035 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19048 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19098 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19106 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19122 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19156 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19174 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19175 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19182 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19188 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19200 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19205 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19220 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19239 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19260 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19310 | 10 | — | 0290-3d-plot-1.js |
| labText | 19321 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19324 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19325 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19336 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19351 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19356 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19375 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19390 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19419 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19421 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19423 | 1 | — | 0290-3d-plot-1.js |
| digits | 19425 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19435 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19439 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19446 | 29 | — | 0290-3d-plot-1.js |
| digText | 19476 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19485 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19487 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19489 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19493 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19505 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19585 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19594 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19610 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19617 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19786 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19813 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19842 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19863 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19875 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19888 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19901 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19961 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19964 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19993 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20071 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20102 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20144 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20190 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20197 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20203 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20212 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20217 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20223 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20224 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20225 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20229 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20230 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20231 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20239 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20291 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20315 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20372 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20402 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20433 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20457 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20464 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20519 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20526 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20737 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20756 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20799 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20802 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20803 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20805 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20809 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20815 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20930 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20979 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20999 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21134 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21147 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21204 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21325 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21490 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21533 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21733 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21754 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21756 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21767 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21786 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21817 | 1 | — | 0310-3d-plot-3.js |
| pp | 21819 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21822 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21829 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21839 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21846 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21884 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21924 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21932 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21939 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21969 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21971 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21978 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21995 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22009 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22084 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22199 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22269 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22298 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22351 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22376 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22435 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22447 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22699 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22703 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23486 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23499 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23520 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23551 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23771 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23772 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23774 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23783 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23784 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23786 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23789 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23790 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23796 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23808 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23821 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23854 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23868 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23888 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23911 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23935 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23956 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23971 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23991 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24016 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24026 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24049 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24062 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24088 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24617 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24623 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24625 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24644 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24702 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24706 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24712 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24720 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24732 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24934 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24937 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24940 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24941 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24942 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24968 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24975 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24987 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24996 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25016 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25039 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25045 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25049 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25068 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25106 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25150 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25184 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25186 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25187 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25193 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25195 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25207 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25220 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25232 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25243 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25262 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25275 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25297 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25304 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25316 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25321 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25366 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25394 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25409 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25446 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25514 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25727 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25752 | 14 | — | 0380-user-definitions.js |
| noteNames | 25767 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25783 | 26 | — | 0380-user-definitions.js |
| renameDef | 25813 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25822 | 1 | — | 0380-user-definitions.js |
| openDefs | 25823 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25970 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25978 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25997 | 9 | — | 0390-exchange-rates.js |
| openRates | 26006 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26040 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26050 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26051 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26060 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26071 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26081 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26125 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26146 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26158 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26171 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26184 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26185 | 28 | — | 0400-history-search-selection.js |
| selKey | 26218 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26219 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26243 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26268 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26276 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26304 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26312 | 12 | — | 0400-history-search-selection.js |
| selMore | 26324 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26397 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26402 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26414 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26415 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26431 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26440 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26465 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26490 | 12 | — | 0410-memory-keys.js |
| showMemory | 26502 | 6 | — | 0410-memory-keys.js |
| memOp | 26514 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26531 | 3 | — | 0410-memory-keys.js |
| memAdd | 26534 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26584 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26601 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26611 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26617 | 5 | — | 0420-what-is-new.js |
| closeNews | 26624 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26625 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26670 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26693 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26694 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26697 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26708 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26710 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26739 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26749 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26754 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26763 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26813 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26815 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26831 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26840 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26849 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26867 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26889 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26907 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26916 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26933 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26936 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26942 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26951 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26961 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26972 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26996 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27017 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27018 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27032 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27038 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27044 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27059 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27163 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27170 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27198 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27204 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27213 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27220 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27229 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27234 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27239 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27240 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27241 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27250 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27255 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27266 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27273 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27297 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27300 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27317 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27348 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27355 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27358 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27361 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27365 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27376 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27395 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27613 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27631 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27633 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27641 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27644 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27653 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27660 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27667 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27695 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27696 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27700 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27712 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27726 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27788 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27821 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27910 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27923 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27956 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28019 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28021 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28057 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28064 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28066 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28067 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28069 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28069 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28075 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28078 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28084 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28085 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28088 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28090 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28103 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28117 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28178 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28188 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28198 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28301 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28376 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28426 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28499 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28539 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28544 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28550 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28608 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28615 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28617 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28638 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28639 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28641 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28645 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28691 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28706 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28710 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28716 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28722 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28768 | 1 | — | 0450-conversion.js |
| fuelFrom | 28769 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28772 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28791 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28793 | 5 | — | 0460-statistics-1.js |
| statNum | 28799 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28814 | 5 | — | 0460-statistics-1.js |
| statVal | 28823 | 4 | — | 0460-statistics-1.js |
| statPlain | 28835 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28846 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28858 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28870 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28883 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28890 | 4 | — | 0460-statistics-1.js |
| statMedian | 28900 | 1 | — | 0460-statistics-1.js |
| statSum | 28904 | 5 | — | 0460-statistics-1.js |
| statOne | 28910 | 17 | — | 0460-statistics-1.js |
| allSame | 28930 | 1 | — | 0460-statistics-1.js |
| statLine | 28933 | 17 | — | 0460-statistics-1.js |
| statR2 | 28952 | 10 | — | 0460-statistics-1.js |
| statModels | 28963 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29082 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29092 | 14 | — | 0460-statistics-1.js |
| slipKey | 29134 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29136 | 155 | — | 0460-statistics-1.js |
| importDecode | 29306 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29323 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29344 | 7 | — | 0460-statistics-1.js |
| importParse | 29352 | 33 | — | 0460-statistics-1.js |
| importFailText | 29385 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29396 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29411 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29486 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29510 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29516 | 2 | — | 0460-statistics-1.js |
| noteWord | 29520 | 1 | — | 0460-statistics-1.js |
| noteUses | 29522 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29536 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30212 | 9 | — | 0460-statistics-1.js |
| DISTS | 30222 | 7 | — | 0460-statistics-1.js |
| distCheck | 30231 | 7 | — | 0460-statistics-1.js |
| distPdf | 30239 | 14 | — | 0460-statistics-1.js |
| distMoments | 30274 | 7 | — | 0470-statistics-2.js |
| distRange | 30281 | 8 | — | 0470-statistics-2.js |
| distExpr | 30295 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30312 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30355 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30383 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30399 | 8 | — | 0470-statistics-2.js |
| tickNum | 30407 | 1 | — | 0470-statistics-2.js |
| binStep | 30411 | 10 | — | 0470-statistics-2.js |
| statPoly | 30422 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30443 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30445 | 1 | — | 0470-statistics-2.js |
| statsNow | 30451 | 1 | — | 0470-statistics-2.js |
| statsWith | 30458 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30470 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30493 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30507 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31245 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31622 | 1 | — | 0480-tools-1.js |
| toolMatches | 31623 | 6 | — | 0480-tools-1.js |
| toolTexts | 31634 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31647 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31656 | 4 | — | 0480-tools-1.js |
| toolMoment | 31665 | 1 | — | 0480-tools-1.js |
| toolCopy | 31666 | 1 | — | 0480-tools-1.js |
| toolKeep | 31667 | 1 | — | 0480-tools-1.js |
| toolMemo | 31669 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31670 | 1 | — | 0480-tools-1.js |
| itApi | 31671 | 8 | — | 0480-tools-1.js |
| loadCAD | 31680 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31686 | 4 | — | 0480-tools-1.js |
| cadApi | 31690 | 12 | — | 0480-tools-1.js |
| openCAD | 31702 | 4 | — | 0480-tools-1.js |
| pickCad | 31708 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31733 | 8 | — | 0480-tools-1.js |
| cadArrived | 31741 | 26 | — | 0480-tools-1.js |
| loadAR | 31768 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31771 | 4 | — | 0480-tools-1.js |
| arApi | 31777 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31784 | 3 | — | 0480-tools-1.js |
| loadTech | 31790 | 4 | — | 0480-tools-1.js |
| jsonOf | 31794 | 1 | — | 0480-tools-1.js |
| techApi | 31795 | 23 | — | 0480-tools-1.js |
| openTech | 31818 | 3 | — | 0480-tools-1.js |
| addToolLine | 31823 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31837 | 1 | — | 0480-tools-1.js |
| itKindOf | 31842 | 15 | — | 0480-tools-1.js |
| itWork | 31857 | 4 | — | 0480-tools-1.js |
| itPreview | 31862 | 8 | — | 0480-tools-1.js |
| itCommit | 31871 | 8 | — | 0480-tools-1.js |
| updateItBand | 31882 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31898 | 3 | — | 0480-tools-1.js |
| useTool | 31901 | 11 | — | 0480-tools-1.js |
| toolRow | 31912 | 5 | — | 0480-tools-1.js |
| openTools | 31917 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31983 | 2 | — | 0480-tools-1.js |
| PV | 31986 | 23 | — | 0480-tools-1.js |
| PHYS | 32011 | 144 | — | 0480-tools-1.js |
| sigDigits | 32156 | 8 | — | 0480-tools-1.js |
| sigRound | 32166 | 13 | — | 0480-tools-1.js |
| unitShow | 32180 | 1 | — | 0480-tools-1.js |
| supNum | 32181 | 1 | — | 0480-tools-1.js |
| unitDim | 32184 | 8 | — | 0480-tools-1.js |
| physValue | 32194 | 11 | — | 0480-tools-1.js |
| physParse | 32206 | 6 | — | 0480-tools-1.js |
| physSolve | 32213 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32253 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32454 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32455 | 1 | — | 0480-tools-1.js |
| prRng | 32458 | 5 | — | 0480-tools-1.js |
| prGcd | 32463 | 1 | — | 0480-tools-1.js |
| prQ | 32464 | 1 | — | 0480-tools-1.js |
| prQtext | 32465 | 1 | — | 0480-tools-1.js |
| prPoly | 32468 | 9 | — | 0480-tools-1.js |
| prMake | 32478 | 75 | — | 0480-tools-1.js |
| prSteps | 32554 | 1 | — | 0480-tools-1.js |
| prAsk | 32555 | 6 | — | 0480-tools-1.js |
| prAnswer | 32562 | 8 | — | 0480-tools-1.js |
| prParts | 32571 | 7 | — | 0480-tools-1.js |
| prJudge | 32579 | 23 | — | 0480-tools-1.js |
| prHint | 32603 | 11 | — | 0480-tools-1.js |
| prRedo | 32614 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32615 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32616 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32620 | 2 | — | 0480-tools-1.js |
| prIsIT | 32622 | 1 | — | 0480-tools-1.js |
| prSub | 32623 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32624 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32625 | 76 | — | 0480-tools-1.js |
| prAskIT | 32701 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32727 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32739 | 18 | — | 0480-tools-1.js |
| prHintIT | 32758 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32786 | 32 | — | 0480-tools-1.js |
| itGoName | 32934 | 6 | — | 0490-tools-2.js |
| itGo | 32940 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32945 | 23 | — | 0490-tools-2.js |
| openITIndex | 32968 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32982 | 13 | — | 0490-tools-2.js |
| prPrint | 32995 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33005 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33115 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33199 | 1 | — | 0490-tools-2.js |
| cardOf | 33208 | 1 | — | 0490-tools-2.js |
| levelName | 33209 | 1 | — | 0490-tools-2.js |
| openLearn | 33210 | 30 | — | 0490-tools-2.js |
| cardGraph | 33241 | 34 | — | 0490-tools-2.js |
| cardExample | 33279 | 18 | — | 0490-tools-2.js |
| cardSection | 33297 | 1 | — | 0490-tools-2.js |
| symLearned | 33314 | 1 | — | 0490-tools-2.js |
| symDictInto | 33315 | 26 | — | 0490-tools-2.js |
| symExample | 33345 | 7 | — | 0490-tools-2.js |
| symSlider | 33353 | 25 | — | 0490-tools-2.js |
| openSymCard | 33379 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33406 | 33 | — | 0490-tools-2.js |
| openCard | 33440 | 34 | — | 0490-tools-2.js |
| autoArgs | 33475 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33485 | 27 | — | 0490-tools-2.js |
| keyWhere | 33516 | 8 | — | 0490-tools-2.js |
| howShown | 33524 | 1 | — | 0490-tools-2.js |
| howGo | 33525 | 1 | — | 0490-tools-2.js |
| howRow | 33526 | 9 | — | 0490-tools-2.js |
| cardForLine | 33536 | 24 | — | 0490-tools-2.js |
| cardKeys | 33561 | 1 | — | 0490-tools-2.js |
| cardHow | 33566 | 7 | — | 0490-tools-2.js |
| lsE | 33574 | 1 | — | 0490-tools-2.js |
| lsS | 33575 | 1 | — | 0490-tools-2.js |
| lessonFill | 33586 | 10 | — | 0490-tools-2.js |
| prHow | 33597 | 1 | — | 0490-tools-2.js |
| unitSheet | 33600 | 10 | — | 0490-tools-2.js |
| newestLine | 33613 | 1 | — | 0490-tools-2.js |
| openToolId | 33614 | 1 | — | 0490-tools-2.js |
| open3dTry | 33615 | 7 | — | 0490-tools-2.js |
| needLine | 33622 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33623 | 36 | — | 0490-tools-2.js |
| openAppCard | 33659 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33678 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33683 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33691 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33703 | 8 | — | 0500-lists.js |
| openLists | 33711 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33721 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33785 | 2 | — | 0510-result-actions.js |
| copyActs | 33787 | 1 | — | 0510-result-actions.js |
| valueSheet | 33788 | 6 | — | 0510-result-actions.js |
| resultSheet | 33797 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33811 | 7 | — | 0510-result-actions.js |
| keepResult | 33824 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33998 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34203 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34240 | 10 | — | 0520-settings.js |
| fitBar | 34256 | 8 | — | 0520-settings.js |
| fitEntry | 34274 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34290 | 10 | — | 0520-settings.js |
| precisionSheet | 34301 | 14 | — | 0520-settings.js |
| cycle | 34315 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34341 | 5 | — | 0530-about.js |
| shareApp | 34347 | 6 | — | 0530-about.js |
| sendFeedback | 34355 | 9 | — | 0530-about.js |
| openAbout | 34364 | 51 | — | 0530-about.js |
| loadLicenses | 34416 | 10 | — | 0530-about.js |
| openLicenses | 34426 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34456 | 1 | — | 0540-pro.js |
| proPrompt | 34462 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34499 | 5 | — | 0540-pro.js |
| openTerms | 34507 | 1 | — | 0540-pro.js |
| cautionLine | 34513 | 4 | — | 0540-pro.js |
| joinSentences | 34518 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34523 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34535 | 1 | — | 0540-pro.js |
| PRO_LINE | 34537 | 24 | — | 0540-pro.js |
| PRO_INFO | 34562 | 32 | — | 0540-pro.js |
| proFeatures | 34598 | 7 | — | 0540-pro.js |
| proIco | 34628 | 6 | — | 0540-pro.js |
| freeFeatures | 34635 | 6 | — | 0540-pro.js |
| openPro | 34641 | 7 | — | 0540-pro.js |
| proStrip | 34652 | 18 | — | 0540-pro.js |
| fillPro | 34670 | 78 | — | 0540-pro.js |
| buyPro | 34748 | 4 | — | 0540-pro.js |
| restorePro | 34752 | 5 | — | 0540-pro.js |
| proChanged | 34758 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34774 | 30 | — | 0550-export.js |
| plainNumber | 34809 | 4 | — | 0550-export.js |
| clearHistImport | 34821 | 4 | histImport | 0550-export.js |
| importHistory | 34825 | 6 | histImport | 0550-export.js |
| csvContext | 34846 | 6 | — | 0550-export.js |
| readContext | 34852 | 13 | — | 0550-export.js |
| mapSnapshot | 34865 | 1 | — | 0550-export.js |
| fitFormOk | 34870 | 1 | — | 0550-export.js |
| histArith | 34876 | 28 | — | 0550-export.js |
| histValueOk | 34904 | 1 | — | 0550-export.js |
| histDec | 34912 | 1 | — | 0550-export.js |
| histKindCell | 34920 | 1 | — | 0550-export.js |
| histValueCell | 34927 | 1 | — | 0550-export.js |
| histSolFits | 34930 | 9 | — | 0550-export.js |
| histValueFits | 34942 | 21 | — | 0550-export.js |
| histToolFromFile | 34967 | 15 | — | 0550-export.js |
| histKeyExpr | 34983 | 1 | — | 0550-export.js |
| histFromComma | 34985 | 7 | — | 0550-export.js |
| histFromFile | 34996 | 6 | — | 0550-export.js |
| histExprFromFile | 35005 | 4 | — | 0550-export.js |
| histMinute | 35011 | 1 | — | 0550-export.js |
| histFileSame | 35024 | 23 | — | 0550-export.js |
| histAnswerKey | 35050 | 6 | — | 0550-export.js |
| histSameLine | 35059 | 2 | — | 0550-export.js |
| renumberRead | 35065 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35080 | 6 | — | 0550-export.js |
| parseHistoryFile | 35087 | 91 | — | 0550-export.js |
| histCsvKey | 35203 | 1 | — | 0550-export.js |
| readHistoryFile | 35212 | 85 | histPinned | 0550-export.js |
| historyFileText | 35301 | 1 | — | 0550-export.js |
| exportHistory | 35304 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35335 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35340 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35348 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35358 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35364 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35373 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35391 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35421 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35444 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35451 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35486 | 7 | — | 0570-back-pause.js |
| resetKeys | 35497 | 5 | — | 0570-back-pause.js |
| resetSheet | 35502 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35527 | 12 | — | 0570-back-pause.js |
| undoReady | 35541 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35545 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35547 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35550 | 7 | — | 0570-back-pause.js |
| resetAll | 35557 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35587 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35596 | 23 | — | 0570-back-pause.js |
| defsOf | 35619 | 1 | — | 0570-back-pause.js |
| namesGone | 35621 | 10 | — | 0570-back-pause.js |
| putBackLater | 35634 | 7 | — | 0570-back-pause.js |
| lostSheet | 35643 | 10 | — | 0570-back-pause.js |
| resetUndo | 35653 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35714 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35723 | 4 | — | 0570-back-pause.js |
| plainObj | 35727 | 1 | — | 0570-back-pause.js |
| keptInner | 35729 | 1 | — | 0570-back-pause.js |
| nameOk | 35731 | 1 | — | 0570-back-pause.js |
| textOk | 35732 | 1 | — | 0570-back-pause.js |
| defVarOk | 35733 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35734 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35737 | 2 | — | 0570-back-pause.js |
| backupValue | 35740 | 56 | — | 0570-back-pause.js |
| backupCheck | 35799 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35848 | 4 | — | 0570-back-pause.js |
| utf8Size | 35873 | 10 | — | 0570-back-pause.js |
| megabytes | 35883 | 1 | — | 0570-back-pause.js |
| groupedInt | 35884 | 1 | — | 0570-back-pause.js |
| backupOver | 35886 | 35 | — | 0570-back-pause.js |
| backupData | 35922 | 24 | — | 0570-back-pause.js |
| backupExport | 35946 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35983 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35997 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36015 | 13 | — | 0570-back-pause.js |
| backupArrived | 36029 | 7 | — | 0570-back-pause.js |
| backupSheet | 36037 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36067 | 1 | — | 0570-back-pause.js |
| defineEach | 36069 | 12 | — | 0570-back-pause.js |
| backupApply | 36081 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36130 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36131 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36164 | 3 | — | 0580-boot.js |
| activeSkin | 36167 | 1 | — | 0580-boot.js |
| skinFace | 36169 | 6 | — | 0580-boot.js |
| openSettingAt | 36176 | 8 | — | 0580-boot.js |
| openThemes | 36185 | 5 | — | 0580-boot.js |
| closeSkinTip | 36195 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36196 | 21 | skinTip | 0580-boot.js |
| tellBars | 36220 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36230 | 7 | — | 0580-boot.js |
| addKeyHint | 36238 | 4 | — | 0580-boot.js |
| syncKeyHints | 36242 | 6 | — | 0580-boot.js |
| fitKeyHints | 36250 | 13 | — | 0580-boot.js |
| applyTheme | 36264 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36295 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36319 | 20 | — | 0580-boot.js |
| chooseLanguage | 36342 | 5 | — | 0580-boot.js |
| langAutoLabel | 36348 | 5 | — | 0580-boot.js |
| langAutoNote | 36353 | 1 | — | 0580-boot.js |
| setLanguage | 36354 | 25 | — | 0580-boot.js |
| boot | 36403 | 28 | — | 0580-boot.js |
| startupMark | 36436 | 8 | — | 0580-boot.js |
| startEngine | 36444 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
