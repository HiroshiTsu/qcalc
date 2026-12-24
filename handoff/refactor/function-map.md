# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,735、ページの関数の一番上の関数 1,627、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22814 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30700 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29731 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24201 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5064 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22558 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25637 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27598 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13435 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34226 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16366 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24853 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21644 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32465 | 193 | tools | 0480-tools-1.js |
| openWhole | 8814 | 188 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18962 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31442 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20637 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19728 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16589 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21436 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29331 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11171 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32218 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17152 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25990 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16111 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4540 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15863 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14138 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11334 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1745 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2743 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27832 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1611 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10550 | 36 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1752 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2245 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2481 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26160 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7942 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2708 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26288 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29604 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1749 | 49 | 2 | keepLine, releaseKept |
| histSel | 1727 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1754 | 7 | 2 | liveCell, liveCellOff |
| page | 2036 | 7 | 2 | setPage, settingsChanged |
| sugData | 12256 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1729 | 5 | 2 | memAdd, memOp |
| backupTip | 36363 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1727 | 4 | 2 | closeNews, showNews |
| fromBand | 1755 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5030 | 4 | 2 | commit, commitWork |
| ansLater | 578 | 3 | 2 | ansAgain, ansBack |
| committing | 5030 | 3 | 2 | commit, commitWork |
| skinTip | 36428 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1727 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1754 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1825 | 2 | 2 | autoFold, foldKeys |
| refitT | 798 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 879 | 1 | 2 | openSettings, saveSettings |
| livePending | 1753 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5030 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11713 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12256 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35075 | 1 | 2 | clearHistImport, importHistory |
| S | 847 | 81 | 1 | openSettings |
| NF | 918 | 44 | 1 | applyNumFmt |
| commaMode | 918 | 34 | 1 | applyNumFmt |
| engineReady | 3317 | 11 | 1 | startEngine |
| ansNos | 1628 | 9 | 1 | setAnsNos |
| PRO | 1177 | 6 | 1 | proChanged |
| keysFolded | 2289 | 6 | 1 | foldKeys |
| dualKeys | 2245 | 5 | 1 | applyDualKeys |
| histTouching | 1768 | 4 | 1 | histTouchEnd |
| rpnKeys | 2198 | 4 | 1 | buildKeypad |
| digitsSeen | 27036 | 4 | 1 | digitsMark |
| histReveal | 1758 | 3 | 1 | revealHistLine |
| pinch | 1885 | 3 | 1 | bindPinch |
| engineName | 34588 | 3 | 1 | startEngine |
| toastTimer | 368 | 2 | 1 | toast |
| ansFromPage | 588 | 2 | 1 | setAnsFromPage |
| liveRes | 1753 | 2 | 1 | showPreview |
| progEl | 2417 | 2 | 1 | progBand |
| rpnEl | 2616 | 2 | 1 | rpnPaint |
| previewTimer | 3317 | 2 | 1 | exprChanged |
| busyTimer | 5030 | 2 | 1 | commitWork |
| flashTimer | 5347 | 2 | 1 | flashRecorded |
| heldTimer | 399 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 353 | 1 | — | 0020-helpers.js |
| trf | 356 | 1 | — | 0020-helpers.js |
| debounce | 361 | 1 | — | 0020-helpers.js |
| vibrate | 362 | 1 | — | 0020-helpers.js |
| own | 366 | 1 | — | 0020-helpers.js |
| toast | 371 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 400 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 405 | 4 | — | 0020-helpers.js |
| copyText | 411 | 4 | — | 0020-helpers.js |
| openUrl | 415 | 4 | — | 0020-helpers.js |
| manualLang | 429 | 1 | — | 0020-helpers.js |
| manualUrl | 430 | 1 | — | 0020-helpers.js |
| manualPdf | 431 | 1 | — | 0020-helpers.js |
| loadManual | 432 | 11 | — | 0020-helpers.js |
| openManualWeb | 444 | 4 | — | 0020-helpers.js |
| openManual | 449 | 13 | — | 0020-helpers.js |
| renderManual | 462 | 32 | — | 0020-helpers.js |
| manualGo | 494 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 594 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 776 | 1 | — | 0040-settings.js |
| clampText | 777 | 1 | — | 0040-settings.js |
| textFactor | 778 | 1 | — | 0040-settings.js |
| textScale | 779 | 1 | — | 0040-settings.js |
| histScale | 780 | 1 | — | 0040-settings.js |
| wrapMode | 788 | 1 | — | 0040-settings.js |
| wrapChars | 789 | 1 | — | 0040-settings.js |
| applyWrap | 790 | 5 | — | 0040-settings.js |
| applyTextSize | 799 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 815 | 5 | refitT | 0040-settings.js |
| setTextFactor | 822 | 8 | — | 0040-settings.js |
| saveSettings | 880 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 900 | 4 | — | 0050-number-format.js |
| localeFormat | 907 | 11 | — | 0050-number-format.js |
| groupLike | 925 | 14 | — | 0050-number-format.js |
| applyNumFmt | 940 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 972 | 14 | — | 0050-number-format.js |
| isDigit | 986 | 1 | — | 0050-number-format.js |
| ungroupDots | 992 | 5 | — | 0050-number-format.js |
| toInternal | 997 | 10 | — | 0050-number-format.js |
| basedPoint | 1008 | 1 | — | 0050-number-format.js |
| toDisplay | 1011 | 1 | — | 0050-number-format.js |
| answerDisplay | 1013 | 1 | — | 0050-number-format.js |
| withSigns | 1014 | 9 | — | 0050-number-format.js |
| mathSource | 1040 | 13 | — | 0050-number-format.js |
| commaMath | 1054 | 17 | — | 0050-number-format.js |
| decSign | 1072 | 1 | — | 0050-number-format.js |
| digitSpaces | 1084 | 23 | — | 0050-number-format.js |
| groupedRun | 1110 | 11 | — | 0050-number-format.js |
| barsProblem | 1124 | 5 | — | 0050-number-format.js |
| formatProblem | 1130 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1178 | 8 | — | 0060-pro.js |
| proOffered | 1186 | 1 | — | 0060-pro.js |
| hasPro | 1187 | 1 | — | 0060-pro.js |
| proGate | 1258 | 6 | — | 0060-pro.js |
| maxPrecision | 1264 | 1 | — | 0060-pro.js |
| try3dLeft | 1274 | 4 | — | 0060-pro.js |
| can3d | 1278 | 1 | — | 0060-pro.js |
| may3d | 1280 | 1 | — | 0060-pro.js |
| open3dOk | 1282 | 6 | — | 0060-pro.js |
| startTry3d | 1288 | 6 | — | 0060-pro.js |
| endTry3d | 1295 | 7 | — | 0060-pro.js |
| showTry3d | 1302 | 1 | — | 0060-pro.js |
| trycadLeft | 1307 | 1 | — | 0060-pro.js |
| trycadMark | 1311 | 1 | — | 0060-pro.js |
| trycadWasOn | 1312 | 1 | — | 0060-pro.js |
| cadOk | 1313 | 12 | — | 0060-pro.js |
| endTrycad | 1325 | 6 | — | 0060-pro.js |
| left3d | 1333 | 6 | — | 0060-pro.js |
| reviewApi | 1363 | 4 | — | 0060-pro.js |
| reviewRec | 1367 | 1 | — | 0060-pro.js |
| installTime | 1375 | 6 | — | 0060-pro.js |
| reviewWhy | 1382 | 22 | — | 0060-pro.js |
| reviewMoment | 1405 | 6 | — | 0060-pro.js |
| askReview | 1411 | 6 | — | 0060-pro.js |
| reviewNote | 1417 | 1 | — | 0060-pro.js |
| noteUse | 1423 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1428 | 9 | — | 0060-pro.js |
| reviewDone | 1438 | 7 | — | 0060-pro.js |
| decimalsOnly | 1452 | 1 | — | 0060-pro.js |
| optsFor | 1453 | 4 | — | 0060-pro.js |
| addNotes | 1460 | 4 | — | 0060-pro.js |
| exactBeside | 1467 | 4 | — | 0060-pro.js |
| plainerForms | 1471 | 17 | — | 0060-pro.js |
| engineOpts | 1488 | 7 | — | 0060-pro.js |
| timeLimit | 1518 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1536 | 14 | — | 0070-history.js |
| histLineCheck | 1576 | 16 | — | 0070-history.js |
| validAnsNo | 1592 | 1 | — | 0070-history.js |
| histNoOf | 1610 | 1 | — | 0070-history.js |
| numberLines | 1613 | 6 | histNo | 0070-history.js |
| ansSkip | 1627 | 1 | — | 0070-history.js |
| setAnsNos | 1636 | 4 | ansNos | 0070-history.js |
| ansOf | 1642 | 13 | — | 0070-history.js |
| ansFollowHistory | 1657 | 13 | — | 0070-history.js |
| ansNowIndex | 1671 | 6 | — | 0070-history.js |
| ansNowAt | 1678 | 6 | — | 0070-history.js |
| toAsk | 1699 | 1 | — | 0070-history.js |
| askUses | 1700 | 16 | — | 0070-history.js |
| saveHistoryNow | 1717 | 1 | — | 0070-history.js |
| trimHistory | 1720 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1779 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1785 | 1 | — | 0080-elements-1.js |
| histUser | 1786 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1787 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1813 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1828 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1839 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1861 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1867 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1886 | 1 | — | 0080-elements-1.js |
| pinchApply | 1889 | 9 | — | 0080-elements-1.js |
| freezeLong | 1902 | 9 | — | 0080-elements-1.js |
| thawLong | 1911 | 1 | — | 0080-elements-1.js |
| bindPinch | 1912 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2022 | 1 | — | 0080-elements-1.js |
| makeKey | 2061 | 44 | — | 0080-elements-1.js |
| bindPress | 2108 | 26 | — | 0080-elements-1.js |
| openVarPop | 2137 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2149 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2155 | 1 | — | 0080-elements-1.js |
| symPage | 2159 | 23 | — | 0080-elements-1.js |
| symFields | 2183 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2199 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2247 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2270 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2271 | 12 | — | 0080-elements-1.js |
| foldKeys | 2290 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2306 | 35 | — | 0080-elements-1.js |
| setPage | 2341 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2354 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2367 | 9 | — | 0080-elements-1.js |
| progOn | 2387 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2388 | 4 | — | 0080-elements-1.js |
| progType | 2393 | 7 | — | 0080-elements-1.js |
| progInt | 2401 | 5 | — | 0080-elements-1.js |
| progParts | 2406 | 11 | — | 0080-elements-1.js |
| progBand | 2418 | 10 | progEl | 0080-elements-1.js |
| progSave | 2428 | 1 | — | 0080-elements-1.js |
| rpnClean | 2444 | 10 | — | 0080-elements-1.js |
| rpnItem | 2455 | 8 | — | 0080-elements-1.js |
| rpnLine | 2464 | 1 | — | 0080-elements-1.js |
| rpnFill | 2466 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2473 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2480 | 1 | — | 0080-elements-1.js |
| rpnSave | 2482 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2483 | 1 | — | 0080-elements-1.js |
| rpnKey | 2487 | 7 | — | 0080-elements-1.js |
| rpnArg | 2497 | 14 | — | 0080-elements-1.js |
| rpnWork | 2514 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2524 | 1 | — | 0080-elements-1.js |
| rpnTake | 2525 | 15 | — | 0080-elements-1.js |
| rpnOp | 2540 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2565 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2576 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2587 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2593 | 7 | — | 0080-elements-1.js |
| rpnShown | 2604 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2617 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2646 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2651 | 6 | — | 0080-elements-1.js |
| progRefresh | 2658 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2663 | 37 | — | 0080-elements-1.js |
| offerUndo | 2709 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2714 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2732 | 8 | — | 0080-elements-1.js |
| tgt | 2744 | 1 | — | 0080-elements-1.js |
| targetChanged | 2745 | 1 | — | 0080-elements-1.js |
| boxSelected | 2747 | 1 | — | 0080-elements-1.js |
| insert | 2748 | 32 | — | 0080-elements-1.js |
| naturalKey | 2785 | 17 | — | 0080-elements-1.js |
| naturalMove | 2804 | 11 | — | 0080-elements-1.js |
| mlOn | 2822 | 1 | — | 0080-elements-1.js |
| mlSetup | 2833 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2862 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2864 | 1 | — | 0080-elements-1.js |
| mlFromField | 2867 | 12 | — | 0080-elements-1.js |
| mlChanged | 2880 | 12 | — | 0080-elements-1.js |
| mlWords | 2893 | 5 | — | 0080-elements-1.js |
| mlTeX | 2903 | 15 | — | 0080-elements-1.js |
| mlInsert | 2919 | 11 | — | 0080-elements-1.js |
| mlAction | 2931 | 9 | — | 0080-elements-1.js |
| action | 2940 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3030 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3148 | 14 | — | 0080-elements-1.js |
| autosize | 3162 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3184 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3191 | 15 | — | 0080-elements-1.js |
| revealX | 3206 | 15 | — | 0080-elements-1.js |
| focusExpr | 3221 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3239 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3272 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3290 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3301 | 6 | — | 0090-elements-2.js |
| normalizeField | 3307 | 7 | — | 0090-elements-2.js |
| noteField | 3324 | 9 | — | 0090-elements-2.js |
| stepField | 3333 | 13 | — | 0090-elements-2.js |
| syncTyping | 3348 | 1 | — | 0090-elements-2.js |
| exprChanged | 3349 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3370 | 1 | — | 0090-elements-2.js |
| asRead | 3371 | 1 | — | 0090-elements-2.js |
| treeProblem | 3373 | 16 | — | 0090-elements-2.js |
| isOpen | 3390 | 1 | — | 0090-elements-2.js |
| updateMathView | 3394 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3424 | 8 | — | 0090-elements-2.js |
| mathMarks | 3435 | 9 | — | 0090-elements-2.js |
| naturalSource | 3447 | 8 | — | 0090-elements-2.js |
| revealAt | 3455 | 10 | — | 0090-elements-2.js |
| revealIn | 3466 | 5 | — | 0090-elements-2.js |
| inputNotes | 3503 | 74 | — | 0090-elements-2.js |
| withNotes | 3579 | 10 | — | 0090-elements-2.js |
| previewFor | 3591 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3616 | 9 | — | 0090-elements-2.js |
| previewRefs | 3628 | 9 | — | 0090-elements-2.js |
| runPreview | 3637 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3674 | 16 | — | 0090-elements-2.js |
| shownText | 3691 | 6 | — | 0090-elements-2.js |
| displayResult | 3697 | 6 | — | 0090-elements-2.js |
| copyResultText | 3705 | 5 | — | 0090-elements-2.js |
| latexOf | 3713 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3747 | 20 | — | 0090-elements-2.js |
| ungroupText | 3769 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3775 | 4 | — | 0090-elements-2.js |
| resultText | 3779 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3790 | 40 | — | 0090-elements-2.js |
| supText | 3843 | 1 | — | 0090-elements-2.js |
| topApprox | 3845 | 13 | — | 0090-elements-2.js |
| resultLines | 3859 | 7 | — | 0090-elements-2.js |
| hasUnits | 3867 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3873 | 7 | — | 0090-elements-2.js |
| numberNodes | 3883 | 41 | — | 0090-elements-2.js |
| plainInto | 3925 | 14 | — | 0090-elements-2.js |
| groupText | 3945 | 14 | — | 0090-elements-2.js |
| mathWords | 3963 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4027 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4058 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4095 | 7 | — | 0090-elements-2.js |
| showResult | 4102 | 20 | — | 0090-elements-2.js |
| showReply | 4122 | 1 | — | 0090-elements-2.js |
| fitLines | 4125 | 33 | — | 0090-elements-2.js |
| isMathWord | 4161 | 1 | — | 0090-elements-2.js |
| mathResult | 4164 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4304 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4305 | 6 | — | 0090-elements-2.js |
| localMessage | 4311 | 13 | — | 0090-elements-2.js |
| sayable | 4332 | 1 | — | 0090-elements-2.js |
| POLE | 4333 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4334 | 1 | — | 0090-elements-2.js |
| typedCall | 4336 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4340 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4351 | 1 | — | 0100-giac-1.js |
| casKind | 4355 | 4 | — | 0100-giac-1.js |
| lateReply | 4359 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4361 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4372 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4373 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4383 | 7 | — | 0100-giac-1.js |
| casHint | 4391 | 13 | — | 0100-giac-1.js |
| casLoad | 4407 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4411 | 9 | — | 0100-giac-1.js |
| casFailText | 4422 | 1 | — | 0100-giac-1.js |
| casPlain | 4429 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4430 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4435 | 6 | — | 0100-giac-1.js |
| casChecks | 4444 | 1 | — | 0100-giac-1.js |
| casSame | 4445 | 1 | — | 0100-giac-1.js |
| casClose | 4445 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4446 | 1 | — | 0100-giac-1.js |
| casCheck | 4446 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4453 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4483 | 21 | — | 0100-giac-1.js |
| casAngled | 4509 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4515 | 12 | — | 0100-giac-1.js |
| casSigned | 4530 | 9 | — | 0100-giac-1.js |
| casTry | 4540 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4686 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4709 | 64 | — | 0100-giac-1.js |
| whyNone | 4774 | 6 | — | 0100-giac-1.js |
| topArgs | 4781 | 10 | — | 0100-giac-1.js |
| orderNote | 4793 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4796 | 1 | — | 0100-giac-1.js |
| engineForm | 4797 | 1 | — | 0100-giac-1.js |
| exactAgain | 4808 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4819 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4857 | 15 | — | 0100-giac-1.js |
| quantityName | 4872 | 1 | — | 0100-giac-1.js |
| dimText | 4874 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4886 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4891 | 25 | — | 0100-giac-1.js |
| showPreview | 4924 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4936 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4937 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4938 | 36 | — | 0100-giac-1.js |
| inchHint | 4977 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4988 | 1 | — | 0100-giac-1.js |
| symbolNote | 4991 | 20 | — | 0100-giac-1.js |
| inchNote | 5011 | 11 | — | 0100-giac-1.js |
| cutMessage | 5023 | 6 | — | 0100-giac-1.js |
| commit | 5045 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5061 | 3 | — | 0100-giac-1.js |
| commitWork | 5064 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5341 | 1 | — | 0100-giac-1.js |
| keptStale | 5342 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5344 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5348 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5357 | 12 | — | 0100-giac-1.js |
| keepLine | 5369 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5410 | 20 | — | 0100-giac-1.js |
| releaseKept | 5432 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5464 | 1 | — | 0100-giac-1.js |
| keptCut | 5471 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5522 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5546 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5556 | 16 | — | 0100-giac-1.js |
| definitionMade | 5572 | 24 | — | 0100-giac-1.js |
| setInput | 5596 | 11 | — | 0100-giac-1.js |
| hasAns | 5613 | 1 | — | 0110-giac-2.js |
| ansResolved | 5614 | 14 | — | 0110-giac-2.js |
| ansAgain | 5633 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5657 | 7 | — | 0110-giac-2.js |
| announce | 5689 | 7 | — | 0110-giac-2.js |
| formBoxes | 5722 | 1 | — | 0110-giac-2.js |
| cfRow | 5724 | 1 | — | 0110-giac-2.js |
| cfCol | 5725 | 1 | — | 0110-giac-2.js |
| cfOp | 5726 | 1 | — | 0110-giac-2.js |
| cfBig | 5727 | 1 | — | 0110-giac-2.js |
| cfT | 5728 | 1 | — | 0110-giac-2.js |
| cfLbl | 5729 | 1 | — | 0110-giac-2.js |
| textWidth | 5829 | 1 | — | 0110-giac-2.js |
| cfTeX | 5831 | 1 | — | 0110-giac-2.js |
| renderTeX | 5832 | 4 | — | 0110-giac-2.js |
| scanBox | 5840 | 11 | — | 0110-giac-2.js |
| boxText | 5852 | 5 | — | 0110-giac-2.js |
| isName | 5857 | 1 | — | 0110-giac-2.js |
| asUnknown | 5860 | 5 | — | 0110-giac-2.js |
| formUnknown | 5868 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5870 | 9 | — | 0110-giac-2.js |
| formVar | 5880 | 5 | — | 0110-giac-2.js |
| formValue | 5885 | 10 | — | 0110-giac-2.js |
| eqNames | 5896 | 4 | — | 0110-giac-2.js |
| countEq | 5900 | 1 | — | 0110-giac-2.js |
| formProblems | 5902 | 36 | — | 0110-giac-2.js |
| formMissing | 5939 | 9 | — | 0110-giac-2.js |
| openForm | 5949 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6072 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6134 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6158 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6208 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6212 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6247 | 7 | — | 0110-giac-2.js |
| showCellPos | 6254 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6259 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6287 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6297 | 1 | — | 0110-giac-2.js |
| buildEquations | 6298 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6332 | 2 | — | 0110-giac-2.js |
| removeEquation | 6334 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6345 | 6 | — | 0110-giac-2.js |
| eqSide | 6352 | 5 | — | 0110-giac-2.js |
| solveExpr | 6357 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6371 | 4 | — | 0110-giac-2.js |
| closeForm | 6375 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6387 | 4 | — | 0110-giac-2.js |
| focusBox | 6394 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6403 | 11 | — | 0110-giac-2.js |
| formEnter | 6417 | 17 | — | 0110-giac-2.js |
| formChanged | 6434 | 68 | — | 0110-giac-2.js |
| revealResult | 6506 | 14 | — | 0110-giac-2.js |
| formInsert | 6521 | 17 | — | 0110-giac-2.js |
| formCalculate | 6538 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6571 | 8 | — | 0110-giac-2.js |
| formRestore | 6579 | 8 | — | 0110-giac-2.js |
| formRemember | 6588 | 19 | — | 0110-giac-2.js |
| keepDraft | 6610 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6615 | 5 | — | 0110-giac-2.js |
| formStep | 6621 | 14 | — | 0110-giac-2.js |
| formClear | 6635 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6646 | 23 | — | 0110-giac-2.js |
| matrixCells | 6670 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6680 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6693 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6710 | 11 | — | 0110-giac-2.js |
| pasteValue | 6723 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6731 | 10 | — | 0110-giac-2.js |
| pastedValues | 6742 | 12 | — | 0110-giac-2.js |
| pasteText | 6756 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6762 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6829 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6838 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6867 | 27 | — | 0110-giac-2.js |
| parseBlock | 6894 | 17 | — | 0110-giac-2.js |
| formPaste | 6911 | 42 | — | 0110-giac-2.js |
| splitTop | 6955 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6966 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7009 | 9 | — | 0110-giac-2.js |
| hasX | 7024 | 1 | — | 0110-giac-2.js |
| r6 | 7025 | 1 | — | 0110-giac-2.js |
| eqVars | 7026 | 4 | — | 0110-giac-2.js |
| formGraphable | 7030 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7050 | 12 | — | 0110-giac-2.js |
| around | 7062 | 1 | — | 0110-giac-2.js |
| pairText | 7063 | 1 | — | 0110-giac-2.js |
| formGraph | 7064 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7148 | 11 | — | 0120-giac-3.js |
| plotSystem | 7160 | 15 | — | 0120-giac-3.js |
| matrixRows | 7186 | 15 | — | 0120-giac-3.js |
| graphRoute | 7201 | 39 | — | 0120-giac-3.js |
| graphOf | 7240 | 23 | — | 0120-giac-3.js |
| graphLabel | 7264 | 2 | — | 0120-giac-3.js |
| plottable | 7271 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7280 | 1 | — | 0120-giac-3.js |
| beforeClose | 7282 | 4 | — | 0120-giac-3.js |
| selectBox | 7288 | 17 | — | 0120-giac-3.js |
| firstPart | 7307 | 1 | — | 0120-giac-3.js |
| referenceParts | 7321 | 1 | — | 0120-giac-3.js |
| referenceText | 7322 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7323 | 1 | — | 0120-giac-3.js |
| lineRefs | 7325 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7326 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7353 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7360 | 20 | — | 0120-giac-3.js |
| putAns | 7383 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7394 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7396 | 1 | — | 0120-giac-3.js |
| rowValue | 7427 | 8 | — | 0120-giac-3.js |
| insertText | 7438 | 1 | — | 0120-giac-3.js |
| wrapValue | 7439 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7442 | 7 | — | 0120-giac-3.js |
| roundHowText | 7450 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7456 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7462 | 1 | — | 0120-giac-3.js |
| sureZeros | 7467 | 5 | — | 0120-giac-3.js |
| farFrom | 7473 | 8 | — | 0120-giac-3.js |
| halfUlp | 7482 | 1 | — | 0120-giac-3.js |
| keptValue | 7490 | 7 | — | 0120-giac-3.js |
| applyUnc | 7499 | 1 | — | 0120-giac-3.js |
| settlePM | 7504 | 1 | — | 0120-giac-3.js |
| settleUnc | 7509 | 22 | — | 0120-giac-3.js |
| pmRight | 7548 | 1 | — | 0120-giac-3.js |
| lossKind | 7549 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7564 | 1 | — | 0120-giac-3.js |
| lossFound | 7567 | 18 | — | 0120-giac-3.js |
| settleLoss | 7587 | 34 | — | 0120-giac-3.js |
| lossPreview | 7623 | 6 | — | 0120-giac-3.js |
| decParts | 7631 | 1 | — | 0120-giac-3.js |
| sigDigits | 7633 | 1 | — | 0120-giac-3.js |
| roundSig | 7635 | 1 | — | 0120-giac-3.js |
| decAgree | 7637 | 1 | — | 0120-giac-3.js |
| curPrecision | 7639 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7643 | 1 | — | 0120-giac-3.js |
| ansBack | 7659 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7677 | 1 | — | 0120-giac-3.js |
| bigGet | 7683 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7686 | 1 | — | 0120-giac-3.js |
| bigTried | 7687 | 1 | — | 0120-giac-3.js |
| hpGet | 7688 | 1 | — | 0120-giac-3.js |
| selUnc | 7692 | 5 | — | 0120-giac-3.js |
| lineUsable | 7698 | 1 | — | 0120-giac-3.js |
| refApprox | 7700 | 6 | — | 0120-giac-3.js |
| refineRefs | 7710 | 36 | — | 0120-giac-3.js |
| askExact | 7752 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7760 | 10 | — | 0120-giac-3.js |
| knowSure | 7772 | 26 | — | 0120-giac-3.js |
| sureRefs | 7799 | 1 | — | 0120-giac-3.js |
| lineAgain | 7805 | 1 | — | 0120-giac-3.js |
| ungrouped | 7806 | 1 | — | 0120-giac-3.js |
| bigExact | 7807 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7848 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7860 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7866 | 4 | — | 0120-giac-3.js |
| insertResult | 7871 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7909 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7918 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7920 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7926 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7927 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7935 | 1 | — | 0120-giac-3.js |
| renderHistory | 7943 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7982 | 4 | — | 0120-giac-3.js |
| drawOlder | 7986 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8001 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8005 | 12 | — | 0120-giac-3.js |
| historyItem | 8018 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8081 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8107 | 16 | — | 0120-giac-3.js |
| oneItems | 8129 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8130 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8131 | 11 | — | 0120-giac-3.js |
| oneLines | 8142 | 14 | — | 0120-giac-3.js |
| edgeFade | 8158 | 6 | — | 0120-giac-3.js |
| fadeSel | 8168 | 1 | — | 0120-giac-3.js |
| fadesIn | 8169 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8182 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8191 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8217 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8269 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8270 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8278 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8312 | 93 | — | 0120-giac-3.js |
| functionOfX | 8408 | 8 | — | 0120-giac-3.js |
| outerParens | 8417 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8436 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8495 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8505 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8515 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8528 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8532 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8544 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8546 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8559 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8562 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8582 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8588 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8589 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8596 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8626 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8627 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8631 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8649 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8767 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8814 | 188 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9002 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9064 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9099 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9120 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10234 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10248 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10251 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10257 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10258 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10275 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10279 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10280 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10292 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10302 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10364 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10404 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10534 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10576 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10583 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10584 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10596 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10597 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10598 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10599 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10605 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10631 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10639 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10705 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10747 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10756 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10765 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10774 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10784 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10798 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10814 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10819 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10831 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10832 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10834 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10837 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10843 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10856 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10857 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10859 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10866 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10884 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10895 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10900 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10914 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10930 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10944 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10945 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10994 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10996 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11039 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11057 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11065 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11086 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11087 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11100 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11116 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11150 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11166 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11171 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11326 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11335 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11353 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11362 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11383 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11389 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11410 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11416 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11426 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11441 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11473 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11478 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11517 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11546 | 17 | — | 0150-a-line-of-the.js |
| panel | 11565 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11610 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11685 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11693 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11714 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11719 | 14 | — | 0160-examples.js |
| runStarter | 11733 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11743 | 1 | — | 0160-examples.js |
| useExample | 11885 | 5 | — | 0160-examples.js |
| openExamples | 11890 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11924 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11959 | 7 | — | 0170-catalogs.js |
| catName | 12003 | 1 | — | 0170-catalogs.js |
| openCatalog | 12122 | 73 | — | 0170-catalogs.js |
| catalogRow | 12195 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12229 | 11 | — | 0170-catalogs.js |
| useItem | 12240 | 5 | — | 0170-catalogs.js |
| unitText | 12282 | 5 | — | 0170-catalogs.js |
| loadSugData | 12287 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12294 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12322 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12338 | 15 | — | 0170-catalogs.js |
| unitsIn | 12355 | 14 | — | 0170-catalogs.js |
| unitNote | 12369 | 1 | — | 0170-catalogs.js |
| conversionChips | 12404 | 13 | — | 0170-catalogs.js |
| nameChips | 12419 | 40 | — | 0170-catalogs.js |
| unitCategory | 12460 | 4 | — | 0170-catalogs.js |
| showSuggest | 12464 | 11 | — | 0170-catalogs.js |
| applySuggest | 12476 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12497 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12539 | 62 | — | 0170-catalogs.js |
| argContext | 12606 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12624 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12660 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12688 | 1 | — | 0180-plot.js |
| topParts | 12690 | 12 | — | 0180-plot.js |
| topEquals | 12703 | 9 | — | 0180-plot.js |
| polarText | 12713 | 1 | — | 0180-plot.js |
| lineItems | 12715 | 28 | — | 0180-plot.js |
| equal2dKey | 12747 | 1 | — | 0180-plot.js |
| equal2dFor | 12748 | 9 | — | 0180-plot.js |
| plotItems | 12757 | 7 | — | 0180-plot.js |
| itemDefines | 12767 | 1 | — | 0180-plot.js |
| boxKind | 12782 | 1 | — | 0180-plot.js |
| tRange | 12784 | 1 | — | 0180-plot.js |
| sampleCurve | 12786 | 27 | — | 0180-plot.js |
| marchCells | 12815 | 48 | — | 0180-plot.js |
| gridAxis | 12863 | 1 | — | 0180-plot.js |
| computeImplicit | 12865 | 50 | — | 0180-plot.js |
| implicitWindow | 12916 | 8 | — | 0180-plot.js |
| shownExpr | 12927 | 1 | — | 0180-plot.js |
| setItems | 12928 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12968 | 1 | — | 0190-sliders.js |
| sliderLetters | 12970 | 10 | — | 0190-sliders.js |
| withSliders | 12981 | 8 | — | 0190-sliders.js |
| sliderOf | 12992 | 9 | — | 0190-sliders.js |
| sliderSet | 13001 | 5 | — | 0190-sliders.js |
| sliderValues | 13006 | 5 | — | 0190-sliders.js |
| sliderShown | 13011 | 1 | — | 0190-sliders.js |
| sliderBox | 13014 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13142 | 22 | — | 0190-sliders.js |
| sliderGif | 13166 | 39 | — | 0190-sliders.js |
| frameWithBand | 13206 | 12 | — | 0190-sliders.js |
| closedCurve | 13220 | 6 | — | 0190-sliders.js |
| selfCrossings | 13232 | 35 | — | 0190-sliders.js |
| crossesItself | 13267 | 38 | — | 0190-sliders.js |
| overlapShare | 13308 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13344 | 1 | — | 0190-sliders.js |
| curveValue | 13345 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13361 | 23 | — | 0190-sliders.js |
| computeCurves | 13384 | 12 | — | 0190-sliders.js |
| curvesBox | 13397 | 8 | — | 0190-sliders.js |
| drawCurves | 13405 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13425 | 10 | — | 0190-sliders.js |
| openPlot | 13435 | 207 | — | 0190-sliders.js |
| openPlotWith | 13650 | 30 | — | 0190-sliders.js |
| askEngine | 13685 | 4 | — | 0190-sliders.js |
| askNumber | 13694 | 4 | — | 0190-sliders.js |
| askText | 13700 | 1 | — | 0190-sliders.js |
| withoutC | 13704 | 8 | — | 0190-sliders.js |
| applyPending | 13713 | 45 | — | 0190-sliders.js |
| compute | 13758 | 98 | — | 0190-sliders.js |
| autoView | 13856 | 50 | — | 0190-sliders.js |
| ctlRoom | 13907 | 4 | — | 0190-sliders.js |
| withoutRoom | 13912 | 5 | — | 0190-sliders.js |
| gifRoom | 13918 | 5 | — | 0190-sliders.js |
| niceStep | 13923 | 6 | — | 0190-sliders.js |
| engineNum | 13931 | 3 | — | 0190-sliders.js |
| fmt | 13935 | 7 | — | 0190-sliders.js |
| gridValues | 13944 | 8 | — | 0190-sliders.js |
| viewOk | 13953 | 4 | — | 0190-sliders.js |
| draw | 13957 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14068 | 27 | — | 0190-sliders.js |
| shortValue | 14097 | 10 | — | 0190-sliders.js |
| zoom | 14107 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14138 | 134 | — | 0190-sliders.js |
| showPoint | 14272 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14298 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14346 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14347 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14352 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14368 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14372 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14373 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14388 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14417 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14427 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14448 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14500 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14505 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14507 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14511 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14522 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14533 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14543 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14569 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14585 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14606 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14620 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14639 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14659 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14672 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14699 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14701 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14706 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14729 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14749 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14772 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14778 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14785 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14804 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14835 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14847 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14860 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14862 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14867 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14873 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14874 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14876 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14877 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14884 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14895 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14923 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14991 | 62 | — | 0230-area.js |
| syncAreaBox | 15054 | 8 | — | 0230-area.js |
| setAreaOpen | 15064 | 11 | — | 0230-area.js |
| revToggled | 15077 | 11 | — | 0230-area.js |
| revFailed | 15096 | 6 | — | 0230-area.js |
| revLit | 15102 | 1 | — | 0230-area.js |
| revTo3d | 15103 | 25 | — | 0230-area.js |
| revHint | 15130 | 13 | — | 0230-area.js |
| revReady | 15145 | 7 | — | 0230-area.js |
| buildShapes | 15156 | 27 | — | 0230-area.js |
| buildShapes2d | 15183 | 1 | — | 0230-area.js |
| drawShape2d | 15186 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15198 | 23 | — | 0230-area.js |
| areaG | 15221 | 1 | — | 0230-area.js |
| areaTyped | 15225 | 1 | — | 0230-area.js |
| areaPairChanged | 15226 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15298 | 16 | — | 0230-area.js |
| findCrossings | 15318 | 35 | — | 0230-area.js |
| crossingsOver | 15356 | 12 | — | 0230-area.js |
| niceNumber | 15370 | 14 | — | 0230-area.js |
| short | 15384 | 1 | — | 0230-area.js |
| numberPart | 15386 | 4 | — | 0230-area.js |
| splitRoots | 15391 | 8 | — | 0230-area.js |
| computeArea | 15402 | 11 | — | 0230-area.js |
| areaNotDrawn | 15414 | 10 | — | 0230-area.js |
| areaKey | 15425 | 4 | — | 0230-area.js |
| showAreaMode | 15429 | 7 | — | 0230-area.js |
| setAreaMode | 15436 | 11 | — | 0230-area.js |
| revealArea | 15448 | 9 | — | 0230-area.js |
| computeAreaOnly | 15458 | 75 | — | 0230-area.js |
| seriesY | 15535 | 11 | — | 0230-area.js |
| drawArea | 15546 | 88 | — | 0230-area.js |
| fmtK | 15635 | 5 | — | 0230-area.js |
| revState | 15641 | 4 | — | 0230-area.js |
| revUndoable | 15645 | 12 | — | 0230-area.js |
| revRestore | 15657 | 7 | — | 0230-area.js |
| revOpen | 15665 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15684 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15685 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15687 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15692 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15704 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15707 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15722 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15756 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15763 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15771 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15792 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15802 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15806 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15861 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15863 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16001 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16028 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16111 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16255 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16287 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16300 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16316 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16317 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16319 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16331 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16344 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16351 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16355 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16366 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16572 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16589 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16754 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16772 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16775 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16799 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16819 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16826 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16851 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16864 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16930 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17043 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17078 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17091 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17121 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17143 | 1 | — | 0260-volume.js |
| shapeTo3d | 17145 | 7 | — | 0260-volume.js |
| buildVolume3d | 17152 | 143 | — | 0260-volume.js |
| volumeAuto | 17297 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17309 | 6 | — | 0260-volume.js |
| drawSphere | 17317 | 26 | — | 0260-volume.js |
| clearVolume | 17344 | 8 | — | 0260-volume.js |
| setVolumeShade | 17354 | 15 | — | 0260-volume.js |
| solidNow | 17377 | 7 | — | 0260-volume.js |
| showSolidValues | 17384 | 17 | — | 0260-volume.js |
| solidRefresh | 17402 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17407 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17414 | 30 | — | 0260-volume.js |
| volumeSetup | 17445 | 10 | — | 0260-volume.js |
| realRegion | 17465 | 10 | — | 0260-volume.js |
| findRealRegion | 17475 | 58 | — | 0260-volume.js |
| signChanges | 17534 | 9 | — | 0260-volume.js |
| polar | 17543 | 1 | — | 0260-volume.js |
| regionExpr | 17546 | 6 | — | 0260-volume.js |
| regionNumeric | 17554 | 10 | — | 0260-volume.js |
| regionDigits | 17565 | 1 | — | 0260-volume.js |
| regionExact | 17571 | 1 | — | 0260-volume.js |
| regionIntegral | 17574 | 9 | — | 0260-volume.js |
| aboutValue | 17584 | 1 | — | 0260-volume.js |
| computeVolume | 17587 | 32 | — | 0260-volume.js |
| encOffer | 17622 | 9 | — | 0260-volume.js |
| computeSurface | 17633 | 64 | — | 0260-volume.js |
| encD | 17720 | 1 | — | 0260-volume.js |
| encGrid | 17722 | 5 | — | 0260-volume.js |
| encParts | 17728 | 22 | — | 0260-volume.js |
| encEdge | 17752 | 14 | — | 0260-volume.js |
| nearSimples | 17767 | 12 | — | 0260-volume.js |
| nearSimple | 17779 | 1 | — | 0260-volume.js |
| shiftSq | 17781 | 1 | — | 0260-volume.js |
| encValues | 17783 | 1 | — | 0260-volume.js |
| encRound | 17785 | 39 | — | 0260-volume.js |
| encRect | 17826 | 33 | — | 0260-volume.js |
| encSum | 17861 | 28 | — | 0260-volume.js |
| encNumeric | 17891 | 6 | — | 0260-volume.js |
| encText | 17898 | 12 | — | 0260-volume.js |
| encExpr | 17912 | 13 | — | 0260-volume.js |
| encIntegral | 17927 | 20 | — | 0260-volume.js |
| encRegion | 17950 | 34 | — | 0260-volume.js |
| computeEnclosed | 17985 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18075 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18076 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18089 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18101 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18122 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18124 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18224 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18297 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18314 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18314 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18316 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18323 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18338 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18346 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18352 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18386 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18396 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18408 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18492 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18498 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18507 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18579 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18581 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18590 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18615 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18646 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18712 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18732 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18745 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18756 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18757 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18763 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18813 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18814 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18820 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18844 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18853 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18884 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18891 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18894 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18901 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18919 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18923 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 18949 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18956 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18961 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18962 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19146 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19159 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19209 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19217 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19233 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19267 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19285 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19286 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19293 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19299 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19311 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19316 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19331 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19350 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19371 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19421 | 10 | — | 0290-3d-plot-1.js |
| labText | 19432 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19435 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19436 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19447 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19462 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19467 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19486 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19501 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19530 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19532 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19534 | 1 | — | 0290-3d-plot-1.js |
| digits | 19536 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19546 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19550 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19557 | 29 | — | 0290-3d-plot-1.js |
| digText | 19587 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19596 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19598 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19600 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19604 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19616 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19696 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19705 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19721 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19728 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19901 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19928 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19957 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19978 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19990 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20003 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20016 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20074 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20077 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20106 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20184 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20215 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20256 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20301 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20308 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20314 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20323 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20328 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20334 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20335 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20336 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20340 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20341 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20342 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20350 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20402 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20426 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20483 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20513 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20544 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20568 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20575 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20630 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20637 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20848 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20867 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20910 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20913 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20914 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20916 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20920 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20926 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21041 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21090 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21110 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21245 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21258 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21315 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21436 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21601 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21644 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21844 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21865 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21867 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21878 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21897 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21928 | 1 | — | 0310-3d-plot-3.js |
| pp | 21930 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21933 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21940 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21950 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21957 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21995 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22035 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22043 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22050 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22080 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22082 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22089 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22106 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22120 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22195 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22310 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22380 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22409 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22462 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22487 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22546 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22558 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22810 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22814 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23597 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23610 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23631 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23662 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23885 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23897 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23901 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23907 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23918 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23919 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23965 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23979 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23999 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24022 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24046 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24067 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24082 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24102 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24128 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24138 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24162 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24175 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24201 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24738 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24744 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24746 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24765 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24823 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24827 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24833 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24841 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24853 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25057 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25060 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25063 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25064 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25065 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25091 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25098 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25110 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25119 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25139 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25162 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25168 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25172 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25191 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25229 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25273 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25307 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25309 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25310 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25316 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25318 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25330 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25343 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25355 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25366 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25385 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25398 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25420 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25427 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25439 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25444 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25489 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25517 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25532 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25569 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25637 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25857 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25882 | 14 | — | 0380-user-definitions.js |
| noteNames | 25897 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25916 | 8 | — | 0380-user-definitions.js |
| noArgument | 25925 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25926 | 27 | — | 0380-user-definitions.js |
| renameDef | 25957 | 9 | — | 0380-user-definitions.js |
| defsNow | 25967 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25973 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25989 | 1 | — | 0380-user-definitions.js |
| openDefs | 25990 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26134 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26142 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26161 | 9 | — | 0390-exchange-rates.js |
| openRates | 26170 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26204 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26214 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26215 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26224 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26235 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26245 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26289 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26310 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26322 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26335 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26348 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26349 | 28 | — | 0400-history-search-selection.js |
| selKey | 26382 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26383 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26407 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26432 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26440 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26469 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26477 | 12 | — | 0400-history-search-selection.js |
| selMore | 26489 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26562 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26567 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26579 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26580 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26596 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26605 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26630 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26655 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26669 | 7 | — | 0410-memory-keys.js |
| showMemory | 26676 | 9 | — | 0410-memory-keys.js |
| memOp | 26691 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26708 | 3 | — | 0410-memory-keys.js |
| memAdd | 26711 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26770 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26775 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26792 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26802 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26808 | 5 | — | 0420-what-is-new.js |
| closeNews | 26815 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26816 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26867 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26890 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26891 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26894 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26905 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26907 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26936 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26946 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26951 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26960 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27010 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27012 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27028 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27037 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27046 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27064 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27086 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27104 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27113 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27130 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27133 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27139 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27148 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27158 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27169 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27193 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27214 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27215 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27229 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27235 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27241 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27256 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27360 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27367 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27395 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27401 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27410 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27417 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27424 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27426 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27432 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27437 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27442 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27443 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27444 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27453 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27458 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27469 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27476 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27500 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27503 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27520 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27551 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27558 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27561 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27564 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27568 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27579 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27598 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27817 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27835 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27837 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27845 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27848 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27857 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27864 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27871 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27899 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27900 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27904 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27916 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27930 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27992 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28025 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28113 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28126 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28159 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28223 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28225 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28263 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28277 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28279 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28294 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28316 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28375 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28385 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28395 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28493 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28567 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28616 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28690 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28730 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28736 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28794 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28803 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28823 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28825 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28827 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28830 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28831 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28877 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28892 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28896 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28902 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28908 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28954 | 1 | — | 0450-conversion.js |
| fuelFrom | 28955 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28958 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28977 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28979 | 5 | — | 0460-statistics-1.js |
| statNum | 28985 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29000 | 5 | — | 0460-statistics-1.js |
| statVal | 29009 | 4 | — | 0460-statistics-1.js |
| statPlain | 29021 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29032 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29044 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29056 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29069 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29076 | 4 | — | 0460-statistics-1.js |
| statMedian | 29086 | 1 | — | 0460-statistics-1.js |
| statSum | 29090 | 5 | — | 0460-statistics-1.js |
| statOne | 29096 | 17 | — | 0460-statistics-1.js |
| allSame | 29116 | 1 | — | 0460-statistics-1.js |
| statLine | 29119 | 17 | — | 0460-statistics-1.js |
| statR2 | 29138 | 10 | — | 0460-statistics-1.js |
| statModels | 29149 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29268 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29281 | 20 | — | 0460-statistics-1.js |
| slipKey | 29329 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29331 | 155 | — | 0460-statistics-1.js |
| importDecode | 29501 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29518 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29539 | 7 | — | 0460-statistics-1.js |
| importParse | 29547 | 33 | — | 0460-statistics-1.js |
| importFailText | 29580 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29591 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29606 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29681 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29705 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29711 | 2 | — | 0460-statistics-1.js |
| noteWord | 29715 | 1 | — | 0460-statistics-1.js |
| noteUses | 29717 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29731 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30405 | 9 | — | 0460-statistics-1.js |
| DISTS | 30415 | 7 | — | 0460-statistics-1.js |
| distCheck | 30424 | 7 | — | 0460-statistics-1.js |
| distPdf | 30432 | 14 | — | 0460-statistics-1.js |
| distMoments | 30467 | 7 | — | 0470-statistics-2.js |
| distRange | 30474 | 8 | — | 0470-statistics-2.js |
| distExpr | 30488 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30505 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30548 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30576 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30592 | 8 | — | 0470-statistics-2.js |
| tickNum | 30600 | 1 | — | 0470-statistics-2.js |
| binStep | 30604 | 10 | — | 0470-statistics-2.js |
| statPoly | 30615 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30636 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30638 | 1 | — | 0470-statistics-2.js |
| statsNow | 30644 | 1 | — | 0470-statistics-2.js |
| statsWith | 30651 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30663 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30686 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30700 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31442 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31829 | 1 | — | 0480-tools-1.js |
| toolMatches | 31830 | 6 | — | 0480-tools-1.js |
| toolTexts | 31841 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31854 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31863 | 4 | — | 0480-tools-1.js |
| toolMoment | 31872 | 1 | — | 0480-tools-1.js |
| toolCopy | 31873 | 1 | — | 0480-tools-1.js |
| toolKeep | 31874 | 1 | — | 0480-tools-1.js |
| toolMemo | 31876 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31877 | 1 | — | 0480-tools-1.js |
| itApi | 31878 | 8 | — | 0480-tools-1.js |
| loadCAD | 31887 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31893 | 4 | — | 0480-tools-1.js |
| cadApi | 31897 | 12 | — | 0480-tools-1.js |
| openCAD | 31909 | 4 | — | 0480-tools-1.js |
| pickCad | 31915 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31940 | 8 | — | 0480-tools-1.js |
| cadArrived | 31948 | 26 | — | 0480-tools-1.js |
| loadAR | 31975 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31978 | 4 | — | 0480-tools-1.js |
| arApi | 31984 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31991 | 3 | — | 0480-tools-1.js |
| loadTech | 31997 | 4 | — | 0480-tools-1.js |
| jsonOf | 32001 | 1 | — | 0480-tools-1.js |
| techApi | 32002 | 23 | — | 0480-tools-1.js |
| openTech | 32025 | 3 | — | 0480-tools-1.js |
| addToolLine | 32030 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32044 | 1 | — | 0480-tools-1.js |
| itKindOf | 32049 | 15 | — | 0480-tools-1.js |
| itWork | 32064 | 4 | — | 0480-tools-1.js |
| itPreview | 32069 | 8 | — | 0480-tools-1.js |
| itCommit | 32078 | 8 | — | 0480-tools-1.js |
| updateItBand | 32089 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32105 | 3 | — | 0480-tools-1.js |
| useTool | 32108 | 11 | — | 0480-tools-1.js |
| toolRow | 32119 | 5 | — | 0480-tools-1.js |
| openTools | 32124 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32190 | 2 | — | 0480-tools-1.js |
| PV | 32193 | 23 | — | 0480-tools-1.js |
| PHYS | 32218 | 144 | — | 0480-tools-1.js |
| sigDigits | 32363 | 8 | — | 0480-tools-1.js |
| sigRound | 32373 | 13 | — | 0480-tools-1.js |
| unitShow | 32387 | 1 | — | 0480-tools-1.js |
| supNum | 32388 | 1 | — | 0480-tools-1.js |
| unitDim | 32391 | 8 | — | 0480-tools-1.js |
| physValue | 32401 | 15 | — | 0480-tools-1.js |
| physParse | 32417 | 6 | — | 0480-tools-1.js |
| physSolve | 32424 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32465 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32666 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32667 | 1 | — | 0480-tools-1.js |
| prRng | 32670 | 5 | — | 0480-tools-1.js |
| prGcd | 32675 | 1 | — | 0480-tools-1.js |
| prQ | 32676 | 1 | — | 0480-tools-1.js |
| prQtext | 32677 | 1 | — | 0480-tools-1.js |
| prPoly | 32680 | 9 | — | 0480-tools-1.js |
| prMake | 32690 | 75 | — | 0480-tools-1.js |
| prSteps | 32766 | 1 | — | 0480-tools-1.js |
| prAsk | 32767 | 6 | — | 0480-tools-1.js |
| prAnswer | 32774 | 8 | — | 0480-tools-1.js |
| prParts | 32783 | 7 | — | 0480-tools-1.js |
| prJudge | 32791 | 23 | — | 0480-tools-1.js |
| prHint | 32815 | 11 | — | 0480-tools-1.js |
| prRedo | 32826 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32827 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32828 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32832 | 2 | — | 0480-tools-1.js |
| prIsIT | 32834 | 1 | — | 0480-tools-1.js |
| prSub | 32835 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32836 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32837 | 76 | — | 0480-tools-1.js |
| prAskIT | 32913 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32939 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32951 | 18 | — | 0480-tools-1.js |
| prHintIT | 32970 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32998 | 32 | — | 0480-tools-1.js |
| itGoName | 33146 | 6 | — | 0490-tools-2.js |
| itGo | 33152 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33157 | 23 | — | 0490-tools-2.js |
| openITIndex | 33180 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33194 | 13 | — | 0490-tools-2.js |
| prPrint | 33207 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33217 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33327 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33411 | 1 | — | 0490-tools-2.js |
| cardOf | 33420 | 1 | — | 0490-tools-2.js |
| levelName | 33421 | 1 | — | 0490-tools-2.js |
| openLearn | 33422 | 30 | — | 0490-tools-2.js |
| cardGraph | 33453 | 37 | — | 0490-tools-2.js |
| cardExample | 33494 | 18 | — | 0490-tools-2.js |
| cardSection | 33512 | 1 | — | 0490-tools-2.js |
| symLearned | 33529 | 1 | — | 0490-tools-2.js |
| symDictInto | 33530 | 26 | — | 0490-tools-2.js |
| symExample | 33560 | 7 | — | 0490-tools-2.js |
| symSlider | 33568 | 28 | — | 0490-tools-2.js |
| openSymCard | 33597 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33624 | 33 | — | 0490-tools-2.js |
| openCard | 33658 | 34 | — | 0490-tools-2.js |
| autoArgs | 33693 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33703 | 27 | — | 0490-tools-2.js |
| keyWhere | 33734 | 8 | — | 0490-tools-2.js |
| howShown | 33742 | 1 | — | 0490-tools-2.js |
| howGo | 33743 | 1 | — | 0490-tools-2.js |
| howRow | 33744 | 9 | — | 0490-tools-2.js |
| cardForLine | 33754 | 24 | — | 0490-tools-2.js |
| cardKeys | 33779 | 1 | — | 0490-tools-2.js |
| cardHow | 33784 | 7 | — | 0490-tools-2.js |
| lsE | 33792 | 1 | — | 0490-tools-2.js |
| lsS | 33793 | 1 | — | 0490-tools-2.js |
| ownText | 33795 | 1 | — | 0490-tools-2.js |
| lessonFill | 33806 | 10 | — | 0490-tools-2.js |
| prHow | 33818 | 1 | — | 0490-tools-2.js |
| unitSheet | 33821 | 10 | — | 0490-tools-2.js |
| newestLine | 33834 | 1 | — | 0490-tools-2.js |
| openToolId | 33835 | 1 | — | 0490-tools-2.js |
| open3dTry | 33836 | 7 | — | 0490-tools-2.js |
| needLine | 33843 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33844 | 36 | — | 0490-tools-2.js |
| openAppCard | 33880 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33899 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33904 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33912 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33924 | 8 | — | 0500-lists.js |
| openLists | 33932 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33942 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34009 | 2 | — | 0510-result-actions.js |
| copyActs | 34011 | 1 | — | 0510-result-actions.js |
| valueSheet | 34012 | 6 | — | 0510-result-actions.js |
| resultSheet | 34026 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34039 | 7 | — | 0510-result-actions.js |
| keepResult | 34053 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34226 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34431 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34468 | 11 | — | 0520-settings.js |
| fitBar | 34485 | 8 | — | 0520-settings.js |
| fitEntry | 34507 | 15 | — | 0520-settings.js |
| fieldInSight | 34523 | 6 | — | 0520-settings.js |
| newScreen | 34533 | 9 | — | 0520-settings.js |
| setPrecisionNow | 34547 | 10 | — | 0520-settings.js |
| precisionSheet | 34558 | 14 | — | 0520-settings.js |
| cycle | 34572 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34598 | 5 | — | 0530-about.js |
| shareApp | 34604 | 6 | — | 0530-about.js |
| sendFeedback | 34612 | 9 | — | 0530-about.js |
| openAbout | 34621 | 51 | — | 0530-about.js |
| loadLicenses | 34673 | 10 | — | 0530-about.js |
| openLicenses | 34683 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34713 | 1 | — | 0540-pro.js |
| proPrompt | 34719 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34756 | 5 | — | 0540-pro.js |
| openTerms | 34764 | 1 | — | 0540-pro.js |
| cautionLine | 34770 | 4 | — | 0540-pro.js |
| joinSentences | 34775 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34780 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34792 | 1 | — | 0540-pro.js |
| PRO_LINE | 34794 | 24 | — | 0540-pro.js |
| PRO_INFO | 34819 | 32 | — | 0540-pro.js |
| proFeatures | 34855 | 7 | — | 0540-pro.js |
| proIco | 34885 | 6 | — | 0540-pro.js |
| freeFeatures | 34892 | 6 | — | 0540-pro.js |
| openPro | 34898 | 7 | — | 0540-pro.js |
| proStrip | 34909 | 18 | — | 0540-pro.js |
| fillPro | 34927 | 78 | — | 0540-pro.js |
| buyPro | 35005 | 4 | — | 0540-pro.js |
| restorePro | 35009 | 5 | — | 0540-pro.js |
| proChanged | 35015 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35031 | 30 | — | 0550-export.js |
| plainNumber | 35066 | 4 | — | 0550-export.js |
| clearHistImport | 35078 | 4 | histImport | 0550-export.js |
| importHistory | 35082 | 6 | histImport | 0550-export.js |
| csvContext | 35103 | 6 | — | 0550-export.js |
| readContext | 35109 | 13 | — | 0550-export.js |
| mapSnapshot | 35122 | 1 | — | 0550-export.js |
| fitFormOk | 35127 | 1 | — | 0550-export.js |
| histArith | 35128 | 1 | — | 0550-export.js |
| histValueOk | 35129 | 1 | — | 0550-export.js |
| saysExact | 35132 | 1 | — | 0550-export.js |
| keptValueOk | 35133 | 1 | — | 0550-export.js |
| histDec | 35141 | 1 | — | 0550-export.js |
| histKindCell | 35149 | 1 | — | 0550-export.js |
| histValueCell | 35156 | 1 | — | 0550-export.js |
| histSolFits | 35159 | 9 | — | 0550-export.js |
| histValueFits | 35171 | 21 | — | 0550-export.js |
| histToolFromFile | 35196 | 15 | — | 0550-export.js |
| withZeros | 35213 | 1 | — | 0550-export.js |
| histKeyExpr | 35214 | 1 | — | 0550-export.js |
| histFromComma | 35216 | 7 | — | 0550-export.js |
| histFromFile | 35227 | 6 | — | 0550-export.js |
| histExprFromFile | 35236 | 4 | — | 0550-export.js |
| histMinute | 35242 | 1 | — | 0550-export.js |
| histFileSame | 35255 | 23 | — | 0550-export.js |
| histAnswerKey | 35281 | 6 | — | 0550-export.js |
| histSameLine | 35290 | 2 | — | 0550-export.js |
| renumberRead | 35296 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35311 | 6 | — | 0550-export.js |
| parseHistoryFile | 35318 | 91 | — | 0550-export.js |
| histCsvKey | 35434 | 1 | — | 0550-export.js |
| readHistoryFile | 35443 | 85 | histPinned | 0550-export.js |
| historyFileText | 35532 | 1 | — | 0550-export.js |
| exportHistory | 35535 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35566 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35571 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35579 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35589 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35595 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35604 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35622 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35652 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35675 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35682 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35717 | 7 | — | 0570-back-pause.js |
| resetKeys | 35728 | 5 | — | 0570-back-pause.js |
| resetSheet | 35733 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35758 | 12 | — | 0570-back-pause.js |
| undoReady | 35772 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35776 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35778 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35781 | 7 | — | 0570-back-pause.js |
| resetAll | 35788 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35818 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35827 | 23 | — | 0570-back-pause.js |
| defsOf | 35850 | 1 | — | 0570-back-pause.js |
| namesGone | 35852 | 10 | — | 0570-back-pause.js |
| putBackLater | 35865 | 7 | — | 0570-back-pause.js |
| lostSheet | 35874 | 10 | — | 0570-back-pause.js |
| resetUndo | 35884 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35945 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35954 | 4 | — | 0570-back-pause.js |
| plainObj | 35958 | 1 | — | 0570-back-pause.js |
| keptInner | 35960 | 1 | — | 0570-back-pause.js |
| nameOk | 35962 | 1 | — | 0570-back-pause.js |
| textOk | 35963 | 1 | — | 0570-back-pause.js |
| defVarOk | 35964 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35965 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35968 | 2 | — | 0570-back-pause.js |
| backupValue | 35971 | 57 | — | 0570-back-pause.js |
| backupCheck | 36031 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36080 | 4 | — | 0570-back-pause.js |
| utf8Size | 36105 | 10 | — | 0570-back-pause.js |
| megabytes | 36115 | 1 | — | 0570-back-pause.js |
| groupedInt | 36116 | 1 | — | 0570-back-pause.js |
| backupOver | 36118 | 35 | — | 0570-back-pause.js |
| backupData | 36154 | 24 | — | 0570-back-pause.js |
| backupExport | 36178 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36215 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36229 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36247 | 13 | — | 0570-back-pause.js |
| backupArrived | 36261 | 7 | — | 0570-back-pause.js |
| backupSheet | 36269 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36299 | 1 | — | 0570-back-pause.js |
| defineEach | 36301 | 12 | — | 0570-back-pause.js |
| backupApply | 36313 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36364 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36365 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36398 | 3 | — | 0580-boot.js |
| activeSkin | 36401 | 1 | — | 0580-boot.js |
| skinFace | 36403 | 6 | — | 0580-boot.js |
| openSettingAt | 36410 | 8 | — | 0580-boot.js |
| openThemes | 36419 | 5 | — | 0580-boot.js |
| closeSkinTip | 36429 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36430 | 21 | skinTip | 0580-boot.js |
| tellBars | 36454 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36464 | 7 | — | 0580-boot.js |
| addKeyHint | 36472 | 4 | — | 0580-boot.js |
| syncKeyHints | 36476 | 6 | — | 0580-boot.js |
| fitKeyHints | 36484 | 13 | — | 0580-boot.js |
| applyTheme | 36498 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36529 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36553 | 20 | — | 0580-boot.js |
| chooseLanguage | 36576 | 5 | — | 0580-boot.js |
| langAutoLabel | 36582 | 5 | — | 0580-boot.js |
| langAutoNote | 36587 | 1 | — | 0580-boot.js |
| setLanguage | 36588 | 25 | — | 0580-boot.js |
| boot | 36637 | 28 | — | 0580-boot.js |
| startupMark | 36670 | 8 | — | 0580-boot.js |
| startEngine | 36678 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
