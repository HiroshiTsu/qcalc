# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,580、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22766 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30573 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29602 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24151 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22510 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5169 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27460 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25579 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34075 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16320 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13430 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24796 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21596 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32324 | 193 | tools | 0480-tools-1.js |
| openWhole | 8895 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18914 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20589 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31311 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19680 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16543 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21388 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29202 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11214 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25888 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32082 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17108 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16065 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15819 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14111 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21062 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11376 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1603 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2594 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27694 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1477 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10647 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1610 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2100 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2335 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26061 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8031 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2559 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26189 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29475 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1607 | 46 | 2 | keepLine, releaseKept |
| histSel | 1585 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1612 | 7 | 2 | liveCell, liveCellOff |
| page | 1894 | 7 | 2 | setPage, settingsChanged |
| sugData | 12287 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36208 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1585 | 4 | 2 | closeNews, showNews |
| memory | 1587 | 4 | 2 | memAdd, memOp |
| fromBand | 1613 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5146 | 3 | 2 | commit, commitWork |
| stopping | 5146 | 3 | 2 | commit, commitWork |
| skinTip | 36273 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1585 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1612 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1683 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1611 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5146 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11747 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12287 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34895 | 1 | 2 | clearHistImport, importHistory |
| S | 728 | 79 | 1 | openSettings |
| NF | 799 | 45 | 1 | applyNumFmt |
| commaMode | 799 | 35 | 1 | applyNumFmt |
| engineReady | 3153 | 11 | 1 | startEngine |
| ansNos | 1494 | 8 | 1 | setAnsNos |
| PRO | 1044 | 6 | 1 | proChanged |
| keysFolded | 2144 | 6 | 1 | foldKeys |
| dualKeys | 2100 | 5 | 1 | applyDualKeys |
| histTouching | 1626 | 4 | 1 | histTouchEnd |
| rpnKeys | 2053 | 4 | 1 | buildKeypad |
| digitsSeen | 26904 | 4 | 1 | digitsMark |
| histReveal | 1616 | 3 | 1 | revealHistLine |
| pinch | 1743 | 3 | 1 | bindPinch |
| engineName | 34408 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1611 | 2 | 1 | showPreview |
| progEl | 2272 | 2 | 1 | progBand |
| previewTimer | 3153 | 2 | 1 | exprChanged |
| busyTimer | 5146 | 2 | 1 | commitWork |
| flashTimer | 5440 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 679 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 524 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 657 | 1 | — | 0040-settings.js |
| clampText | 658 | 1 | — | 0040-settings.js |
| textFactor | 659 | 1 | — | 0040-settings.js |
| textScale | 660 | 1 | — | 0040-settings.js |
| histScale | 661 | 1 | — | 0040-settings.js |
| wrapMode | 669 | 1 | — | 0040-settings.js |
| wrapChars | 670 | 1 | — | 0040-settings.js |
| applyWrap | 671 | 5 | — | 0040-settings.js |
| applyTextSize | 680 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 696 | 5 | refitT | 0040-settings.js |
| setTextFactor | 703 | 8 | — | 0040-settings.js |
| saveSettings | 761 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 781 | 4 | — | 0050-number-format.js |
| localeFormat | 788 | 11 | — | 0050-number-format.js |
| groupLike | 806 | 14 | — | 0050-number-format.js |
| applyNumFmt | 821 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 851 | 13 | — | 0050-number-format.js |
| isDigit | 864 | 1 | — | 0050-number-format.js |
| ungroupDots | 870 | 4 | — | 0050-number-format.js |
| toInternal | 874 | 10 | — | 0050-number-format.js |
| toDisplay | 885 | 8 | — | 0050-number-format.js |
| mathSource | 909 | 13 | — | 0050-number-format.js |
| commaMath | 923 | 17 | — | 0050-number-format.js |
| decSign | 941 | 1 | — | 0050-number-format.js |
| digitSpaces | 953 | 22 | — | 0050-number-format.js |
| groupedRun | 978 | 11 | — | 0050-number-format.js |
| inverseProblem | 992 | 7 | — | 0050-number-format.js |
| formatProblem | 1000 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1045 | 8 | — | 0060-pro.js |
| proOffered | 1053 | 1 | — | 0060-pro.js |
| hasPro | 1054 | 1 | — | 0060-pro.js |
| proGate | 1125 | 6 | — | 0060-pro.js |
| maxPrecision | 1131 | 1 | — | 0060-pro.js |
| try3dLeft | 1141 | 4 | — | 0060-pro.js |
| can3d | 1145 | 1 | — | 0060-pro.js |
| may3d | 1147 | 1 | — | 0060-pro.js |
| open3dOk | 1149 | 6 | — | 0060-pro.js |
| startTry3d | 1155 | 6 | — | 0060-pro.js |
| endTry3d | 1162 | 7 | — | 0060-pro.js |
| showTry3d | 1169 | 1 | — | 0060-pro.js |
| trycadLeft | 1174 | 1 | — | 0060-pro.js |
| trycadMark | 1178 | 1 | — | 0060-pro.js |
| trycadWasOn | 1179 | 1 | — | 0060-pro.js |
| cadOk | 1180 | 12 | — | 0060-pro.js |
| endTrycad | 1192 | 6 | — | 0060-pro.js |
| left3d | 1200 | 6 | — | 0060-pro.js |
| reviewApi | 1230 | 4 | — | 0060-pro.js |
| reviewRec | 1234 | 1 | — | 0060-pro.js |
| installTime | 1242 | 6 | — | 0060-pro.js |
| reviewWhy | 1249 | 22 | — | 0060-pro.js |
| reviewMoment | 1272 | 6 | — | 0060-pro.js |
| askReview | 1278 | 6 | — | 0060-pro.js |
| reviewNote | 1284 | 1 | — | 0060-pro.js |
| noteUse | 1290 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1295 | 9 | — | 0060-pro.js |
| reviewDone | 1305 | 7 | — | 0060-pro.js |
| decimalsOnly | 1319 | 1 | — | 0060-pro.js |
| optsFor | 1320 | 4 | — | 0060-pro.js |
| addNotes | 1327 | 4 | — | 0060-pro.js |
| exactBeside | 1334 | 4 | — | 0060-pro.js |
| plainerForms | 1338 | 16 | — | 0060-pro.js |
| engineOpts | 1354 | 7 | — | 0060-pro.js |
| timeLimit | 1384 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1402 | 14 | — | 0070-history.js |
| histLineCheck | 1442 | 16 | — | 0070-history.js |
| validAnsNo | 1458 | 1 | — | 0070-history.js |
| histNoOf | 1476 | 1 | — | 0070-history.js |
| numberLines | 1479 | 6 | histNo | 0070-history.js |
| ansSkip | 1493 | 1 | — | 0070-history.js |
| setAnsNos | 1502 | 4 | ansNos | 0070-history.js |
| ansOf | 1508 | 13 | — | 0070-history.js |
| ansFollowHistory | 1523 | 12 | — | 0070-history.js |
| ansNowIndex | 1536 | 6 | — | 0070-history.js |
| toAsk | 1557 | 1 | — | 0070-history.js |
| askUses | 1558 | 16 | — | 0070-history.js |
| saveHistoryNow | 1575 | 1 | — | 0070-history.js |
| trimHistory | 1578 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1637 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1643 | 1 | — | 0080-elements-1.js |
| histUser | 1644 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1645 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1671 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1686 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1697 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1719 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1725 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1744 | 1 | — | 0080-elements-1.js |
| pinchApply | 1747 | 9 | — | 0080-elements-1.js |
| freezeLong | 1760 | 9 | — | 0080-elements-1.js |
| thawLong | 1769 | 1 | — | 0080-elements-1.js |
| bindPinch | 1770 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1880 | 1 | — | 0080-elements-1.js |
| makeKey | 1919 | 44 | — | 0080-elements-1.js |
| bindPress | 1966 | 26 | — | 0080-elements-1.js |
| openVarPop | 1995 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2009 | 1 | — | 0080-elements-1.js |
| symPage | 2013 | 23 | — | 0080-elements-1.js |
| symFields | 2037 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2054 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2102 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2125 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2126 | 12 | — | 0080-elements-1.js |
| foldKeys | 2145 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2161 | 35 | — | 0080-elements-1.js |
| setPage | 2196 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2209 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2222 | 9 | — | 0080-elements-1.js |
| progOn | 2242 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2243 | 4 | — | 0080-elements-1.js |
| progType | 2248 | 7 | — | 0080-elements-1.js |
| progInt | 2256 | 5 | — | 0080-elements-1.js |
| progParts | 2261 | 11 | — | 0080-elements-1.js |
| progBand | 2273 | 10 | progEl | 0080-elements-1.js |
| progSave | 2283 | 1 | — | 0080-elements-1.js |
| rpnClean | 2299 | 9 | — | 0080-elements-1.js |
| rpnItem | 2309 | 8 | — | 0080-elements-1.js |
| rpnLine | 2318 | 1 | — | 0080-elements-1.js |
| rpnFill | 2320 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2327 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2334 | 1 | — | 0080-elements-1.js |
| rpnSave | 2336 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2337 | 1 | — | 0080-elements-1.js |
| rpnKey | 2341 | 7 | — | 0080-elements-1.js |
| rpnArg | 2351 | 14 | — | 0080-elements-1.js |
| rpnWork | 2368 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2378 | 1 | — | 0080-elements-1.js |
| rpnTake | 2379 | 15 | — | 0080-elements-1.js |
| rpnOp | 2394 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2419 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2430 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2441 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2447 | 7 | — | 0080-elements-1.js |
| rpnShown | 2458 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2471 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2502 | 6 | — | 0080-elements-1.js |
| progRefresh | 2509 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2514 | 37 | — | 0080-elements-1.js |
| offerUndo | 2560 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2565 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2583 | 8 | — | 0080-elements-1.js |
| tgt | 2595 | 1 | — | 0080-elements-1.js |
| targetChanged | 2596 | 1 | — | 0080-elements-1.js |
| boxSelected | 2598 | 1 | — | 0080-elements-1.js |
| insert | 2599 | 32 | — | 0080-elements-1.js |
| naturalKey | 2636 | 17 | — | 0080-elements-1.js |
| naturalMove | 2655 | 11 | — | 0080-elements-1.js |
| mlOn | 2673 | 1 | — | 0080-elements-1.js |
| mlSetup | 2684 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2713 | 1 | — | 0080-elements-1.js |
| mlFromField | 2716 | 12 | — | 0080-elements-1.js |
| mlChanged | 2729 | 12 | — | 0080-elements-1.js |
| mlWords | 2742 | 5 | — | 0080-elements-1.js |
| mlTeX | 2752 | 15 | — | 0080-elements-1.js |
| mlInsert | 2768 | 11 | — | 0080-elements-1.js |
| mlAction | 2780 | 9 | — | 0080-elements-1.js |
| action | 2789 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2879 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2997 | 14 | — | 0080-elements-1.js |
| autosize | 3011 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3033 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3040 | 15 | — | 0080-elements-1.js |
| revealX | 3055 | 15 | — | 0080-elements-1.js |
| focusExpr | 3070 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3088 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3120 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3136 | 7 | — | 0090-elements-2.js |
| normalizeField | 3143 | 7 | — | 0090-elements-2.js |
| noteField | 3160 | 9 | — | 0090-elements-2.js |
| stepField | 3169 | 13 | — | 0090-elements-2.js |
| syncTyping | 3184 | 1 | — | 0090-elements-2.js |
| exprChanged | 3185 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3206 | 1 | — | 0090-elements-2.js |
| updateMathView | 3210 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3240 | 8 | — | 0090-elements-2.js |
| mathMarks | 3251 | 9 | — | 0090-elements-2.js |
| naturalSource | 3263 | 8 | — | 0090-elements-2.js |
| revealAt | 3271 | 10 | — | 0090-elements-2.js |
| revealIn | 3282 | 5 | — | 0090-elements-2.js |
| inputNotes | 3322 | 92 | — | 0090-elements-2.js |
| withNotes | 3415 | 10 | — | 0090-elements-2.js |
| previewFor | 3427 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3454 | 9 | — | 0090-elements-2.js |
| previewRefs | 3466 | 9 | — | 0090-elements-2.js |
| runPreview | 3475 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3511 | 16 | — | 0090-elements-2.js |
| shownText | 3528 | 6 | — | 0090-elements-2.js |
| displayResult | 3534 | 6 | — | 0090-elements-2.js |
| copyResultText | 3542 | 5 | — | 0090-elements-2.js |
| latexOf | 3550 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3584 | 20 | — | 0090-elements-2.js |
| ungroupText | 3606 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3612 | 4 | — | 0090-elements-2.js |
| resultText | 3616 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3627 | 40 | — | 0090-elements-2.js |
| supText | 3680 | 1 | — | 0090-elements-2.js |
| topApprox | 3682 | 13 | — | 0090-elements-2.js |
| resultLines | 3696 | 7 | — | 0090-elements-2.js |
| hasUnits | 3704 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3710 | 7 | — | 0090-elements-2.js |
| numberNodes | 3720 | 41 | — | 0090-elements-2.js |
| plainInto | 3762 | 14 | — | 0090-elements-2.js |
| groupText | 3782 | 14 | — | 0090-elements-2.js |
| mathWords | 3800 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3864 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3895 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3932 | 7 | — | 0090-elements-2.js |
| showResult | 3939 | 20 | — | 0090-elements-2.js |
| showReply | 3959 | 1 | — | 0090-elements-2.js |
| fitLines | 3962 | 27 | — | 0090-elements-2.js |
| isMathWord | 3992 | 1 | — | 0090-elements-2.js |
| mathResult | 3995 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4136 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4137 | 6 | — | 0090-elements-2.js |
| endsOpen | 4144 | 1 | — | 0090-elements-2.js |
| localMessage | 4145 | 13 | — | 0090-elements-2.js |
| sayable | 4166 | 1 | — | 0090-elements-2.js |
| POLE | 4167 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4168 | 1 | — | 0090-elements-2.js |
| typedCall | 4170 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4181 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4194 | 1 | — | 0100-giac-1.js |
| casKind | 4195 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4214 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4226 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4236 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4246 | 10 | — | 0100-giac-1.js |
| casHint | 4257 | 13 | — | 0100-giac-1.js |
| casLoad | 4273 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4277 | 9 | — | 0100-giac-1.js |
| casFailText | 4288 | 1 | — | 0100-giac-1.js |
| casPlain | 4295 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4296 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4301 | 6 | — | 0100-giac-1.js |
| casSame | 4309 | 5 | — | 0100-giac-1.js |
| casNum | 4330 | 6 | — | 0100-giac-1.js |
| casClose | 4338 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4343 | 1 | — | 0100-giac-1.js |
| listOf | 4344 | 1 | — | 0100-giac-1.js |
| casCheck | 4345 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4453 | 5 | — | 0100-giac-1.js |
| casDefinite | 4463 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4515 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4547 | 23 | — | 0100-giac-1.js |
| topSplit | 4571 | 9 | — | 0100-giac-1.js |
| casAngled | 4586 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4592 | 12 | — | 0100-giac-1.js |
| casTry | 4604 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4739 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4758 | 65 | — | 0100-giac-1.js |
| topArgs | 4824 | 10 | — | 0100-giac-1.js |
| engineForm | 4838 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4839 | 75 | — | 0100-giac-1.js |
| exactAgain | 4925 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4936 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4973 | 15 | — | 0100-giac-1.js |
| quantityName | 4988 | 1 | — | 0100-giac-1.js |
| dimText | 4990 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5002 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5007 | 25 | — | 0100-giac-1.js |
| showPreview | 5040 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5052 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5053 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5054 | 36 | — | 0100-giac-1.js |
| inchHint | 5093 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5104 | 1 | — | 0100-giac-1.js |
| symbolNote | 5107 | 20 | — | 0100-giac-1.js |
| inchNote | 5127 | 11 | — | 0100-giac-1.js |
| cutMessage | 5139 | 6 | — | 0100-giac-1.js |
| commit | 5157 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5169 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5434 | 1 | — | 0100-giac-1.js |
| keptStale | 5435 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5437 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5441 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5448 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5492 | 19 | — | 0100-giac-1.js |
| releaseKept | 5513 | 31 | kept | 0100-giac-1.js |
| keptCut | 5550 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5598 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5622 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5632 | 16 | — | 0100-giac-1.js |
| definitionMade | 5648 | 27 | — | 0100-giac-1.js |
| setInput | 5675 | 8 | — | 0100-giac-1.js |
| hasAns | 5689 | 1 | — | 0110-giac-2.js |
| ansResolved | 5690 | 13 | — | 0110-giac-2.js |
| ansAgain | 5708 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5732 | 7 | — | 0110-giac-2.js |
| announce | 5763 | 7 | — | 0110-giac-2.js |
| formBoxes | 5796 | 1 | — | 0110-giac-2.js |
| cfRow | 5798 | 1 | — | 0110-giac-2.js |
| cfCol | 5799 | 1 | — | 0110-giac-2.js |
| cfOp | 5800 | 1 | — | 0110-giac-2.js |
| cfBig | 5801 | 1 | — | 0110-giac-2.js |
| cfT | 5802 | 1 | — | 0110-giac-2.js |
| cfLbl | 5803 | 1 | — | 0110-giac-2.js |
| textWidth | 5903 | 1 | — | 0110-giac-2.js |
| cfTeX | 5905 | 1 | — | 0110-giac-2.js |
| renderTeX | 5906 | 4 | — | 0110-giac-2.js |
| scanBox | 5914 | 11 | — | 0110-giac-2.js |
| boxText | 5926 | 5 | — | 0110-giac-2.js |
| isName | 5931 | 1 | — | 0110-giac-2.js |
| asUnknown | 5934 | 5 | — | 0110-giac-2.js |
| formUnknown | 5942 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5944 | 9 | — | 0110-giac-2.js |
| formVar | 5954 | 5 | — | 0110-giac-2.js |
| formValue | 5959 | 10 | — | 0110-giac-2.js |
| eqNames | 5970 | 4 | — | 0110-giac-2.js |
| countEq | 5974 | 1 | — | 0110-giac-2.js |
| formProblems | 5976 | 36 | — | 0110-giac-2.js |
| formMissing | 6013 | 9 | — | 0110-giac-2.js |
| openForm | 6023 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6146 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6208 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6232 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6282 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6286 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6321 | 7 | — | 0110-giac-2.js |
| showCellPos | 6328 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6333 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6361 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6371 | 1 | — | 0110-giac-2.js |
| buildEquations | 6372 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6406 | 2 | — | 0110-giac-2.js |
| removeEquation | 6408 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6419 | 6 | — | 0110-giac-2.js |
| eqSide | 6426 | 5 | — | 0110-giac-2.js |
| solveExpr | 6431 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6445 | 4 | — | 0110-giac-2.js |
| closeForm | 6449 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6461 | 4 | — | 0110-giac-2.js |
| focusBox | 6468 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6477 | 11 | — | 0110-giac-2.js |
| formEnter | 6491 | 17 | — | 0110-giac-2.js |
| formChanged | 6508 | 67 | — | 0110-giac-2.js |
| revealResult | 6579 | 14 | — | 0110-giac-2.js |
| formInsert | 6594 | 17 | — | 0110-giac-2.js |
| formCalculate | 6611 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6644 | 8 | — | 0110-giac-2.js |
| formRestore | 6652 | 8 | — | 0110-giac-2.js |
| formRemember | 6661 | 19 | — | 0110-giac-2.js |
| keepDraft | 6683 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6688 | 5 | — | 0110-giac-2.js |
| formStep | 6694 | 14 | — | 0110-giac-2.js |
| formClear | 6708 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6719 | 23 | — | 0110-giac-2.js |
| matrixCells | 6743 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6753 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6766 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6783 | 11 | — | 0110-giac-2.js |
| pasteValue | 6796 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6804 | 10 | — | 0110-giac-2.js |
| pastedValues | 6815 | 12 | — | 0110-giac-2.js |
| pasteText | 6829 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6835 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6902 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6911 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6940 | 27 | — | 0110-giac-2.js |
| parseBlock | 6967 | 17 | — | 0110-giac-2.js |
| formPaste | 6984 | 42 | — | 0110-giac-2.js |
| splitTop | 7028 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7039 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7082 | 8 | — | 0110-giac-2.js |
| hasX | 7096 | 1 | — | 0110-giac-2.js |
| hasVar | 7097 | 1 | — | 0110-giac-2.js |
| r6 | 7098 | 1 | — | 0110-giac-2.js |
| eqVars | 7099 | 4 | — | 0110-giac-2.js |
| formGraphable | 7103 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7123 | 11 | — | 0110-giac-2.js |
| around | 7134 | 1 | — | 0110-giac-2.js |
| pairText | 7135 | 1 | — | 0110-giac-2.js |
| formGraph | 7136 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7220 | 11 | — | 0120-giac-3.js |
| plotSystem | 7232 | 15 | — | 0120-giac-3.js |
| matrixRows | 7258 | 15 | — | 0120-giac-3.js |
| graphRoute | 7273 | 32 | — | 0120-giac-3.js |
| graphOf | 7305 | 23 | — | 0120-giac-3.js |
| graphLabel | 7329 | 2 | — | 0120-giac-3.js |
| plottable | 7336 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7345 | 1 | — | 0120-giac-3.js |
| beforeClose | 7347 | 4 | — | 0120-giac-3.js |
| selectBox | 7353 | 17 | — | 0120-giac-3.js |
| firstPart | 7372 | 5 | — | 0120-giac-3.js |
| referenceParts | 7390 | 1 | — | 0120-giac-3.js |
| referenceText | 7391 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7392 | 1 | — | 0120-giac-3.js |
| lineRefs | 7394 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7395 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7417 | 16 | — | 0120-giac-3.js |
| rowValue | 7463 | 7 | — | 0120-giac-3.js |
| insertText | 7473 | 7 | — | 0120-giac-3.js |
| wrapValue | 7480 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7494 | 7 | — | 0120-giac-3.js |
| roundHowText | 7502 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7508 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7533 | 4 | — | 0120-giac-3.js |
| halfUlp | 7538 | 5 | — | 0120-giac-3.js |
| keptValue | 7550 | 7 | — | 0120-giac-3.js |
| applyUnc | 7559 | 10 | — | 0120-giac-3.js |
| settlePM | 7573 | 1 | — | 0120-giac-3.js |
| settleUnc | 7578 | 21 | — | 0120-giac-3.js |
| pmRight | 7617 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7618 | 1 | — | 0120-giac-3.js |
| lossKind | 7619 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7634 | 1 | — | 0120-giac-3.js |
| lossFound | 7637 | 17 | — | 0120-giac-3.js |
| settleLoss | 7656 | 31 | — | 0120-giac-3.js |
| lossPreview | 7689 | 6 | — | 0120-giac-3.js |
| decParts | 7697 | 6 | — | 0120-giac-3.js |
| sigDigits | 7704 | 1 | — | 0120-giac-3.js |
| roundSig | 7706 | 12 | — | 0120-giac-3.js |
| decAgree | 7719 | 7 | — | 0120-giac-3.js |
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
| bigDecimal | 7788 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7792 | 5 | — | 0120-giac-3.js |
| refApprox | 7798 | 12 | — | 0120-giac-3.js |
| refineRefs | 7814 | 31 | — | 0120-giac-3.js |
| askExact | 7851 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7858 | 10 | — | 0120-giac-3.js |
| knowSure | 7870 | 17 | — | 0120-giac-3.js |
| sureRefs | 7888 | 1 | — | 0120-giac-3.js |
| lineAgain | 7894 | 1 | — | 0120-giac-3.js |
| bigExact | 7895 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7937 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7949 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7955 | 4 | — | 0120-giac-3.js |
| insertResult | 7960 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7998 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8007 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8009 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8015 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8016 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8024 | 1 | — | 0120-giac-3.js |
| renderHistory | 8032 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8071 | 4 | — | 0120-giac-3.js |
| drawOlder | 8075 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8090 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8094 | 12 | — | 0120-giac-3.js |
| historyItem | 8107 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8170 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8196 | 16 | — | 0120-giac-3.js |
| oneItems | 8218 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8219 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8220 | 11 | — | 0120-giac-3.js |
| oneLines | 8231 | 14 | — | 0120-giac-3.js |
| edgeFade | 8247 | 6 | — | 0120-giac-3.js |
| fadeSel | 8257 | 1 | — | 0120-giac-3.js |
| fadesIn | 8258 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8271 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8280 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8306 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8357 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8358 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8366 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8400 | 92 | — | 0120-giac-3.js |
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
| keepWithOpts | 8631 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8644 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8647 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8667 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8673 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8674 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8681 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8710 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8711 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8715 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8735 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8848 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8895 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9084 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9149 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9181 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9202 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10314 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10326 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10349 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10352 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10356 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10373 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10377 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10378 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10390 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10401 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10463 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10502 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10631 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10673 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10680 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10681 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10694 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10695 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10696 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10702 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10728 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10736 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10802 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10844 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10853 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10862 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10871 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10881 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10895 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10911 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10916 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10928 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10929 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10931 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10933 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10936 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10943 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10955 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10956 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10958 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10967 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10970 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10981 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10982 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10999 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11015 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11030 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11044 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11045 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11047 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11094 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11112 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11120 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11141 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11142 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11153 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11166 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11200 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11214 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11368 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11377 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11395 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11404 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11425 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11431 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11452 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11458 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11468 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11483 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11515 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11520 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11559 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11588 | 17 | — | 0150-a-line-of-the.js |
| panel | 11607 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11652 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11719 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11727 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11748 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11753 | 14 | — | 0160-examples.js |
| runStarter | 11767 | 6 | nextOpts | 0160-examples.js |
| useExample | 11917 | 5 | — | 0160-examples.js |
| openExamples | 11922 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11956 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11991 | 7 | — | 0170-catalogs.js |
| catName | 12035 | 1 | — | 0170-catalogs.js |
| openCatalog | 12154 | 73 | — | 0170-catalogs.js |
| catalogRow | 12227 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12260 | 11 | — | 0170-catalogs.js |
| useItem | 12271 | 5 | — | 0170-catalogs.js |
| unitText | 12313 | 5 | — | 0170-catalogs.js |
| loadSugData | 12318 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12325 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12353 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12369 | 15 | — | 0170-catalogs.js |
| unitsIn | 12386 | 14 | — | 0170-catalogs.js |
| unitNote | 12400 | 1 | — | 0170-catalogs.js |
| conversionChips | 12402 | 13 | — | 0170-catalogs.js |
| nameChips | 12417 | 40 | — | 0170-catalogs.js |
| unitCategory | 12458 | 4 | — | 0170-catalogs.js |
| showSuggest | 12462 | 11 | — | 0170-catalogs.js |
| applySuggest | 12474 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12495 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12537 | 62 | — | 0170-catalogs.js |
| argContext | 12604 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12622 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12658 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12686 | 1 | — | 0180-plot.js |
| topParts | 12688 | 12 | — | 0180-plot.js |
| topEquals | 12701 | 9 | — | 0180-plot.js |
| lineItems | 12713 | 28 | — | 0180-plot.js |
| equal2dKey | 12745 | 1 | — | 0180-plot.js |
| equal2dFor | 12746 | 9 | — | 0180-plot.js |
| plotItems | 12755 | 7 | — | 0180-plot.js |
| itemDefines | 12765 | 1 | — | 0180-plot.js |
| boxKind | 12779 | 1 | — | 0180-plot.js |
| tRange | 12781 | 1 | — | 0180-plot.js |
| sampleCurve | 12783 | 27 | — | 0180-plot.js |
| marchCells | 12812 | 48 | — | 0180-plot.js |
| gridAxis | 12860 | 1 | — | 0180-plot.js |
| computeImplicit | 12862 | 50 | — | 0180-plot.js |
| implicitWindow | 12913 | 8 | — | 0180-plot.js |
| shownExpr | 12924 | 1 | — | 0180-plot.js |
| setItems | 12925 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12966 | 1 | — | 0190-sliders.js |
| sliderLetters | 12968 | 13 | — | 0190-sliders.js |
| withSliders | 12982 | 4 | — | 0190-sliders.js |
| sliderOf | 12989 | 9 | — | 0190-sliders.js |
| sliderSet | 12998 | 5 | — | 0190-sliders.js |
| sliderValues | 13003 | 5 | — | 0190-sliders.js |
| sliderShown | 13008 | 1 | — | 0190-sliders.js |
| sliderBox | 13011 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13137 | 22 | — | 0190-sliders.js |
| sliderGif | 13161 | 39 | — | 0190-sliders.js |
| frameWithBand | 13201 | 12 | — | 0190-sliders.js |
| closedCurve | 13215 | 6 | — | 0190-sliders.js |
| selfCrossings | 13227 | 35 | — | 0190-sliders.js |
| crossesItself | 13262 | 38 | — | 0190-sliders.js |
| overlapShare | 13303 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13339 | 1 | — | 0190-sliders.js |
| curveValue | 13340 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13356 | 23 | — | 0190-sliders.js |
| computeCurves | 13379 | 12 | — | 0190-sliders.js |
| curvesBox | 13392 | 8 | — | 0190-sliders.js |
| drawCurves | 13400 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13420 | 10 | — | 0190-sliders.js |
| openPlot | 13430 | 200 | — | 0190-sliders.js |
| openPlotWith | 13638 | 30 | — | 0190-sliders.js |
| askEngine | 13674 | 4 | — | 0190-sliders.js |
| numValue | 13682 | 4 | — | 0190-sliders.js |
| exactText | 13687 | 4 | — | 0190-sliders.js |
| applyPending | 13692 | 45 | — | 0190-sliders.js |
| compute | 13737 | 93 | — | 0190-sliders.js |
| autoView | 13830 | 50 | — | 0190-sliders.js |
| ctlRoom | 13881 | 4 | — | 0190-sliders.js |
| withoutRoom | 13886 | 5 | — | 0190-sliders.js |
| gifRoom | 13892 | 5 | — | 0190-sliders.js |
| niceStep | 13897 | 6 | — | 0190-sliders.js |
| engineNum | 13904 | 3 | — | 0190-sliders.js |
| fmt | 13908 | 7 | — | 0190-sliders.js |
| gridValues | 13917 | 8 | — | 0190-sliders.js |
| viewOk | 13926 | 4 | — | 0190-sliders.js |
| draw | 13930 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14041 | 27 | — | 0190-sliders.js |
| shortValue | 14070 | 10 | — | 0190-sliders.js |
| zoom | 14080 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14111 | 134 | — | 0190-sliders.js |
| showPoint | 14245 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14271 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14320 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14321 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14326 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14342 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14346 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14347 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14362 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14391 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14401 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14422 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14474 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14481 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14490 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14501 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14512 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14523 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14548 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14563 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14584 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14598 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14617 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14637 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14650 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14679 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14684 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14707 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14726 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14749 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14755 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14763 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14782 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14813 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14825 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14838 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14840 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14845 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14851 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14852 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14854 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14862 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14880 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14907 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14975 | 56 | — | 0230-area.js |
| syncAreaBox | 15032 | 8 | — | 0230-area.js |
| setAreaOpen | 15042 | 11 | — | 0230-area.js |
| revToggled | 15055 | 11 | — | 0230-area.js |
| revFailed | 15074 | 6 | — | 0230-area.js |
| revLit | 15080 | 1 | — | 0230-area.js |
| revTo3d | 15081 | 25 | — | 0230-area.js |
| revHint | 15108 | 13 | — | 0230-area.js |
| revReady | 15123 | 7 | — | 0230-area.js |
| buildShapes | 15134 | 27 | — | 0230-area.js |
| buildShapes2d | 15161 | 1 | — | 0230-area.js |
| drawShape2d | 15164 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15175 | 19 | — | 0230-area.js |
| areaG | 15194 | 1 | — | 0230-area.js |
| areaTyped | 15198 | 1 | — | 0230-area.js |
| areaPairChanged | 15199 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15269 | 16 | — | 0230-area.js |
| findCrossings | 15289 | 34 | — | 0230-area.js |
| crossingsOver | 15326 | 12 | — | 0230-area.js |
| niceNumber | 15340 | 14 | — | 0230-area.js |
| short | 15354 | 1 | — | 0230-area.js |
| numberPart | 15356 | 4 | — | 0230-area.js |
| splitRoots | 15361 | 8 | — | 0230-area.js |
| computeArea | 15372 | 10 | — | 0230-area.js |
| areaKey | 15383 | 4 | — | 0230-area.js |
| showAreaMode | 15387 | 7 | — | 0230-area.js |
| setAreaMode | 15394 | 11 | — | 0230-area.js |
| revealArea | 15406 | 9 | — | 0230-area.js |
| computeAreaOnly | 15416 | 75 | — | 0230-area.js |
| seriesY | 15493 | 11 | — | 0230-area.js |
| drawArea | 15504 | 88 | — | 0230-area.js |
| fmtK | 15593 | 5 | — | 0230-area.js |
| revState | 15599 | 4 | — | 0230-area.js |
| revUndoable | 15603 | 12 | — | 0230-area.js |
| revRestore | 15615 | 7 | — | 0230-area.js |
| revOpen | 15623 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15642 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15650 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15662 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15665 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15679 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15713 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15720 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15728 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15748 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15758 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15762 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15817 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15819 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15957 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15984 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16065 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16209 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16241 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16254 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16270 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16271 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16273 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16285 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16298 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16305 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16309 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16320 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16526 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16543 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16709 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16727 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16730 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16754 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16774 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16781 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16806 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16819 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16885 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16999 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17034 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17047 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17077 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17099 | 1 | — | 0260-volume.js |
| shapeTo3d | 17101 | 7 | — | 0260-volume.js |
| buildVolume3d | 17108 | 143 | — | 0260-volume.js |
| volumeAuto | 17253 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17265 | 6 | — | 0260-volume.js |
| drawSphere | 17273 | 25 | — | 0260-volume.js |
| clearVolume | 17299 | 8 | — | 0260-volume.js |
| setVolumeShade | 17309 | 15 | — | 0260-volume.js |
| solidNow | 17332 | 7 | — | 0260-volume.js |
| showSolidValues | 17339 | 17 | — | 0260-volume.js |
| solidRefresh | 17357 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17362 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17369 | 30 | — | 0260-volume.js |
| volumeSetup | 17400 | 10 | — | 0260-volume.js |
| realRegion | 17420 | 10 | — | 0260-volume.js |
| findRealRegion | 17430 | 58 | — | 0260-volume.js |
| signChanges | 17489 | 9 | — | 0260-volume.js |
| polar | 17498 | 1 | — | 0260-volume.js |
| regionExpr | 17501 | 6 | — | 0260-volume.js |
| regionNumeric | 17509 | 10 | — | 0260-volume.js |
| regionDigits | 17520 | 1 | — | 0260-volume.js |
| regionExact | 17526 | 1 | — | 0260-volume.js |
| regionIntegral | 17529 | 9 | — | 0260-volume.js |
| aboutValue | 17539 | 1 | — | 0260-volume.js |
| computeVolume | 17542 | 32 | — | 0260-volume.js |
| encOffer | 17577 | 9 | — | 0260-volume.js |
| computeSurface | 17588 | 64 | — | 0260-volume.js |
| encD | 17675 | 1 | — | 0260-volume.js |
| encGrid | 17677 | 5 | — | 0260-volume.js |
| encParts | 17683 | 22 | — | 0260-volume.js |
| encEdge | 17707 | 14 | — | 0260-volume.js |
| nearSimples | 17722 | 12 | — | 0260-volume.js |
| nearSimple | 17734 | 1 | — | 0260-volume.js |
| shiftSq | 17736 | 1 | — | 0260-volume.js |
| encValues | 17738 | 1 | — | 0260-volume.js |
| encRound | 17740 | 39 | — | 0260-volume.js |
| encRect | 17781 | 33 | — | 0260-volume.js |
| encSum | 17816 | 28 | — | 0260-volume.js |
| encNumeric | 17846 | 6 | — | 0260-volume.js |
| encText | 17853 | 12 | — | 0260-volume.js |
| encExpr | 17867 | 13 | — | 0260-volume.js |
| encIntegral | 17882 | 20 | — | 0260-volume.js |
| encRegion | 17905 | 34 | — | 0260-volume.js |
| computeEnclosed | 17940 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18030 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18031 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18044 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18056 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18077 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18079 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18178 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18250 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18267 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18267 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18269 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18276 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18291 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18299 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18305 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18339 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18349 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18361 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18445 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18451 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18460 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18533 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18535 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18544 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18569 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18600 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18666 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18686 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18699 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18710 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18711 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18717 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18767 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18768 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18774 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18798 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18807 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18838 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18845 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18848 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18855 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18873 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18877 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18901 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18908 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18913 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18914 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19098 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19111 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19161 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19169 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19185 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19219 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19237 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19238 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19245 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19251 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19263 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19268 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19283 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19302 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19323 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19373 | 10 | — | 0290-3d-plot-1.js |
| labText | 19384 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19387 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19388 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19399 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19414 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19419 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19438 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19453 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19482 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19484 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19486 | 1 | — | 0290-3d-plot-1.js |
| digits | 19488 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19498 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19502 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19509 | 29 | — | 0290-3d-plot-1.js |
| digText | 19539 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19548 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19550 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19552 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19556 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19568 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19648 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19657 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19673 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19680 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19849 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19876 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19905 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19926 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19938 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19951 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19964 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20024 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20027 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20056 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20134 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20165 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20207 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20253 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20260 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20266 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20275 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20280 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20286 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20287 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20288 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20292 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20293 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20294 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20302 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20354 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20378 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20435 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20465 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20496 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20520 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20527 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20582 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20589 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20800 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20819 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20862 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20865 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20866 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20868 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20872 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20878 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20993 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21042 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21062 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21197 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21210 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21267 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21388 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21553 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21596 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21796 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21817 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21819 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21830 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21849 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21880 | 1 | — | 0310-3d-plot-3.js |
| pp | 21882 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21885 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21892 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21902 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21909 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21947 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21987 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21995 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22002 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22032 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22034 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22041 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22058 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22072 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22147 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22262 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22332 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22361 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22414 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22439 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22498 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22510 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22762 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22766 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23549 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23562 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23583 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23614 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23835 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23837 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23846 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23849 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23853 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23859 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23870 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23871 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23884 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23917 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23931 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23951 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23974 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23998 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24019 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24034 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24054 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24079 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24089 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24112 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24125 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24151 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24681 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24687 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24689 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24708 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24766 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24770 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24776 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24784 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24796 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24999 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25002 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25005 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25006 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25007 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25033 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25040 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25052 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25061 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25081 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25104 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25110 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25114 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25133 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25171 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25215 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25251 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25252 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25258 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25260 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25272 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25285 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25297 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25308 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25327 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25340 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25362 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25369 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25381 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25386 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25431 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25459 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25474 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25511 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25579 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25792 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25817 | 14 | — | 0380-user-definitions.js |
| noteNames | 25832 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25848 | 26 | — | 0380-user-definitions.js |
| renameDef | 25878 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25887 | 1 | — | 0380-user-definitions.js |
| openDefs | 25888 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26035 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26043 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26062 | 9 | — | 0390-exchange-rates.js |
| openRates | 26071 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26105 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26115 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26116 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26125 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26136 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26146 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26190 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26211 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26223 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26236 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26249 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26250 | 28 | — | 0400-history-search-selection.js |
| selKey | 26283 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26284 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26308 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26333 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26341 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26369 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26377 | 12 | — | 0400-history-search-selection.js |
| selMore | 26389 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26462 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26467 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26479 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26480 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26496 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26505 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26530 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26555 | 12 | — | 0410-memory-keys.js |
| showMemory | 26567 | 6 | — | 0410-memory-keys.js |
| memOp | 26579 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26596 | 3 | — | 0410-memory-keys.js |
| memAdd | 26599 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26649 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26666 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26676 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26682 | 5 | — | 0420-what-is-new.js |
| closeNews | 26689 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26690 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26735 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26758 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26759 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26762 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26773 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26775 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26804 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26814 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26819 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26828 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26878 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26880 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26896 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26905 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26914 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26932 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26954 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26972 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26981 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26998 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27001 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27007 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27016 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27026 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27037 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27061 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27082 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27083 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27097 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27103 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27109 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27124 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27228 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27235 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27263 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27269 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27278 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27285 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27294 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27299 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27304 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27305 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27306 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27315 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27320 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27331 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27338 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27362 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27365 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27382 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27413 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27420 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27423 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27426 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27430 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27441 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27460 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27679 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27697 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27699 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27707 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27710 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27719 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27726 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27733 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27761 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27762 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27766 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27778 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27792 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27854 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27887 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27976 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27989 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28022 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28085 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28087 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28123 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28148 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28156 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28169 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28183 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28244 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28254 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28264 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28367 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28442 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28492 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28565 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28605 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28610 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28616 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28674 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28683 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28703 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28704 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28707 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28710 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28711 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28757 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28772 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28776 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28782 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28788 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28834 | 1 | — | 0450-conversion.js |
| fuelFrom | 28835 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28838 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28857 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28859 | 5 | — | 0460-statistics-1.js |
| statNum | 28865 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28880 | 5 | — | 0460-statistics-1.js |
| statVal | 28889 | 4 | — | 0460-statistics-1.js |
| statPlain | 28901 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28912 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28924 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28936 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28949 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28956 | 4 | — | 0460-statistics-1.js |
| statMedian | 28966 | 1 | — | 0460-statistics-1.js |
| statSum | 28970 | 5 | — | 0460-statistics-1.js |
| statOne | 28976 | 17 | — | 0460-statistics-1.js |
| allSame | 28996 | 1 | — | 0460-statistics-1.js |
| statLine | 28999 | 17 | — | 0460-statistics-1.js |
| statR2 | 29018 | 10 | — | 0460-statistics-1.js |
| statModels | 29029 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29148 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29158 | 14 | — | 0460-statistics-1.js |
| slipKey | 29200 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29202 | 155 | — | 0460-statistics-1.js |
| importDecode | 29372 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29389 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29410 | 7 | — | 0460-statistics-1.js |
| importParse | 29418 | 33 | — | 0460-statistics-1.js |
| importFailText | 29451 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29462 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29477 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29552 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29576 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29582 | 2 | — | 0460-statistics-1.js |
| noteWord | 29586 | 1 | — | 0460-statistics-1.js |
| noteUses | 29588 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29602 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30278 | 9 | — | 0460-statistics-1.js |
| DISTS | 30288 | 7 | — | 0460-statistics-1.js |
| distCheck | 30297 | 7 | — | 0460-statistics-1.js |
| distPdf | 30305 | 14 | — | 0460-statistics-1.js |
| distMoments | 30340 | 7 | — | 0470-statistics-2.js |
| distRange | 30347 | 8 | — | 0470-statistics-2.js |
| distExpr | 30361 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30378 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30421 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30449 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30465 | 8 | — | 0470-statistics-2.js |
| tickNum | 30473 | 1 | — | 0470-statistics-2.js |
| binStep | 30477 | 10 | — | 0470-statistics-2.js |
| statPoly | 30488 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30509 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30511 | 1 | — | 0470-statistics-2.js |
| statsNow | 30517 | 1 | — | 0470-statistics-2.js |
| statsWith | 30524 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30536 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30559 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30573 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31311 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31693 | 1 | — | 0480-tools-1.js |
| toolMatches | 31694 | 6 | — | 0480-tools-1.js |
| toolTexts | 31705 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31718 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31727 | 4 | — | 0480-tools-1.js |
| toolMoment | 31736 | 1 | — | 0480-tools-1.js |
| toolCopy | 31737 | 1 | — | 0480-tools-1.js |
| toolKeep | 31738 | 1 | — | 0480-tools-1.js |
| toolMemo | 31740 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31741 | 1 | — | 0480-tools-1.js |
| itApi | 31742 | 8 | — | 0480-tools-1.js |
| loadCAD | 31751 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31757 | 4 | — | 0480-tools-1.js |
| cadApi | 31761 | 12 | — | 0480-tools-1.js |
| openCAD | 31773 | 4 | — | 0480-tools-1.js |
| pickCad | 31779 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31804 | 8 | — | 0480-tools-1.js |
| cadArrived | 31812 | 26 | — | 0480-tools-1.js |
| loadAR | 31839 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31842 | 4 | — | 0480-tools-1.js |
| arApi | 31848 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31855 | 3 | — | 0480-tools-1.js |
| loadTech | 31861 | 4 | — | 0480-tools-1.js |
| jsonOf | 31865 | 1 | — | 0480-tools-1.js |
| techApi | 31866 | 23 | — | 0480-tools-1.js |
| openTech | 31889 | 3 | — | 0480-tools-1.js |
| addToolLine | 31894 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31908 | 1 | — | 0480-tools-1.js |
| itKindOf | 31913 | 15 | — | 0480-tools-1.js |
| itWork | 31928 | 4 | — | 0480-tools-1.js |
| itPreview | 31933 | 8 | — | 0480-tools-1.js |
| itCommit | 31942 | 8 | — | 0480-tools-1.js |
| updateItBand | 31953 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31969 | 3 | — | 0480-tools-1.js |
| useTool | 31972 | 11 | — | 0480-tools-1.js |
| toolRow | 31983 | 5 | — | 0480-tools-1.js |
| openTools | 31988 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32054 | 2 | — | 0480-tools-1.js |
| PV | 32057 | 23 | — | 0480-tools-1.js |
| PHYS | 32082 | 144 | — | 0480-tools-1.js |
| sigDigits | 32227 | 8 | — | 0480-tools-1.js |
| sigRound | 32237 | 13 | — | 0480-tools-1.js |
| unitShow | 32251 | 1 | — | 0480-tools-1.js |
| supNum | 32252 | 1 | — | 0480-tools-1.js |
| unitDim | 32255 | 8 | — | 0480-tools-1.js |
| physValue | 32265 | 11 | — | 0480-tools-1.js |
| physParse | 32277 | 6 | — | 0480-tools-1.js |
| physSolve | 32284 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32324 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32525 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32526 | 1 | — | 0480-tools-1.js |
| prRng | 32529 | 5 | — | 0480-tools-1.js |
| prGcd | 32534 | 1 | — | 0480-tools-1.js |
| prQ | 32535 | 1 | — | 0480-tools-1.js |
| prQtext | 32536 | 1 | — | 0480-tools-1.js |
| prPoly | 32539 | 9 | — | 0480-tools-1.js |
| prMake | 32549 | 75 | — | 0480-tools-1.js |
| prSteps | 32625 | 1 | — | 0480-tools-1.js |
| prAsk | 32626 | 6 | — | 0480-tools-1.js |
| prAnswer | 32633 | 8 | — | 0480-tools-1.js |
| prParts | 32642 | 7 | — | 0480-tools-1.js |
| prJudge | 32650 | 23 | — | 0480-tools-1.js |
| prHint | 32674 | 11 | — | 0480-tools-1.js |
| prRedo | 32685 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32686 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32687 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32691 | 2 | — | 0480-tools-1.js |
| prIsIT | 32693 | 1 | — | 0480-tools-1.js |
| prSub | 32694 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32695 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32696 | 76 | — | 0480-tools-1.js |
| prAskIT | 32772 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32798 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32810 | 18 | — | 0480-tools-1.js |
| prHintIT | 32829 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32857 | 32 | — | 0480-tools-1.js |
| itGoName | 33005 | 6 | — | 0490-tools-2.js |
| itGo | 33011 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33016 | 23 | — | 0490-tools-2.js |
| openITIndex | 33039 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33053 | 13 | — | 0490-tools-2.js |
| prPrint | 33066 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33076 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33186 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33270 | 1 | — | 0490-tools-2.js |
| cardOf | 33279 | 1 | — | 0490-tools-2.js |
| levelName | 33280 | 1 | — | 0490-tools-2.js |
| openLearn | 33281 | 30 | — | 0490-tools-2.js |
| cardGraph | 33312 | 34 | — | 0490-tools-2.js |
| cardExample | 33350 | 18 | — | 0490-tools-2.js |
| cardSection | 33368 | 1 | — | 0490-tools-2.js |
| symLearned | 33385 | 1 | — | 0490-tools-2.js |
| symDictInto | 33386 | 26 | — | 0490-tools-2.js |
| symExample | 33416 | 7 | — | 0490-tools-2.js |
| symSlider | 33424 | 25 | — | 0490-tools-2.js |
| openSymCard | 33450 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33477 | 33 | — | 0490-tools-2.js |
| openCard | 33511 | 34 | — | 0490-tools-2.js |
| autoArgs | 33546 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33556 | 27 | — | 0490-tools-2.js |
| keyWhere | 33587 | 8 | — | 0490-tools-2.js |
| howShown | 33595 | 1 | — | 0490-tools-2.js |
| howGo | 33596 | 1 | — | 0490-tools-2.js |
| howRow | 33597 | 9 | — | 0490-tools-2.js |
| cardForLine | 33607 | 24 | — | 0490-tools-2.js |
| cardKeys | 33632 | 1 | — | 0490-tools-2.js |
| cardHow | 33637 | 7 | — | 0490-tools-2.js |
| lsE | 33645 | 1 | — | 0490-tools-2.js |
| lsS | 33646 | 1 | — | 0490-tools-2.js |
| lessonFill | 33657 | 10 | — | 0490-tools-2.js |
| prHow | 33668 | 1 | — | 0490-tools-2.js |
| unitSheet | 33671 | 10 | — | 0490-tools-2.js |
| newestLine | 33684 | 1 | — | 0490-tools-2.js |
| openToolId | 33685 | 1 | — | 0490-tools-2.js |
| open3dTry | 33686 | 7 | — | 0490-tools-2.js |
| needLine | 33693 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33694 | 36 | — | 0490-tools-2.js |
| openAppCard | 33730 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33749 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33754 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33762 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33774 | 8 | — | 0500-lists.js |
| openLists | 33782 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33792 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33858 | 2 | — | 0510-result-actions.js |
| copyActs | 33860 | 1 | — | 0510-result-actions.js |
| valueSheet | 33861 | 6 | — | 0510-result-actions.js |
| resultSheet | 33875 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33888 | 7 | — | 0510-result-actions.js |
| keepResult | 33902 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34075 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34280 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34317 | 10 | — | 0520-settings.js |
| fitBar | 34333 | 8 | — | 0520-settings.js |
| fitEntry | 34351 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34367 | 10 | — | 0520-settings.js |
| precisionSheet | 34378 | 14 | — | 0520-settings.js |
| cycle | 34392 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34418 | 5 | — | 0530-about.js |
| shareApp | 34424 | 6 | — | 0530-about.js |
| sendFeedback | 34432 | 9 | — | 0530-about.js |
| openAbout | 34441 | 51 | — | 0530-about.js |
| loadLicenses | 34493 | 10 | — | 0530-about.js |
| openLicenses | 34503 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34533 | 1 | — | 0540-pro.js |
| proPrompt | 34539 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34576 | 5 | — | 0540-pro.js |
| openTerms | 34584 | 1 | — | 0540-pro.js |
| cautionLine | 34590 | 4 | — | 0540-pro.js |
| joinSentences | 34595 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34600 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34612 | 1 | — | 0540-pro.js |
| PRO_LINE | 34614 | 24 | — | 0540-pro.js |
| PRO_INFO | 34639 | 32 | — | 0540-pro.js |
| proFeatures | 34675 | 7 | — | 0540-pro.js |
| proIco | 34705 | 6 | — | 0540-pro.js |
| freeFeatures | 34712 | 6 | — | 0540-pro.js |
| openPro | 34718 | 7 | — | 0540-pro.js |
| proStrip | 34729 | 18 | — | 0540-pro.js |
| fillPro | 34747 | 78 | — | 0540-pro.js |
| buyPro | 34825 | 4 | — | 0540-pro.js |
| restorePro | 34829 | 5 | — | 0540-pro.js |
| proChanged | 34835 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34851 | 30 | — | 0550-export.js |
| plainNumber | 34886 | 4 | — | 0550-export.js |
| clearHistImport | 34898 | 4 | histImport | 0550-export.js |
| importHistory | 34902 | 6 | histImport | 0550-export.js |
| csvContext | 34923 | 6 | — | 0550-export.js |
| readContext | 34929 | 13 | — | 0550-export.js |
| mapSnapshot | 34942 | 1 | — | 0550-export.js |
| fitFormOk | 34947 | 1 | — | 0550-export.js |
| histArith | 34953 | 28 | — | 0550-export.js |
| histValueOk | 34981 | 1 | — | 0550-export.js |
| histDec | 34989 | 1 | — | 0550-export.js |
| histKindCell | 34997 | 1 | — | 0550-export.js |
| histValueCell | 35004 | 1 | — | 0550-export.js |
| histSolFits | 35007 | 9 | — | 0550-export.js |
| histValueFits | 35019 | 21 | — | 0550-export.js |
| histToolFromFile | 35044 | 15 | — | 0550-export.js |
| histKeyExpr | 35060 | 1 | — | 0550-export.js |
| histFromComma | 35062 | 7 | — | 0550-export.js |
| histFromFile | 35073 | 6 | — | 0550-export.js |
| histExprFromFile | 35082 | 4 | — | 0550-export.js |
| histMinute | 35088 | 1 | — | 0550-export.js |
| histFileSame | 35101 | 23 | — | 0550-export.js |
| histAnswerKey | 35127 | 6 | — | 0550-export.js |
| histSameLine | 35136 | 2 | — | 0550-export.js |
| renumberRead | 35142 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35157 | 6 | — | 0550-export.js |
| parseHistoryFile | 35164 | 91 | — | 0550-export.js |
| histCsvKey | 35280 | 1 | — | 0550-export.js |
| readHistoryFile | 35289 | 85 | histPinned | 0550-export.js |
| historyFileText | 35378 | 1 | — | 0550-export.js |
| exportHistory | 35381 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35412 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35417 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35425 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35435 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35441 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35450 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35468 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35498 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35521 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35528 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35563 | 7 | — | 0570-back-pause.js |
| resetKeys | 35574 | 5 | — | 0570-back-pause.js |
| resetSheet | 35579 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35604 | 12 | — | 0570-back-pause.js |
| undoReady | 35618 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35622 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35624 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35627 | 7 | — | 0570-back-pause.js |
| resetAll | 35634 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35664 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35673 | 23 | — | 0570-back-pause.js |
| defsOf | 35696 | 1 | — | 0570-back-pause.js |
| namesGone | 35698 | 10 | — | 0570-back-pause.js |
| putBackLater | 35711 | 7 | — | 0570-back-pause.js |
| lostSheet | 35720 | 10 | — | 0570-back-pause.js |
| resetUndo | 35730 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35791 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35800 | 4 | — | 0570-back-pause.js |
| plainObj | 35804 | 1 | — | 0570-back-pause.js |
| keptInner | 35806 | 1 | — | 0570-back-pause.js |
| nameOk | 35808 | 1 | — | 0570-back-pause.js |
| textOk | 35809 | 1 | — | 0570-back-pause.js |
| defVarOk | 35810 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35811 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35814 | 2 | — | 0570-back-pause.js |
| backupValue | 35817 | 56 | — | 0570-back-pause.js |
| backupCheck | 35876 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35925 | 4 | — | 0570-back-pause.js |
| utf8Size | 35950 | 10 | — | 0570-back-pause.js |
| megabytes | 35960 | 1 | — | 0570-back-pause.js |
| groupedInt | 35961 | 1 | — | 0570-back-pause.js |
| backupOver | 35963 | 35 | — | 0570-back-pause.js |
| backupData | 35999 | 24 | — | 0570-back-pause.js |
| backupExport | 36023 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36060 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36074 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36092 | 13 | — | 0570-back-pause.js |
| backupArrived | 36106 | 7 | — | 0570-back-pause.js |
| backupSheet | 36114 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36144 | 1 | — | 0570-back-pause.js |
| defineEach | 36146 | 12 | — | 0570-back-pause.js |
| backupApply | 36158 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36209 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36210 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36243 | 3 | — | 0580-boot.js |
| activeSkin | 36246 | 1 | — | 0580-boot.js |
| skinFace | 36248 | 6 | — | 0580-boot.js |
| openSettingAt | 36255 | 8 | — | 0580-boot.js |
| openThemes | 36264 | 5 | — | 0580-boot.js |
| closeSkinTip | 36274 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36275 | 21 | skinTip | 0580-boot.js |
| tellBars | 36299 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36309 | 7 | — | 0580-boot.js |
| addKeyHint | 36317 | 4 | — | 0580-boot.js |
| syncKeyHints | 36321 | 6 | — | 0580-boot.js |
| fitKeyHints | 36329 | 13 | — | 0580-boot.js |
| applyTheme | 36343 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36374 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36398 | 20 | — | 0580-boot.js |
| chooseLanguage | 36421 | 5 | — | 0580-boot.js |
| langAutoLabel | 36427 | 5 | — | 0580-boot.js |
| langAutoNote | 36432 | 1 | — | 0580-boot.js |
| setLanguage | 36433 | 25 | — | 0580-boot.js |
| boot | 36482 | 28 | — | 0580-boot.js |
| startupMark | 36515 | 8 | — | 0580-boot.js |
| startEngine | 36523 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
