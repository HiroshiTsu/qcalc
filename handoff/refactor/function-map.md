# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,568、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22754 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30561 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29590 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24139 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22498 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5130 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27448 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25567 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34063 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16304 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13404 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24784 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21584 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32312 | 193 | tools | 0480-tools-1.js |
| openWhole | 8857 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18898 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20577 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31299 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19664 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16527 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21376 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29190 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11174 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25876 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32070 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17092 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16049 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15803 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14101 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21050 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11336 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1603 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2594 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27682 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1477 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10609 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1610 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2100 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2335 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26049 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7991 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2559 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26177 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29463 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1607 | 46 | 2 | keepLine, releaseKept |
| histSel | 1585 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1612 | 7 | 2 | liveCell, liveCellOff |
| page | 1894 | 7 | 2 | setPage, settingsChanged |
| sugData | 12247 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36196 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1585 | 4 | 2 | closeNews, showNews |
| memory | 1587 | 4 | 2 | memAdd, memOp |
| fromBand | 1613 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5107 | 3 | 2 | commit, commitWork |
| stopping | 5107 | 3 | 2 | commit, commitWork |
| skinTip | 36261 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1585 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1612 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1683 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1611 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5107 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11707 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12247 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34883 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26892 | 4 | 1 | digitsMark |
| histReveal | 1616 | 3 | 1 | revealHistLine |
| pinch | 1743 | 3 | 1 | bindPinch |
| engineName | 34396 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1611 | 2 | 1 | showPreview |
| progEl | 2272 | 2 | 1 | progBand |
| previewTimer | 3153 | 2 | 1 | exprChanged |
| busyTimer | 5107 | 2 | 1 | commitWork |
| flashTimer | 5401 | 2 | 1 | flashRecorded |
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
| inputNotes | 3322 | 82 | — | 0090-elements-2.js |
| withNotes | 3405 | 10 | — | 0090-elements-2.js |
| previewFor | 3417 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3444 | 9 | — | 0090-elements-2.js |
| previewRefs | 3456 | 9 | — | 0090-elements-2.js |
| runPreview | 3465 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3501 | 16 | — | 0090-elements-2.js |
| shownText | 3518 | 6 | — | 0090-elements-2.js |
| displayResult | 3524 | 6 | — | 0090-elements-2.js |
| copyResultText | 3532 | 5 | — | 0090-elements-2.js |
| latexOf | 3540 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3574 | 20 | — | 0090-elements-2.js |
| ungroupText | 3596 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3602 | 4 | — | 0090-elements-2.js |
| resultText | 3606 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3617 | 40 | — | 0090-elements-2.js |
| supText | 3670 | 1 | — | 0090-elements-2.js |
| topApprox | 3672 | 13 | — | 0090-elements-2.js |
| resultLines | 3686 | 7 | — | 0090-elements-2.js |
| hasUnits | 3694 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3700 | 7 | — | 0090-elements-2.js |
| numberNodes | 3710 | 41 | — | 0090-elements-2.js |
| plainInto | 3752 | 14 | — | 0090-elements-2.js |
| groupText | 3772 | 14 | — | 0090-elements-2.js |
| mathWords | 3790 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3854 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3885 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3922 | 7 | — | 0090-elements-2.js |
| showResult | 3929 | 20 | — | 0090-elements-2.js |
| showReply | 3949 | 1 | — | 0090-elements-2.js |
| fitLines | 3952 | 27 | — | 0090-elements-2.js |
| isMathWord | 3982 | 1 | — | 0090-elements-2.js |
| mathResult | 3985 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4126 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4127 | 6 | — | 0090-elements-2.js |
| endsOpen | 4134 | 1 | — | 0090-elements-2.js |
| localMessage | 4135 | 13 | — | 0090-elements-2.js |
| sayable | 4156 | 1 | — | 0090-elements-2.js |
| POLE | 4157 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4158 | 1 | — | 0090-elements-2.js |
| typedCall | 4160 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4171 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4184 | 1 | — | 0100-giac-1.js |
| casKind | 4185 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4204 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4216 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4226 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4236 | 10 | — | 0100-giac-1.js |
| casHint | 4247 | 13 | — | 0100-giac-1.js |
| casLoad | 4263 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4267 | 9 | — | 0100-giac-1.js |
| casFailText | 4278 | 1 | — | 0100-giac-1.js |
| casPlain | 4285 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4286 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4291 | 6 | — | 0100-giac-1.js |
| casSame | 4299 | 5 | — | 0100-giac-1.js |
| casNum | 4320 | 6 | — | 0100-giac-1.js |
| casClose | 4328 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4333 | 1 | — | 0100-giac-1.js |
| listOf | 4334 | 1 | — | 0100-giac-1.js |
| casCheck | 4335 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4443 | 5 | — | 0100-giac-1.js |
| casDefinite | 4453 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4505 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4537 | 23 | — | 0100-giac-1.js |
| topSplit | 4561 | 9 | — | 0100-giac-1.js |
| casAngled | 4576 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4582 | 12 | — | 0100-giac-1.js |
| casTry | 4594 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4729 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4748 | 65 | — | 0100-giac-1.js |
| topArgs | 4814 | 10 | — | 0100-giac-1.js |
| engineForm | 4828 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4829 | 46 | — | 0100-giac-1.js |
| exactAgain | 4886 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4897 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4934 | 15 | — | 0100-giac-1.js |
| quantityName | 4949 | 1 | — | 0100-giac-1.js |
| dimText | 4951 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4963 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4968 | 25 | — | 0100-giac-1.js |
| showPreview | 5001 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5013 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5014 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5015 | 36 | — | 0100-giac-1.js |
| inchHint | 5054 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5065 | 1 | — | 0100-giac-1.js |
| symbolNote | 5068 | 20 | — | 0100-giac-1.js |
| inchNote | 5088 | 11 | — | 0100-giac-1.js |
| cutMessage | 5100 | 6 | — | 0100-giac-1.js |
| commit | 5118 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5130 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5395 | 1 | — | 0100-giac-1.js |
| keptStale | 5396 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5398 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5402 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5409 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5453 | 19 | — | 0100-giac-1.js |
| releaseKept | 5474 | 31 | kept | 0100-giac-1.js |
| keptCut | 5511 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5559 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5583 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5593 | 16 | — | 0100-giac-1.js |
| definitionMade | 5609 | 27 | — | 0100-giac-1.js |
| setInput | 5636 | 8 | — | 0100-giac-1.js |
| hasAns | 5650 | 1 | — | 0110-giac-2.js |
| ansResolved | 5651 | 13 | — | 0110-giac-2.js |
| ansAgain | 5669 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5693 | 7 | — | 0110-giac-2.js |
| announce | 5724 | 7 | — | 0110-giac-2.js |
| formBoxes | 5757 | 1 | — | 0110-giac-2.js |
| cfRow | 5759 | 1 | — | 0110-giac-2.js |
| cfCol | 5760 | 1 | — | 0110-giac-2.js |
| cfOp | 5761 | 1 | — | 0110-giac-2.js |
| cfBig | 5762 | 1 | — | 0110-giac-2.js |
| cfT | 5763 | 1 | — | 0110-giac-2.js |
| cfLbl | 5764 | 1 | — | 0110-giac-2.js |
| textWidth | 5864 | 1 | — | 0110-giac-2.js |
| cfTeX | 5866 | 1 | — | 0110-giac-2.js |
| renderTeX | 5867 | 4 | — | 0110-giac-2.js |
| scanBox | 5875 | 11 | — | 0110-giac-2.js |
| boxText | 5887 | 5 | — | 0110-giac-2.js |
| isName | 5892 | 1 | — | 0110-giac-2.js |
| asUnknown | 5895 | 5 | — | 0110-giac-2.js |
| formUnknown | 5903 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5905 | 9 | — | 0110-giac-2.js |
| formVar | 5915 | 5 | — | 0110-giac-2.js |
| formValue | 5920 | 10 | — | 0110-giac-2.js |
| eqNames | 5931 | 4 | — | 0110-giac-2.js |
| countEq | 5935 | 1 | — | 0110-giac-2.js |
| formProblems | 5937 | 36 | — | 0110-giac-2.js |
| formMissing | 5974 | 9 | — | 0110-giac-2.js |
| openForm | 5984 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6107 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6169 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6193 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6243 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6247 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6282 | 7 | — | 0110-giac-2.js |
| showCellPos | 6289 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6294 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6322 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6332 | 1 | — | 0110-giac-2.js |
| buildEquations | 6333 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6367 | 2 | — | 0110-giac-2.js |
| removeEquation | 6369 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6380 | 6 | — | 0110-giac-2.js |
| eqSide | 6387 | 5 | — | 0110-giac-2.js |
| solveExpr | 6392 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6406 | 4 | — | 0110-giac-2.js |
| closeForm | 6410 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6422 | 4 | — | 0110-giac-2.js |
| focusBox | 6429 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6438 | 11 | — | 0110-giac-2.js |
| formEnter | 6452 | 17 | — | 0110-giac-2.js |
| formChanged | 6469 | 67 | — | 0110-giac-2.js |
| revealResult | 6540 | 14 | — | 0110-giac-2.js |
| formInsert | 6555 | 17 | — | 0110-giac-2.js |
| formCalculate | 6572 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6605 | 8 | — | 0110-giac-2.js |
| formRestore | 6613 | 8 | — | 0110-giac-2.js |
| formRemember | 6622 | 19 | — | 0110-giac-2.js |
| keepDraft | 6644 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6649 | 5 | — | 0110-giac-2.js |
| formStep | 6655 | 14 | — | 0110-giac-2.js |
| formClear | 6669 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6680 | 23 | — | 0110-giac-2.js |
| matrixCells | 6704 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6714 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6727 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6744 | 11 | — | 0110-giac-2.js |
| pasteValue | 6757 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6765 | 10 | — | 0110-giac-2.js |
| pastedValues | 6776 | 12 | — | 0110-giac-2.js |
| pasteText | 6790 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6796 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6863 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6872 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6901 | 27 | — | 0110-giac-2.js |
| parseBlock | 6928 | 17 | — | 0110-giac-2.js |
| formPaste | 6945 | 42 | — | 0110-giac-2.js |
| splitTop | 6989 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7000 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7043 | 8 | — | 0110-giac-2.js |
| hasX | 7057 | 1 | — | 0110-giac-2.js |
| r6 | 7058 | 1 | — | 0110-giac-2.js |
| eqVars | 7059 | 4 | — | 0110-giac-2.js |
| formGraphable | 7063 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7083 | 11 | — | 0110-giac-2.js |
| around | 7094 | 1 | — | 0110-giac-2.js |
| pairText | 7095 | 1 | — | 0110-giac-2.js |
| formGraph | 7096 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7180 | 11 | — | 0120-giac-3.js |
| plotSystem | 7192 | 15 | — | 0120-giac-3.js |
| matrixRows | 7218 | 15 | — | 0120-giac-3.js |
| graphRoute | 7233 | 32 | — | 0120-giac-3.js |
| graphOf | 7265 | 23 | — | 0120-giac-3.js |
| graphLabel | 7289 | 2 | — | 0120-giac-3.js |
| plottable | 7296 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7305 | 1 | — | 0120-giac-3.js |
| beforeClose | 7307 | 4 | — | 0120-giac-3.js |
| selectBox | 7313 | 17 | — | 0120-giac-3.js |
| firstPart | 7332 | 5 | — | 0120-giac-3.js |
| referenceParts | 7350 | 1 | — | 0120-giac-3.js |
| referenceText | 7351 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7352 | 1 | — | 0120-giac-3.js |
| lineRefs | 7354 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7355 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7377 | 16 | — | 0120-giac-3.js |
| rowValue | 7423 | 7 | — | 0120-giac-3.js |
| insertText | 7433 | 7 | — | 0120-giac-3.js |
| wrapValue | 7440 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7454 | 7 | — | 0120-giac-3.js |
| roundHowText | 7462 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7468 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7493 | 4 | — | 0120-giac-3.js |
| halfUlp | 7498 | 5 | — | 0120-giac-3.js |
| keptValue | 7510 | 7 | — | 0120-giac-3.js |
| applyUnc | 7519 | 10 | — | 0120-giac-3.js |
| settlePM | 7533 | 1 | — | 0120-giac-3.js |
| settleUnc | 7538 | 21 | — | 0120-giac-3.js |
| pmRight | 7577 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7578 | 1 | — | 0120-giac-3.js |
| lossKind | 7579 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7594 | 1 | — | 0120-giac-3.js |
| lossFound | 7597 | 17 | — | 0120-giac-3.js |
| settleLoss | 7616 | 31 | — | 0120-giac-3.js |
| lossPreview | 7649 | 6 | — | 0120-giac-3.js |
| decParts | 7657 | 6 | — | 0120-giac-3.js |
| sigDigits | 7664 | 1 | — | 0120-giac-3.js |
| roundSig | 7666 | 12 | — | 0120-giac-3.js |
| decAgree | 7679 | 7 | — | 0120-giac-3.js |
| curPrecision | 7687 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7691 | 1 | — | 0120-giac-3.js |
| ansBack | 7707 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7725 | 1 | — | 0120-giac-3.js |
| bigGet | 7731 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7734 | 1 | — | 0120-giac-3.js |
| bigTried | 7735 | 1 | — | 0120-giac-3.js |
| hpGet | 7736 | 1 | — | 0120-giac-3.js |
| selUnc | 7740 | 5 | — | 0120-giac-3.js |
| lineUsable | 7746 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7748 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7752 | 5 | — | 0120-giac-3.js |
| refApprox | 7758 | 12 | — | 0120-giac-3.js |
| refineRefs | 7774 | 31 | — | 0120-giac-3.js |
| askExact | 7811 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7818 | 10 | — | 0120-giac-3.js |
| knowSure | 7830 | 17 | — | 0120-giac-3.js |
| sureRefs | 7848 | 1 | — | 0120-giac-3.js |
| lineAgain | 7854 | 1 | — | 0120-giac-3.js |
| bigExact | 7855 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7897 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7909 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7915 | 4 | — | 0120-giac-3.js |
| insertResult | 7920 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7958 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7967 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7969 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7975 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7976 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7984 | 1 | — | 0120-giac-3.js |
| renderHistory | 7992 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8031 | 4 | — | 0120-giac-3.js |
| drawOlder | 8035 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8050 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8054 | 12 | — | 0120-giac-3.js |
| historyItem | 8067 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8130 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8156 | 16 | — | 0120-giac-3.js |
| oneItems | 8178 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8179 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8180 | 11 | — | 0120-giac-3.js |
| oneLines | 8191 | 14 | — | 0120-giac-3.js |
| edgeFade | 8207 | 6 | — | 0120-giac-3.js |
| fadeSel | 8217 | 1 | — | 0120-giac-3.js |
| fadesIn | 8218 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8231 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8240 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8266 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8317 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8318 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8326 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8360 | 92 | — | 0120-giac-3.js |
| functionOfX | 8455 | 8 | — | 0120-giac-3.js |
| outerParens | 8464 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8483 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8542 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8552 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8562 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8575 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8579 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8591 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8604 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8607 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8627 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8633 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8634 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8641 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8670 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8671 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8675 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8695 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8810 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8857 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9046 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9111 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9143 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9164 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10276 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10288 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10311 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10314 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10318 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10335 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10340 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10352 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10363 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10425 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10464 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10593 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10635 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10642 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10643 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10656 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10657 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10658 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10664 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10690 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10698 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10764 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10806 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10815 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10824 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10833 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10843 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10857 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10873 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10878 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10890 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10891 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10893 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10896 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10903 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10915 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10916 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10918 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10927 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10930 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10941 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10942 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10959 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10975 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10990 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11004 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11005 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11007 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11054 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11072 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11080 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11101 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11102 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11113 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11126 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11160 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11174 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11328 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11337 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11355 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11364 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11385 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11391 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11412 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11418 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11428 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11443 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11475 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11480 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11519 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11548 | 17 | — | 0150-a-line-of-the.js |
| panel | 11567 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11612 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11679 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11687 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11708 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11713 | 14 | — | 0160-examples.js |
| runStarter | 11727 | 6 | nextOpts | 0160-examples.js |
| useExample | 11877 | 5 | — | 0160-examples.js |
| openExamples | 11882 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11916 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11951 | 7 | — | 0170-catalogs.js |
| catName | 11995 | 1 | — | 0170-catalogs.js |
| openCatalog | 12114 | 73 | — | 0170-catalogs.js |
| catalogRow | 12187 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12220 | 11 | — | 0170-catalogs.js |
| useItem | 12231 | 5 | — | 0170-catalogs.js |
| unitText | 12273 | 5 | — | 0170-catalogs.js |
| loadSugData | 12278 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12285 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12313 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12329 | 15 | — | 0170-catalogs.js |
| unitsIn | 12346 | 14 | — | 0170-catalogs.js |
| unitNote | 12360 | 1 | — | 0170-catalogs.js |
| conversionChips | 12376 | 13 | — | 0170-catalogs.js |
| nameChips | 12391 | 40 | — | 0170-catalogs.js |
| unitCategory | 12432 | 4 | — | 0170-catalogs.js |
| showSuggest | 12436 | 11 | — | 0170-catalogs.js |
| applySuggest | 12448 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12469 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12511 | 62 | — | 0170-catalogs.js |
| argContext | 12578 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12596 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12632 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12660 | 1 | — | 0180-plot.js |
| topParts | 12662 | 12 | — | 0180-plot.js |
| topEquals | 12675 | 9 | — | 0180-plot.js |
| lineItems | 12687 | 28 | — | 0180-plot.js |
| equal2dKey | 12719 | 1 | — | 0180-plot.js |
| equal2dFor | 12720 | 9 | — | 0180-plot.js |
| plotItems | 12729 | 7 | — | 0180-plot.js |
| itemDefines | 12739 | 1 | — | 0180-plot.js |
| boxKind | 12753 | 1 | — | 0180-plot.js |
| tRange | 12755 | 1 | — | 0180-plot.js |
| sampleCurve | 12757 | 27 | — | 0180-plot.js |
| marchCells | 12786 | 48 | — | 0180-plot.js |
| gridAxis | 12834 | 1 | — | 0180-plot.js |
| computeImplicit | 12836 | 50 | — | 0180-plot.js |
| implicitWindow | 12887 | 8 | — | 0180-plot.js |
| shownExpr | 12898 | 1 | — | 0180-plot.js |
| setItems | 12899 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12940 | 1 | — | 0190-sliders.js |
| sliderLetters | 12942 | 13 | — | 0190-sliders.js |
| withSliders | 12956 | 4 | — | 0190-sliders.js |
| sliderOf | 12963 | 9 | — | 0190-sliders.js |
| sliderSet | 12972 | 5 | — | 0190-sliders.js |
| sliderValues | 12977 | 5 | — | 0190-sliders.js |
| sliderShown | 12982 | 1 | — | 0190-sliders.js |
| sliderBox | 12985 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13111 | 22 | — | 0190-sliders.js |
| sliderGif | 13135 | 39 | — | 0190-sliders.js |
| frameWithBand | 13175 | 12 | — | 0190-sliders.js |
| closedCurve | 13189 | 6 | — | 0190-sliders.js |
| selfCrossings | 13201 | 35 | — | 0190-sliders.js |
| crossesItself | 13236 | 38 | — | 0190-sliders.js |
| overlapShare | 13277 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13313 | 1 | — | 0190-sliders.js |
| curveValue | 13314 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13330 | 23 | — | 0190-sliders.js |
| computeCurves | 13353 | 12 | — | 0190-sliders.js |
| curvesBox | 13366 | 8 | — | 0190-sliders.js |
| drawCurves | 13374 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13394 | 10 | — | 0190-sliders.js |
| openPlot | 13404 | 200 | — | 0190-sliders.js |
| openPlotWith | 13612 | 30 | — | 0190-sliders.js |
| askEngine | 13648 | 4 | — | 0190-sliders.js |
| numValue | 13656 | 4 | — | 0190-sliders.js |
| exactText | 13661 | 4 | — | 0190-sliders.js |
| withoutC | 13668 | 8 | — | 0190-sliders.js |
| applyPending | 13677 | 45 | — | 0190-sliders.js |
| compute | 13722 | 98 | — | 0190-sliders.js |
| autoView | 13820 | 50 | — | 0190-sliders.js |
| ctlRoom | 13871 | 4 | — | 0190-sliders.js |
| withoutRoom | 13876 | 5 | — | 0190-sliders.js |
| gifRoom | 13882 | 5 | — | 0190-sliders.js |
| niceStep | 13887 | 6 | — | 0190-sliders.js |
| engineNum | 13894 | 3 | — | 0190-sliders.js |
| fmt | 13898 | 7 | — | 0190-sliders.js |
| gridValues | 13907 | 8 | — | 0190-sliders.js |
| viewOk | 13916 | 4 | — | 0190-sliders.js |
| draw | 13920 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14031 | 27 | — | 0190-sliders.js |
| shortValue | 14060 | 10 | — | 0190-sliders.js |
| zoom | 14070 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14101 | 134 | — | 0190-sliders.js |
| showPoint | 14235 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14261 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14309 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14310 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14315 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14331 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14335 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14336 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14351 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14380 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14390 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14411 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14470 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14474 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14485 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14496 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14507 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14532 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14547 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14568 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14575 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14582 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14601 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14619 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14621 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14634 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14663 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14668 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14691 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14710 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14733 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14739 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14747 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14766 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14797 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14809 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14822 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14824 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14829 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14835 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14836 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14838 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14839 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14846 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14864 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14891 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14959 | 56 | — | 0230-area.js |
| syncAreaBox | 15016 | 8 | — | 0230-area.js |
| setAreaOpen | 15026 | 11 | — | 0230-area.js |
| revToggled | 15039 | 11 | — | 0230-area.js |
| revFailed | 15058 | 6 | — | 0230-area.js |
| revLit | 15064 | 1 | — | 0230-area.js |
| revTo3d | 15065 | 25 | — | 0230-area.js |
| revHint | 15092 | 13 | — | 0230-area.js |
| revReady | 15107 | 7 | — | 0230-area.js |
| buildShapes | 15118 | 27 | — | 0230-area.js |
| buildShapes2d | 15145 | 1 | — | 0230-area.js |
| drawShape2d | 15148 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15159 | 19 | — | 0230-area.js |
| areaG | 15178 | 1 | — | 0230-area.js |
| areaTyped | 15182 | 1 | — | 0230-area.js |
| areaPairChanged | 15183 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15253 | 16 | — | 0230-area.js |
| findCrossings | 15273 | 34 | — | 0230-area.js |
| crossingsOver | 15310 | 12 | — | 0230-area.js |
| niceNumber | 15324 | 14 | — | 0230-area.js |
| short | 15338 | 1 | — | 0230-area.js |
| numberPart | 15340 | 4 | — | 0230-area.js |
| splitRoots | 15345 | 8 | — | 0230-area.js |
| computeArea | 15356 | 10 | — | 0230-area.js |
| areaKey | 15367 | 4 | — | 0230-area.js |
| showAreaMode | 15371 | 7 | — | 0230-area.js |
| setAreaMode | 15378 | 11 | — | 0230-area.js |
| revealArea | 15390 | 9 | — | 0230-area.js |
| computeAreaOnly | 15400 | 75 | — | 0230-area.js |
| seriesY | 15477 | 11 | — | 0230-area.js |
| drawArea | 15488 | 88 | — | 0230-area.js |
| fmtK | 15577 | 5 | — | 0230-area.js |
| revState | 15583 | 4 | — | 0230-area.js |
| revUndoable | 15587 | 12 | — | 0230-area.js |
| revRestore | 15599 | 7 | — | 0230-area.js |
| revOpen | 15607 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15626 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15629 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15634 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15649 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15663 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15697 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15704 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15712 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15732 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15742 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15746 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15801 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15803 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15941 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15968 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16049 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16193 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16225 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16238 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16254 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16255 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16257 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16269 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16282 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16289 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16293 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16304 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16510 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16527 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16693 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16711 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16714 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16738 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16758 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16765 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16790 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16803 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16869 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16983 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17018 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17031 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17061 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17083 | 1 | — | 0260-volume.js |
| shapeTo3d | 17085 | 7 | — | 0260-volume.js |
| buildVolume3d | 17092 | 143 | — | 0260-volume.js |
| volumeAuto | 17237 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17249 | 6 | — | 0260-volume.js |
| drawSphere | 17257 | 25 | — | 0260-volume.js |
| clearVolume | 17283 | 8 | — | 0260-volume.js |
| setVolumeShade | 17293 | 15 | — | 0260-volume.js |
| solidNow | 17316 | 7 | — | 0260-volume.js |
| showSolidValues | 17323 | 17 | — | 0260-volume.js |
| solidRefresh | 17341 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17346 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17353 | 30 | — | 0260-volume.js |
| volumeSetup | 17384 | 10 | — | 0260-volume.js |
| realRegion | 17404 | 10 | — | 0260-volume.js |
| findRealRegion | 17414 | 58 | — | 0260-volume.js |
| signChanges | 17473 | 9 | — | 0260-volume.js |
| polar | 17482 | 1 | — | 0260-volume.js |
| regionExpr | 17485 | 6 | — | 0260-volume.js |
| regionNumeric | 17493 | 10 | — | 0260-volume.js |
| regionDigits | 17504 | 1 | — | 0260-volume.js |
| regionExact | 17510 | 1 | — | 0260-volume.js |
| regionIntegral | 17513 | 9 | — | 0260-volume.js |
| aboutValue | 17523 | 1 | — | 0260-volume.js |
| computeVolume | 17526 | 32 | — | 0260-volume.js |
| encOffer | 17561 | 9 | — | 0260-volume.js |
| computeSurface | 17572 | 64 | — | 0260-volume.js |
| encD | 17659 | 1 | — | 0260-volume.js |
| encGrid | 17661 | 5 | — | 0260-volume.js |
| encParts | 17667 | 22 | — | 0260-volume.js |
| encEdge | 17691 | 14 | — | 0260-volume.js |
| nearSimples | 17706 | 12 | — | 0260-volume.js |
| nearSimple | 17718 | 1 | — | 0260-volume.js |
| shiftSq | 17720 | 1 | — | 0260-volume.js |
| encValues | 17722 | 1 | — | 0260-volume.js |
| encRound | 17724 | 39 | — | 0260-volume.js |
| encRect | 17765 | 33 | — | 0260-volume.js |
| encSum | 17800 | 28 | — | 0260-volume.js |
| encNumeric | 17830 | 6 | — | 0260-volume.js |
| encText | 17837 | 12 | — | 0260-volume.js |
| encExpr | 17851 | 13 | — | 0260-volume.js |
| encIntegral | 17866 | 20 | — | 0260-volume.js |
| encRegion | 17889 | 34 | — | 0260-volume.js |
| computeEnclosed | 17924 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18014 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18015 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18028 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18040 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18061 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18063 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18162 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18234 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18253 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18260 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18275 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18283 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18289 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18323 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18333 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18345 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18429 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18435 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18444 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18517 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18519 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18528 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18553 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18584 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18650 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18670 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18683 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18694 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18695 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18701 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18751 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18752 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18758 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18782 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18791 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18822 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18829 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18832 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18839 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18857 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18861 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18885 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18892 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18897 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18898 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19082 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19095 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19145 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19153 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19169 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19203 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19221 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19222 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19229 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19235 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19247 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19252 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19267 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19286 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19307 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19357 | 10 | — | 0290-3d-plot-1.js |
| labText | 19368 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19371 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19372 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19383 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19398 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19403 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19422 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19437 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19466 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19468 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19470 | 1 | — | 0290-3d-plot-1.js |
| digits | 19472 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19482 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19486 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19493 | 29 | — | 0290-3d-plot-1.js |
| digText | 19523 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19532 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19534 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19536 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19540 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19552 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19632 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19641 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19657 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19664 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19837 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19864 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19893 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19914 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19926 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19939 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19952 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20012 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20015 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20044 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20122 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20153 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20195 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20241 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20248 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20254 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20263 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20268 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20274 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20275 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20276 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20280 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20281 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20282 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20290 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20342 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20366 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20423 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20453 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20484 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20508 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20515 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20570 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20577 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20788 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20807 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20850 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20853 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20854 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20856 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20860 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20866 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20981 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21030 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21050 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21185 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21198 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21255 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21376 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21541 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21584 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21784 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21805 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21807 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21818 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21837 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21868 | 1 | — | 0310-3d-plot-3.js |
| pp | 21870 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21873 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21880 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21890 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21897 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21935 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21975 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21983 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21990 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22020 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22022 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22029 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22046 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22060 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22135 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22250 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22320 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22349 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22402 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22427 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22486 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22498 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22750 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22754 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23537 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23550 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23571 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23602 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23825 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23835 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23841 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23847 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23859 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23905 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23919 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23939 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23962 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23986 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24007 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24022 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24042 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24067 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24077 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24100 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24113 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24139 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24669 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24675 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24677 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24696 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24754 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24758 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24764 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24772 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24784 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24987 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24990 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24993 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24994 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24995 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25021 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25028 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25040 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25049 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25069 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25092 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25098 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25102 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25121 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25159 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25203 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25237 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25239 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25240 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25246 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25248 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25260 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25273 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25285 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25296 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25315 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25328 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25350 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25357 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25369 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25374 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25419 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25447 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25462 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25499 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25567 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25780 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25805 | 14 | — | 0380-user-definitions.js |
| noteNames | 25820 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25836 | 26 | — | 0380-user-definitions.js |
| renameDef | 25866 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25875 | 1 | — | 0380-user-definitions.js |
| openDefs | 25876 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26023 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26031 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26050 | 9 | — | 0390-exchange-rates.js |
| openRates | 26059 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26093 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26103 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26104 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26113 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26124 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26134 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26178 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26199 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26211 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26224 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26237 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26238 | 28 | — | 0400-history-search-selection.js |
| selKey | 26271 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26272 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26296 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26321 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26329 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26357 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26365 | 12 | — | 0400-history-search-selection.js |
| selMore | 26377 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26450 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26455 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26467 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26468 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26484 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26493 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26518 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26543 | 12 | — | 0410-memory-keys.js |
| showMemory | 26555 | 6 | — | 0410-memory-keys.js |
| memOp | 26567 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26584 | 3 | — | 0410-memory-keys.js |
| memAdd | 26587 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26637 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26654 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26664 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26670 | 5 | — | 0420-what-is-new.js |
| closeNews | 26677 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26678 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26723 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26746 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26747 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26750 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26761 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26763 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26792 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26802 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26807 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26816 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26866 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26868 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26884 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26893 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26902 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26920 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26942 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26960 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26969 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26986 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26989 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26995 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27004 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27014 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27025 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27049 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27070 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27071 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27085 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27091 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27097 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27112 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27216 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27223 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27251 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27257 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27266 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27273 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27282 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27287 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27292 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27293 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27294 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27303 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27308 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27319 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27326 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27350 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27353 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27370 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27401 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27408 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27411 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27414 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27418 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27429 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27448 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27667 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27685 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27687 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27695 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27698 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27707 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27714 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27721 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27749 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27750 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27754 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27766 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27780 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27842 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27875 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27964 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27977 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28010 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28073 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28075 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28111 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28120 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28124 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28144 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28157 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28171 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28232 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28242 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28252 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28355 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28430 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28480 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28553 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28593 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28598 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28604 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28662 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28671 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28691 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28698 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28699 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28745 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28764 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28770 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28776 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28822 | 1 | — | 0450-conversion.js |
| fuelFrom | 28823 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28826 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28845 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28847 | 5 | — | 0460-statistics-1.js |
| statNum | 28853 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28868 | 5 | — | 0460-statistics-1.js |
| statVal | 28877 | 4 | — | 0460-statistics-1.js |
| statPlain | 28889 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28900 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28912 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28924 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28937 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28944 | 4 | — | 0460-statistics-1.js |
| statMedian | 28954 | 1 | — | 0460-statistics-1.js |
| statSum | 28958 | 5 | — | 0460-statistics-1.js |
| statOne | 28964 | 17 | — | 0460-statistics-1.js |
| allSame | 28984 | 1 | — | 0460-statistics-1.js |
| statLine | 28987 | 17 | — | 0460-statistics-1.js |
| statR2 | 29006 | 10 | — | 0460-statistics-1.js |
| statModels | 29017 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29136 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29146 | 14 | — | 0460-statistics-1.js |
| slipKey | 29188 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29190 | 155 | — | 0460-statistics-1.js |
| importDecode | 29360 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29377 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29398 | 7 | — | 0460-statistics-1.js |
| importParse | 29406 | 33 | — | 0460-statistics-1.js |
| importFailText | 29439 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29450 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29465 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29540 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29564 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29570 | 2 | — | 0460-statistics-1.js |
| noteWord | 29574 | 1 | — | 0460-statistics-1.js |
| noteUses | 29576 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29590 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30266 | 9 | — | 0460-statistics-1.js |
| DISTS | 30276 | 7 | — | 0460-statistics-1.js |
| distCheck | 30285 | 7 | — | 0460-statistics-1.js |
| distPdf | 30293 | 14 | — | 0460-statistics-1.js |
| distMoments | 30328 | 7 | — | 0470-statistics-2.js |
| distRange | 30335 | 8 | — | 0470-statistics-2.js |
| distExpr | 30349 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30366 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30409 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30437 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30453 | 8 | — | 0470-statistics-2.js |
| tickNum | 30461 | 1 | — | 0470-statistics-2.js |
| binStep | 30465 | 10 | — | 0470-statistics-2.js |
| statPoly | 30476 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30497 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30499 | 1 | — | 0470-statistics-2.js |
| statsNow | 30505 | 1 | — | 0470-statistics-2.js |
| statsWith | 30512 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30524 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30547 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30561 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31299 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31681 | 1 | — | 0480-tools-1.js |
| toolMatches | 31682 | 6 | — | 0480-tools-1.js |
| toolTexts | 31693 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31706 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31715 | 4 | — | 0480-tools-1.js |
| toolMoment | 31724 | 1 | — | 0480-tools-1.js |
| toolCopy | 31725 | 1 | — | 0480-tools-1.js |
| toolKeep | 31726 | 1 | — | 0480-tools-1.js |
| toolMemo | 31728 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31729 | 1 | — | 0480-tools-1.js |
| itApi | 31730 | 8 | — | 0480-tools-1.js |
| loadCAD | 31739 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31745 | 4 | — | 0480-tools-1.js |
| cadApi | 31749 | 12 | — | 0480-tools-1.js |
| openCAD | 31761 | 4 | — | 0480-tools-1.js |
| pickCad | 31767 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31792 | 8 | — | 0480-tools-1.js |
| cadArrived | 31800 | 26 | — | 0480-tools-1.js |
| loadAR | 31827 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31830 | 4 | — | 0480-tools-1.js |
| arApi | 31836 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31843 | 3 | — | 0480-tools-1.js |
| loadTech | 31849 | 4 | — | 0480-tools-1.js |
| jsonOf | 31853 | 1 | — | 0480-tools-1.js |
| techApi | 31854 | 23 | — | 0480-tools-1.js |
| openTech | 31877 | 3 | — | 0480-tools-1.js |
| addToolLine | 31882 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31896 | 1 | — | 0480-tools-1.js |
| itKindOf | 31901 | 15 | — | 0480-tools-1.js |
| itWork | 31916 | 4 | — | 0480-tools-1.js |
| itPreview | 31921 | 8 | — | 0480-tools-1.js |
| itCommit | 31930 | 8 | — | 0480-tools-1.js |
| updateItBand | 31941 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31957 | 3 | — | 0480-tools-1.js |
| useTool | 31960 | 11 | — | 0480-tools-1.js |
| toolRow | 31971 | 5 | — | 0480-tools-1.js |
| openTools | 31976 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32042 | 2 | — | 0480-tools-1.js |
| PV | 32045 | 23 | — | 0480-tools-1.js |
| PHYS | 32070 | 144 | — | 0480-tools-1.js |
| sigDigits | 32215 | 8 | — | 0480-tools-1.js |
| sigRound | 32225 | 13 | — | 0480-tools-1.js |
| unitShow | 32239 | 1 | — | 0480-tools-1.js |
| supNum | 32240 | 1 | — | 0480-tools-1.js |
| unitDim | 32243 | 8 | — | 0480-tools-1.js |
| physValue | 32253 | 11 | — | 0480-tools-1.js |
| physParse | 32265 | 6 | — | 0480-tools-1.js |
| physSolve | 32272 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32312 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32513 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32514 | 1 | — | 0480-tools-1.js |
| prRng | 32517 | 5 | — | 0480-tools-1.js |
| prGcd | 32522 | 1 | — | 0480-tools-1.js |
| prQ | 32523 | 1 | — | 0480-tools-1.js |
| prQtext | 32524 | 1 | — | 0480-tools-1.js |
| prPoly | 32527 | 9 | — | 0480-tools-1.js |
| prMake | 32537 | 75 | — | 0480-tools-1.js |
| prSteps | 32613 | 1 | — | 0480-tools-1.js |
| prAsk | 32614 | 6 | — | 0480-tools-1.js |
| prAnswer | 32621 | 8 | — | 0480-tools-1.js |
| prParts | 32630 | 7 | — | 0480-tools-1.js |
| prJudge | 32638 | 23 | — | 0480-tools-1.js |
| prHint | 32662 | 11 | — | 0480-tools-1.js |
| prRedo | 32673 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32674 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32675 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32679 | 2 | — | 0480-tools-1.js |
| prIsIT | 32681 | 1 | — | 0480-tools-1.js |
| prSub | 32682 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32683 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32684 | 76 | — | 0480-tools-1.js |
| prAskIT | 32760 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32786 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32798 | 18 | — | 0480-tools-1.js |
| prHintIT | 32817 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32845 | 32 | — | 0480-tools-1.js |
| itGoName | 32993 | 6 | — | 0490-tools-2.js |
| itGo | 32999 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33004 | 23 | — | 0490-tools-2.js |
| openITIndex | 33027 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33041 | 13 | — | 0490-tools-2.js |
| prPrint | 33054 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33064 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33174 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33258 | 1 | — | 0490-tools-2.js |
| cardOf | 33267 | 1 | — | 0490-tools-2.js |
| levelName | 33268 | 1 | — | 0490-tools-2.js |
| openLearn | 33269 | 30 | — | 0490-tools-2.js |
| cardGraph | 33300 | 34 | — | 0490-tools-2.js |
| cardExample | 33338 | 18 | — | 0490-tools-2.js |
| cardSection | 33356 | 1 | — | 0490-tools-2.js |
| symLearned | 33373 | 1 | — | 0490-tools-2.js |
| symDictInto | 33374 | 26 | — | 0490-tools-2.js |
| symExample | 33404 | 7 | — | 0490-tools-2.js |
| symSlider | 33412 | 25 | — | 0490-tools-2.js |
| openSymCard | 33438 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33465 | 33 | — | 0490-tools-2.js |
| openCard | 33499 | 34 | — | 0490-tools-2.js |
| autoArgs | 33534 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33544 | 27 | — | 0490-tools-2.js |
| keyWhere | 33575 | 8 | — | 0490-tools-2.js |
| howShown | 33583 | 1 | — | 0490-tools-2.js |
| howGo | 33584 | 1 | — | 0490-tools-2.js |
| howRow | 33585 | 9 | — | 0490-tools-2.js |
| cardForLine | 33595 | 24 | — | 0490-tools-2.js |
| cardKeys | 33620 | 1 | — | 0490-tools-2.js |
| cardHow | 33625 | 7 | — | 0490-tools-2.js |
| lsE | 33633 | 1 | — | 0490-tools-2.js |
| lsS | 33634 | 1 | — | 0490-tools-2.js |
| lessonFill | 33645 | 10 | — | 0490-tools-2.js |
| prHow | 33656 | 1 | — | 0490-tools-2.js |
| unitSheet | 33659 | 10 | — | 0490-tools-2.js |
| newestLine | 33672 | 1 | — | 0490-tools-2.js |
| openToolId | 33673 | 1 | — | 0490-tools-2.js |
| open3dTry | 33674 | 7 | — | 0490-tools-2.js |
| needLine | 33681 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33682 | 36 | — | 0490-tools-2.js |
| openAppCard | 33718 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33737 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33742 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33750 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33762 | 8 | — | 0500-lists.js |
| openLists | 33770 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33780 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33846 | 2 | — | 0510-result-actions.js |
| copyActs | 33848 | 1 | — | 0510-result-actions.js |
| valueSheet | 33849 | 6 | — | 0510-result-actions.js |
| resultSheet | 33863 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33876 | 7 | — | 0510-result-actions.js |
| keepResult | 33890 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34063 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34268 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34305 | 10 | — | 0520-settings.js |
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
| backupValue | 35805 | 56 | — | 0570-back-pause.js |
| backupCheck | 35864 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35913 | 4 | — | 0570-back-pause.js |
| utf8Size | 35938 | 10 | — | 0570-back-pause.js |
| megabytes | 35948 | 1 | — | 0570-back-pause.js |
| groupedInt | 35949 | 1 | — | 0570-back-pause.js |
| backupOver | 35951 | 35 | — | 0570-back-pause.js |
| backupData | 35987 | 24 | — | 0570-back-pause.js |
| backupExport | 36011 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36048 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36062 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36080 | 13 | — | 0570-back-pause.js |
| backupArrived | 36094 | 7 | — | 0570-back-pause.js |
| backupSheet | 36102 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36132 | 1 | — | 0570-back-pause.js |
| defineEach | 36134 | 12 | — | 0570-back-pause.js |
| backupApply | 36146 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36197 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36198 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36231 | 3 | — | 0580-boot.js |
| activeSkin | 36234 | 1 | — | 0580-boot.js |
| skinFace | 36236 | 6 | — | 0580-boot.js |
| openSettingAt | 36243 | 8 | — | 0580-boot.js |
| openThemes | 36252 | 5 | — | 0580-boot.js |
| closeSkinTip | 36262 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36263 | 21 | skinTip | 0580-boot.js |
| tellBars | 36287 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36297 | 7 | — | 0580-boot.js |
| addKeyHint | 36305 | 4 | — | 0580-boot.js |
| syncKeyHints | 36309 | 6 | — | 0580-boot.js |
| fitKeyHints | 36317 | 13 | — | 0580-boot.js |
| applyTheme | 36331 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36362 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36386 | 20 | — | 0580-boot.js |
| chooseLanguage | 36409 | 5 | — | 0580-boot.js |
| langAutoLabel | 36415 | 5 | — | 0580-boot.js |
| langAutoNote | 36420 | 1 | — | 0580-boot.js |
| setLanguage | 36421 | 25 | — | 0580-boot.js |
| boot | 36470 | 28 | — | 0580-boot.js |
| startupMark | 36503 | 8 | — | 0580-boot.js |
| startEngine | 36511 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
