# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,659、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22837 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30645 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29674 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24223 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22581 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5178 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27532 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25651 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34154 | 205 | settings | 0520-settings.js |
| openPlot | 13469 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16387 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24868 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21667 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32403 | 193 | tools | 0480-tools-1.js |
| openWhole | 8907 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18981 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31383 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20660 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19747 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16610 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21459 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29274 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11236 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25960 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32157 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17175 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16132 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15886 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14171 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21133 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11398 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1644 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2635 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27766 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1518 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10659 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1651 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2141 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2376 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26133 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8041 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2600 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26261 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29547 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1648 | 46 | 2 | keepLine, releaseKept |
| histSel | 1626 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1653 | 7 | 2 | liveCell, liveCellOff |
| page | 1935 | 7 | 2 | setPage, settingsChanged |
| sugData | 12312 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36287 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1626 | 4 | 2 | closeNews, showNews |
| memory | 1628 | 4 | 2 | memAdd, memOp |
| fromBand | 1654 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 534 | 3 | 2 | ansAgain, ansBack |
| committing | 5155 | 3 | 2 | commit, commitWork |
| stopping | 5155 | 3 | 2 | commit, commitWork |
| skinTip | 36352 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1626 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1653 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1724 | 2 | 2 | autoFold, foldKeys |
| refitT | 709 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 790 | 1 | 2 | openSettings, saveSettings |
| livePending | 1652 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5155 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11771 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12312 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34974 | 1 | 2 | clearHistImport, importHistory |
| S | 758 | 79 | 1 | openSettings |
| NF | 829 | 45 | 1 | applyNumFmt |
| commaMode | 829 | 35 | 1 | applyNumFmt |
| engineReady | 3195 | 11 | 1 | startEngine |
| ansNos | 1535 | 8 | 1 | setAnsNos |
| PRO | 1085 | 6 | 1 | proChanged |
| keysFolded | 2185 | 6 | 1 | foldKeys |
| dualKeys | 2141 | 5 | 1 | applyDualKeys |
| histTouching | 1667 | 4 | 1 | histTouchEnd |
| rpnKeys | 2094 | 4 | 1 | buildKeypad |
| digitsSeen | 26976 | 4 | 1 | digitsMark |
| histReveal | 1657 | 3 | 1 | revealHistLine |
| pinch | 1784 | 3 | 1 | bindPinch |
| engineName | 34487 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 544 | 2 | 1 | setAnsFromPage |
| liveRes | 1652 | 2 | 1 | showPreview |
| progEl | 2313 | 2 | 1 | progBand |
| previewTimer | 3195 | 2 | 1 | exprChanged |
| busyTimer | 5155 | 2 | 1 | commitWork |
| flashTimer | 5449 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 709 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 550 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 687 | 1 | — | 0040-settings.js |
| clampText | 688 | 1 | — | 0040-settings.js |
| textFactor | 689 | 1 | — | 0040-settings.js |
| textScale | 690 | 1 | — | 0040-settings.js |
| histScale | 691 | 1 | — | 0040-settings.js |
| wrapMode | 699 | 1 | — | 0040-settings.js |
| wrapChars | 700 | 1 | — | 0040-settings.js |
| applyWrap | 701 | 5 | — | 0040-settings.js |
| applyTextSize | 710 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 726 | 5 | refitT | 0040-settings.js |
| setTextFactor | 733 | 8 | — | 0040-settings.js |
| saveSettings | 791 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 811 | 4 | — | 0050-number-format.js |
| localeFormat | 818 | 11 | — | 0050-number-format.js |
| groupLike | 836 | 14 | — | 0050-number-format.js |
| applyNumFmt | 851 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 881 | 13 | — | 0050-number-format.js |
| isDigit | 894 | 1 | — | 0050-number-format.js |
| ungroupDots | 900 | 4 | — | 0050-number-format.js |
| toInternal | 904 | 10 | — | 0050-number-format.js |
| toDisplay | 915 | 8 | — | 0050-number-format.js |
| mathSource | 939 | 13 | — | 0050-number-format.js |
| commaMath | 953 | 17 | — | 0050-number-format.js |
| decSign | 971 | 1 | — | 0050-number-format.js |
| digitSpaces | 983 | 22 | — | 0050-number-format.js |
| groupedRun | 1008 | 11 | — | 0050-number-format.js |
| inverseProblem | 1022 | 7 | — | 0050-number-format.js |
| treeProblem | 1031 | 9 | — | 0050-number-format.js |
| formatProblem | 1040 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1086 | 8 | — | 0060-pro.js |
| proOffered | 1094 | 1 | — | 0060-pro.js |
| hasPro | 1095 | 1 | — | 0060-pro.js |
| proGate | 1166 | 6 | — | 0060-pro.js |
| maxPrecision | 1172 | 1 | — | 0060-pro.js |
| try3dLeft | 1182 | 4 | — | 0060-pro.js |
| can3d | 1186 | 1 | — | 0060-pro.js |
| may3d | 1188 | 1 | — | 0060-pro.js |
| open3dOk | 1190 | 6 | — | 0060-pro.js |
| startTry3d | 1196 | 6 | — | 0060-pro.js |
| endTry3d | 1203 | 7 | — | 0060-pro.js |
| showTry3d | 1210 | 1 | — | 0060-pro.js |
| trycadLeft | 1215 | 1 | — | 0060-pro.js |
| trycadMark | 1219 | 1 | — | 0060-pro.js |
| trycadWasOn | 1220 | 1 | — | 0060-pro.js |
| cadOk | 1221 | 12 | — | 0060-pro.js |
| endTrycad | 1233 | 6 | — | 0060-pro.js |
| left3d | 1241 | 6 | — | 0060-pro.js |
| reviewApi | 1271 | 4 | — | 0060-pro.js |
| reviewRec | 1275 | 1 | — | 0060-pro.js |
| installTime | 1283 | 6 | — | 0060-pro.js |
| reviewWhy | 1290 | 22 | — | 0060-pro.js |
| reviewMoment | 1313 | 6 | — | 0060-pro.js |
| askReview | 1319 | 6 | — | 0060-pro.js |
| reviewNote | 1325 | 1 | — | 0060-pro.js |
| noteUse | 1331 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1336 | 9 | — | 0060-pro.js |
| reviewDone | 1346 | 7 | — | 0060-pro.js |
| decimalsOnly | 1360 | 1 | — | 0060-pro.js |
| optsFor | 1361 | 4 | — | 0060-pro.js |
| addNotes | 1368 | 4 | — | 0060-pro.js |
| exactBeside | 1375 | 4 | — | 0060-pro.js |
| plainerForms | 1379 | 16 | — | 0060-pro.js |
| engineOpts | 1395 | 7 | — | 0060-pro.js |
| timeLimit | 1425 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1443 | 14 | — | 0070-history.js |
| histLineCheck | 1483 | 16 | — | 0070-history.js |
| validAnsNo | 1499 | 1 | — | 0070-history.js |
| histNoOf | 1517 | 1 | — | 0070-history.js |
| numberLines | 1520 | 6 | histNo | 0070-history.js |
| ansSkip | 1534 | 1 | — | 0070-history.js |
| setAnsNos | 1543 | 4 | ansNos | 0070-history.js |
| ansOf | 1549 | 13 | — | 0070-history.js |
| ansFollowHistory | 1564 | 12 | — | 0070-history.js |
| ansNowIndex | 1577 | 6 | — | 0070-history.js |
| toAsk | 1598 | 1 | — | 0070-history.js |
| askUses | 1599 | 16 | — | 0070-history.js |
| saveHistoryNow | 1616 | 1 | — | 0070-history.js |
| trimHistory | 1619 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1678 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1684 | 1 | — | 0080-elements-1.js |
| histUser | 1685 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1686 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1712 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1727 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1738 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1760 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1766 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1785 | 1 | — | 0080-elements-1.js |
| pinchApply | 1788 | 9 | — | 0080-elements-1.js |
| freezeLong | 1801 | 9 | — | 0080-elements-1.js |
| thawLong | 1810 | 1 | — | 0080-elements-1.js |
| bindPinch | 1811 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1921 | 1 | — | 0080-elements-1.js |
| makeKey | 1960 | 44 | — | 0080-elements-1.js |
| bindPress | 2007 | 26 | — | 0080-elements-1.js |
| openVarPop | 2036 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2050 | 1 | — | 0080-elements-1.js |
| symPage | 2054 | 23 | — | 0080-elements-1.js |
| symFields | 2078 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2095 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2143 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2166 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2167 | 12 | — | 0080-elements-1.js |
| foldKeys | 2186 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2202 | 35 | — | 0080-elements-1.js |
| setPage | 2237 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2250 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2263 | 9 | — | 0080-elements-1.js |
| progOn | 2283 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2284 | 4 | — | 0080-elements-1.js |
| progType | 2289 | 7 | — | 0080-elements-1.js |
| progInt | 2297 | 5 | — | 0080-elements-1.js |
| progParts | 2302 | 11 | — | 0080-elements-1.js |
| progBand | 2314 | 10 | progEl | 0080-elements-1.js |
| progSave | 2324 | 1 | — | 0080-elements-1.js |
| rpnClean | 2340 | 9 | — | 0080-elements-1.js |
| rpnItem | 2350 | 8 | — | 0080-elements-1.js |
| rpnLine | 2359 | 1 | — | 0080-elements-1.js |
| rpnFill | 2361 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2368 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2375 | 1 | — | 0080-elements-1.js |
| rpnSave | 2377 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2378 | 1 | — | 0080-elements-1.js |
| rpnKey | 2382 | 7 | — | 0080-elements-1.js |
| rpnArg | 2392 | 14 | — | 0080-elements-1.js |
| rpnWork | 2409 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2419 | 1 | — | 0080-elements-1.js |
| rpnTake | 2420 | 15 | — | 0080-elements-1.js |
| rpnOp | 2435 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2460 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2471 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2482 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2488 | 7 | — | 0080-elements-1.js |
| rpnShown | 2499 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2512 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2543 | 6 | — | 0080-elements-1.js |
| progRefresh | 2550 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2555 | 37 | — | 0080-elements-1.js |
| offerUndo | 2601 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2606 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2624 | 8 | — | 0080-elements-1.js |
| tgt | 2636 | 1 | — | 0080-elements-1.js |
| targetChanged | 2637 | 1 | — | 0080-elements-1.js |
| boxSelected | 2639 | 1 | — | 0080-elements-1.js |
| insert | 2640 | 32 | — | 0080-elements-1.js |
| naturalKey | 2677 | 17 | — | 0080-elements-1.js |
| naturalMove | 2696 | 11 | — | 0080-elements-1.js |
| mlOn | 2714 | 1 | — | 0080-elements-1.js |
| mlSetup | 2725 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2754 | 1 | — | 0080-elements-1.js |
| mlFromField | 2757 | 12 | — | 0080-elements-1.js |
| mlChanged | 2770 | 12 | — | 0080-elements-1.js |
| mlWords | 2783 | 5 | — | 0080-elements-1.js |
| mlTeX | 2793 | 15 | — | 0080-elements-1.js |
| mlInsert | 2809 | 11 | — | 0080-elements-1.js |
| mlAction | 2821 | 9 | — | 0080-elements-1.js |
| action | 2830 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2920 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3038 | 14 | — | 0080-elements-1.js |
| autosize | 3052 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3074 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3081 | 15 | — | 0080-elements-1.js |
| revealX | 3096 | 15 | — | 0080-elements-1.js |
| focusExpr | 3111 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3129 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3162 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3178 | 7 | — | 0090-elements-2.js |
| normalizeField | 3185 | 7 | — | 0090-elements-2.js |
| noteField | 3202 | 9 | — | 0090-elements-2.js |
| stepField | 3211 | 13 | — | 0090-elements-2.js |
| syncTyping | 3226 | 1 | — | 0090-elements-2.js |
| exprChanged | 3227 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3248 | 1 | — | 0090-elements-2.js |
| updateMathView | 3252 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3282 | 8 | — | 0090-elements-2.js |
| mathMarks | 3293 | 9 | — | 0090-elements-2.js |
| naturalSource | 3305 | 8 | — | 0090-elements-2.js |
| revealAt | 3313 | 10 | — | 0090-elements-2.js |
| revealIn | 3324 | 5 | — | 0090-elements-2.js |
| inputNotes | 3364 | 82 | — | 0090-elements-2.js |
| withNotes | 3447 | 10 | — | 0090-elements-2.js |
| previewFor | 3459 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3486 | 9 | — | 0090-elements-2.js |
| previewRefs | 3498 | 9 | — | 0090-elements-2.js |
| runPreview | 3507 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3543 | 16 | — | 0090-elements-2.js |
| shownText | 3560 | 6 | — | 0090-elements-2.js |
| displayResult | 3566 | 6 | — | 0090-elements-2.js |
| copyResultText | 3574 | 5 | — | 0090-elements-2.js |
| latexOf | 3582 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3616 | 20 | — | 0090-elements-2.js |
| ungroupText | 3638 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3644 | 4 | — | 0090-elements-2.js |
| resultText | 3648 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3659 | 40 | — | 0090-elements-2.js |
| supText | 3712 | 1 | — | 0090-elements-2.js |
| topApprox | 3714 | 13 | — | 0090-elements-2.js |
| resultLines | 3728 | 7 | — | 0090-elements-2.js |
| hasUnits | 3736 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3742 | 7 | — | 0090-elements-2.js |
| numberNodes | 3752 | 41 | — | 0090-elements-2.js |
| plainInto | 3794 | 14 | — | 0090-elements-2.js |
| groupText | 3814 | 14 | — | 0090-elements-2.js |
| mathWords | 3832 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3896 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3927 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3964 | 7 | — | 0090-elements-2.js |
| showResult | 3971 | 20 | — | 0090-elements-2.js |
| showReply | 3991 | 1 | — | 0090-elements-2.js |
| fitLines | 3994 | 27 | — | 0090-elements-2.js |
| isMathWord | 4024 | 1 | — | 0090-elements-2.js |
| mathResult | 4027 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4168 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4169 | 6 | — | 0090-elements-2.js |
| endsOpen | 4176 | 1 | — | 0090-elements-2.js |
| localMessage | 4177 | 13 | — | 0090-elements-2.js |
| sayable | 4198 | 1 | — | 0090-elements-2.js |
| POLE | 4199 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4200 | 1 | — | 0090-elements-2.js |
| typedCall | 4202 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4213 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4226 | 1 | — | 0100-giac-1.js |
| casKind | 4227 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4246 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4258 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4268 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4278 | 10 | — | 0100-giac-1.js |
| casHint | 4289 | 13 | — | 0100-giac-1.js |
| casLoad | 4305 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4309 | 9 | — | 0100-giac-1.js |
| casFailText | 4320 | 1 | — | 0100-giac-1.js |
| casPlain | 4327 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4328 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4333 | 6 | — | 0100-giac-1.js |
| casSame | 4341 | 5 | — | 0100-giac-1.js |
| casNum | 4362 | 6 | — | 0100-giac-1.js |
| casClose | 4370 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4375 | 1 | — | 0100-giac-1.js |
| listOf | 4376 | 1 | — | 0100-giac-1.js |
| casCheck | 4377 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4485 | 5 | — | 0100-giac-1.js |
| casDefinite | 4495 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4547 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4579 | 23 | — | 0100-giac-1.js |
| topSplit | 4603 | 9 | — | 0100-giac-1.js |
| casAngled | 4618 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4624 | 12 | — | 0100-giac-1.js |
| casTry | 4636 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4771 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4790 | 68 | — | 0100-giac-1.js |
| topArgs | 4859 | 10 | — | 0100-giac-1.js |
| orderNote | 4873 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4876 | 1 | — | 0100-giac-1.js |
| engineForm | 4877 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4878 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4879 | 44 | — | 0100-giac-1.js |
| exactAgain | 4934 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4945 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4982 | 15 | — | 0100-giac-1.js |
| quantityName | 4997 | 1 | — | 0100-giac-1.js |
| dimText | 4999 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5011 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5016 | 25 | — | 0100-giac-1.js |
| showPreview | 5049 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5061 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5062 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5063 | 36 | — | 0100-giac-1.js |
| inchHint | 5102 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5113 | 1 | — | 0100-giac-1.js |
| symbolNote | 5116 | 20 | — | 0100-giac-1.js |
| inchNote | 5136 | 11 | — | 0100-giac-1.js |
| cutMessage | 5148 | 6 | — | 0100-giac-1.js |
| commit | 5166 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5178 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5443 | 1 | — | 0100-giac-1.js |
| keptStale | 5444 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5446 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5450 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5457 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5501 | 19 | — | 0100-giac-1.js |
| releaseKept | 5522 | 31 | kept | 0100-giac-1.js |
| keptCut | 5559 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5607 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5631 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5641 | 16 | — | 0100-giac-1.js |
| definitionMade | 5657 | 28 | — | 0100-giac-1.js |
| setInput | 5685 | 8 | — | 0100-giac-1.js |
| hasAns | 5699 | 1 | — | 0110-giac-2.js |
| ansResolved | 5700 | 13 | — | 0110-giac-2.js |
| ansAgain | 5718 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5742 | 7 | — | 0110-giac-2.js |
| announce | 5773 | 7 | — | 0110-giac-2.js |
| formBoxes | 5806 | 1 | — | 0110-giac-2.js |
| cfRow | 5808 | 1 | — | 0110-giac-2.js |
| cfCol | 5809 | 1 | — | 0110-giac-2.js |
| cfOp | 5810 | 1 | — | 0110-giac-2.js |
| cfBig | 5811 | 1 | — | 0110-giac-2.js |
| cfT | 5812 | 1 | — | 0110-giac-2.js |
| cfLbl | 5813 | 1 | — | 0110-giac-2.js |
| textWidth | 5913 | 1 | — | 0110-giac-2.js |
| cfTeX | 5915 | 1 | — | 0110-giac-2.js |
| renderTeX | 5916 | 4 | — | 0110-giac-2.js |
| scanBox | 5924 | 11 | — | 0110-giac-2.js |
| boxText | 5936 | 5 | — | 0110-giac-2.js |
| isName | 5941 | 1 | — | 0110-giac-2.js |
| asUnknown | 5944 | 5 | — | 0110-giac-2.js |
| formUnknown | 5952 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5954 | 9 | — | 0110-giac-2.js |
| formVar | 5964 | 5 | — | 0110-giac-2.js |
| formValue | 5969 | 10 | — | 0110-giac-2.js |
| eqNames | 5980 | 4 | — | 0110-giac-2.js |
| countEq | 5984 | 1 | — | 0110-giac-2.js |
| formProblems | 5986 | 36 | — | 0110-giac-2.js |
| formMissing | 6023 | 9 | — | 0110-giac-2.js |
| openForm | 6033 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6156 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6218 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6242 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6292 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6296 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6331 | 7 | — | 0110-giac-2.js |
| showCellPos | 6338 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6343 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6371 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6381 | 1 | — | 0110-giac-2.js |
| buildEquations | 6382 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6416 | 2 | — | 0110-giac-2.js |
| removeEquation | 6418 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6429 | 6 | — | 0110-giac-2.js |
| eqSide | 6436 | 5 | — | 0110-giac-2.js |
| solveExpr | 6441 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6455 | 4 | — | 0110-giac-2.js |
| closeForm | 6459 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6471 | 4 | — | 0110-giac-2.js |
| focusBox | 6478 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6487 | 11 | — | 0110-giac-2.js |
| formEnter | 6501 | 17 | — | 0110-giac-2.js |
| formChanged | 6518 | 67 | — | 0110-giac-2.js |
| revealResult | 6589 | 14 | — | 0110-giac-2.js |
| formInsert | 6604 | 17 | — | 0110-giac-2.js |
| formCalculate | 6621 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6654 | 8 | — | 0110-giac-2.js |
| formRestore | 6662 | 8 | — | 0110-giac-2.js |
| formRemember | 6671 | 19 | — | 0110-giac-2.js |
| keepDraft | 6693 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6698 | 5 | — | 0110-giac-2.js |
| formStep | 6704 | 14 | — | 0110-giac-2.js |
| formClear | 6718 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6729 | 23 | — | 0110-giac-2.js |
| matrixCells | 6753 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6763 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6776 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6793 | 11 | — | 0110-giac-2.js |
| pasteValue | 6806 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6814 | 10 | — | 0110-giac-2.js |
| pastedValues | 6825 | 12 | — | 0110-giac-2.js |
| pasteText | 6839 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6845 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6912 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6921 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6950 | 27 | — | 0110-giac-2.js |
| parseBlock | 6977 | 17 | — | 0110-giac-2.js |
| formPaste | 6994 | 42 | — | 0110-giac-2.js |
| splitTop | 7038 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7049 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7092 | 8 | — | 0110-giac-2.js |
| hasX | 7106 | 1 | — | 0110-giac-2.js |
| r6 | 7107 | 1 | — | 0110-giac-2.js |
| eqVars | 7108 | 4 | — | 0110-giac-2.js |
| formGraphable | 7112 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7132 | 11 | — | 0110-giac-2.js |
| around | 7143 | 1 | — | 0110-giac-2.js |
| pairText | 7144 | 1 | — | 0110-giac-2.js |
| formGraph | 7145 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7229 | 11 | — | 0120-giac-3.js |
| plotSystem | 7241 | 15 | — | 0120-giac-3.js |
| matrixRows | 7267 | 15 | — | 0120-giac-3.js |
| graphRoute | 7282 | 32 | — | 0120-giac-3.js |
| graphOf | 7314 | 23 | — | 0120-giac-3.js |
| graphLabel | 7338 | 2 | — | 0120-giac-3.js |
| plottable | 7345 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7354 | 1 | — | 0120-giac-3.js |
| beforeClose | 7356 | 4 | — | 0120-giac-3.js |
| selectBox | 7362 | 17 | — | 0120-giac-3.js |
| firstPart | 7381 | 5 | — | 0120-giac-3.js |
| referenceParts | 7399 | 1 | — | 0120-giac-3.js |
| referenceText | 7400 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7401 | 1 | — | 0120-giac-3.js |
| lineRefs | 7403 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7404 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7426 | 16 | — | 0120-giac-3.js |
| rowValue | 7472 | 7 | — | 0120-giac-3.js |
| insertText | 7482 | 7 | — | 0120-giac-3.js |
| wrapValue | 7489 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7503 | 7 | — | 0120-giac-3.js |
| roundHowText | 7511 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7517 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7542 | 4 | — | 0120-giac-3.js |
| halfUlp | 7547 | 6 | — | 0120-giac-3.js |
| keptValue | 7560 | 7 | — | 0120-giac-3.js |
| applyUnc | 7569 | 10 | — | 0120-giac-3.js |
| settlePM | 7583 | 1 | — | 0120-giac-3.js |
| settleUnc | 7588 | 21 | — | 0120-giac-3.js |
| pmRight | 7627 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7628 | 1 | — | 0120-giac-3.js |
| lossKind | 7629 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7644 | 1 | — | 0120-giac-3.js |
| lossFound | 7647 | 17 | — | 0120-giac-3.js |
| settleLoss | 7666 | 31 | — | 0120-giac-3.js |
| lossPreview | 7699 | 6 | — | 0120-giac-3.js |
| decParts | 7707 | 6 | — | 0120-giac-3.js |
| sigDigits | 7714 | 1 | — | 0120-giac-3.js |
| roundSig | 7716 | 12 | — | 0120-giac-3.js |
| decAgree | 7729 | 7 | — | 0120-giac-3.js |
| curPrecision | 7737 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7741 | 1 | — | 0120-giac-3.js |
| ansBack | 7757 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7775 | 1 | — | 0120-giac-3.js |
| bigGet | 7781 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7784 | 1 | — | 0120-giac-3.js |
| bigTried | 7785 | 1 | — | 0120-giac-3.js |
| hpGet | 7786 | 1 | — | 0120-giac-3.js |
| selUnc | 7790 | 5 | — | 0120-giac-3.js |
| lineUsable | 7796 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7798 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7802 | 5 | — | 0120-giac-3.js |
| refApprox | 7808 | 12 | — | 0120-giac-3.js |
| refineRefs | 7824 | 31 | — | 0120-giac-3.js |
| askExact | 7861 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7868 | 10 | — | 0120-giac-3.js |
| knowSure | 7880 | 17 | — | 0120-giac-3.js |
| sureRefs | 7898 | 1 | — | 0120-giac-3.js |
| lineAgain | 7904 | 1 | — | 0120-giac-3.js |
| bigExact | 7905 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7947 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7959 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7965 | 4 | — | 0120-giac-3.js |
| insertResult | 7970 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8008 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8017 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8019 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8025 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8026 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8034 | 1 | — | 0120-giac-3.js |
| renderHistory | 8042 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8081 | 4 | — | 0120-giac-3.js |
| drawOlder | 8085 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8100 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8104 | 12 | — | 0120-giac-3.js |
| historyItem | 8117 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8180 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8206 | 16 | — | 0120-giac-3.js |
| oneItems | 8228 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8229 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8230 | 11 | — | 0120-giac-3.js |
| oneLines | 8241 | 14 | — | 0120-giac-3.js |
| edgeFade | 8257 | 6 | — | 0120-giac-3.js |
| fadeSel | 8267 | 1 | — | 0120-giac-3.js |
| fadesIn | 8268 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8281 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8290 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8316 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8367 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8368 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8376 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8410 | 92 | — | 0120-giac-3.js |
| functionOfX | 8505 | 8 | — | 0120-giac-3.js |
| outerParens | 8514 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8533 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8592 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8602 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8612 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8625 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8629 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8641 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8654 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8657 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8677 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8683 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8684 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8691 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8720 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8721 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8725 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8745 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8860 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8907 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9096 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9161 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9193 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9214 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10326 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10338 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10361 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10368 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10385 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10389 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10390 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10402 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10413 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10475 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10514 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10643 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10685 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10692 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10693 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10706 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10707 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10708 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10714 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10740 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10748 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10814 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10856 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10865 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10874 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10883 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10893 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10907 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10923 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10928 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10940 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10941 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10943 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10946 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10953 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10965 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10966 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10968 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10977 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10992 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11003 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11004 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11021 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11037 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11052 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11066 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11067 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11069 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11116 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11134 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11142 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11163 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11164 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11175 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11188 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11222 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11236 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11390 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11399 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11417 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11426 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11447 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11453 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11474 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11480 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11490 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11505 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11537 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11542 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11581 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11610 | 17 | — | 0150-a-line-of-the.js |
| panel | 11629 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11674 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11743 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11751 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11772 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11777 | 14 | — | 0160-examples.js |
| runStarter | 11791 | 6 | nextOpts | 0160-examples.js |
| useExample | 11941 | 5 | — | 0160-examples.js |
| openExamples | 11946 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11980 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12015 | 7 | — | 0170-catalogs.js |
| catName | 12059 | 1 | — | 0170-catalogs.js |
| openCatalog | 12178 | 73 | — | 0170-catalogs.js |
| catalogRow | 12251 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12285 | 11 | — | 0170-catalogs.js |
| useItem | 12296 | 5 | — | 0170-catalogs.js |
| unitText | 12338 | 5 | — | 0170-catalogs.js |
| loadSugData | 12343 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12350 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12378 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12394 | 15 | — | 0170-catalogs.js |
| unitsIn | 12411 | 14 | — | 0170-catalogs.js |
| unitNote | 12425 | 1 | — | 0170-catalogs.js |
| conversionChips | 12441 | 13 | — | 0170-catalogs.js |
| nameChips | 12456 | 40 | — | 0170-catalogs.js |
| unitCategory | 12497 | 4 | — | 0170-catalogs.js |
| showSuggest | 12501 | 11 | — | 0170-catalogs.js |
| applySuggest | 12513 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12534 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12576 | 62 | — | 0170-catalogs.js |
| argContext | 12643 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12661 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12697 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12725 | 1 | — | 0180-plot.js |
| topParts | 12727 | 12 | — | 0180-plot.js |
| topEquals | 12740 | 9 | — | 0180-plot.js |
| lineItems | 12752 | 28 | — | 0180-plot.js |
| equal2dKey | 12784 | 1 | — | 0180-plot.js |
| equal2dFor | 12785 | 9 | — | 0180-plot.js |
| plotItems | 12794 | 7 | — | 0180-plot.js |
| itemDefines | 12804 | 1 | — | 0180-plot.js |
| boxKind | 12818 | 1 | — | 0180-plot.js |
| tRange | 12820 | 1 | — | 0180-plot.js |
| sampleCurve | 12822 | 27 | — | 0180-plot.js |
| marchCells | 12851 | 48 | — | 0180-plot.js |
| gridAxis | 12899 | 1 | — | 0180-plot.js |
| computeImplicit | 12901 | 50 | — | 0180-plot.js |
| implicitWindow | 12952 | 8 | — | 0180-plot.js |
| shownExpr | 12963 | 1 | — | 0180-plot.js |
| setItems | 12964 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13005 | 1 | — | 0190-sliders.js |
| sliderLetters | 13007 | 13 | — | 0190-sliders.js |
| withSliders | 13021 | 4 | — | 0190-sliders.js |
| sliderOf | 13028 | 9 | — | 0190-sliders.js |
| sliderSet | 13037 | 5 | — | 0190-sliders.js |
| sliderValues | 13042 | 5 | — | 0190-sliders.js |
| sliderShown | 13047 | 1 | — | 0190-sliders.js |
| sliderBox | 13050 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13176 | 22 | — | 0190-sliders.js |
| sliderGif | 13200 | 39 | — | 0190-sliders.js |
| frameWithBand | 13240 | 12 | — | 0190-sliders.js |
| closedCurve | 13254 | 6 | — | 0190-sliders.js |
| selfCrossings | 13266 | 35 | — | 0190-sliders.js |
| crossesItself | 13301 | 38 | — | 0190-sliders.js |
| overlapShare | 13342 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13378 | 1 | — | 0190-sliders.js |
| curveValue | 13379 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13395 | 23 | — | 0190-sliders.js |
| computeCurves | 13418 | 12 | — | 0190-sliders.js |
| curvesBox | 13431 | 8 | — | 0190-sliders.js |
| drawCurves | 13439 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13459 | 10 | — | 0190-sliders.js |
| openPlot | 13469 | 204 | — | 0190-sliders.js |
| openPlotWith | 13681 | 30 | — | 0190-sliders.js |
| askEngine | 13717 | 4 | — | 0190-sliders.js |
| numValue | 13725 | 5 | — | 0190-sliders.js |
| exactText | 13731 | 4 | — | 0190-sliders.js |
| withoutC | 13738 | 8 | — | 0190-sliders.js |
| applyPending | 13747 | 45 | — | 0190-sliders.js |
| compute | 13792 | 98 | — | 0190-sliders.js |
| autoView | 13890 | 50 | — | 0190-sliders.js |
| ctlRoom | 13941 | 4 | — | 0190-sliders.js |
| withoutRoom | 13946 | 5 | — | 0190-sliders.js |
| gifRoom | 13952 | 5 | — | 0190-sliders.js |
| niceStep | 13957 | 6 | — | 0190-sliders.js |
| engineNum | 13964 | 3 | — | 0190-sliders.js |
| fmt | 13968 | 7 | — | 0190-sliders.js |
| gridValues | 13977 | 8 | — | 0190-sliders.js |
| viewOk | 13986 | 4 | — | 0190-sliders.js |
| draw | 13990 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14101 | 27 | — | 0190-sliders.js |
| shortValue | 14130 | 10 | — | 0190-sliders.js |
| zoom | 14140 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14171 | 134 | — | 0190-sliders.js |
| showPoint | 14305 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14331 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14379 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14380 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14385 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14401 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14405 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14406 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14421 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14450 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14460 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14481 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14533 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14537 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14538 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14540 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14544 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14555 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14566 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14577 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14602 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14617 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14638 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14645 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14652 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14671 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14691 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14704 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14733 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14738 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14759 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14761 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14780 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14803 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14809 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14817 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14836 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14867 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14879 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14892 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14894 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14899 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14905 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14906 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14908 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14909 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14916 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14934 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14961 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15029 | 62 | — | 0230-area.js |
| syncAreaBox | 15092 | 8 | — | 0230-area.js |
| setAreaOpen | 15102 | 11 | — | 0230-area.js |
| revToggled | 15115 | 11 | — | 0230-area.js |
| revFailed | 15134 | 6 | — | 0230-area.js |
| revLit | 15140 | 1 | — | 0230-area.js |
| revTo3d | 15141 | 25 | — | 0230-area.js |
| revHint | 15168 | 13 | — | 0230-area.js |
| revReady | 15183 | 7 | — | 0230-area.js |
| buildShapes | 15194 | 27 | — | 0230-area.js |
| buildShapes2d | 15221 | 1 | — | 0230-area.js |
| drawShape2d | 15224 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15235 | 23 | — | 0230-area.js |
| areaG | 15258 | 1 | — | 0230-area.js |
| areaTyped | 15262 | 1 | — | 0230-area.js |
| areaPairChanged | 15263 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15335 | 16 | — | 0230-area.js |
| findCrossings | 15355 | 34 | — | 0230-area.js |
| crossingsOver | 15392 | 12 | — | 0230-area.js |
| niceNumber | 15406 | 14 | — | 0230-area.js |
| short | 15420 | 1 | — | 0230-area.js |
| numberPart | 15422 | 4 | — | 0230-area.js |
| splitRoots | 15427 | 8 | — | 0230-area.js |
| computeArea | 15438 | 11 | — | 0230-area.js |
| areaKey | 15450 | 4 | — | 0230-area.js |
| showAreaMode | 15454 | 7 | — | 0230-area.js |
| setAreaMode | 15461 | 11 | — | 0230-area.js |
| revealArea | 15473 | 9 | — | 0230-area.js |
| computeAreaOnly | 15483 | 75 | — | 0230-area.js |
| seriesY | 15560 | 11 | — | 0230-area.js |
| drawArea | 15571 | 88 | — | 0230-area.js |
| fmtK | 15660 | 5 | — | 0230-area.js |
| revState | 15666 | 4 | — | 0230-area.js |
| revUndoable | 15670 | 12 | — | 0230-area.js |
| revRestore | 15682 | 7 | — | 0230-area.js |
| revOpen | 15690 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15709 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15710 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15712 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15717 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15729 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15732 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15746 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15780 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15787 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15795 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15815 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15825 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15829 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15884 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15886 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16024 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16051 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16132 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16276 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16308 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16321 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16337 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16338 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16340 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16352 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16365 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16372 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16376 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16387 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16593 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16610 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16776 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16794 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16797 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16821 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16841 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16848 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16873 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16886 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16952 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17066 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17101 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17114 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17144 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17166 | 1 | — | 0260-volume.js |
| shapeTo3d | 17168 | 7 | — | 0260-volume.js |
| buildVolume3d | 17175 | 143 | — | 0260-volume.js |
| volumeAuto | 17320 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17332 | 6 | — | 0260-volume.js |
| drawSphere | 17340 | 25 | — | 0260-volume.js |
| clearVolume | 17366 | 8 | — | 0260-volume.js |
| setVolumeShade | 17376 | 15 | — | 0260-volume.js |
| solidNow | 17399 | 7 | — | 0260-volume.js |
| showSolidValues | 17406 | 17 | — | 0260-volume.js |
| solidRefresh | 17424 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17429 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17436 | 30 | — | 0260-volume.js |
| volumeSetup | 17467 | 10 | — | 0260-volume.js |
| realRegion | 17487 | 10 | — | 0260-volume.js |
| findRealRegion | 17497 | 58 | — | 0260-volume.js |
| signChanges | 17556 | 9 | — | 0260-volume.js |
| polar | 17565 | 1 | — | 0260-volume.js |
| regionExpr | 17568 | 6 | — | 0260-volume.js |
| regionNumeric | 17576 | 10 | — | 0260-volume.js |
| regionDigits | 17587 | 1 | — | 0260-volume.js |
| regionExact | 17593 | 1 | — | 0260-volume.js |
| regionIntegral | 17596 | 9 | — | 0260-volume.js |
| aboutValue | 17606 | 1 | — | 0260-volume.js |
| computeVolume | 17609 | 32 | — | 0260-volume.js |
| encOffer | 17644 | 9 | — | 0260-volume.js |
| computeSurface | 17655 | 64 | — | 0260-volume.js |
| encD | 17742 | 1 | — | 0260-volume.js |
| encGrid | 17744 | 5 | — | 0260-volume.js |
| encParts | 17750 | 22 | — | 0260-volume.js |
| encEdge | 17774 | 14 | — | 0260-volume.js |
| nearSimples | 17789 | 12 | — | 0260-volume.js |
| nearSimple | 17801 | 1 | — | 0260-volume.js |
| shiftSq | 17803 | 1 | — | 0260-volume.js |
| encValues | 17805 | 1 | — | 0260-volume.js |
| encRound | 17807 | 39 | — | 0260-volume.js |
| encRect | 17848 | 33 | — | 0260-volume.js |
| encSum | 17883 | 28 | — | 0260-volume.js |
| encNumeric | 17913 | 6 | — | 0260-volume.js |
| encText | 17920 | 12 | — | 0260-volume.js |
| encExpr | 17934 | 13 | — | 0260-volume.js |
| encIntegral | 17949 | 20 | — | 0260-volume.js |
| encRegion | 17972 | 34 | — | 0260-volume.js |
| computeEnclosed | 18007 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18097 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18098 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18111 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18123 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18144 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18146 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18245 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18317 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18334 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18334 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18336 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18343 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18358 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18366 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18372 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18406 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18416 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18428 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18512 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18518 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18527 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18600 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18602 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18611 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18636 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18667 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18733 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18753 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18766 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18777 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18778 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18784 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18834 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18835 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18841 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18865 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18874 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18905 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18912 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18915 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18922 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18940 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18944 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18968 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18975 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18980 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18981 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19165 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19178 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19228 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19236 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19252 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19286 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19304 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19305 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19312 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19318 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19330 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19335 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19350 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19369 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19390 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19440 | 10 | — | 0290-3d-plot-1.js |
| labText | 19451 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19454 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19455 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19466 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19481 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19486 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19505 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19520 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19549 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19551 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19553 | 1 | — | 0290-3d-plot-1.js |
| digits | 19555 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19565 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19569 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19576 | 29 | — | 0290-3d-plot-1.js |
| digText | 19606 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19615 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19617 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19619 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19623 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19635 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19715 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19724 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19740 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19747 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19920 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19947 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19976 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19997 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20009 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20022 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20035 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20095 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20098 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20127 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20205 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20236 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20278 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20324 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20331 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20337 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20346 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20351 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20357 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20358 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20359 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20363 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20364 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20365 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20373 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20425 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20449 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20506 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20536 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20567 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20591 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20598 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20653 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20660 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20871 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20890 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20933 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20936 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20937 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20939 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20943 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20949 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21064 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21113 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21133 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21268 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21281 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21338 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21459 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21624 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21667 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21867 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21888 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21890 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21901 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21920 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21951 | 1 | — | 0310-3d-plot-3.js |
| pp | 21953 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21956 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21963 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21973 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21980 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22018 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22058 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22066 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22073 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22103 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22105 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22112 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22129 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22143 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22218 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22333 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22403 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22432 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22485 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22510 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22569 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22581 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22833 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22837 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23620 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23633 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23654 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23685 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23908 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23917 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23918 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23920 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23923 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23924 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23930 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23941 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23942 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23988 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24002 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24022 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24045 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24069 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24090 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24105 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24125 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24151 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24161 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24184 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24197 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24223 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24753 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24759 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24761 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24780 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24838 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24842 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24848 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24856 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24868 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25071 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25074 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25077 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25078 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25079 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25105 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25112 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25124 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25133 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25153 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25176 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25182 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25186 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25205 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25243 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25287 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25321 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25323 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25324 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25330 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25332 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25344 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25357 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25369 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25380 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25399 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25412 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25434 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25441 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25453 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25458 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25503 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25531 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25546 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25583 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25651 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25864 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25889 | 14 | — | 0380-user-definitions.js |
| noteNames | 25904 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25920 | 26 | — | 0380-user-definitions.js |
| renameDef | 25950 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25959 | 1 | — | 0380-user-definitions.js |
| openDefs | 25960 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26107 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26115 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26134 | 9 | — | 0390-exchange-rates.js |
| openRates | 26143 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26177 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26187 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26188 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26197 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26208 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26218 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26262 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26283 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26295 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26308 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26321 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26322 | 28 | — | 0400-history-search-selection.js |
| selKey | 26355 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26356 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26380 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26405 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26413 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26441 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26449 | 12 | — | 0400-history-search-selection.js |
| selMore | 26461 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26534 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26539 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26551 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26552 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26568 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26577 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26602 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26627 | 12 | — | 0410-memory-keys.js |
| showMemory | 26639 | 6 | — | 0410-memory-keys.js |
| memOp | 26651 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26668 | 3 | — | 0410-memory-keys.js |
| memAdd | 26671 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26721 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26738 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26748 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26754 | 5 | — | 0420-what-is-new.js |
| closeNews | 26761 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26762 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26807 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26830 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26831 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26834 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26845 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26847 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26876 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26886 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26891 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26900 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26950 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26952 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26968 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26977 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26986 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27004 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27026 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27044 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27053 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27070 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27073 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27079 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27088 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27098 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27109 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27133 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27154 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27155 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27169 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27175 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27181 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27196 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27300 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27307 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27335 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27341 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27350 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27357 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27366 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27371 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27376 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27377 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27378 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27387 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27392 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27403 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27410 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27434 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27437 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27454 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27485 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27492 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27495 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27498 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27502 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27513 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27532 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27751 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27769 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27771 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27779 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27782 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27791 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27798 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27805 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27833 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27834 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27838 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27850 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27864 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27926 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27959 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28048 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28061 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28094 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28157 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28159 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28195 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28204 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28228 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28241 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28255 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28316 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28326 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28336 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28439 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28514 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28564 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28637 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28677 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28682 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28688 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28746 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28753 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28755 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28775 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28776 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28777 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28783 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28829 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28844 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28848 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28854 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28860 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28906 | 1 | — | 0450-conversion.js |
| fuelFrom | 28907 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28910 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28929 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28931 | 5 | — | 0460-statistics-1.js |
| statNum | 28937 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28952 | 5 | — | 0460-statistics-1.js |
| statVal | 28961 | 4 | — | 0460-statistics-1.js |
| statPlain | 28973 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28984 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28996 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29008 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29021 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29028 | 4 | — | 0460-statistics-1.js |
| statMedian | 29038 | 1 | — | 0460-statistics-1.js |
| statSum | 29042 | 5 | — | 0460-statistics-1.js |
| statOne | 29048 | 17 | — | 0460-statistics-1.js |
| allSame | 29068 | 1 | — | 0460-statistics-1.js |
| statLine | 29071 | 17 | — | 0460-statistics-1.js |
| statR2 | 29090 | 10 | — | 0460-statistics-1.js |
| statModels | 29101 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29220 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29230 | 14 | — | 0460-statistics-1.js |
| slipKey | 29272 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29274 | 155 | — | 0460-statistics-1.js |
| importDecode | 29444 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29461 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29482 | 7 | — | 0460-statistics-1.js |
| importParse | 29490 | 33 | — | 0460-statistics-1.js |
| importFailText | 29523 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29534 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29549 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29624 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29648 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29654 | 2 | — | 0460-statistics-1.js |
| noteWord | 29658 | 1 | — | 0460-statistics-1.js |
| noteUses | 29660 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29674 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30350 | 9 | — | 0460-statistics-1.js |
| DISTS | 30360 | 7 | — | 0460-statistics-1.js |
| distCheck | 30369 | 7 | — | 0460-statistics-1.js |
| distPdf | 30377 | 14 | — | 0460-statistics-1.js |
| distMoments | 30412 | 7 | — | 0470-statistics-2.js |
| distRange | 30419 | 8 | — | 0470-statistics-2.js |
| distExpr | 30433 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30450 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30493 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30521 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30537 | 8 | — | 0470-statistics-2.js |
| tickNum | 30545 | 1 | — | 0470-statistics-2.js |
| binStep | 30549 | 10 | — | 0470-statistics-2.js |
| statPoly | 30560 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30581 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30583 | 1 | — | 0470-statistics-2.js |
| statsNow | 30589 | 1 | — | 0470-statistics-2.js |
| statsWith | 30596 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30608 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30631 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30645 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31383 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31768 | 1 | — | 0480-tools-1.js |
| toolMatches | 31769 | 6 | — | 0480-tools-1.js |
| toolTexts | 31780 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31793 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31802 | 4 | — | 0480-tools-1.js |
| toolMoment | 31811 | 1 | — | 0480-tools-1.js |
| toolCopy | 31812 | 1 | — | 0480-tools-1.js |
| toolKeep | 31813 | 1 | — | 0480-tools-1.js |
| toolMemo | 31815 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31816 | 1 | — | 0480-tools-1.js |
| itApi | 31817 | 8 | — | 0480-tools-1.js |
| loadCAD | 31826 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31832 | 4 | — | 0480-tools-1.js |
| cadApi | 31836 | 12 | — | 0480-tools-1.js |
| openCAD | 31848 | 4 | — | 0480-tools-1.js |
| pickCad | 31854 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31879 | 8 | — | 0480-tools-1.js |
| cadArrived | 31887 | 26 | — | 0480-tools-1.js |
| loadAR | 31914 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31917 | 4 | — | 0480-tools-1.js |
| arApi | 31923 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31930 | 3 | — | 0480-tools-1.js |
| loadTech | 31936 | 4 | — | 0480-tools-1.js |
| jsonOf | 31940 | 1 | — | 0480-tools-1.js |
| techApi | 31941 | 23 | — | 0480-tools-1.js |
| openTech | 31964 | 3 | — | 0480-tools-1.js |
| addToolLine | 31969 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31983 | 1 | — | 0480-tools-1.js |
| itKindOf | 31988 | 15 | — | 0480-tools-1.js |
| itWork | 32003 | 4 | — | 0480-tools-1.js |
| itPreview | 32008 | 8 | — | 0480-tools-1.js |
| itCommit | 32017 | 8 | — | 0480-tools-1.js |
| updateItBand | 32028 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32044 | 3 | — | 0480-tools-1.js |
| useTool | 32047 | 11 | — | 0480-tools-1.js |
| toolRow | 32058 | 5 | — | 0480-tools-1.js |
| openTools | 32063 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32129 | 2 | — | 0480-tools-1.js |
| PV | 32132 | 23 | — | 0480-tools-1.js |
| PHYS | 32157 | 144 | — | 0480-tools-1.js |
| sigDigits | 32302 | 8 | — | 0480-tools-1.js |
| sigRound | 32312 | 13 | — | 0480-tools-1.js |
| unitShow | 32326 | 1 | — | 0480-tools-1.js |
| supNum | 32327 | 1 | — | 0480-tools-1.js |
| unitDim | 32330 | 8 | — | 0480-tools-1.js |
| physValue | 32340 | 14 | — | 0480-tools-1.js |
| physParse | 32355 | 6 | — | 0480-tools-1.js |
| physSolve | 32362 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32403 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32604 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32605 | 1 | — | 0480-tools-1.js |
| prRng | 32608 | 5 | — | 0480-tools-1.js |
| prGcd | 32613 | 1 | — | 0480-tools-1.js |
| prQ | 32614 | 1 | — | 0480-tools-1.js |
| prQtext | 32615 | 1 | — | 0480-tools-1.js |
| prPoly | 32618 | 9 | — | 0480-tools-1.js |
| prMake | 32628 | 75 | — | 0480-tools-1.js |
| prSteps | 32704 | 1 | — | 0480-tools-1.js |
| prAsk | 32705 | 6 | — | 0480-tools-1.js |
| prAnswer | 32712 | 8 | — | 0480-tools-1.js |
| prParts | 32721 | 7 | — | 0480-tools-1.js |
| prJudge | 32729 | 23 | — | 0480-tools-1.js |
| prHint | 32753 | 11 | — | 0480-tools-1.js |
| prRedo | 32764 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32765 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32766 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32770 | 2 | — | 0480-tools-1.js |
| prIsIT | 32772 | 1 | — | 0480-tools-1.js |
| prSub | 32773 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32774 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32775 | 76 | — | 0480-tools-1.js |
| prAskIT | 32851 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32877 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32889 | 18 | — | 0480-tools-1.js |
| prHintIT | 32908 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32936 | 32 | — | 0480-tools-1.js |
| itGoName | 33084 | 6 | — | 0490-tools-2.js |
| itGo | 33090 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33095 | 23 | — | 0490-tools-2.js |
| openITIndex | 33118 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33132 | 13 | — | 0490-tools-2.js |
| prPrint | 33145 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33155 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33265 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33349 | 1 | — | 0490-tools-2.js |
| cardOf | 33358 | 1 | — | 0490-tools-2.js |
| levelName | 33359 | 1 | — | 0490-tools-2.js |
| openLearn | 33360 | 30 | — | 0490-tools-2.js |
| cardGraph | 33391 | 34 | — | 0490-tools-2.js |
| cardExample | 33429 | 18 | — | 0490-tools-2.js |
| cardSection | 33447 | 1 | — | 0490-tools-2.js |
| symLearned | 33464 | 1 | — | 0490-tools-2.js |
| symDictInto | 33465 | 26 | — | 0490-tools-2.js |
| symExample | 33495 | 7 | — | 0490-tools-2.js |
| symSlider | 33503 | 25 | — | 0490-tools-2.js |
| openSymCard | 33529 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33556 | 33 | — | 0490-tools-2.js |
| openCard | 33590 | 34 | — | 0490-tools-2.js |
| autoArgs | 33625 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33635 | 27 | — | 0490-tools-2.js |
| keyWhere | 33666 | 8 | — | 0490-tools-2.js |
| howShown | 33674 | 1 | — | 0490-tools-2.js |
| howGo | 33675 | 1 | — | 0490-tools-2.js |
| howRow | 33676 | 9 | — | 0490-tools-2.js |
| cardForLine | 33686 | 24 | — | 0490-tools-2.js |
| cardKeys | 33711 | 1 | — | 0490-tools-2.js |
| cardHow | 33716 | 7 | — | 0490-tools-2.js |
| lsE | 33724 | 1 | — | 0490-tools-2.js |
| lsS | 33725 | 1 | — | 0490-tools-2.js |
| lessonFill | 33736 | 10 | — | 0490-tools-2.js |
| prHow | 33747 | 1 | — | 0490-tools-2.js |
| unitSheet | 33750 | 10 | — | 0490-tools-2.js |
| newestLine | 33763 | 1 | — | 0490-tools-2.js |
| openToolId | 33764 | 1 | — | 0490-tools-2.js |
| open3dTry | 33765 | 7 | — | 0490-tools-2.js |
| needLine | 33772 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33773 | 36 | — | 0490-tools-2.js |
| openAppCard | 33809 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33828 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33833 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33841 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33853 | 8 | — | 0500-lists.js |
| openLists | 33861 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33871 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33937 | 2 | — | 0510-result-actions.js |
| copyActs | 33939 | 1 | — | 0510-result-actions.js |
| valueSheet | 33940 | 6 | — | 0510-result-actions.js |
| resultSheet | 33954 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33967 | 7 | — | 0510-result-actions.js |
| keepResult | 33981 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34154 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34359 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34396 | 10 | — | 0520-settings.js |
| fitBar | 34412 | 8 | — | 0520-settings.js |
| fitEntry | 34430 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34446 | 10 | — | 0520-settings.js |
| precisionSheet | 34457 | 14 | — | 0520-settings.js |
| cycle | 34471 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34497 | 5 | — | 0530-about.js |
| shareApp | 34503 | 6 | — | 0530-about.js |
| sendFeedback | 34511 | 9 | — | 0530-about.js |
| openAbout | 34520 | 51 | — | 0530-about.js |
| loadLicenses | 34572 | 10 | — | 0530-about.js |
| openLicenses | 34582 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34612 | 1 | — | 0540-pro.js |
| proPrompt | 34618 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34655 | 5 | — | 0540-pro.js |
| openTerms | 34663 | 1 | — | 0540-pro.js |
| cautionLine | 34669 | 4 | — | 0540-pro.js |
| joinSentences | 34674 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34679 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34691 | 1 | — | 0540-pro.js |
| PRO_LINE | 34693 | 24 | — | 0540-pro.js |
| PRO_INFO | 34718 | 32 | — | 0540-pro.js |
| proFeatures | 34754 | 7 | — | 0540-pro.js |
| proIco | 34784 | 6 | — | 0540-pro.js |
| freeFeatures | 34791 | 6 | — | 0540-pro.js |
| openPro | 34797 | 7 | — | 0540-pro.js |
| proStrip | 34808 | 18 | — | 0540-pro.js |
| fillPro | 34826 | 78 | — | 0540-pro.js |
| buyPro | 34904 | 4 | — | 0540-pro.js |
| restorePro | 34908 | 5 | — | 0540-pro.js |
| proChanged | 34914 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34930 | 30 | — | 0550-export.js |
| plainNumber | 34965 | 4 | — | 0550-export.js |
| clearHistImport | 34977 | 4 | histImport | 0550-export.js |
| importHistory | 34981 | 6 | histImport | 0550-export.js |
| csvContext | 35002 | 6 | — | 0550-export.js |
| readContext | 35008 | 13 | — | 0550-export.js |
| mapSnapshot | 35021 | 1 | — | 0550-export.js |
| fitFormOk | 35026 | 1 | — | 0550-export.js |
| histArith | 35032 | 28 | — | 0550-export.js |
| histValueOk | 35060 | 1 | — | 0550-export.js |
| histDec | 35068 | 1 | — | 0550-export.js |
| histKindCell | 35076 | 1 | — | 0550-export.js |
| histValueCell | 35083 | 1 | — | 0550-export.js |
| histSolFits | 35086 | 9 | — | 0550-export.js |
| histValueFits | 35098 | 21 | — | 0550-export.js |
| histToolFromFile | 35123 | 15 | — | 0550-export.js |
| histKeyExpr | 35139 | 1 | — | 0550-export.js |
| histFromComma | 35141 | 7 | — | 0550-export.js |
| histFromFile | 35152 | 6 | — | 0550-export.js |
| histExprFromFile | 35161 | 4 | — | 0550-export.js |
| histMinute | 35167 | 1 | — | 0550-export.js |
| histFileSame | 35180 | 23 | — | 0550-export.js |
| histAnswerKey | 35206 | 6 | — | 0550-export.js |
| histSameLine | 35215 | 2 | — | 0550-export.js |
| renumberRead | 35221 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35236 | 6 | — | 0550-export.js |
| parseHistoryFile | 35243 | 91 | — | 0550-export.js |
| histCsvKey | 35359 | 1 | — | 0550-export.js |
| readHistoryFile | 35368 | 85 | histPinned | 0550-export.js |
| historyFileText | 35457 | 1 | — | 0550-export.js |
| exportHistory | 35460 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35491 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35496 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35504 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35514 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35520 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35529 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35547 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35577 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35600 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35607 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35642 | 7 | — | 0570-back-pause.js |
| resetKeys | 35653 | 5 | — | 0570-back-pause.js |
| resetSheet | 35658 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35683 | 12 | — | 0570-back-pause.js |
| undoReady | 35697 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35701 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35703 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35706 | 7 | — | 0570-back-pause.js |
| resetAll | 35713 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35743 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35752 | 23 | — | 0570-back-pause.js |
| defsOf | 35775 | 1 | — | 0570-back-pause.js |
| namesGone | 35777 | 10 | — | 0570-back-pause.js |
| putBackLater | 35790 | 7 | — | 0570-back-pause.js |
| lostSheet | 35799 | 10 | — | 0570-back-pause.js |
| resetUndo | 35809 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35870 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35879 | 4 | — | 0570-back-pause.js |
| plainObj | 35883 | 1 | — | 0570-back-pause.js |
| keptInner | 35885 | 1 | — | 0570-back-pause.js |
| nameOk | 35887 | 1 | — | 0570-back-pause.js |
| textOk | 35888 | 1 | — | 0570-back-pause.js |
| defVarOk | 35889 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35890 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35893 | 2 | — | 0570-back-pause.js |
| backupValue | 35896 | 56 | — | 0570-back-pause.js |
| backupCheck | 35955 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36004 | 4 | — | 0570-back-pause.js |
| utf8Size | 36029 | 10 | — | 0570-back-pause.js |
| megabytes | 36039 | 1 | — | 0570-back-pause.js |
| groupedInt | 36040 | 1 | — | 0570-back-pause.js |
| backupOver | 36042 | 35 | — | 0570-back-pause.js |
| backupData | 36078 | 24 | — | 0570-back-pause.js |
| backupExport | 36102 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36139 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36153 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36171 | 13 | — | 0570-back-pause.js |
| backupArrived | 36185 | 7 | — | 0570-back-pause.js |
| backupSheet | 36193 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36223 | 1 | — | 0570-back-pause.js |
| defineEach | 36225 | 12 | — | 0570-back-pause.js |
| backupApply | 36237 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36288 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36289 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36322 | 3 | — | 0580-boot.js |
| activeSkin | 36325 | 1 | — | 0580-boot.js |
| skinFace | 36327 | 6 | — | 0580-boot.js |
| openSettingAt | 36334 | 8 | — | 0580-boot.js |
| openThemes | 36343 | 5 | — | 0580-boot.js |
| closeSkinTip | 36353 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36354 | 21 | skinTip | 0580-boot.js |
| tellBars | 36378 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36388 | 7 | — | 0580-boot.js |
| addKeyHint | 36396 | 4 | — | 0580-boot.js |
| syncKeyHints | 36400 | 6 | — | 0580-boot.js |
| fitKeyHints | 36408 | 13 | — | 0580-boot.js |
| applyTheme | 36422 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36453 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36477 | 20 | — | 0580-boot.js |
| chooseLanguage | 36500 | 5 | — | 0580-boot.js |
| langAutoLabel | 36506 | 5 | — | 0580-boot.js |
| langAutoNote | 36511 | 1 | — | 0580-boot.js |
| setLanguage | 36512 | 25 | — | 0580-boot.js |
| boot | 36561 | 28 | — | 0580-boot.js |
| startupMark | 36594 | 8 | — | 0580-boot.js |
| startEngine | 36602 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
