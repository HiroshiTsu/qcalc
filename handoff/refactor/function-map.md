# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,505、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22700 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30505 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29534 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24085 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22444 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5144 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27392 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25511 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34002 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16256 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13370 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21530 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24729 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32251 | 193 | tools | 0480-tools-1.js |
| openWhole | 8846 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18849 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20523 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31243 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19614 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16479 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21322 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29134 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11154 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25820 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32009 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17044 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16001 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15755 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14050 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20996 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11316 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1582 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2573 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27626 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1456 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10588 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1589 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2079 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2314 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25993 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7982 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2538 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26121 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29407 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1586 | 46 | 2 | keepLine, releaseKept |
| histSel | 1564 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1591 | 7 | 2 | liveCell, liveCellOff |
| page | 1873 | 7 | 2 | setPage, settingsChanged |
| sugData | 12227 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36133 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1564 | 4 | 2 | closeNews, showNews |
| memory | 1566 | 4 | 2 | memAdd, memOp |
| fromBand | 1592 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5121 | 3 | 2 | commit, commitWork |
| stopping | 5121 | 3 | 2 | commit, commitWork |
| skinTip | 36198 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1564 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1591 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1662 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1590 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5121 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11687 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12227 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34822 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26836 | 4 | 1 | digitsMark |
| histReveal | 1595 | 3 | 1 | revealHistLine |
| pinch | 1722 | 3 | 1 | bindPinch |
| engineName | 34335 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1590 | 2 | 1 | showPreview |
| progEl | 2251 | 2 | 1 | progBand |
| previewTimer | 3133 | 2 | 1 | exprChanged |
| busyTimer | 5121 | 2 | 1 | commitWork |
| flashTimer | 5415 | 2 | 1 | flashRecorded |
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
| inputNotes | 3300 | 86 | — | 0090-elements-2.js |
| withNotes | 3387 | 10 | — | 0090-elements-2.js |
| previewFor | 3399 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3426 | 9 | — | 0090-elements-2.js |
| previewRefs | 3438 | 9 | — | 0090-elements-2.js |
| runPreview | 3447 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3483 | 16 | — | 0090-elements-2.js |
| shownText | 3500 | 6 | — | 0090-elements-2.js |
| displayResult | 3506 | 6 | — | 0090-elements-2.js |
| copyResultText | 3514 | 5 | — | 0090-elements-2.js |
| latexOf | 3522 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3556 | 20 | — | 0090-elements-2.js |
| ungroupText | 3578 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3584 | 4 | — | 0090-elements-2.js |
| resultText | 3588 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3599 | 40 | — | 0090-elements-2.js |
| supText | 3652 | 1 | — | 0090-elements-2.js |
| topApprox | 3654 | 13 | — | 0090-elements-2.js |
| resultLines | 3668 | 7 | — | 0090-elements-2.js |
| hasUnits | 3676 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3682 | 7 | — | 0090-elements-2.js |
| numberNodes | 3692 | 41 | — | 0090-elements-2.js |
| plainInto | 3734 | 14 | — | 0090-elements-2.js |
| groupText | 3754 | 14 | — | 0090-elements-2.js |
| mathWords | 3772 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3836 | 8 | — | 0090-elements-2.js |
| mjLoad | 3850 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3870 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3907 | 7 | — | 0090-elements-2.js |
| showResult | 3914 | 20 | — | 0090-elements-2.js |
| showReply | 3934 | 1 | — | 0090-elements-2.js |
| fitLines | 3937 | 27 | — | 0090-elements-2.js |
| isMathWord | 3967 | 1 | — | 0090-elements-2.js |
| mathResult | 3970 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4111 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4112 | 6 | — | 0090-elements-2.js |
| endsOpen | 4119 | 1 | — | 0090-elements-2.js |
| localMessage | 4120 | 13 | — | 0090-elements-2.js |
| sayable | 4141 | 1 | — | 0090-elements-2.js |
| POLE | 4142 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4143 | 1 | — | 0090-elements-2.js |
| typedCall | 4145 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4156 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4169 | 1 | — | 0100-giac-1.js |
| casKind | 4170 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4189 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4201 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4211 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4221 | 10 | — | 0100-giac-1.js |
| casHint | 4232 | 13 | — | 0100-giac-1.js |
| casLoad | 4248 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4252 | 9 | — | 0100-giac-1.js |
| casFailText | 4263 | 1 | — | 0100-giac-1.js |
| casPlain | 4270 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4271 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4276 | 6 | — | 0100-giac-1.js |
| casSame | 4284 | 5 | — | 0100-giac-1.js |
| casNum | 4305 | 6 | — | 0100-giac-1.js |
| casClose | 4313 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4318 | 1 | — | 0100-giac-1.js |
| listOf | 4319 | 1 | — | 0100-giac-1.js |
| casCheck | 4320 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4428 | 5 | — | 0100-giac-1.js |
| casDefinite | 4438 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4490 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4522 | 23 | — | 0100-giac-1.js |
| topSplit | 4546 | 9 | — | 0100-giac-1.js |
| casAngled | 4561 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4567 | 12 | — | 0100-giac-1.js |
| casTry | 4579 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4714 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4733 | 65 | — | 0100-giac-1.js |
| topArgs | 4799 | 10 | — | 0100-giac-1.js |
| engineForm | 4813 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4814 | 75 | — | 0100-giac-1.js |
| exactAgain | 4900 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4911 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4948 | 15 | — | 0100-giac-1.js |
| quantityName | 4963 | 1 | — | 0100-giac-1.js |
| dimText | 4965 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4977 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4982 | 25 | — | 0100-giac-1.js |
| showPreview | 5015 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5027 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5028 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5029 | 36 | — | 0100-giac-1.js |
| inchHint | 5068 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5079 | 1 | — | 0100-giac-1.js |
| symbolNote | 5082 | 20 | — | 0100-giac-1.js |
| inchNote | 5102 | 11 | — | 0100-giac-1.js |
| cutMessage | 5114 | 6 | — | 0100-giac-1.js |
| commit | 5132 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5144 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5409 | 1 | — | 0100-giac-1.js |
| keptStale | 5410 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5412 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5416 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5423 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5467 | 19 | — | 0100-giac-1.js |
| releaseKept | 5488 | 31 | kept | 0100-giac-1.js |
| keptCut | 5525 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5573 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5597 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5607 | 16 | — | 0100-giac-1.js |
| definitionMade | 5623 | 27 | — | 0100-giac-1.js |
| setInput | 5650 | 8 | — | 0100-giac-1.js |
| hasAns | 5664 | 1 | — | 0110-giac-2.js |
| ansResolved | 5665 | 13 | — | 0110-giac-2.js |
| ansAgain | 5683 | 22 | ansLater | 0110-giac-2.js |
| announce | 5728 | 7 | — | 0110-giac-2.js |
| formBoxes | 5761 | 1 | — | 0110-giac-2.js |
| cfRow | 5763 | 1 | — | 0110-giac-2.js |
| cfCol | 5764 | 1 | — | 0110-giac-2.js |
| cfOp | 5765 | 1 | — | 0110-giac-2.js |
| cfBig | 5766 | 1 | — | 0110-giac-2.js |
| cfT | 5767 | 1 | — | 0110-giac-2.js |
| cfLbl | 5768 | 1 | — | 0110-giac-2.js |
| textWidth | 5868 | 1 | — | 0110-giac-2.js |
| cfTeX | 5870 | 1 | — | 0110-giac-2.js |
| renderTeX | 5871 | 4 | — | 0110-giac-2.js |
| scanBox | 5879 | 11 | — | 0110-giac-2.js |
| boxText | 5891 | 5 | — | 0110-giac-2.js |
| isName | 5896 | 1 | — | 0110-giac-2.js |
| asUnknown | 5899 | 5 | — | 0110-giac-2.js |
| formUnknown | 5907 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5909 | 9 | — | 0110-giac-2.js |
| formVar | 5919 | 5 | — | 0110-giac-2.js |
| formValue | 5924 | 10 | — | 0110-giac-2.js |
| eqNames | 5935 | 4 | — | 0110-giac-2.js |
| countEq | 5939 | 1 | — | 0110-giac-2.js |
| formProblems | 5941 | 36 | — | 0110-giac-2.js |
| formMissing | 5978 | 9 | — | 0110-giac-2.js |
| openForm | 5988 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6111 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6173 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6197 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6247 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6251 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6286 | 7 | — | 0110-giac-2.js |
| showCellPos | 6293 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6298 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6326 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6336 | 1 | — | 0110-giac-2.js |
| buildEquations | 6337 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6371 | 2 | — | 0110-giac-2.js |
| removeEquation | 6373 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6384 | 6 | — | 0110-giac-2.js |
| eqSide | 6391 | 5 | — | 0110-giac-2.js |
| solveExpr | 6396 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6410 | 4 | — | 0110-giac-2.js |
| closeForm | 6414 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6426 | 4 | — | 0110-giac-2.js |
| focusBox | 6433 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6442 | 11 | — | 0110-giac-2.js |
| formEnter | 6456 | 17 | — | 0110-giac-2.js |
| formChanged | 6473 | 67 | — | 0110-giac-2.js |
| revealResult | 6544 | 14 | — | 0110-giac-2.js |
| formInsert | 6559 | 17 | — | 0110-giac-2.js |
| formCalculate | 6576 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6609 | 8 | — | 0110-giac-2.js |
| formRestore | 6617 | 8 | — | 0110-giac-2.js |
| formRemember | 6626 | 19 | — | 0110-giac-2.js |
| keepDraft | 6648 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6653 | 5 | — | 0110-giac-2.js |
| formStep | 6659 | 14 | — | 0110-giac-2.js |
| formClear | 6673 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6684 | 23 | — | 0110-giac-2.js |
| matrixCells | 6708 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6718 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6731 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6748 | 11 | — | 0110-giac-2.js |
| pasteValue | 6761 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6769 | 10 | — | 0110-giac-2.js |
| pastedValues | 6780 | 12 | — | 0110-giac-2.js |
| pasteText | 6794 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6800 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6867 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6876 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6905 | 27 | — | 0110-giac-2.js |
| parseBlock | 6932 | 17 | — | 0110-giac-2.js |
| formPaste | 6949 | 42 | — | 0110-giac-2.js |
| splitTop | 6993 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7004 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7047 | 8 | — | 0110-giac-2.js |
| hasX | 7061 | 1 | — | 0110-giac-2.js |
| hasVar | 7062 | 1 | — | 0110-giac-2.js |
| r6 | 7063 | 1 | — | 0110-giac-2.js |
| eqVars | 7064 | 4 | — | 0110-giac-2.js |
| formGraphable | 7068 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7088 | 11 | — | 0110-giac-2.js |
| around | 7099 | 1 | — | 0110-giac-2.js |
| pairText | 7100 | 1 | — | 0110-giac-2.js |
| formGraph | 7101 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7185 | 11 | — | 0120-giac-3.js |
| plotSystem | 7197 | 15 | — | 0120-giac-3.js |
| matrixRows | 7223 | 15 | — | 0120-giac-3.js |
| graphRoute | 7238 | 32 | — | 0120-giac-3.js |
| graphOf | 7270 | 23 | — | 0120-giac-3.js |
| graphLabel | 7294 | 2 | — | 0120-giac-3.js |
| plottable | 7301 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7310 | 1 | — | 0120-giac-3.js |
| beforeClose | 7312 | 4 | — | 0120-giac-3.js |
| selectBox | 7318 | 17 | — | 0120-giac-3.js |
| firstPart | 7337 | 5 | — | 0120-giac-3.js |
| referenceParts | 7355 | 1 | — | 0120-giac-3.js |
| referenceText | 7356 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7357 | 1 | — | 0120-giac-3.js |
| lineRefs | 7359 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7360 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7382 | 16 | — | 0120-giac-3.js |
| rowValue | 7428 | 7 | — | 0120-giac-3.js |
| insertText | 7438 | 7 | — | 0120-giac-3.js |
| wrapValue | 7445 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7459 | 7 | — | 0120-giac-3.js |
| roundHowText | 7467 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7473 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7498 | 4 | — | 0120-giac-3.js |
| halfUlp | 7503 | 5 | — | 0120-giac-3.js |
| keptValue | 7515 | 7 | — | 0120-giac-3.js |
| applyUnc | 7524 | 10 | — | 0120-giac-3.js |
| settlePM | 7538 | 1 | — | 0120-giac-3.js |
| settleUnc | 7543 | 21 | — | 0120-giac-3.js |
| pmRight | 7582 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7583 | 1 | — | 0120-giac-3.js |
| lossKind | 7584 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7599 | 1 | — | 0120-giac-3.js |
| lossFound | 7602 | 17 | — | 0120-giac-3.js |
| settleLoss | 7621 | 31 | — | 0120-giac-3.js |
| lossPreview | 7654 | 6 | — | 0120-giac-3.js |
| decParts | 7662 | 6 | — | 0120-giac-3.js |
| sigDigits | 7669 | 1 | — | 0120-giac-3.js |
| roundSig | 7671 | 12 | — | 0120-giac-3.js |
| decAgree | 7684 | 7 | — | 0120-giac-3.js |
| curPrecision | 7692 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7696 | 1 | — | 0120-giac-3.js |
| ansBack | 7712 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7730 | 1 | — | 0120-giac-3.js |
| bigGet | 7736 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7739 | 1 | — | 0120-giac-3.js |
| bigTried | 7740 | 1 | — | 0120-giac-3.js |
| hpGet | 7741 | 1 | — | 0120-giac-3.js |
| selUnc | 7745 | 5 | — | 0120-giac-3.js |
| lineUsable | 7751 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7753 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7757 | 5 | — | 0120-giac-3.js |
| refApprox | 7763 | 12 | — | 0120-giac-3.js |
| refineRefs | 7779 | 31 | — | 0120-giac-3.js |
| askExact | 7814 | 5 | — | 0120-giac-3.js |
| knowSure | 7821 | 17 | — | 0120-giac-3.js |
| sureRefs | 7839 | 1 | — | 0120-giac-3.js |
| lineAgain | 7845 | 1 | — | 0120-giac-3.js |
| bigExact | 7846 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7888 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7900 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7906 | 4 | — | 0120-giac-3.js |
| insertResult | 7911 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7949 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7958 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7960 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7966 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7967 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7975 | 1 | — | 0120-giac-3.js |
| renderHistory | 7983 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8022 | 4 | — | 0120-giac-3.js |
| drawOlder | 8026 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8041 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8045 | 12 | — | 0120-giac-3.js |
| historyItem | 8058 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8121 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8147 | 16 | — | 0120-giac-3.js |
| oneItems | 8169 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8170 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8171 | 11 | — | 0120-giac-3.js |
| oneLines | 8182 | 14 | — | 0120-giac-3.js |
| edgeFade | 8198 | 6 | — | 0120-giac-3.js |
| fadeSel | 8208 | 1 | — | 0120-giac-3.js |
| fadesIn | 8209 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8222 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8231 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8257 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8308 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8309 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8317 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8351 | 92 | — | 0120-giac-3.js |
| functionOfX | 8446 | 8 | — | 0120-giac-3.js |
| outerParens | 8455 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8474 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8533 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8543 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8553 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8566 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8570 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8582 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8595 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8598 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8618 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8624 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8625 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8632 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8661 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8662 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8666 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8686 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8799 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8846 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9035 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9100 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9132 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9152 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10264 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10276 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10299 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10302 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10306 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10327 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10328 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10340 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10351 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10413 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10452 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10572 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10614 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10621 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10622 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10635 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10636 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10637 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10643 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10669 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10677 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10743 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10785 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10794 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10803 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10812 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10822 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10836 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10852 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10857 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10869 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10870 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10871 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10873 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10876 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10883 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10895 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10896 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10898 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10907 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10910 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10921 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10922 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10939 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10955 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10970 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10984 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10985 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10987 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11034 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11052 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11060 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11081 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11082 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11093 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11106 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11140 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11154 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11308 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11317 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11335 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11344 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11365 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11371 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11392 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11398 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11408 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11423 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11455 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11460 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11499 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11528 | 17 | — | 0150-a-line-of-the.js |
| panel | 11547 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11592 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11659 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11667 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11688 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11693 | 14 | — | 0160-examples.js |
| runStarter | 11707 | 6 | nextOpts | 0160-examples.js |
| useExample | 11857 | 5 | — | 0160-examples.js |
| openExamples | 11862 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11896 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11931 | 7 | — | 0170-catalogs.js |
| catName | 11975 | 1 | — | 0170-catalogs.js |
| openCatalog | 12094 | 73 | — | 0170-catalogs.js |
| catalogRow | 12167 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12200 | 11 | — | 0170-catalogs.js |
| useItem | 12211 | 5 | — | 0170-catalogs.js |
| unitText | 12253 | 5 | — | 0170-catalogs.js |
| loadSugData | 12258 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12265 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12293 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12309 | 15 | — | 0170-catalogs.js |
| unitsIn | 12326 | 14 | — | 0170-catalogs.js |
| unitNote | 12340 | 1 | — | 0170-catalogs.js |
| conversionChips | 12342 | 13 | — | 0170-catalogs.js |
| nameChips | 12357 | 40 | — | 0170-catalogs.js |
| unitCategory | 12398 | 4 | — | 0170-catalogs.js |
| showSuggest | 12402 | 11 | — | 0170-catalogs.js |
| applySuggest | 12414 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12435 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12477 | 62 | — | 0170-catalogs.js |
| argContext | 12544 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12562 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12598 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12626 | 1 | — | 0180-plot.js |
| topParts | 12628 | 12 | — | 0180-plot.js |
| topEquals | 12641 | 9 | — | 0180-plot.js |
| lineItems | 12653 | 28 | — | 0180-plot.js |
| equal2dKey | 12685 | 1 | — | 0180-plot.js |
| equal2dFor | 12686 | 9 | — | 0180-plot.js |
| plotItems | 12695 | 7 | — | 0180-plot.js |
| itemDefines | 12705 | 1 | — | 0180-plot.js |
| boxKind | 12719 | 1 | — | 0180-plot.js |
| tRange | 12721 | 1 | — | 0180-plot.js |
| sampleCurve | 12723 | 27 | — | 0180-plot.js |
| marchCells | 12752 | 48 | — | 0180-plot.js |
| gridAxis | 12800 | 1 | — | 0180-plot.js |
| computeImplicit | 12802 | 50 | — | 0180-plot.js |
| implicitWindow | 12853 | 8 | — | 0180-plot.js |
| shownExpr | 12864 | 1 | — | 0180-plot.js |
| setItems | 12865 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12906 | 1 | — | 0190-sliders.js |
| sliderLetters | 12908 | 13 | — | 0190-sliders.js |
| withSliders | 12922 | 4 | — | 0190-sliders.js |
| sliderOf | 12929 | 9 | — | 0190-sliders.js |
| sliderSet | 12938 | 5 | — | 0190-sliders.js |
| sliderValues | 12943 | 5 | — | 0190-sliders.js |
| sliderShown | 12948 | 1 | — | 0190-sliders.js |
| sliderBox | 12951 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13077 | 22 | — | 0190-sliders.js |
| sliderGif | 13101 | 39 | — | 0190-sliders.js |
| frameWithBand | 13141 | 12 | — | 0190-sliders.js |
| closedCurve | 13155 | 6 | — | 0190-sliders.js |
| selfCrossings | 13167 | 35 | — | 0190-sliders.js |
| crossesItself | 13202 | 38 | — | 0190-sliders.js |
| overlapShare | 13243 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13279 | 1 | — | 0190-sliders.js |
| curveValue | 13280 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13296 | 23 | — | 0190-sliders.js |
| computeCurves | 13319 | 12 | — | 0190-sliders.js |
| curvesBox | 13332 | 8 | — | 0190-sliders.js |
| drawCurves | 13340 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13360 | 10 | — | 0190-sliders.js |
| openPlot | 13370 | 200 | — | 0190-sliders.js |
| openPlotWith | 13578 | 30 | — | 0190-sliders.js |
| askEngine | 13614 | 4 | — | 0190-sliders.js |
| numValue | 13622 | 4 | — | 0190-sliders.js |
| exactText | 13627 | 4 | — | 0190-sliders.js |
| applyPending | 13632 | 45 | — | 0190-sliders.js |
| compute | 13677 | 92 | — | 0190-sliders.js |
| autoView | 13769 | 50 | — | 0190-sliders.js |
| ctlRoom | 13820 | 4 | — | 0190-sliders.js |
| withoutRoom | 13825 | 5 | — | 0190-sliders.js |
| gifRoom | 13831 | 5 | — | 0190-sliders.js |
| niceStep | 13836 | 6 | — | 0190-sliders.js |
| engineNum | 13843 | 3 | — | 0190-sliders.js |
| fmt | 13847 | 7 | — | 0190-sliders.js |
| gridValues | 13856 | 8 | — | 0190-sliders.js |
| viewOk | 13865 | 4 | — | 0190-sliders.js |
| draw | 13869 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13980 | 27 | — | 0190-sliders.js |
| shortValue | 14009 | 10 | — | 0190-sliders.js |
| zoom | 14019 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14050 | 134 | — | 0190-sliders.js |
| showPoint | 14184 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14210 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14259 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14260 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14265 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14281 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14285 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14286 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14301 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14330 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14340 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14361 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14417 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14420 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14429 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14440 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14451 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14462 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14487 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14502 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14523 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14530 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14537 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14556 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14576 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14589 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14616 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14618 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14623 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14644 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14646 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14665 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14688 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14694 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14702 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14721 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14752 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14764 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14777 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14779 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14784 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14790 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14791 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14793 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14794 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14801 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14819 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14846 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14914 | 56 | — | 0230-area.js |
| syncAreaBox | 14971 | 8 | — | 0230-area.js |
| setAreaOpen | 14981 | 11 | — | 0230-area.js |
| revToggled | 14994 | 11 | — | 0230-area.js |
| revFailed | 15013 | 6 | — | 0230-area.js |
| revLit | 15019 | 1 | — | 0230-area.js |
| revTo3d | 15020 | 25 | — | 0230-area.js |
| revHint | 15047 | 13 | — | 0230-area.js |
| revReady | 15062 | 7 | — | 0230-area.js |
| buildShapes | 15073 | 27 | — | 0230-area.js |
| buildShapes2d | 15100 | 1 | — | 0230-area.js |
| drawShape2d | 15103 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15114 | 19 | — | 0230-area.js |
| areaG | 15133 | 1 | — | 0230-area.js |
| areaTyped | 15137 | 1 | — | 0230-area.js |
| areaPairChanged | 15138 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15205 | 16 | — | 0230-area.js |
| findCrossings | 15225 | 34 | — | 0230-area.js |
| crossingsOver | 15262 | 12 | — | 0230-area.js |
| niceNumber | 15276 | 14 | — | 0230-area.js |
| short | 15290 | 1 | — | 0230-area.js |
| numberPart | 15292 | 4 | — | 0230-area.js |
| splitRoots | 15297 | 8 | — | 0230-area.js |
| computeArea | 15308 | 10 | — | 0230-area.js |
| areaKey | 15319 | 4 | — | 0230-area.js |
| showAreaMode | 15323 | 7 | — | 0230-area.js |
| setAreaMode | 15330 | 11 | — | 0230-area.js |
| revealArea | 15342 | 9 | — | 0230-area.js |
| computeAreaOnly | 15352 | 75 | — | 0230-area.js |
| seriesY | 15429 | 11 | — | 0230-area.js |
| drawArea | 15440 | 88 | — | 0230-area.js |
| fmtK | 15529 | 5 | — | 0230-area.js |
| revState | 15535 | 4 | — | 0230-area.js |
| revUndoable | 15539 | 12 | — | 0230-area.js |
| revRestore | 15551 | 7 | — | 0230-area.js |
| revOpen | 15559 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15578 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15579 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15581 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15586 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15598 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15601 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15615 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15649 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15656 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15664 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15684 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15694 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15698 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15753 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15755 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15893 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15920 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16001 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16145 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16177 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16190 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16206 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16207 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16209 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16221 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16234 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16241 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16245 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16256 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16462 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16479 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16645 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16663 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16666 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16690 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16710 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16717 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16742 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16755 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16821 | 112 | — | 0240-solids-of-revolution.js |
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
| drawSphere | 17209 | 25 | — | 0260-volume.js |
| clearVolume | 17235 | 8 | — | 0260-volume.js |
| setVolumeShade | 17245 | 15 | — | 0260-volume.js |
| solidNow | 17268 | 7 | — | 0260-volume.js |
| showSolidValues | 17275 | 17 | — | 0260-volume.js |
| solidRefresh | 17293 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17298 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17305 | 30 | — | 0260-volume.js |
| volumeSetup | 17336 | 10 | — | 0260-volume.js |
| realRegion | 17356 | 10 | — | 0260-volume.js |
| findRealRegion | 17366 | 58 | — | 0260-volume.js |
| signChanges | 17425 | 9 | — | 0260-volume.js |
| polar | 17434 | 1 | — | 0260-volume.js |
| regionExpr | 17437 | 6 | — | 0260-volume.js |
| regionNumeric | 17445 | 10 | — | 0260-volume.js |
| regionDigits | 17456 | 1 | — | 0260-volume.js |
| regionExact | 17462 | 1 | — | 0260-volume.js |
| regionIntegral | 17465 | 9 | — | 0260-volume.js |
| aboutValue | 17475 | 1 | — | 0260-volume.js |
| computeVolume | 17478 | 32 | — | 0260-volume.js |
| encOffer | 17513 | 9 | — | 0260-volume.js |
| computeSurface | 17524 | 64 | — | 0260-volume.js |
| encD | 17611 | 1 | — | 0260-volume.js |
| encGrid | 17613 | 5 | — | 0260-volume.js |
| encParts | 17619 | 22 | — | 0260-volume.js |
| encEdge | 17643 | 14 | — | 0260-volume.js |
| nearSimples | 17658 | 12 | — | 0260-volume.js |
| nearSimple | 17670 | 1 | — | 0260-volume.js |
| shiftSq | 17672 | 1 | — | 0260-volume.js |
| encValues | 17674 | 1 | — | 0260-volume.js |
| encRound | 17676 | 39 | — | 0260-volume.js |
| encRect | 17717 | 33 | — | 0260-volume.js |
| encSum | 17752 | 28 | — | 0260-volume.js |
| encNumeric | 17782 | 6 | — | 0260-volume.js |
| encText | 17789 | 12 | — | 0260-volume.js |
| encExpr | 17803 | 13 | — | 0260-volume.js |
| encIntegral | 17818 | 20 | — | 0260-volume.js |
| encRegion | 17841 | 34 | — | 0260-volume.js |
| computeEnclosed | 17876 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17966 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17967 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17980 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17992 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18013 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18015 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18114 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18186 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18203 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18203 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18205 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18212 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18227 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18235 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18241 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18275 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18285 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18297 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18381 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18387 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18396 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18469 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18471 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18480 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18505 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18536 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18602 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18622 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18635 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18646 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18647 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18653 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18703 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18704 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18710 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18734 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18743 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18774 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18781 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18784 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18791 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18809 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18813 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18836 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18843 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18848 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18849 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19032 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19045 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19095 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19103 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19119 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19153 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19171 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19172 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19179 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19185 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19197 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19202 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19217 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19236 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19257 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19307 | 10 | — | 0290-3d-plot-1.js |
| labText | 19318 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19321 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19322 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19333 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19348 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19353 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19372 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19387 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19416 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19418 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19420 | 1 | — | 0290-3d-plot-1.js |
| digits | 19422 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19432 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19436 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19443 | 29 | — | 0290-3d-plot-1.js |
| digText | 19473 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19482 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19484 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19486 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19490 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19502 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19582 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19591 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19607 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19614 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19783 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19810 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19839 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19860 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19872 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19885 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19898 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19958 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19961 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19990 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20068 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20099 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20141 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20187 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20194 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20200 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20209 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20214 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20220 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20221 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20222 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20226 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20227 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20228 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20236 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20288 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20312 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20369 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20399 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20430 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20454 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20461 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20516 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20523 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20734 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20753 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20796 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20799 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20800 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20802 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20806 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20812 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20927 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20976 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20996 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21131 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21144 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21201 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21322 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21487 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21530 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21730 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21751 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21753 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21764 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21783 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21814 | 1 | — | 0310-3d-plot-3.js |
| pp | 21816 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21819 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21826 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21836 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21843 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21881 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21921 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21929 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21936 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21966 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21968 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21975 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21992 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22006 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22081 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22196 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22266 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22295 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22348 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22373 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22432 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22444 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22696 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22700 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23483 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23496 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23517 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23548 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23768 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23769 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23771 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23780 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23781 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23783 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23786 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23787 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23793 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23804 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23805 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23818 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23851 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23865 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23885 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23908 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23932 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23953 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23968 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23988 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24013 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24023 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24046 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24059 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24085 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24614 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24620 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24622 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24641 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24699 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24703 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24709 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24717 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24729 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24931 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24934 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24937 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24938 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24939 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24965 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24972 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24984 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24993 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25013 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25036 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25042 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25046 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25065 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25103 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25147 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25181 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25183 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25184 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25190 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25192 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25204 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25217 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25229 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25240 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25259 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25272 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25294 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25301 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25313 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25318 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25363 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25391 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25406 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25443 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25511 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25724 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25749 | 14 | — | 0380-user-definitions.js |
| noteNames | 25764 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25780 | 26 | — | 0380-user-definitions.js |
| renameDef | 25810 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25819 | 1 | — | 0380-user-definitions.js |
| openDefs | 25820 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25967 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25975 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25994 | 9 | — | 0390-exchange-rates.js |
| openRates | 26003 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26037 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26047 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26048 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26057 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26068 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26078 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26122 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26143 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26155 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26168 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26181 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26182 | 28 | — | 0400-history-search-selection.js |
| selKey | 26215 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26216 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26240 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26265 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26273 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26301 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26309 | 12 | — | 0400-history-search-selection.js |
| selMore | 26321 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26394 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26399 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26411 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26412 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26428 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26437 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26462 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26487 | 12 | — | 0410-memory-keys.js |
| showMemory | 26499 | 6 | — | 0410-memory-keys.js |
| memOp | 26511 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26528 | 3 | — | 0410-memory-keys.js |
| memAdd | 26531 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26581 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26598 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26608 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26614 | 5 | — | 0420-what-is-new.js |
| closeNews | 26621 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26622 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26667 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26690 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26691 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26694 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26705 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26707 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26736 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26746 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26751 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26760 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26810 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26812 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26828 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26837 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26846 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26864 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26886 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26904 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26913 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26930 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26933 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26939 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26948 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26958 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26969 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26993 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27014 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27015 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27029 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27035 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27041 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27056 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27160 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27167 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27195 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27201 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27210 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27217 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27226 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27231 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27236 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27237 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27238 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27247 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27252 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27263 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27270 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27294 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27297 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27314 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27345 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27352 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27355 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27358 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27362 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27373 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27392 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27611 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27629 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27631 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27639 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27642 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27651 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27658 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27665 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27693 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27694 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27698 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27710 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27724 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27786 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27819 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27908 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27921 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27954 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28017 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28019 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28055 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28062 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28064 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28065 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28067 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28067 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28068 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28073 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28076 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28080 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28080 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28082 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28083 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28084 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28086 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28088 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28101 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28107 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28115 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28176 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28186 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28196 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28299 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28374 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28424 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28497 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28537 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28542 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28548 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28606 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28613 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28615 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28635 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28636 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28639 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28642 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28643 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28689 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28704 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28708 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28714 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28720 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28766 | 1 | — | 0450-conversion.js |
| fuelFrom | 28767 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28770 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28789 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28791 | 5 | — | 0460-statistics-1.js |
| statNum | 28797 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28812 | 5 | — | 0460-statistics-1.js |
| statVal | 28821 | 4 | — | 0460-statistics-1.js |
| statPlain | 28833 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28844 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28856 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28868 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28881 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28888 | 4 | — | 0460-statistics-1.js |
| statMedian | 28898 | 1 | — | 0460-statistics-1.js |
| statSum | 28902 | 5 | — | 0460-statistics-1.js |
| statOne | 28908 | 17 | — | 0460-statistics-1.js |
| allSame | 28928 | 1 | — | 0460-statistics-1.js |
| statLine | 28931 | 17 | — | 0460-statistics-1.js |
| statR2 | 28950 | 10 | — | 0460-statistics-1.js |
| statModels | 28961 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29080 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29090 | 14 | — | 0460-statistics-1.js |
| slipKey | 29132 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29134 | 155 | — | 0460-statistics-1.js |
| importDecode | 29304 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29321 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29342 | 7 | — | 0460-statistics-1.js |
| importParse | 29350 | 33 | — | 0460-statistics-1.js |
| importFailText | 29383 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29394 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29409 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29484 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29508 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29514 | 2 | — | 0460-statistics-1.js |
| noteWord | 29518 | 1 | — | 0460-statistics-1.js |
| noteUses | 29520 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29534 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30210 | 9 | — | 0460-statistics-1.js |
| DISTS | 30220 | 7 | — | 0460-statistics-1.js |
| distCheck | 30229 | 7 | — | 0460-statistics-1.js |
| distPdf | 30237 | 14 | — | 0460-statistics-1.js |
| distMoments | 30272 | 7 | — | 0470-statistics-2.js |
| distRange | 30279 | 8 | — | 0470-statistics-2.js |
| distExpr | 30293 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30310 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30353 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30381 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30397 | 8 | — | 0470-statistics-2.js |
| tickNum | 30405 | 1 | — | 0470-statistics-2.js |
| binStep | 30409 | 10 | — | 0470-statistics-2.js |
| statPoly | 30420 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30441 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30443 | 1 | — | 0470-statistics-2.js |
| statsNow | 30449 | 1 | — | 0470-statistics-2.js |
| statsWith | 30456 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30468 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30491 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30505 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31243 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31620 | 1 | — | 0480-tools-1.js |
| toolMatches | 31621 | 6 | — | 0480-tools-1.js |
| toolTexts | 31632 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31645 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31654 | 4 | — | 0480-tools-1.js |
| toolMoment | 31663 | 1 | — | 0480-tools-1.js |
| toolCopy | 31664 | 1 | — | 0480-tools-1.js |
| toolKeep | 31665 | 1 | — | 0480-tools-1.js |
| toolMemo | 31667 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31668 | 1 | — | 0480-tools-1.js |
| itApi | 31669 | 8 | — | 0480-tools-1.js |
| loadCAD | 31678 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31684 | 4 | — | 0480-tools-1.js |
| cadApi | 31688 | 12 | — | 0480-tools-1.js |
| openCAD | 31700 | 4 | — | 0480-tools-1.js |
| pickCad | 31706 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31731 | 8 | — | 0480-tools-1.js |
| cadArrived | 31739 | 26 | — | 0480-tools-1.js |
| loadAR | 31766 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31769 | 4 | — | 0480-tools-1.js |
| arApi | 31775 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31782 | 3 | — | 0480-tools-1.js |
| loadTech | 31788 | 4 | — | 0480-tools-1.js |
| jsonOf | 31792 | 1 | — | 0480-tools-1.js |
| techApi | 31793 | 23 | — | 0480-tools-1.js |
| openTech | 31816 | 3 | — | 0480-tools-1.js |
| addToolLine | 31821 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31835 | 1 | — | 0480-tools-1.js |
| itKindOf | 31840 | 15 | — | 0480-tools-1.js |
| itWork | 31855 | 4 | — | 0480-tools-1.js |
| itPreview | 31860 | 8 | — | 0480-tools-1.js |
| itCommit | 31869 | 8 | — | 0480-tools-1.js |
| updateItBand | 31880 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31896 | 3 | — | 0480-tools-1.js |
| useTool | 31899 | 11 | — | 0480-tools-1.js |
| toolRow | 31910 | 5 | — | 0480-tools-1.js |
| openTools | 31915 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31981 | 2 | — | 0480-tools-1.js |
| PV | 31984 | 23 | — | 0480-tools-1.js |
| PHYS | 32009 | 144 | — | 0480-tools-1.js |
| sigDigits | 32154 | 8 | — | 0480-tools-1.js |
| sigRound | 32164 | 13 | — | 0480-tools-1.js |
| unitShow | 32178 | 1 | — | 0480-tools-1.js |
| supNum | 32179 | 1 | — | 0480-tools-1.js |
| unitDim | 32182 | 8 | — | 0480-tools-1.js |
| physValue | 32192 | 11 | — | 0480-tools-1.js |
| physParse | 32204 | 6 | — | 0480-tools-1.js |
| physSolve | 32211 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32251 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32452 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32453 | 1 | — | 0480-tools-1.js |
| prRng | 32456 | 5 | — | 0480-tools-1.js |
| prGcd | 32461 | 1 | — | 0480-tools-1.js |
| prQ | 32462 | 1 | — | 0480-tools-1.js |
| prQtext | 32463 | 1 | — | 0480-tools-1.js |
| prPoly | 32466 | 9 | — | 0480-tools-1.js |
| prMake | 32476 | 75 | — | 0480-tools-1.js |
| prSteps | 32552 | 1 | — | 0480-tools-1.js |
| prAsk | 32553 | 6 | — | 0480-tools-1.js |
| prAnswer | 32560 | 8 | — | 0480-tools-1.js |
| prParts | 32569 | 7 | — | 0480-tools-1.js |
| prJudge | 32577 | 23 | — | 0480-tools-1.js |
| prHint | 32601 | 11 | — | 0480-tools-1.js |
| prRedo | 32612 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32613 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32614 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32618 | 2 | — | 0480-tools-1.js |
| prIsIT | 32620 | 1 | — | 0480-tools-1.js |
| prSub | 32621 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32622 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32623 | 76 | — | 0480-tools-1.js |
| prAskIT | 32699 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32725 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32737 | 18 | — | 0480-tools-1.js |
| prHintIT | 32756 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32784 | 32 | — | 0480-tools-1.js |
| itGoName | 32932 | 6 | — | 0490-tools-2.js |
| itGo | 32938 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32943 | 23 | — | 0490-tools-2.js |
| openITIndex | 32966 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32980 | 13 | — | 0490-tools-2.js |
| prPrint | 32993 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33003 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33113 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33197 | 1 | — | 0490-tools-2.js |
| cardOf | 33206 | 1 | — | 0490-tools-2.js |
| levelName | 33207 | 1 | — | 0490-tools-2.js |
| openLearn | 33208 | 30 | — | 0490-tools-2.js |
| cardGraph | 33239 | 34 | — | 0490-tools-2.js |
| cardExample | 33277 | 18 | — | 0490-tools-2.js |
| cardSection | 33295 | 1 | — | 0490-tools-2.js |
| symLearned | 33312 | 1 | — | 0490-tools-2.js |
| symDictInto | 33313 | 26 | — | 0490-tools-2.js |
| symExample | 33343 | 7 | — | 0490-tools-2.js |
| symSlider | 33351 | 25 | — | 0490-tools-2.js |
| openSymCard | 33377 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33404 | 33 | — | 0490-tools-2.js |
| openCard | 33438 | 34 | — | 0490-tools-2.js |
| autoArgs | 33473 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33483 | 27 | — | 0490-tools-2.js |
| keyWhere | 33514 | 8 | — | 0490-tools-2.js |
| howShown | 33522 | 1 | — | 0490-tools-2.js |
| howGo | 33523 | 1 | — | 0490-tools-2.js |
| howRow | 33524 | 9 | — | 0490-tools-2.js |
| cardForLine | 33534 | 24 | — | 0490-tools-2.js |
| cardKeys | 33559 | 1 | — | 0490-tools-2.js |
| cardHow | 33564 | 7 | — | 0490-tools-2.js |
| lsE | 33572 | 1 | — | 0490-tools-2.js |
| lsS | 33573 | 1 | — | 0490-tools-2.js |
| lessonFill | 33584 | 10 | — | 0490-tools-2.js |
| prHow | 33595 | 1 | — | 0490-tools-2.js |
| unitSheet | 33598 | 10 | — | 0490-tools-2.js |
| newestLine | 33611 | 1 | — | 0490-tools-2.js |
| openToolId | 33612 | 1 | — | 0490-tools-2.js |
| open3dTry | 33613 | 7 | — | 0490-tools-2.js |
| needLine | 33620 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33621 | 36 | — | 0490-tools-2.js |
| openAppCard | 33657 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33676 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33681 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33689 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33701 | 8 | — | 0500-lists.js |
| openLists | 33709 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33719 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33785 | 2 | — | 0510-result-actions.js |
| copyActs | 33787 | 1 | — | 0510-result-actions.js |
| valueSheet | 33788 | 6 | — | 0510-result-actions.js |
| resultSheet | 33802 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33815 | 7 | — | 0510-result-actions.js |
| keepResult | 33829 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34002 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34207 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34244 | 10 | — | 0520-settings.js |
| fitBar | 34260 | 8 | — | 0520-settings.js |
| fitEntry | 34278 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34294 | 10 | — | 0520-settings.js |
| precisionSheet | 34305 | 14 | — | 0520-settings.js |
| cycle | 34319 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34345 | 5 | — | 0530-about.js |
| shareApp | 34351 | 6 | — | 0530-about.js |
| sendFeedback | 34359 | 9 | — | 0530-about.js |
| openAbout | 34368 | 51 | — | 0530-about.js |
| loadLicenses | 34420 | 10 | — | 0530-about.js |
| openLicenses | 34430 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34460 | 1 | — | 0540-pro.js |
| proPrompt | 34466 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34503 | 5 | — | 0540-pro.js |
| openTerms | 34511 | 1 | — | 0540-pro.js |
| cautionLine | 34517 | 4 | — | 0540-pro.js |
| joinSentences | 34522 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34527 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34539 | 1 | — | 0540-pro.js |
| PRO_LINE | 34541 | 24 | — | 0540-pro.js |
| PRO_INFO | 34566 | 32 | — | 0540-pro.js |
| proFeatures | 34602 | 7 | — | 0540-pro.js |
| proIco | 34632 | 6 | — | 0540-pro.js |
| freeFeatures | 34639 | 6 | — | 0540-pro.js |
| openPro | 34645 | 7 | — | 0540-pro.js |
| proStrip | 34656 | 18 | — | 0540-pro.js |
| fillPro | 34674 | 78 | — | 0540-pro.js |
| buyPro | 34752 | 4 | — | 0540-pro.js |
| restorePro | 34756 | 5 | — | 0540-pro.js |
| proChanged | 34762 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34778 | 30 | — | 0550-export.js |
| plainNumber | 34813 | 4 | — | 0550-export.js |
| clearHistImport | 34825 | 4 | histImport | 0550-export.js |
| importHistory | 34829 | 6 | histImport | 0550-export.js |
| csvContext | 34850 | 6 | — | 0550-export.js |
| readContext | 34856 | 13 | — | 0550-export.js |
| mapSnapshot | 34869 | 1 | — | 0550-export.js |
| fitFormOk | 34874 | 1 | — | 0550-export.js |
| histArith | 34880 | 28 | — | 0550-export.js |
| histValueOk | 34908 | 1 | — | 0550-export.js |
| histDec | 34916 | 1 | — | 0550-export.js |
| histKindCell | 34924 | 1 | — | 0550-export.js |
| histValueCell | 34931 | 1 | — | 0550-export.js |
| histSolFits | 34934 | 9 | — | 0550-export.js |
| histValueFits | 34946 | 21 | — | 0550-export.js |
| histToolFromFile | 34971 | 15 | — | 0550-export.js |
| histKeyExpr | 34987 | 1 | — | 0550-export.js |
| histFromComma | 34989 | 7 | — | 0550-export.js |
| histFromFile | 35000 | 6 | — | 0550-export.js |
| histExprFromFile | 35009 | 4 | — | 0550-export.js |
| histMinute | 35015 | 1 | — | 0550-export.js |
| histFileSame | 35028 | 23 | — | 0550-export.js |
| histAnswerKey | 35054 | 6 | — | 0550-export.js |
| histSameLine | 35063 | 2 | — | 0550-export.js |
| renumberRead | 35069 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35084 | 6 | — | 0550-export.js |
| parseHistoryFile | 35091 | 91 | — | 0550-export.js |
| histCsvKey | 35207 | 1 | — | 0550-export.js |
| readHistoryFile | 35216 | 85 | histPinned | 0550-export.js |
| historyFileText | 35305 | 1 | — | 0550-export.js |
| exportHistory | 35308 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35339 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35344 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35352 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35362 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35368 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35377 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35395 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35425 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35448 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35455 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35490 | 7 | — | 0570-back-pause.js |
| resetKeys | 35501 | 5 | — | 0570-back-pause.js |
| resetSheet | 35506 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35531 | 12 | — | 0570-back-pause.js |
| undoReady | 35545 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35549 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35551 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35554 | 7 | — | 0570-back-pause.js |
| resetAll | 35561 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35591 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35600 | 23 | — | 0570-back-pause.js |
| defsOf | 35623 | 1 | — | 0570-back-pause.js |
| namesGone | 35625 | 10 | — | 0570-back-pause.js |
| putBackLater | 35638 | 7 | — | 0570-back-pause.js |
| lostSheet | 35647 | 10 | — | 0570-back-pause.js |
| resetUndo | 35657 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35718 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35727 | 4 | — | 0570-back-pause.js |
| plainObj | 35731 | 1 | — | 0570-back-pause.js |
| keptInner | 35733 | 1 | — | 0570-back-pause.js |
| nameOk | 35735 | 1 | — | 0570-back-pause.js |
| textOk | 35736 | 1 | — | 0570-back-pause.js |
| defVarOk | 35737 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35738 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35741 | 2 | — | 0570-back-pause.js |
| backupValue | 35744 | 56 | — | 0570-back-pause.js |
| backupCheck | 35803 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35852 | 4 | — | 0570-back-pause.js |
| utf8Size | 35877 | 10 | — | 0570-back-pause.js |
| megabytes | 35887 | 1 | — | 0570-back-pause.js |
| groupedInt | 35888 | 1 | — | 0570-back-pause.js |
| backupOver | 35890 | 35 | — | 0570-back-pause.js |
| backupData | 35926 | 24 | — | 0570-back-pause.js |
| backupExport | 35950 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35987 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36001 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36019 | 13 | — | 0570-back-pause.js |
| backupArrived | 36033 | 7 | — | 0570-back-pause.js |
| backupSheet | 36041 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36071 | 1 | — | 0570-back-pause.js |
| defineEach | 36073 | 12 | — | 0570-back-pause.js |
| backupApply | 36085 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36134 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36135 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36168 | 3 | — | 0580-boot.js |
| activeSkin | 36171 | 1 | — | 0580-boot.js |
| skinFace | 36173 | 6 | — | 0580-boot.js |
| openSettingAt | 36180 | 8 | — | 0580-boot.js |
| openThemes | 36189 | 5 | — | 0580-boot.js |
| closeSkinTip | 36199 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36200 | 21 | skinTip | 0580-boot.js |
| tellBars | 36224 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36234 | 7 | — | 0580-boot.js |
| addKeyHint | 36242 | 4 | — | 0580-boot.js |
| syncKeyHints | 36246 | 6 | — | 0580-boot.js |
| fitKeyHints | 36254 | 13 | — | 0580-boot.js |
| applyTheme | 36268 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36299 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36323 | 20 | — | 0580-boot.js |
| chooseLanguage | 36346 | 5 | — | 0580-boot.js |
| langAutoLabel | 36352 | 5 | — | 0580-boot.js |
| langAutoNote | 36357 | 1 | — | 0580-boot.js |
| setLanguage | 36358 | 25 | — | 0580-boot.js |
| boot | 36407 | 28 | — | 0580-boot.js |
| startupMark | 36440 | 8 | — | 0580-boot.js |
| startEngine | 36448 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
