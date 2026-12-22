# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,571、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22757 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30564 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29593 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24142 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22501 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5133 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27451 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25570 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34066 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16307 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13407 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24787 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21587 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32315 | 193 | tools | 0480-tools-1.js |
| openWhole | 8860 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18901 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20580 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31302 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19667 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16530 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21379 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29193 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11177 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25879 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32073 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17095 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16052 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15806 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14104 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21053 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11339 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1603 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2594 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27685 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1477 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10612 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1610 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2100 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2335 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26052 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7994 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2559 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26180 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29466 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1607 | 46 | 2 | keepLine, releaseKept |
| histSel | 1585 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1612 | 7 | 2 | liveCell, liveCellOff |
| page | 1894 | 7 | 2 | setPage, settingsChanged |
| sugData | 12250 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36199 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1585 | 4 | 2 | closeNews, showNews |
| memory | 1587 | 4 | 2 | memAdd, memOp |
| fromBand | 1613 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5110 | 3 | 2 | commit, commitWork |
| stopping | 5110 | 3 | 2 | commit, commitWork |
| skinTip | 36264 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1585 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1612 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1683 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1611 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5110 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11710 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12250 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34886 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26895 | 4 | 1 | digitsMark |
| histReveal | 1616 | 3 | 1 | revealHistLine |
| pinch | 1743 | 3 | 1 | bindPinch |
| engineName | 34399 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1611 | 2 | 1 | showPreview |
| progEl | 2272 | 2 | 1 | progBand |
| previewTimer | 3153 | 2 | 1 | exprChanged |
| busyTimer | 5110 | 2 | 1 | commitWork |
| flashTimer | 5404 | 2 | 1 | flashRecorded |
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
| engineFormOutside | 4829 | 49 | — | 0100-giac-1.js |
| exactAgain | 4889 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4900 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4937 | 15 | — | 0100-giac-1.js |
| quantityName | 4952 | 1 | — | 0100-giac-1.js |
| dimText | 4954 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4966 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4971 | 25 | — | 0100-giac-1.js |
| showPreview | 5004 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5016 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5017 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5018 | 36 | — | 0100-giac-1.js |
| inchHint | 5057 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5068 | 1 | — | 0100-giac-1.js |
| symbolNote | 5071 | 20 | — | 0100-giac-1.js |
| inchNote | 5091 | 11 | — | 0100-giac-1.js |
| cutMessage | 5103 | 6 | — | 0100-giac-1.js |
| commit | 5121 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5133 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5398 | 1 | — | 0100-giac-1.js |
| keptStale | 5399 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5401 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5405 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5412 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5456 | 19 | — | 0100-giac-1.js |
| releaseKept | 5477 | 31 | kept | 0100-giac-1.js |
| keptCut | 5514 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5562 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5586 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5596 | 16 | — | 0100-giac-1.js |
| definitionMade | 5612 | 27 | — | 0100-giac-1.js |
| setInput | 5639 | 8 | — | 0100-giac-1.js |
| hasAns | 5653 | 1 | — | 0110-giac-2.js |
| ansResolved | 5654 | 13 | — | 0110-giac-2.js |
| ansAgain | 5672 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5696 | 7 | — | 0110-giac-2.js |
| announce | 5727 | 7 | — | 0110-giac-2.js |
| formBoxes | 5760 | 1 | — | 0110-giac-2.js |
| cfRow | 5762 | 1 | — | 0110-giac-2.js |
| cfCol | 5763 | 1 | — | 0110-giac-2.js |
| cfOp | 5764 | 1 | — | 0110-giac-2.js |
| cfBig | 5765 | 1 | — | 0110-giac-2.js |
| cfT | 5766 | 1 | — | 0110-giac-2.js |
| cfLbl | 5767 | 1 | — | 0110-giac-2.js |
| textWidth | 5867 | 1 | — | 0110-giac-2.js |
| cfTeX | 5869 | 1 | — | 0110-giac-2.js |
| renderTeX | 5870 | 4 | — | 0110-giac-2.js |
| scanBox | 5878 | 11 | — | 0110-giac-2.js |
| boxText | 5890 | 5 | — | 0110-giac-2.js |
| isName | 5895 | 1 | — | 0110-giac-2.js |
| asUnknown | 5898 | 5 | — | 0110-giac-2.js |
| formUnknown | 5906 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5908 | 9 | — | 0110-giac-2.js |
| formVar | 5918 | 5 | — | 0110-giac-2.js |
| formValue | 5923 | 10 | — | 0110-giac-2.js |
| eqNames | 5934 | 4 | — | 0110-giac-2.js |
| countEq | 5938 | 1 | — | 0110-giac-2.js |
| formProblems | 5940 | 36 | — | 0110-giac-2.js |
| formMissing | 5977 | 9 | — | 0110-giac-2.js |
| openForm | 5987 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6110 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6172 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6196 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6246 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6250 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6285 | 7 | — | 0110-giac-2.js |
| showCellPos | 6292 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6297 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6325 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6335 | 1 | — | 0110-giac-2.js |
| buildEquations | 6336 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6370 | 2 | — | 0110-giac-2.js |
| removeEquation | 6372 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6383 | 6 | — | 0110-giac-2.js |
| eqSide | 6390 | 5 | — | 0110-giac-2.js |
| solveExpr | 6395 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6409 | 4 | — | 0110-giac-2.js |
| closeForm | 6413 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6425 | 4 | — | 0110-giac-2.js |
| focusBox | 6432 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6441 | 11 | — | 0110-giac-2.js |
| formEnter | 6455 | 17 | — | 0110-giac-2.js |
| formChanged | 6472 | 67 | — | 0110-giac-2.js |
| revealResult | 6543 | 14 | — | 0110-giac-2.js |
| formInsert | 6558 | 17 | — | 0110-giac-2.js |
| formCalculate | 6575 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6608 | 8 | — | 0110-giac-2.js |
| formRestore | 6616 | 8 | — | 0110-giac-2.js |
| formRemember | 6625 | 19 | — | 0110-giac-2.js |
| keepDraft | 6647 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6652 | 5 | — | 0110-giac-2.js |
| formStep | 6658 | 14 | — | 0110-giac-2.js |
| formClear | 6672 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6683 | 23 | — | 0110-giac-2.js |
| matrixCells | 6707 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6717 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6730 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6747 | 11 | — | 0110-giac-2.js |
| pasteValue | 6760 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6768 | 10 | — | 0110-giac-2.js |
| pastedValues | 6779 | 12 | — | 0110-giac-2.js |
| pasteText | 6793 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6799 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6866 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6875 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6904 | 27 | — | 0110-giac-2.js |
| parseBlock | 6931 | 17 | — | 0110-giac-2.js |
| formPaste | 6948 | 42 | — | 0110-giac-2.js |
| splitTop | 6992 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7003 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7046 | 8 | — | 0110-giac-2.js |
| hasX | 7060 | 1 | — | 0110-giac-2.js |
| r6 | 7061 | 1 | — | 0110-giac-2.js |
| eqVars | 7062 | 4 | — | 0110-giac-2.js |
| formGraphable | 7066 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7086 | 11 | — | 0110-giac-2.js |
| around | 7097 | 1 | — | 0110-giac-2.js |
| pairText | 7098 | 1 | — | 0110-giac-2.js |
| formGraph | 7099 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7183 | 11 | — | 0120-giac-3.js |
| plotSystem | 7195 | 15 | — | 0120-giac-3.js |
| matrixRows | 7221 | 15 | — | 0120-giac-3.js |
| graphRoute | 7236 | 32 | — | 0120-giac-3.js |
| graphOf | 7268 | 23 | — | 0120-giac-3.js |
| graphLabel | 7292 | 2 | — | 0120-giac-3.js |
| plottable | 7299 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7308 | 1 | — | 0120-giac-3.js |
| beforeClose | 7310 | 4 | — | 0120-giac-3.js |
| selectBox | 7316 | 17 | — | 0120-giac-3.js |
| firstPart | 7335 | 5 | — | 0120-giac-3.js |
| referenceParts | 7353 | 1 | — | 0120-giac-3.js |
| referenceText | 7354 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7355 | 1 | — | 0120-giac-3.js |
| lineRefs | 7357 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7358 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7380 | 16 | — | 0120-giac-3.js |
| rowValue | 7426 | 7 | — | 0120-giac-3.js |
| insertText | 7436 | 7 | — | 0120-giac-3.js |
| wrapValue | 7443 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7457 | 7 | — | 0120-giac-3.js |
| roundHowText | 7465 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7471 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7496 | 4 | — | 0120-giac-3.js |
| halfUlp | 7501 | 5 | — | 0120-giac-3.js |
| keptValue | 7513 | 7 | — | 0120-giac-3.js |
| applyUnc | 7522 | 10 | — | 0120-giac-3.js |
| settlePM | 7536 | 1 | — | 0120-giac-3.js |
| settleUnc | 7541 | 21 | — | 0120-giac-3.js |
| pmRight | 7580 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7581 | 1 | — | 0120-giac-3.js |
| lossKind | 7582 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7597 | 1 | — | 0120-giac-3.js |
| lossFound | 7600 | 17 | — | 0120-giac-3.js |
| settleLoss | 7619 | 31 | — | 0120-giac-3.js |
| lossPreview | 7652 | 6 | — | 0120-giac-3.js |
| decParts | 7660 | 6 | — | 0120-giac-3.js |
| sigDigits | 7667 | 1 | — | 0120-giac-3.js |
| roundSig | 7669 | 12 | — | 0120-giac-3.js |
| decAgree | 7682 | 7 | — | 0120-giac-3.js |
| curPrecision | 7690 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7694 | 1 | — | 0120-giac-3.js |
| ansBack | 7710 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7728 | 1 | — | 0120-giac-3.js |
| bigGet | 7734 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7737 | 1 | — | 0120-giac-3.js |
| bigTried | 7738 | 1 | — | 0120-giac-3.js |
| hpGet | 7739 | 1 | — | 0120-giac-3.js |
| selUnc | 7743 | 5 | — | 0120-giac-3.js |
| lineUsable | 7749 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7751 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7755 | 5 | — | 0120-giac-3.js |
| refApprox | 7761 | 12 | — | 0120-giac-3.js |
| refineRefs | 7777 | 31 | — | 0120-giac-3.js |
| askExact | 7814 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7821 | 10 | — | 0120-giac-3.js |
| knowSure | 7833 | 17 | — | 0120-giac-3.js |
| sureRefs | 7851 | 1 | — | 0120-giac-3.js |
| lineAgain | 7857 | 1 | — | 0120-giac-3.js |
| bigExact | 7858 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7900 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7912 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7918 | 4 | — | 0120-giac-3.js |
| insertResult | 7923 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7961 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7970 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7972 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7978 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7979 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7987 | 1 | — | 0120-giac-3.js |
| renderHistory | 7995 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8034 | 4 | — | 0120-giac-3.js |
| drawOlder | 8038 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8053 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8057 | 12 | — | 0120-giac-3.js |
| historyItem | 8070 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8133 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8159 | 16 | — | 0120-giac-3.js |
| oneItems | 8181 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8182 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8183 | 11 | — | 0120-giac-3.js |
| oneLines | 8194 | 14 | — | 0120-giac-3.js |
| edgeFade | 8210 | 6 | — | 0120-giac-3.js |
| fadeSel | 8220 | 1 | — | 0120-giac-3.js |
| fadesIn | 8221 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8234 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8243 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8269 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8320 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8321 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8329 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8363 | 92 | — | 0120-giac-3.js |
| functionOfX | 8458 | 8 | — | 0120-giac-3.js |
| outerParens | 8467 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8486 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8545 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8555 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8565 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8578 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8582 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8594 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8607 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8610 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8630 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8636 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8637 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8644 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8673 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8674 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8678 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8698 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8813 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8860 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9049 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9114 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9146 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9167 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10279 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10291 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10314 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10321 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10338 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10342 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10343 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10355 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10366 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10428 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10467 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10596 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10638 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10645 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10646 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10659 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10660 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10661 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10667 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10693 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10701 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10767 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10809 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10818 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10827 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10836 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10846 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10860 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10876 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10881 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10893 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10894 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10896 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10899 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10906 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10918 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10919 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10921 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10930 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10933 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10944 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10945 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10962 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10978 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10993 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11007 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11008 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11010 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11057 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11075 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11083 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11104 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11105 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11116 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11129 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11163 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11177 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11331 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11340 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11358 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11367 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11388 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11394 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11415 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11421 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11431 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11446 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11478 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11483 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11522 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11551 | 17 | — | 0150-a-line-of-the.js |
| panel | 11570 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11615 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11682 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11690 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11711 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11716 | 14 | — | 0160-examples.js |
| runStarter | 11730 | 6 | nextOpts | 0160-examples.js |
| useExample | 11880 | 5 | — | 0160-examples.js |
| openExamples | 11885 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11919 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11954 | 7 | — | 0170-catalogs.js |
| catName | 11998 | 1 | — | 0170-catalogs.js |
| openCatalog | 12117 | 73 | — | 0170-catalogs.js |
| catalogRow | 12190 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12223 | 11 | — | 0170-catalogs.js |
| useItem | 12234 | 5 | — | 0170-catalogs.js |
| unitText | 12276 | 5 | — | 0170-catalogs.js |
| loadSugData | 12281 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12288 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12316 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12332 | 15 | — | 0170-catalogs.js |
| unitsIn | 12349 | 14 | — | 0170-catalogs.js |
| unitNote | 12363 | 1 | — | 0170-catalogs.js |
| conversionChips | 12379 | 13 | — | 0170-catalogs.js |
| nameChips | 12394 | 40 | — | 0170-catalogs.js |
| unitCategory | 12435 | 4 | — | 0170-catalogs.js |
| showSuggest | 12439 | 11 | — | 0170-catalogs.js |
| applySuggest | 12451 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12472 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12514 | 62 | — | 0170-catalogs.js |
| argContext | 12581 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12599 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12635 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12663 | 1 | — | 0180-plot.js |
| topParts | 12665 | 12 | — | 0180-plot.js |
| topEquals | 12678 | 9 | — | 0180-plot.js |
| lineItems | 12690 | 28 | — | 0180-plot.js |
| equal2dKey | 12722 | 1 | — | 0180-plot.js |
| equal2dFor | 12723 | 9 | — | 0180-plot.js |
| plotItems | 12732 | 7 | — | 0180-plot.js |
| itemDefines | 12742 | 1 | — | 0180-plot.js |
| boxKind | 12756 | 1 | — | 0180-plot.js |
| tRange | 12758 | 1 | — | 0180-plot.js |
| sampleCurve | 12760 | 27 | — | 0180-plot.js |
| marchCells | 12789 | 48 | — | 0180-plot.js |
| gridAxis | 12837 | 1 | — | 0180-plot.js |
| computeImplicit | 12839 | 50 | — | 0180-plot.js |
| implicitWindow | 12890 | 8 | — | 0180-plot.js |
| shownExpr | 12901 | 1 | — | 0180-plot.js |
| setItems | 12902 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12943 | 1 | — | 0190-sliders.js |
| sliderLetters | 12945 | 13 | — | 0190-sliders.js |
| withSliders | 12959 | 4 | — | 0190-sliders.js |
| sliderOf | 12966 | 9 | — | 0190-sliders.js |
| sliderSet | 12975 | 5 | — | 0190-sliders.js |
| sliderValues | 12980 | 5 | — | 0190-sliders.js |
| sliderShown | 12985 | 1 | — | 0190-sliders.js |
| sliderBox | 12988 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13114 | 22 | — | 0190-sliders.js |
| sliderGif | 13138 | 39 | — | 0190-sliders.js |
| frameWithBand | 13178 | 12 | — | 0190-sliders.js |
| closedCurve | 13192 | 6 | — | 0190-sliders.js |
| selfCrossings | 13204 | 35 | — | 0190-sliders.js |
| crossesItself | 13239 | 38 | — | 0190-sliders.js |
| overlapShare | 13280 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13316 | 1 | — | 0190-sliders.js |
| curveValue | 13317 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13333 | 23 | — | 0190-sliders.js |
| computeCurves | 13356 | 12 | — | 0190-sliders.js |
| curvesBox | 13369 | 8 | — | 0190-sliders.js |
| drawCurves | 13377 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13397 | 10 | — | 0190-sliders.js |
| openPlot | 13407 | 200 | — | 0190-sliders.js |
| openPlotWith | 13615 | 30 | — | 0190-sliders.js |
| askEngine | 13651 | 4 | — | 0190-sliders.js |
| numValue | 13659 | 4 | — | 0190-sliders.js |
| exactText | 13664 | 4 | — | 0190-sliders.js |
| withoutC | 13671 | 8 | — | 0190-sliders.js |
| applyPending | 13680 | 45 | — | 0190-sliders.js |
| compute | 13725 | 98 | — | 0190-sliders.js |
| autoView | 13823 | 50 | — | 0190-sliders.js |
| ctlRoom | 13874 | 4 | — | 0190-sliders.js |
| withoutRoom | 13879 | 5 | — | 0190-sliders.js |
| gifRoom | 13885 | 5 | — | 0190-sliders.js |
| niceStep | 13890 | 6 | — | 0190-sliders.js |
| engineNum | 13897 | 3 | — | 0190-sliders.js |
| fmt | 13901 | 7 | — | 0190-sliders.js |
| gridValues | 13910 | 8 | — | 0190-sliders.js |
| viewOk | 13919 | 4 | — | 0190-sliders.js |
| draw | 13923 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14034 | 27 | — | 0190-sliders.js |
| shortValue | 14063 | 10 | — | 0190-sliders.js |
| zoom | 14073 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14104 | 134 | — | 0190-sliders.js |
| showPoint | 14238 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14264 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14312 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14313 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14318 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14334 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14338 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14339 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14354 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14383 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14393 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14414 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14470 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14471 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14473 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14477 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14488 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14499 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14510 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14535 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14550 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14571 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14578 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14585 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14604 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14624 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14637 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14664 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14666 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14671 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14694 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14713 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14736 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14742 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14750 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14769 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14800 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14812 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14825 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14827 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14832 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14838 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14839 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14841 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14842 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14849 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14867 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14894 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14962 | 56 | — | 0230-area.js |
| syncAreaBox | 15019 | 8 | — | 0230-area.js |
| setAreaOpen | 15029 | 11 | — | 0230-area.js |
| revToggled | 15042 | 11 | — | 0230-area.js |
| revFailed | 15061 | 6 | — | 0230-area.js |
| revLit | 15067 | 1 | — | 0230-area.js |
| revTo3d | 15068 | 25 | — | 0230-area.js |
| revHint | 15095 | 13 | — | 0230-area.js |
| revReady | 15110 | 7 | — | 0230-area.js |
| buildShapes | 15121 | 27 | — | 0230-area.js |
| buildShapes2d | 15148 | 1 | — | 0230-area.js |
| drawShape2d | 15151 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15162 | 19 | — | 0230-area.js |
| areaG | 15181 | 1 | — | 0230-area.js |
| areaTyped | 15185 | 1 | — | 0230-area.js |
| areaPairChanged | 15186 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15256 | 16 | — | 0230-area.js |
| findCrossings | 15276 | 34 | — | 0230-area.js |
| crossingsOver | 15313 | 12 | — | 0230-area.js |
| niceNumber | 15327 | 14 | — | 0230-area.js |
| short | 15341 | 1 | — | 0230-area.js |
| numberPart | 15343 | 4 | — | 0230-area.js |
| splitRoots | 15348 | 8 | — | 0230-area.js |
| computeArea | 15359 | 10 | — | 0230-area.js |
| areaKey | 15370 | 4 | — | 0230-area.js |
| showAreaMode | 15374 | 7 | — | 0230-area.js |
| setAreaMode | 15381 | 11 | — | 0230-area.js |
| revealArea | 15393 | 9 | — | 0230-area.js |
| computeAreaOnly | 15403 | 75 | — | 0230-area.js |
| seriesY | 15480 | 11 | — | 0230-area.js |
| drawArea | 15491 | 88 | — | 0230-area.js |
| fmtK | 15580 | 5 | — | 0230-area.js |
| revState | 15586 | 4 | — | 0230-area.js |
| revUndoable | 15590 | 12 | — | 0230-area.js |
| revRestore | 15602 | 7 | — | 0230-area.js |
| revOpen | 15610 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15629 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15630 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15632 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15637 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15649 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15652 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15666 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15700 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15707 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15715 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15735 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15745 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15749 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15804 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15806 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15944 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15971 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16052 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16196 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16228 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16241 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16257 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16258 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16260 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16272 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16285 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16292 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16296 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16307 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16513 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16530 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16696 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16714 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16717 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16741 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16761 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16768 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16793 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16806 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16872 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16986 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17021 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17034 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17064 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17086 | 1 | — | 0260-volume.js |
| shapeTo3d | 17088 | 7 | — | 0260-volume.js |
| buildVolume3d | 17095 | 143 | — | 0260-volume.js |
| volumeAuto | 17240 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17252 | 6 | — | 0260-volume.js |
| drawSphere | 17260 | 25 | — | 0260-volume.js |
| clearVolume | 17286 | 8 | — | 0260-volume.js |
| setVolumeShade | 17296 | 15 | — | 0260-volume.js |
| solidNow | 17319 | 7 | — | 0260-volume.js |
| showSolidValues | 17326 | 17 | — | 0260-volume.js |
| solidRefresh | 17344 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17349 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17356 | 30 | — | 0260-volume.js |
| volumeSetup | 17387 | 10 | — | 0260-volume.js |
| realRegion | 17407 | 10 | — | 0260-volume.js |
| findRealRegion | 17417 | 58 | — | 0260-volume.js |
| signChanges | 17476 | 9 | — | 0260-volume.js |
| polar | 17485 | 1 | — | 0260-volume.js |
| regionExpr | 17488 | 6 | — | 0260-volume.js |
| regionNumeric | 17496 | 10 | — | 0260-volume.js |
| regionDigits | 17507 | 1 | — | 0260-volume.js |
| regionExact | 17513 | 1 | — | 0260-volume.js |
| regionIntegral | 17516 | 9 | — | 0260-volume.js |
| aboutValue | 17526 | 1 | — | 0260-volume.js |
| computeVolume | 17529 | 32 | — | 0260-volume.js |
| encOffer | 17564 | 9 | — | 0260-volume.js |
| computeSurface | 17575 | 64 | — | 0260-volume.js |
| encD | 17662 | 1 | — | 0260-volume.js |
| encGrid | 17664 | 5 | — | 0260-volume.js |
| encParts | 17670 | 22 | — | 0260-volume.js |
| encEdge | 17694 | 14 | — | 0260-volume.js |
| nearSimples | 17709 | 12 | — | 0260-volume.js |
| nearSimple | 17721 | 1 | — | 0260-volume.js |
| shiftSq | 17723 | 1 | — | 0260-volume.js |
| encValues | 17725 | 1 | — | 0260-volume.js |
| encRound | 17727 | 39 | — | 0260-volume.js |
| encRect | 17768 | 33 | — | 0260-volume.js |
| encSum | 17803 | 28 | — | 0260-volume.js |
| encNumeric | 17833 | 6 | — | 0260-volume.js |
| encText | 17840 | 12 | — | 0260-volume.js |
| encExpr | 17854 | 13 | — | 0260-volume.js |
| encIntegral | 17869 | 20 | — | 0260-volume.js |
| encRegion | 17892 | 34 | — | 0260-volume.js |
| computeEnclosed | 17927 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18017 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18018 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18031 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18043 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18066 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18165 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18237 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18254 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18254 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18256 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18263 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18278 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18286 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18292 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18326 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18336 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18348 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18432 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18438 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18447 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18520 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18522 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18531 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18556 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18587 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18653 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18673 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18686 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18697 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18698 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18704 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18754 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18755 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18761 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18785 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18794 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18825 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18832 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18835 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18842 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18860 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18864 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18888 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18895 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18900 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18901 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19085 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19098 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19148 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19156 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19172 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19206 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19224 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19225 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19232 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19238 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19250 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19255 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19270 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19289 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19310 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19360 | 10 | — | 0290-3d-plot-1.js |
| labText | 19371 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19374 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19375 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19386 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19401 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19406 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19425 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19440 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19469 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19471 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19473 | 1 | — | 0290-3d-plot-1.js |
| digits | 19475 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19485 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19489 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19496 | 29 | — | 0290-3d-plot-1.js |
| digText | 19526 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19535 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19537 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19539 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19543 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19555 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19635 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19644 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19660 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19667 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19840 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19867 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19896 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19917 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19929 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19942 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19955 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20015 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20018 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20047 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20125 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20156 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20198 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20244 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20251 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20257 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20266 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20271 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20277 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20278 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20279 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20283 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20284 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20285 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20293 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20345 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20369 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20426 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20456 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20487 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20511 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20518 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20573 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20580 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20791 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20810 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20853 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20856 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20857 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20859 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20863 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20869 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20984 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21033 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21053 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21188 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21201 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21258 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21379 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21544 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21587 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21787 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21808 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21810 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21821 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21840 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21871 | 1 | — | 0310-3d-plot-3.js |
| pp | 21873 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21876 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21883 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21893 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21900 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21938 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21978 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21986 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21993 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22023 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22025 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22032 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22049 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22063 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22138 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22253 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22323 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22352 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22405 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22430 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22489 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22501 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22753 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22757 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23540 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23553 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23574 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23605 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23826 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23828 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23838 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23844 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23850 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23862 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23908 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23922 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23942 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23965 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23989 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24010 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24025 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24045 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24070 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24080 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24103 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24116 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24142 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24672 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24678 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24680 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24699 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24757 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24761 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24767 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24775 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24787 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24990 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24993 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24996 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24997 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24998 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25024 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25031 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25043 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25052 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25072 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25095 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25101 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25105 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25124 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25162 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25206 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25240 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25242 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25243 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25251 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25263 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25276 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25288 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25299 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25318 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25331 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25353 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25360 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25372 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25377 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25422 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25450 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25465 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25502 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25570 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25783 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25808 | 14 | — | 0380-user-definitions.js |
| noteNames | 25823 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25839 | 26 | — | 0380-user-definitions.js |
| renameDef | 25869 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25878 | 1 | — | 0380-user-definitions.js |
| openDefs | 25879 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26026 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26034 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26053 | 9 | — | 0390-exchange-rates.js |
| openRates | 26062 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26096 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26106 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26107 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26116 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26127 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26137 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26181 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26202 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26214 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26227 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26240 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26241 | 28 | — | 0400-history-search-selection.js |
| selKey | 26274 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26275 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26299 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26324 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26332 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26360 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26368 | 12 | — | 0400-history-search-selection.js |
| selMore | 26380 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26453 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26458 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26470 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26471 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26487 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26496 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26521 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26546 | 12 | — | 0410-memory-keys.js |
| showMemory | 26558 | 6 | — | 0410-memory-keys.js |
| memOp | 26570 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26587 | 3 | — | 0410-memory-keys.js |
| memAdd | 26590 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26640 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26657 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26667 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26673 | 5 | — | 0420-what-is-new.js |
| closeNews | 26680 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26681 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26726 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26749 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26750 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26753 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26764 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26766 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26795 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26805 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26810 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26819 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26869 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26871 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26887 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26896 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26905 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26923 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26945 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26963 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26972 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26989 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26992 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26998 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27007 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27017 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27028 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27052 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27073 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27074 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27088 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27094 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27100 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27115 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27219 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27226 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27254 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27260 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27269 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27276 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27285 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27290 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27295 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27296 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27297 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27306 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27311 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27322 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27329 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27353 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27356 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27373 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27404 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27411 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27414 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27417 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27421 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27432 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27451 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27670 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27688 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27690 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27698 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27701 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27710 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27717 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27724 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27752 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27753 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27757 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27769 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27783 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27845 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27878 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27967 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27980 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28013 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28076 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28078 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28114 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28123 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28124 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28126 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28145 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28147 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28160 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28174 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28235 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28245 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28255 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28358 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28433 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28483 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28556 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28596 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28601 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28607 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28665 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28674 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28694 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28696 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28698 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28701 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28702 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28748 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28767 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28773 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28779 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28825 | 1 | — | 0450-conversion.js |
| fuelFrom | 28826 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28829 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28848 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28850 | 5 | — | 0460-statistics-1.js |
| statNum | 28856 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28871 | 5 | — | 0460-statistics-1.js |
| statVal | 28880 | 4 | — | 0460-statistics-1.js |
| statPlain | 28892 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28903 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28915 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28927 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28940 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28947 | 4 | — | 0460-statistics-1.js |
| statMedian | 28957 | 1 | — | 0460-statistics-1.js |
| statSum | 28961 | 5 | — | 0460-statistics-1.js |
| statOne | 28967 | 17 | — | 0460-statistics-1.js |
| allSame | 28987 | 1 | — | 0460-statistics-1.js |
| statLine | 28990 | 17 | — | 0460-statistics-1.js |
| statR2 | 29009 | 10 | — | 0460-statistics-1.js |
| statModels | 29020 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29139 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29149 | 14 | — | 0460-statistics-1.js |
| slipKey | 29191 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29193 | 155 | — | 0460-statistics-1.js |
| importDecode | 29363 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29380 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29401 | 7 | — | 0460-statistics-1.js |
| importParse | 29409 | 33 | — | 0460-statistics-1.js |
| importFailText | 29442 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29453 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29468 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29543 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29567 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29573 | 2 | — | 0460-statistics-1.js |
| noteWord | 29577 | 1 | — | 0460-statistics-1.js |
| noteUses | 29579 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29593 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30269 | 9 | — | 0460-statistics-1.js |
| DISTS | 30279 | 7 | — | 0460-statistics-1.js |
| distCheck | 30288 | 7 | — | 0460-statistics-1.js |
| distPdf | 30296 | 14 | — | 0460-statistics-1.js |
| distMoments | 30331 | 7 | — | 0470-statistics-2.js |
| distRange | 30338 | 8 | — | 0470-statistics-2.js |
| distExpr | 30352 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30369 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30412 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30440 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30456 | 8 | — | 0470-statistics-2.js |
| tickNum | 30464 | 1 | — | 0470-statistics-2.js |
| binStep | 30468 | 10 | — | 0470-statistics-2.js |
| statPoly | 30479 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30500 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30502 | 1 | — | 0470-statistics-2.js |
| statsNow | 30508 | 1 | — | 0470-statistics-2.js |
| statsWith | 30515 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30527 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30550 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30564 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31302 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31684 | 1 | — | 0480-tools-1.js |
| toolMatches | 31685 | 6 | — | 0480-tools-1.js |
| toolTexts | 31696 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31709 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31718 | 4 | — | 0480-tools-1.js |
| toolMoment | 31727 | 1 | — | 0480-tools-1.js |
| toolCopy | 31728 | 1 | — | 0480-tools-1.js |
| toolKeep | 31729 | 1 | — | 0480-tools-1.js |
| toolMemo | 31731 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31732 | 1 | — | 0480-tools-1.js |
| itApi | 31733 | 8 | — | 0480-tools-1.js |
| loadCAD | 31742 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31748 | 4 | — | 0480-tools-1.js |
| cadApi | 31752 | 12 | — | 0480-tools-1.js |
| openCAD | 31764 | 4 | — | 0480-tools-1.js |
| pickCad | 31770 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31795 | 8 | — | 0480-tools-1.js |
| cadArrived | 31803 | 26 | — | 0480-tools-1.js |
| loadAR | 31830 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31833 | 4 | — | 0480-tools-1.js |
| arApi | 31839 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31846 | 3 | — | 0480-tools-1.js |
| loadTech | 31852 | 4 | — | 0480-tools-1.js |
| jsonOf | 31856 | 1 | — | 0480-tools-1.js |
| techApi | 31857 | 23 | — | 0480-tools-1.js |
| openTech | 31880 | 3 | — | 0480-tools-1.js |
| addToolLine | 31885 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31899 | 1 | — | 0480-tools-1.js |
| itKindOf | 31904 | 15 | — | 0480-tools-1.js |
| itWork | 31919 | 4 | — | 0480-tools-1.js |
| itPreview | 31924 | 8 | — | 0480-tools-1.js |
| itCommit | 31933 | 8 | — | 0480-tools-1.js |
| updateItBand | 31944 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31960 | 3 | — | 0480-tools-1.js |
| useTool | 31963 | 11 | — | 0480-tools-1.js |
| toolRow | 31974 | 5 | — | 0480-tools-1.js |
| openTools | 31979 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32045 | 2 | — | 0480-tools-1.js |
| PV | 32048 | 23 | — | 0480-tools-1.js |
| PHYS | 32073 | 144 | — | 0480-tools-1.js |
| sigDigits | 32218 | 8 | — | 0480-tools-1.js |
| sigRound | 32228 | 13 | — | 0480-tools-1.js |
| unitShow | 32242 | 1 | — | 0480-tools-1.js |
| supNum | 32243 | 1 | — | 0480-tools-1.js |
| unitDim | 32246 | 8 | — | 0480-tools-1.js |
| physValue | 32256 | 11 | — | 0480-tools-1.js |
| physParse | 32268 | 6 | — | 0480-tools-1.js |
| physSolve | 32275 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32315 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32516 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32517 | 1 | — | 0480-tools-1.js |
| prRng | 32520 | 5 | — | 0480-tools-1.js |
| prGcd | 32525 | 1 | — | 0480-tools-1.js |
| prQ | 32526 | 1 | — | 0480-tools-1.js |
| prQtext | 32527 | 1 | — | 0480-tools-1.js |
| prPoly | 32530 | 9 | — | 0480-tools-1.js |
| prMake | 32540 | 75 | — | 0480-tools-1.js |
| prSteps | 32616 | 1 | — | 0480-tools-1.js |
| prAsk | 32617 | 6 | — | 0480-tools-1.js |
| prAnswer | 32624 | 8 | — | 0480-tools-1.js |
| prParts | 32633 | 7 | — | 0480-tools-1.js |
| prJudge | 32641 | 23 | — | 0480-tools-1.js |
| prHint | 32665 | 11 | — | 0480-tools-1.js |
| prRedo | 32676 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32677 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32678 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32682 | 2 | — | 0480-tools-1.js |
| prIsIT | 32684 | 1 | — | 0480-tools-1.js |
| prSub | 32685 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32686 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32687 | 76 | — | 0480-tools-1.js |
| prAskIT | 32763 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32789 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32801 | 18 | — | 0480-tools-1.js |
| prHintIT | 32820 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32848 | 32 | — | 0480-tools-1.js |
| itGoName | 32996 | 6 | — | 0490-tools-2.js |
| itGo | 33002 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33007 | 23 | — | 0490-tools-2.js |
| openITIndex | 33030 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33044 | 13 | — | 0490-tools-2.js |
| prPrint | 33057 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33067 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33177 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33261 | 1 | — | 0490-tools-2.js |
| cardOf | 33270 | 1 | — | 0490-tools-2.js |
| levelName | 33271 | 1 | — | 0490-tools-2.js |
| openLearn | 33272 | 30 | — | 0490-tools-2.js |
| cardGraph | 33303 | 34 | — | 0490-tools-2.js |
| cardExample | 33341 | 18 | — | 0490-tools-2.js |
| cardSection | 33359 | 1 | — | 0490-tools-2.js |
| symLearned | 33376 | 1 | — | 0490-tools-2.js |
| symDictInto | 33377 | 26 | — | 0490-tools-2.js |
| symExample | 33407 | 7 | — | 0490-tools-2.js |
| symSlider | 33415 | 25 | — | 0490-tools-2.js |
| openSymCard | 33441 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33468 | 33 | — | 0490-tools-2.js |
| openCard | 33502 | 34 | — | 0490-tools-2.js |
| autoArgs | 33537 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33547 | 27 | — | 0490-tools-2.js |
| keyWhere | 33578 | 8 | — | 0490-tools-2.js |
| howShown | 33586 | 1 | — | 0490-tools-2.js |
| howGo | 33587 | 1 | — | 0490-tools-2.js |
| howRow | 33588 | 9 | — | 0490-tools-2.js |
| cardForLine | 33598 | 24 | — | 0490-tools-2.js |
| cardKeys | 33623 | 1 | — | 0490-tools-2.js |
| cardHow | 33628 | 7 | — | 0490-tools-2.js |
| lsE | 33636 | 1 | — | 0490-tools-2.js |
| lsS | 33637 | 1 | — | 0490-tools-2.js |
| lessonFill | 33648 | 10 | — | 0490-tools-2.js |
| prHow | 33659 | 1 | — | 0490-tools-2.js |
| unitSheet | 33662 | 10 | — | 0490-tools-2.js |
| newestLine | 33675 | 1 | — | 0490-tools-2.js |
| openToolId | 33676 | 1 | — | 0490-tools-2.js |
| open3dTry | 33677 | 7 | — | 0490-tools-2.js |
| needLine | 33684 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33685 | 36 | — | 0490-tools-2.js |
| openAppCard | 33721 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33740 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33745 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33753 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33765 | 8 | — | 0500-lists.js |
| openLists | 33773 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33783 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33849 | 2 | — | 0510-result-actions.js |
| copyActs | 33851 | 1 | — | 0510-result-actions.js |
| valueSheet | 33852 | 6 | — | 0510-result-actions.js |
| resultSheet | 33866 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33879 | 7 | — | 0510-result-actions.js |
| keepResult | 33893 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34066 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34271 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34308 | 10 | — | 0520-settings.js |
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
| backupValue | 35808 | 56 | — | 0570-back-pause.js |
| backupCheck | 35867 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35916 | 4 | — | 0570-back-pause.js |
| utf8Size | 35941 | 10 | — | 0570-back-pause.js |
| megabytes | 35951 | 1 | — | 0570-back-pause.js |
| groupedInt | 35952 | 1 | — | 0570-back-pause.js |
| backupOver | 35954 | 35 | — | 0570-back-pause.js |
| backupData | 35990 | 24 | — | 0570-back-pause.js |
| backupExport | 36014 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36051 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36065 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36083 | 13 | — | 0570-back-pause.js |
| backupArrived | 36097 | 7 | — | 0570-back-pause.js |
| backupSheet | 36105 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36135 | 1 | — | 0570-back-pause.js |
| defineEach | 36137 | 12 | — | 0570-back-pause.js |
| backupApply | 36149 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36200 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36201 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36234 | 3 | — | 0580-boot.js |
| activeSkin | 36237 | 1 | — | 0580-boot.js |
| skinFace | 36239 | 6 | — | 0580-boot.js |
| openSettingAt | 36246 | 8 | — | 0580-boot.js |
| openThemes | 36255 | 5 | — | 0580-boot.js |
| closeSkinTip | 36265 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36266 | 21 | skinTip | 0580-boot.js |
| tellBars | 36290 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36300 | 7 | — | 0580-boot.js |
| addKeyHint | 36308 | 4 | — | 0580-boot.js |
| syncKeyHints | 36312 | 6 | — | 0580-boot.js |
| fitKeyHints | 36320 | 13 | — | 0580-boot.js |
| applyTheme | 36334 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36365 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36389 | 20 | — | 0580-boot.js |
| chooseLanguage | 36412 | 5 | — | 0580-boot.js |
| langAutoLabel | 36418 | 5 | — | 0580-boot.js |
| langAutoNote | 36423 | 1 | — | 0580-boot.js |
| setLanguage | 36424 | 25 | — | 0580-boot.js |
| boot | 36473 | 28 | — | 0580-boot.js |
| startupMark | 36506 | 8 | — | 0580-boot.js |
| startEngine | 36514 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
