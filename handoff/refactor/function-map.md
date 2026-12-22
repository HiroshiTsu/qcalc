# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,535、ページの関数の一番上の関数 1,596、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22729 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30535 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29564 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24114 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22473 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5161 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27422 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25541 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34032 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16285 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13399 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21559 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24759 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32281 | 193 | tools | 0480-tools-1.js |
| openWhole | 8875 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18878 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20552 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31273 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19643 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16508 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21351 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29164 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11183 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25850 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32039 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17073 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16030 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15784 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14079 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21025 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11345 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1591 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2582 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27656 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1465 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10617 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1598 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2088 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2323 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26023 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8011 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2547 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26151 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29437 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1595 | 46 | 2 | keepLine, releaseKept |
| histSel | 1573 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1600 | 7 | 2 | liveCell, liveCellOff |
| page | 1882 | 7 | 2 | setPage, settingsChanged |
| sugData | 12256 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36163 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1573 | 4 | 2 | closeNews, showNews |
| memory | 1575 | 4 | 2 | memAdd, memOp |
| fromBand | 1601 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5138 | 3 | 2 | commit, commitWork |
| stopping | 5138 | 3 | 2 | commit, commitWork |
| skinTip | 36228 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1573 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1600 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1671 | 2 | 2 | autoFold, foldKeys |
| refitT | 677 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 758 | 1 | 2 | openSettings, saveSettings |
| livePending | 1599 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5138 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11716 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12256 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34852 | 1 | 2 | clearHistImport, importHistory |
| S | 726 | 79 | 1 | openSettings |
| NF | 797 | 45 | 1 | applyNumFmt |
| commaMode | 797 | 35 | 1 | applyNumFmt |
| engineReady | 3142 | 11 | 1 | startEngine |
| ansNos | 1482 | 8 | 1 | setAnsNos |
| PRO | 1032 | 6 | 1 | proChanged |
| keysFolded | 2132 | 6 | 1 | foldKeys |
| dualKeys | 2088 | 5 | 1 | applyDualKeys |
| histTouching | 1614 | 4 | 1 | histTouchEnd |
| rpnKeys | 2041 | 4 | 1 | buildKeypad |
| digitsSeen | 26866 | 4 | 1 | digitsMark |
| histReveal | 1604 | 3 | 1 | revealHistLine |
| pinch | 1731 | 3 | 1 | bindPinch |
| engineName | 34365 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1599 | 2 | 1 | showPreview |
| progEl | 2260 | 2 | 1 | progBand |
| previewTimer | 3142 | 2 | 1 | exprChanged |
| busyTimer | 5138 | 2 | 1 | commitWork |
| flashTimer | 5432 | 2 | 1 | flashRecorded |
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
| timeLimit | 1372 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1390 | 14 | — | 0070-history.js |
| histLineCheck | 1430 | 16 | — | 0070-history.js |
| validAnsNo | 1446 | 1 | — | 0070-history.js |
| histNoOf | 1464 | 1 | — | 0070-history.js |
| numberLines | 1467 | 6 | histNo | 0070-history.js |
| ansSkip | 1481 | 1 | — | 0070-history.js |
| setAnsNos | 1490 | 4 | ansNos | 0070-history.js |
| ansOf | 1496 | 13 | — | 0070-history.js |
| ansFollowHistory | 1511 | 12 | — | 0070-history.js |
| ansNowIndex | 1524 | 6 | — | 0070-history.js |
| toAsk | 1545 | 1 | — | 0070-history.js |
| askUses | 1546 | 16 | — | 0070-history.js |
| saveHistoryNow | 1563 | 1 | — | 0070-history.js |
| trimHistory | 1566 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1625 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1631 | 1 | — | 0080-elements-1.js |
| histUser | 1632 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1633 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1659 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1674 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1685 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1707 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1713 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1732 | 1 | — | 0080-elements-1.js |
| pinchApply | 1735 | 9 | — | 0080-elements-1.js |
| freezeLong | 1748 | 9 | — | 0080-elements-1.js |
| thawLong | 1757 | 1 | — | 0080-elements-1.js |
| bindPinch | 1758 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1868 | 1 | — | 0080-elements-1.js |
| makeKey | 1907 | 44 | — | 0080-elements-1.js |
| bindPress | 1954 | 26 | — | 0080-elements-1.js |
| openVarPop | 1983 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1997 | 1 | — | 0080-elements-1.js |
| symPage | 2001 | 23 | — | 0080-elements-1.js |
| symFields | 2025 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2042 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2090 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2113 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2114 | 12 | — | 0080-elements-1.js |
| foldKeys | 2133 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2149 | 35 | — | 0080-elements-1.js |
| setPage | 2184 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2197 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2210 | 9 | — | 0080-elements-1.js |
| progOn | 2230 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2231 | 4 | — | 0080-elements-1.js |
| progType | 2236 | 7 | — | 0080-elements-1.js |
| progInt | 2244 | 5 | — | 0080-elements-1.js |
| progParts | 2249 | 11 | — | 0080-elements-1.js |
| progBand | 2261 | 10 | progEl | 0080-elements-1.js |
| progSave | 2271 | 1 | — | 0080-elements-1.js |
| rpnClean | 2287 | 9 | — | 0080-elements-1.js |
| rpnItem | 2297 | 8 | — | 0080-elements-1.js |
| rpnLine | 2306 | 1 | — | 0080-elements-1.js |
| rpnFill | 2308 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2315 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2322 | 1 | — | 0080-elements-1.js |
| rpnSave | 2324 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2325 | 1 | — | 0080-elements-1.js |
| rpnKey | 2329 | 7 | — | 0080-elements-1.js |
| rpnArg | 2339 | 14 | — | 0080-elements-1.js |
| rpnWork | 2356 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2366 | 1 | — | 0080-elements-1.js |
| rpnTake | 2367 | 15 | — | 0080-elements-1.js |
| rpnOp | 2382 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2407 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2418 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2429 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2435 | 7 | — | 0080-elements-1.js |
| rpnShown | 2446 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2459 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2490 | 6 | — | 0080-elements-1.js |
| progRefresh | 2497 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2502 | 37 | — | 0080-elements-1.js |
| offerUndo | 2548 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2553 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2571 | 8 | — | 0080-elements-1.js |
| tgt | 2583 | 1 | — | 0080-elements-1.js |
| targetChanged | 2584 | 1 | — | 0080-elements-1.js |
| boxSelected | 2586 | 1 | — | 0080-elements-1.js |
| insert | 2587 | 32 | — | 0080-elements-1.js |
| naturalKey | 2624 | 17 | — | 0080-elements-1.js |
| naturalMove | 2643 | 11 | — | 0080-elements-1.js |
| mlOn | 2661 | 1 | — | 0080-elements-1.js |
| mlLoad | 2662 | 10 | — | 0080-elements-1.js |
| mlSetup | 2673 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2702 | 1 | — | 0080-elements-1.js |
| mlFromField | 2705 | 12 | — | 0080-elements-1.js |
| mlChanged | 2718 | 12 | — | 0080-elements-1.js |
| mlWords | 2731 | 5 | — | 0080-elements-1.js |
| mlTeX | 2741 | 15 | — | 0080-elements-1.js |
| mlInsert | 2757 | 11 | — | 0080-elements-1.js |
| mlAction | 2769 | 9 | — | 0080-elements-1.js |
| action | 2778 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2868 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2986 | 14 | — | 0080-elements-1.js |
| autosize | 3000 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3022 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3029 | 15 | — | 0080-elements-1.js |
| revealX | 3044 | 15 | — | 0080-elements-1.js |
| focusExpr | 3059 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3077 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3109 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3125 | 7 | — | 0090-elements-2.js |
| normalizeField | 3132 | 7 | — | 0090-elements-2.js |
| noteField | 3149 | 9 | — | 0090-elements-2.js |
| stepField | 3158 | 13 | — | 0090-elements-2.js |
| syncTyping | 3173 | 1 | — | 0090-elements-2.js |
| exprChanged | 3174 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3195 | 1 | — | 0090-elements-2.js |
| updateMathView | 3199 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3229 | 8 | — | 0090-elements-2.js |
| mathMarks | 3240 | 9 | — | 0090-elements-2.js |
| naturalSource | 3252 | 8 | — | 0090-elements-2.js |
| revealAt | 3260 | 10 | — | 0090-elements-2.js |
| revealIn | 3271 | 5 | — | 0090-elements-2.js |
| inputNotes | 3311 | 92 | — | 0090-elements-2.js |
| withNotes | 3404 | 10 | — | 0090-elements-2.js |
| previewFor | 3416 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3443 | 9 | — | 0090-elements-2.js |
| previewRefs | 3455 | 9 | — | 0090-elements-2.js |
| runPreview | 3464 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3500 | 16 | — | 0090-elements-2.js |
| shownText | 3517 | 6 | — | 0090-elements-2.js |
| displayResult | 3523 | 6 | — | 0090-elements-2.js |
| copyResultText | 3531 | 5 | — | 0090-elements-2.js |
| latexOf | 3539 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3573 | 20 | — | 0090-elements-2.js |
| ungroupText | 3595 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3601 | 4 | — | 0090-elements-2.js |
| resultText | 3605 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3616 | 40 | — | 0090-elements-2.js |
| supText | 3669 | 1 | — | 0090-elements-2.js |
| topApprox | 3671 | 13 | — | 0090-elements-2.js |
| resultLines | 3685 | 7 | — | 0090-elements-2.js |
| hasUnits | 3693 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3699 | 7 | — | 0090-elements-2.js |
| numberNodes | 3709 | 41 | — | 0090-elements-2.js |
| plainInto | 3751 | 14 | — | 0090-elements-2.js |
| groupText | 3771 | 14 | — | 0090-elements-2.js |
| mathWords | 3789 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3853 | 8 | — | 0090-elements-2.js |
| mjLoad | 3867 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3887 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3924 | 7 | — | 0090-elements-2.js |
| showResult | 3931 | 20 | — | 0090-elements-2.js |
| showReply | 3951 | 1 | — | 0090-elements-2.js |
| fitLines | 3954 | 27 | — | 0090-elements-2.js |
| isMathWord | 3984 | 1 | — | 0090-elements-2.js |
| mathResult | 3987 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4128 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4129 | 6 | — | 0090-elements-2.js |
| endsOpen | 4136 | 1 | — | 0090-elements-2.js |
| localMessage | 4137 | 13 | — | 0090-elements-2.js |
| sayable | 4158 | 1 | — | 0090-elements-2.js |
| POLE | 4159 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4160 | 1 | — | 0090-elements-2.js |
| typedCall | 4162 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4173 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4186 | 1 | — | 0100-giac-1.js |
| casKind | 4187 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4206 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4218 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4228 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4238 | 10 | — | 0100-giac-1.js |
| casHint | 4249 | 13 | — | 0100-giac-1.js |
| casLoad | 4265 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4269 | 9 | — | 0100-giac-1.js |
| casFailText | 4280 | 1 | — | 0100-giac-1.js |
| casPlain | 4287 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4288 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4293 | 6 | — | 0100-giac-1.js |
| casSame | 4301 | 5 | — | 0100-giac-1.js |
| casNum | 4322 | 6 | — | 0100-giac-1.js |
| casClose | 4330 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4335 | 1 | — | 0100-giac-1.js |
| listOf | 4336 | 1 | — | 0100-giac-1.js |
| casCheck | 4337 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4445 | 5 | — | 0100-giac-1.js |
| casDefinite | 4455 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4507 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4539 | 23 | — | 0100-giac-1.js |
| topSplit | 4563 | 9 | — | 0100-giac-1.js |
| casAngled | 4578 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4584 | 12 | — | 0100-giac-1.js |
| casTry | 4596 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4731 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4750 | 65 | — | 0100-giac-1.js |
| topArgs | 4816 | 10 | — | 0100-giac-1.js |
| engineForm | 4830 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4831 | 75 | — | 0100-giac-1.js |
| exactAgain | 4917 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4928 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4965 | 15 | — | 0100-giac-1.js |
| quantityName | 4980 | 1 | — | 0100-giac-1.js |
| dimText | 4982 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4994 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4999 | 25 | — | 0100-giac-1.js |
| showPreview | 5032 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5044 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5045 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5046 | 36 | — | 0100-giac-1.js |
| inchHint | 5085 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5096 | 1 | — | 0100-giac-1.js |
| symbolNote | 5099 | 20 | — | 0100-giac-1.js |
| inchNote | 5119 | 11 | — | 0100-giac-1.js |
| cutMessage | 5131 | 6 | — | 0100-giac-1.js |
| commit | 5149 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5161 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5426 | 1 | — | 0100-giac-1.js |
| keptStale | 5427 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5429 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5433 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5440 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5484 | 19 | — | 0100-giac-1.js |
| releaseKept | 5505 | 31 | kept | 0100-giac-1.js |
| keptCut | 5542 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5590 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5614 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5624 | 16 | — | 0100-giac-1.js |
| definitionMade | 5640 | 27 | — | 0100-giac-1.js |
| setInput | 5667 | 8 | — | 0100-giac-1.js |
| hasAns | 5681 | 1 | — | 0110-giac-2.js |
| ansResolved | 5682 | 13 | — | 0110-giac-2.js |
| ansAgain | 5700 | 22 | ansLater | 0110-giac-2.js |
| announce | 5745 | 7 | — | 0110-giac-2.js |
| formBoxes | 5778 | 1 | — | 0110-giac-2.js |
| cfRow | 5780 | 1 | — | 0110-giac-2.js |
| cfCol | 5781 | 1 | — | 0110-giac-2.js |
| cfOp | 5782 | 1 | — | 0110-giac-2.js |
| cfBig | 5783 | 1 | — | 0110-giac-2.js |
| cfT | 5784 | 1 | — | 0110-giac-2.js |
| cfLbl | 5785 | 1 | — | 0110-giac-2.js |
| textWidth | 5885 | 1 | — | 0110-giac-2.js |
| cfTeX | 5887 | 1 | — | 0110-giac-2.js |
| renderTeX | 5888 | 4 | — | 0110-giac-2.js |
| scanBox | 5896 | 11 | — | 0110-giac-2.js |
| boxText | 5908 | 5 | — | 0110-giac-2.js |
| isName | 5913 | 1 | — | 0110-giac-2.js |
| asUnknown | 5916 | 5 | — | 0110-giac-2.js |
| formUnknown | 5924 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5926 | 9 | — | 0110-giac-2.js |
| formVar | 5936 | 5 | — | 0110-giac-2.js |
| formValue | 5941 | 10 | — | 0110-giac-2.js |
| eqNames | 5952 | 4 | — | 0110-giac-2.js |
| countEq | 5956 | 1 | — | 0110-giac-2.js |
| formProblems | 5958 | 36 | — | 0110-giac-2.js |
| formMissing | 5995 | 9 | — | 0110-giac-2.js |
| openForm | 6005 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6128 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6190 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6214 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6264 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6268 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6303 | 7 | — | 0110-giac-2.js |
| showCellPos | 6310 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6315 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6343 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6353 | 1 | — | 0110-giac-2.js |
| buildEquations | 6354 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6388 | 2 | — | 0110-giac-2.js |
| removeEquation | 6390 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6401 | 6 | — | 0110-giac-2.js |
| eqSide | 6408 | 5 | — | 0110-giac-2.js |
| solveExpr | 6413 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6427 | 4 | — | 0110-giac-2.js |
| closeForm | 6431 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6443 | 4 | — | 0110-giac-2.js |
| focusBox | 6450 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6459 | 11 | — | 0110-giac-2.js |
| formEnter | 6473 | 17 | — | 0110-giac-2.js |
| formChanged | 6490 | 67 | — | 0110-giac-2.js |
| revealResult | 6561 | 14 | — | 0110-giac-2.js |
| formInsert | 6576 | 17 | — | 0110-giac-2.js |
| formCalculate | 6593 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6626 | 8 | — | 0110-giac-2.js |
| formRestore | 6634 | 8 | — | 0110-giac-2.js |
| formRemember | 6643 | 19 | — | 0110-giac-2.js |
| keepDraft | 6665 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6670 | 5 | — | 0110-giac-2.js |
| formStep | 6676 | 14 | — | 0110-giac-2.js |
| formClear | 6690 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6701 | 23 | — | 0110-giac-2.js |
| matrixCells | 6725 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6735 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6748 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6765 | 11 | — | 0110-giac-2.js |
| pasteValue | 6778 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6786 | 10 | — | 0110-giac-2.js |
| pastedValues | 6797 | 12 | — | 0110-giac-2.js |
| pasteText | 6811 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6817 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6884 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6893 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6922 | 27 | — | 0110-giac-2.js |
| parseBlock | 6949 | 17 | — | 0110-giac-2.js |
| formPaste | 6966 | 42 | — | 0110-giac-2.js |
| splitTop | 7010 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7021 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7064 | 8 | — | 0110-giac-2.js |
| hasX | 7078 | 1 | — | 0110-giac-2.js |
| hasVar | 7079 | 1 | — | 0110-giac-2.js |
| r6 | 7080 | 1 | — | 0110-giac-2.js |
| eqVars | 7081 | 4 | — | 0110-giac-2.js |
| formGraphable | 7085 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7105 | 11 | — | 0110-giac-2.js |
| around | 7116 | 1 | — | 0110-giac-2.js |
| pairText | 7117 | 1 | — | 0110-giac-2.js |
| formGraph | 7118 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7202 | 11 | — | 0120-giac-3.js |
| plotSystem | 7214 | 15 | — | 0120-giac-3.js |
| matrixRows | 7240 | 15 | — | 0120-giac-3.js |
| graphRoute | 7255 | 32 | — | 0120-giac-3.js |
| graphOf | 7287 | 23 | — | 0120-giac-3.js |
| graphLabel | 7311 | 2 | — | 0120-giac-3.js |
| plottable | 7318 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7327 | 1 | — | 0120-giac-3.js |
| beforeClose | 7329 | 4 | — | 0120-giac-3.js |
| selectBox | 7335 | 17 | — | 0120-giac-3.js |
| firstPart | 7354 | 5 | — | 0120-giac-3.js |
| referenceParts | 7372 | 1 | — | 0120-giac-3.js |
| referenceText | 7373 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7374 | 1 | — | 0120-giac-3.js |
| lineRefs | 7376 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7377 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7399 | 16 | — | 0120-giac-3.js |
| rowValue | 7445 | 7 | — | 0120-giac-3.js |
| insertText | 7455 | 7 | — | 0120-giac-3.js |
| wrapValue | 7462 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7476 | 7 | — | 0120-giac-3.js |
| roundHowText | 7484 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7490 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7515 | 4 | — | 0120-giac-3.js |
| halfUlp | 7520 | 5 | — | 0120-giac-3.js |
| keptValue | 7532 | 7 | — | 0120-giac-3.js |
| applyUnc | 7541 | 10 | — | 0120-giac-3.js |
| settlePM | 7555 | 1 | — | 0120-giac-3.js |
| settleUnc | 7560 | 21 | — | 0120-giac-3.js |
| pmRight | 7599 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7600 | 1 | — | 0120-giac-3.js |
| lossKind | 7601 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7616 | 1 | — | 0120-giac-3.js |
| lossFound | 7619 | 17 | — | 0120-giac-3.js |
| settleLoss | 7638 | 31 | — | 0120-giac-3.js |
| lossPreview | 7671 | 6 | — | 0120-giac-3.js |
| decParts | 7679 | 6 | — | 0120-giac-3.js |
| sigDigits | 7686 | 1 | — | 0120-giac-3.js |
| roundSig | 7688 | 12 | — | 0120-giac-3.js |
| decAgree | 7701 | 7 | — | 0120-giac-3.js |
| curPrecision | 7709 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7713 | 1 | — | 0120-giac-3.js |
| ansBack | 7729 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7747 | 1 | — | 0120-giac-3.js |
| bigGet | 7753 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7756 | 1 | — | 0120-giac-3.js |
| bigTried | 7757 | 1 | — | 0120-giac-3.js |
| hpGet | 7758 | 1 | — | 0120-giac-3.js |
| selUnc | 7762 | 5 | — | 0120-giac-3.js |
| lineUsable | 7768 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7770 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7774 | 5 | — | 0120-giac-3.js |
| refApprox | 7780 | 12 | — | 0120-giac-3.js |
| refineRefs | 7796 | 31 | — | 0120-giac-3.js |
| askExact | 7833 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7840 | 8 | — | 0120-giac-3.js |
| knowSure | 7850 | 17 | — | 0120-giac-3.js |
| sureRefs | 7868 | 1 | — | 0120-giac-3.js |
| lineAgain | 7874 | 1 | — | 0120-giac-3.js |
| bigExact | 7875 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7917 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7929 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7935 | 4 | — | 0120-giac-3.js |
| insertResult | 7940 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7978 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7987 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7989 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7995 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7996 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8004 | 1 | — | 0120-giac-3.js |
| renderHistory | 8012 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8051 | 4 | — | 0120-giac-3.js |
| drawOlder | 8055 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8070 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8074 | 12 | — | 0120-giac-3.js |
| historyItem | 8087 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8150 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8176 | 16 | — | 0120-giac-3.js |
| oneItems | 8198 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8199 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8200 | 11 | — | 0120-giac-3.js |
| oneLines | 8211 | 14 | — | 0120-giac-3.js |
| edgeFade | 8227 | 6 | — | 0120-giac-3.js |
| fadeSel | 8237 | 1 | — | 0120-giac-3.js |
| fadesIn | 8238 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8251 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8260 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8286 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8337 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8338 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8346 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8380 | 92 | — | 0120-giac-3.js |
| functionOfX | 8475 | 8 | — | 0120-giac-3.js |
| outerParens | 8484 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8503 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8562 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8572 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8582 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8595 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8599 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8611 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8624 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8627 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8647 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8653 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8654 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8661 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8690 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8691 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8695 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8715 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8828 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8875 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9064 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9129 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9161 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9181 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10293 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10305 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10328 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10331 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10335 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10352 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10357 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10369 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10380 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10442 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10481 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10601 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10643 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10650 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10651 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10664 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10665 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10666 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10672 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10698 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10706 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10772 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10814 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10823 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10832 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10841 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10851 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10865 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10881 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10886 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10898 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10899 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10900 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10902 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10905 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10912 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10924 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10925 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10927 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10936 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10939 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10950 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10951 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10968 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10984 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10999 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11013 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11014 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11016 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11063 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11081 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11089 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11110 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11111 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11122 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11135 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11169 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11183 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11337 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11346 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11364 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11373 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11394 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11400 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11421 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11427 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11437 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11452 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11484 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11489 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11528 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11557 | 17 | — | 0150-a-line-of-the.js |
| panel | 11576 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11621 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11688 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11696 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11717 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11722 | 14 | — | 0160-examples.js |
| runStarter | 11736 | 6 | nextOpts | 0160-examples.js |
| useExample | 11886 | 5 | — | 0160-examples.js |
| openExamples | 11891 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11925 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11960 | 7 | — | 0170-catalogs.js |
| catName | 12004 | 1 | — | 0170-catalogs.js |
| openCatalog | 12123 | 73 | — | 0170-catalogs.js |
| catalogRow | 12196 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12229 | 11 | — | 0170-catalogs.js |
| useItem | 12240 | 5 | — | 0170-catalogs.js |
| unitText | 12282 | 5 | — | 0170-catalogs.js |
| loadSugData | 12287 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12294 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12322 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12338 | 15 | — | 0170-catalogs.js |
| unitsIn | 12355 | 14 | — | 0170-catalogs.js |
| unitNote | 12369 | 1 | — | 0170-catalogs.js |
| conversionChips | 12371 | 13 | — | 0170-catalogs.js |
| nameChips | 12386 | 40 | — | 0170-catalogs.js |
| unitCategory | 12427 | 4 | — | 0170-catalogs.js |
| showSuggest | 12431 | 11 | — | 0170-catalogs.js |
| applySuggest | 12443 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12464 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12506 | 62 | — | 0170-catalogs.js |
| argContext | 12573 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12591 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12627 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12655 | 1 | — | 0180-plot.js |
| topParts | 12657 | 12 | — | 0180-plot.js |
| topEquals | 12670 | 9 | — | 0180-plot.js |
| lineItems | 12682 | 28 | — | 0180-plot.js |
| equal2dKey | 12714 | 1 | — | 0180-plot.js |
| equal2dFor | 12715 | 9 | — | 0180-plot.js |
| plotItems | 12724 | 7 | — | 0180-plot.js |
| itemDefines | 12734 | 1 | — | 0180-plot.js |
| boxKind | 12748 | 1 | — | 0180-plot.js |
| tRange | 12750 | 1 | — | 0180-plot.js |
| sampleCurve | 12752 | 27 | — | 0180-plot.js |
| marchCells | 12781 | 48 | — | 0180-plot.js |
| gridAxis | 12829 | 1 | — | 0180-plot.js |
| computeImplicit | 12831 | 50 | — | 0180-plot.js |
| implicitWindow | 12882 | 8 | — | 0180-plot.js |
| shownExpr | 12893 | 1 | — | 0180-plot.js |
| setItems | 12894 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12935 | 1 | — | 0190-sliders.js |
| sliderLetters | 12937 | 13 | — | 0190-sliders.js |
| withSliders | 12951 | 4 | — | 0190-sliders.js |
| sliderOf | 12958 | 9 | — | 0190-sliders.js |
| sliderSet | 12967 | 5 | — | 0190-sliders.js |
| sliderValues | 12972 | 5 | — | 0190-sliders.js |
| sliderShown | 12977 | 1 | — | 0190-sliders.js |
| sliderBox | 12980 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13106 | 22 | — | 0190-sliders.js |
| sliderGif | 13130 | 39 | — | 0190-sliders.js |
| frameWithBand | 13170 | 12 | — | 0190-sliders.js |
| closedCurve | 13184 | 6 | — | 0190-sliders.js |
| selfCrossings | 13196 | 35 | — | 0190-sliders.js |
| crossesItself | 13231 | 38 | — | 0190-sliders.js |
| overlapShare | 13272 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13308 | 1 | — | 0190-sliders.js |
| curveValue | 13309 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13325 | 23 | — | 0190-sliders.js |
| computeCurves | 13348 | 12 | — | 0190-sliders.js |
| curvesBox | 13361 | 8 | — | 0190-sliders.js |
| drawCurves | 13369 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13389 | 10 | — | 0190-sliders.js |
| openPlot | 13399 | 200 | — | 0190-sliders.js |
| openPlotWith | 13607 | 30 | — | 0190-sliders.js |
| askEngine | 13643 | 4 | — | 0190-sliders.js |
| numValue | 13651 | 4 | — | 0190-sliders.js |
| exactText | 13656 | 4 | — | 0190-sliders.js |
| applyPending | 13661 | 45 | — | 0190-sliders.js |
| compute | 13706 | 92 | — | 0190-sliders.js |
| autoView | 13798 | 50 | — | 0190-sliders.js |
| ctlRoom | 13849 | 4 | — | 0190-sliders.js |
| withoutRoom | 13854 | 5 | — | 0190-sliders.js |
| gifRoom | 13860 | 5 | — | 0190-sliders.js |
| niceStep | 13865 | 6 | — | 0190-sliders.js |
| engineNum | 13872 | 3 | — | 0190-sliders.js |
| fmt | 13876 | 7 | — | 0190-sliders.js |
| gridValues | 13885 | 8 | — | 0190-sliders.js |
| viewOk | 13894 | 4 | — | 0190-sliders.js |
| draw | 13898 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14009 | 27 | — | 0190-sliders.js |
| shortValue | 14038 | 10 | — | 0190-sliders.js |
| zoom | 14048 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14079 | 134 | — | 0190-sliders.js |
| showPoint | 14213 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14239 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14288 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14289 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14294 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14310 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14314 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14315 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14330 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14359 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14369 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14390 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14446 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14449 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14458 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14469 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14480 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14491 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14516 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14531 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14552 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14566 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14585 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14605 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14618 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14645 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14647 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14652 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14665 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14675 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14694 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14717 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14723 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14731 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14750 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14781 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14793 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14806 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14808 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14813 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14819 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14820 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14822 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14823 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14830 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14848 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14875 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14943 | 56 | — | 0230-area.js |
| syncAreaBox | 15000 | 8 | — | 0230-area.js |
| setAreaOpen | 15010 | 11 | — | 0230-area.js |
| revToggled | 15023 | 11 | — | 0230-area.js |
| revFailed | 15042 | 6 | — | 0230-area.js |
| revLit | 15048 | 1 | — | 0230-area.js |
| revTo3d | 15049 | 25 | — | 0230-area.js |
| revHint | 15076 | 13 | — | 0230-area.js |
| revReady | 15091 | 7 | — | 0230-area.js |
| buildShapes | 15102 | 27 | — | 0230-area.js |
| buildShapes2d | 15129 | 1 | — | 0230-area.js |
| drawShape2d | 15132 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15143 | 19 | — | 0230-area.js |
| areaG | 15162 | 1 | — | 0230-area.js |
| areaTyped | 15166 | 1 | — | 0230-area.js |
| areaPairChanged | 15167 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15234 | 16 | — | 0230-area.js |
| findCrossings | 15254 | 34 | — | 0230-area.js |
| crossingsOver | 15291 | 12 | — | 0230-area.js |
| niceNumber | 15305 | 14 | — | 0230-area.js |
| short | 15319 | 1 | — | 0230-area.js |
| numberPart | 15321 | 4 | — | 0230-area.js |
| splitRoots | 15326 | 8 | — | 0230-area.js |
| computeArea | 15337 | 10 | — | 0230-area.js |
| areaKey | 15348 | 4 | — | 0230-area.js |
| showAreaMode | 15352 | 7 | — | 0230-area.js |
| setAreaMode | 15359 | 11 | — | 0230-area.js |
| revealArea | 15371 | 9 | — | 0230-area.js |
| computeAreaOnly | 15381 | 75 | — | 0230-area.js |
| seriesY | 15458 | 11 | — | 0230-area.js |
| drawArea | 15469 | 88 | — | 0230-area.js |
| fmtK | 15558 | 5 | — | 0230-area.js |
| revState | 15564 | 4 | — | 0230-area.js |
| revUndoable | 15568 | 12 | — | 0230-area.js |
| revRestore | 15580 | 7 | — | 0230-area.js |
| revOpen | 15588 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15607 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15608 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15610 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15615 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15630 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15644 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15678 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15685 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15693 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15713 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15723 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15727 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15782 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15784 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15922 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15949 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16030 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16174 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16206 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16219 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16235 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16236 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16238 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16250 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16263 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16270 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16274 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16285 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16491 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16508 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16674 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16692 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16695 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16719 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16739 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16746 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16771 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16784 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16850 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16964 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16999 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17012 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17042 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17064 | 1 | — | 0260-volume.js |
| shapeTo3d | 17066 | 7 | — | 0260-volume.js |
| buildVolume3d | 17073 | 143 | — | 0260-volume.js |
| volumeAuto | 17218 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17230 | 6 | — | 0260-volume.js |
| drawSphere | 17238 | 25 | — | 0260-volume.js |
| clearVolume | 17264 | 8 | — | 0260-volume.js |
| setVolumeShade | 17274 | 15 | — | 0260-volume.js |
| solidNow | 17297 | 7 | — | 0260-volume.js |
| showSolidValues | 17304 | 17 | — | 0260-volume.js |
| solidRefresh | 17322 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17327 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17334 | 30 | — | 0260-volume.js |
| volumeSetup | 17365 | 10 | — | 0260-volume.js |
| realRegion | 17385 | 10 | — | 0260-volume.js |
| findRealRegion | 17395 | 58 | — | 0260-volume.js |
| signChanges | 17454 | 9 | — | 0260-volume.js |
| polar | 17463 | 1 | — | 0260-volume.js |
| regionExpr | 17466 | 6 | — | 0260-volume.js |
| regionNumeric | 17474 | 10 | — | 0260-volume.js |
| regionDigits | 17485 | 1 | — | 0260-volume.js |
| regionExact | 17491 | 1 | — | 0260-volume.js |
| regionIntegral | 17494 | 9 | — | 0260-volume.js |
| aboutValue | 17504 | 1 | — | 0260-volume.js |
| computeVolume | 17507 | 32 | — | 0260-volume.js |
| encOffer | 17542 | 9 | — | 0260-volume.js |
| computeSurface | 17553 | 64 | — | 0260-volume.js |
| encD | 17640 | 1 | — | 0260-volume.js |
| encGrid | 17642 | 5 | — | 0260-volume.js |
| encParts | 17648 | 22 | — | 0260-volume.js |
| encEdge | 17672 | 14 | — | 0260-volume.js |
| nearSimples | 17687 | 12 | — | 0260-volume.js |
| nearSimple | 17699 | 1 | — | 0260-volume.js |
| shiftSq | 17701 | 1 | — | 0260-volume.js |
| encValues | 17703 | 1 | — | 0260-volume.js |
| encRound | 17705 | 39 | — | 0260-volume.js |
| encRect | 17746 | 33 | — | 0260-volume.js |
| encSum | 17781 | 28 | — | 0260-volume.js |
| encNumeric | 17811 | 6 | — | 0260-volume.js |
| encText | 17818 | 12 | — | 0260-volume.js |
| encExpr | 17832 | 13 | — | 0260-volume.js |
| encIntegral | 17847 | 20 | — | 0260-volume.js |
| encRegion | 17870 | 34 | — | 0260-volume.js |
| computeEnclosed | 17905 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17995 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17996 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18009 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18021 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18042 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18044 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18143 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18215 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18232 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18232 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18234 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18241 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18256 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18264 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18270 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18304 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18314 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18326 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18410 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18416 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18425 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18498 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18500 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18509 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18534 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18565 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18631 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18651 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18664 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18675 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18676 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18682 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18732 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18733 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18739 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18763 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18772 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18803 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18810 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18813 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18820 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18838 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18842 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18865 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18872 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18877 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18878 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19061 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19074 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19124 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19132 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19148 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19182 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19200 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19201 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19208 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19214 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19226 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19231 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19246 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19265 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19286 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19336 | 10 | — | 0290-3d-plot-1.js |
| labText | 19347 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19350 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19351 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19362 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19377 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19382 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19401 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19416 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19445 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19447 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19449 | 1 | — | 0290-3d-plot-1.js |
| digits | 19451 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19461 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19465 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19472 | 29 | — | 0290-3d-plot-1.js |
| digText | 19502 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19511 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19513 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19515 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19519 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19531 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19611 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19620 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19636 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19643 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19812 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19839 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19868 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19889 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19901 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19914 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19927 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19987 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19990 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20019 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20097 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20128 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20170 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20216 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20223 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20229 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20238 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20243 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20249 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20250 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20251 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20255 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20256 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20257 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20265 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20317 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20341 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20398 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20428 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20459 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20483 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20490 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20545 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20552 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20763 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20782 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20825 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20828 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20829 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20831 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20835 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20841 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20956 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21005 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21025 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21160 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21173 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21230 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21351 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21516 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21559 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21759 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21780 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21782 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21793 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21812 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21843 | 1 | — | 0310-3d-plot-3.js |
| pp | 21845 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21848 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21855 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21865 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21872 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21910 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21950 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21958 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21965 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21995 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21997 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22004 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22021 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22035 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22110 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22225 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22295 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22324 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22377 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22402 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22461 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22473 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22725 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22729 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23512 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23525 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23546 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23577 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23797 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23798 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23800 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23809 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23812 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23816 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23822 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23834 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23880 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23894 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23914 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23937 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23961 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23982 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23997 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24017 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24042 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24052 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24075 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24088 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24114 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24644 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24650 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24652 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24671 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24729 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24733 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24739 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24747 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24759 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24961 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24964 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24967 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24968 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24969 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24995 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25002 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25014 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25023 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25043 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25066 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25072 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25076 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25095 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25133 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25177 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25211 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25213 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25214 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25222 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25234 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25247 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25259 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25270 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25289 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25302 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25324 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25331 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25343 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25348 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25393 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25421 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25436 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25473 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25541 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25754 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25779 | 14 | — | 0380-user-definitions.js |
| noteNames | 25794 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25810 | 26 | — | 0380-user-definitions.js |
| renameDef | 25840 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25849 | 1 | — | 0380-user-definitions.js |
| openDefs | 25850 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25997 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26005 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26024 | 9 | — | 0390-exchange-rates.js |
| openRates | 26033 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26067 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26077 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26078 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26087 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26098 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26108 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26152 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26173 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26185 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26198 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26211 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26212 | 28 | — | 0400-history-search-selection.js |
| selKey | 26245 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26246 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26270 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26295 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26303 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26331 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26339 | 12 | — | 0400-history-search-selection.js |
| selMore | 26351 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26424 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26429 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26441 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26442 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26458 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26467 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26492 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26517 | 12 | — | 0410-memory-keys.js |
| showMemory | 26529 | 6 | — | 0410-memory-keys.js |
| memOp | 26541 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26558 | 3 | — | 0410-memory-keys.js |
| memAdd | 26561 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26611 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26628 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26638 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26644 | 5 | — | 0420-what-is-new.js |
| closeNews | 26651 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26652 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26697 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26720 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26721 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26724 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26735 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26737 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26766 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26776 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26781 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26790 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26840 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26842 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26858 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26867 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26876 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26894 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26916 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26934 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26943 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26960 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26963 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26969 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26978 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26988 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26999 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27023 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27044 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27045 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27059 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27065 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27071 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27086 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27190 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27197 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27225 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27231 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27240 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27247 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27256 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27261 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27266 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27267 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27268 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27277 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27282 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27293 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27300 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27324 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27327 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27344 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27375 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27382 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27385 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27388 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27392 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27403 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27422 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27641 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27659 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27661 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27669 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27672 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27681 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27688 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27695 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27723 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27724 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27728 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27740 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27754 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27816 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27849 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27938 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27951 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27984 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28047 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28049 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28085 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28092 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28095 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28100 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28103 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28106 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28110 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28118 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28131 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28137 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28140 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28145 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28206 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28216 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28226 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28329 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28404 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28454 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28527 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28567 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28572 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28578 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28636 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28643 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28645 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28665 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28666 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28673 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28719 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28738 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28744 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28750 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28796 | 1 | — | 0450-conversion.js |
| fuelFrom | 28797 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28800 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28819 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28821 | 5 | — | 0460-statistics-1.js |
| statNum | 28827 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28842 | 5 | — | 0460-statistics-1.js |
| statVal | 28851 | 4 | — | 0460-statistics-1.js |
| statPlain | 28863 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28874 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28886 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28898 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28911 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28918 | 4 | — | 0460-statistics-1.js |
| statMedian | 28928 | 1 | — | 0460-statistics-1.js |
| statSum | 28932 | 5 | — | 0460-statistics-1.js |
| statOne | 28938 | 17 | — | 0460-statistics-1.js |
| allSame | 28958 | 1 | — | 0460-statistics-1.js |
| statLine | 28961 | 17 | — | 0460-statistics-1.js |
| statR2 | 28980 | 10 | — | 0460-statistics-1.js |
| statModels | 28991 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29110 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29120 | 14 | — | 0460-statistics-1.js |
| slipKey | 29162 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29164 | 155 | — | 0460-statistics-1.js |
| importDecode | 29334 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29351 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29372 | 7 | — | 0460-statistics-1.js |
| importParse | 29380 | 33 | — | 0460-statistics-1.js |
| importFailText | 29413 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29424 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29439 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29514 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29538 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29544 | 2 | — | 0460-statistics-1.js |
| noteWord | 29548 | 1 | — | 0460-statistics-1.js |
| noteUses | 29550 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29564 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30240 | 9 | — | 0460-statistics-1.js |
| DISTS | 30250 | 7 | — | 0460-statistics-1.js |
| distCheck | 30259 | 7 | — | 0460-statistics-1.js |
| distPdf | 30267 | 14 | — | 0460-statistics-1.js |
| distMoments | 30302 | 7 | — | 0470-statistics-2.js |
| distRange | 30309 | 8 | — | 0470-statistics-2.js |
| distExpr | 30323 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30340 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30383 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30411 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30427 | 8 | — | 0470-statistics-2.js |
| tickNum | 30435 | 1 | — | 0470-statistics-2.js |
| binStep | 30439 | 10 | — | 0470-statistics-2.js |
| statPoly | 30450 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30471 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30473 | 1 | — | 0470-statistics-2.js |
| statsNow | 30479 | 1 | — | 0470-statistics-2.js |
| statsWith | 30486 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30498 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30521 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30535 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31273 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31650 | 1 | — | 0480-tools-1.js |
| toolMatches | 31651 | 6 | — | 0480-tools-1.js |
| toolTexts | 31662 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31675 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31684 | 4 | — | 0480-tools-1.js |
| toolMoment | 31693 | 1 | — | 0480-tools-1.js |
| toolCopy | 31694 | 1 | — | 0480-tools-1.js |
| toolKeep | 31695 | 1 | — | 0480-tools-1.js |
| toolMemo | 31697 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31698 | 1 | — | 0480-tools-1.js |
| itApi | 31699 | 8 | — | 0480-tools-1.js |
| loadCAD | 31708 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31714 | 4 | — | 0480-tools-1.js |
| cadApi | 31718 | 12 | — | 0480-tools-1.js |
| openCAD | 31730 | 4 | — | 0480-tools-1.js |
| pickCad | 31736 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31761 | 8 | — | 0480-tools-1.js |
| cadArrived | 31769 | 26 | — | 0480-tools-1.js |
| loadAR | 31796 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31799 | 4 | — | 0480-tools-1.js |
| arApi | 31805 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31812 | 3 | — | 0480-tools-1.js |
| loadTech | 31818 | 4 | — | 0480-tools-1.js |
| jsonOf | 31822 | 1 | — | 0480-tools-1.js |
| techApi | 31823 | 23 | — | 0480-tools-1.js |
| openTech | 31846 | 3 | — | 0480-tools-1.js |
| addToolLine | 31851 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31865 | 1 | — | 0480-tools-1.js |
| itKindOf | 31870 | 15 | — | 0480-tools-1.js |
| itWork | 31885 | 4 | — | 0480-tools-1.js |
| itPreview | 31890 | 8 | — | 0480-tools-1.js |
| itCommit | 31899 | 8 | — | 0480-tools-1.js |
| updateItBand | 31910 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31926 | 3 | — | 0480-tools-1.js |
| useTool | 31929 | 11 | — | 0480-tools-1.js |
| toolRow | 31940 | 5 | — | 0480-tools-1.js |
| openTools | 31945 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32011 | 2 | — | 0480-tools-1.js |
| PV | 32014 | 23 | — | 0480-tools-1.js |
| PHYS | 32039 | 144 | — | 0480-tools-1.js |
| sigDigits | 32184 | 8 | — | 0480-tools-1.js |
| sigRound | 32194 | 13 | — | 0480-tools-1.js |
| unitShow | 32208 | 1 | — | 0480-tools-1.js |
| supNum | 32209 | 1 | — | 0480-tools-1.js |
| unitDim | 32212 | 8 | — | 0480-tools-1.js |
| physValue | 32222 | 11 | — | 0480-tools-1.js |
| physParse | 32234 | 6 | — | 0480-tools-1.js |
| physSolve | 32241 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32281 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32482 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32483 | 1 | — | 0480-tools-1.js |
| prRng | 32486 | 5 | — | 0480-tools-1.js |
| prGcd | 32491 | 1 | — | 0480-tools-1.js |
| prQ | 32492 | 1 | — | 0480-tools-1.js |
| prQtext | 32493 | 1 | — | 0480-tools-1.js |
| prPoly | 32496 | 9 | — | 0480-tools-1.js |
| prMake | 32506 | 75 | — | 0480-tools-1.js |
| prSteps | 32582 | 1 | — | 0480-tools-1.js |
| prAsk | 32583 | 6 | — | 0480-tools-1.js |
| prAnswer | 32590 | 8 | — | 0480-tools-1.js |
| prParts | 32599 | 7 | — | 0480-tools-1.js |
| prJudge | 32607 | 23 | — | 0480-tools-1.js |
| prHint | 32631 | 11 | — | 0480-tools-1.js |
| prRedo | 32642 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32643 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32644 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32648 | 2 | — | 0480-tools-1.js |
| prIsIT | 32650 | 1 | — | 0480-tools-1.js |
| prSub | 32651 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32652 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32653 | 76 | — | 0480-tools-1.js |
| prAskIT | 32729 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32755 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32767 | 18 | — | 0480-tools-1.js |
| prHintIT | 32786 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32814 | 32 | — | 0480-tools-1.js |
| itGoName | 32962 | 6 | — | 0490-tools-2.js |
| itGo | 32968 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32973 | 23 | — | 0490-tools-2.js |
| openITIndex | 32996 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33010 | 13 | — | 0490-tools-2.js |
| prPrint | 33023 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33033 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33143 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33227 | 1 | — | 0490-tools-2.js |
| cardOf | 33236 | 1 | — | 0490-tools-2.js |
| levelName | 33237 | 1 | — | 0490-tools-2.js |
| openLearn | 33238 | 30 | — | 0490-tools-2.js |
| cardGraph | 33269 | 34 | — | 0490-tools-2.js |
| cardExample | 33307 | 18 | — | 0490-tools-2.js |
| cardSection | 33325 | 1 | — | 0490-tools-2.js |
| symLearned | 33342 | 1 | — | 0490-tools-2.js |
| symDictInto | 33343 | 26 | — | 0490-tools-2.js |
| symExample | 33373 | 7 | — | 0490-tools-2.js |
| symSlider | 33381 | 25 | — | 0490-tools-2.js |
| openSymCard | 33407 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33434 | 33 | — | 0490-tools-2.js |
| openCard | 33468 | 34 | — | 0490-tools-2.js |
| autoArgs | 33503 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33513 | 27 | — | 0490-tools-2.js |
| keyWhere | 33544 | 8 | — | 0490-tools-2.js |
| howShown | 33552 | 1 | — | 0490-tools-2.js |
| howGo | 33553 | 1 | — | 0490-tools-2.js |
| howRow | 33554 | 9 | — | 0490-tools-2.js |
| cardForLine | 33564 | 24 | — | 0490-tools-2.js |
| cardKeys | 33589 | 1 | — | 0490-tools-2.js |
| cardHow | 33594 | 7 | — | 0490-tools-2.js |
| lsE | 33602 | 1 | — | 0490-tools-2.js |
| lsS | 33603 | 1 | — | 0490-tools-2.js |
| lessonFill | 33614 | 10 | — | 0490-tools-2.js |
| prHow | 33625 | 1 | — | 0490-tools-2.js |
| unitSheet | 33628 | 10 | — | 0490-tools-2.js |
| newestLine | 33641 | 1 | — | 0490-tools-2.js |
| openToolId | 33642 | 1 | — | 0490-tools-2.js |
| open3dTry | 33643 | 7 | — | 0490-tools-2.js |
| needLine | 33650 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33651 | 36 | — | 0490-tools-2.js |
| openAppCard | 33687 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33706 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33711 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33719 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33731 | 8 | — | 0500-lists.js |
| openLists | 33739 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33749 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33815 | 2 | — | 0510-result-actions.js |
| copyActs | 33817 | 1 | — | 0510-result-actions.js |
| valueSheet | 33818 | 6 | — | 0510-result-actions.js |
| resultSheet | 33832 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33845 | 7 | — | 0510-result-actions.js |
| keepResult | 33859 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34032 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34237 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34274 | 10 | — | 0520-settings.js |
| fitBar | 34290 | 8 | — | 0520-settings.js |
| fitEntry | 34308 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34324 | 10 | — | 0520-settings.js |
| precisionSheet | 34335 | 14 | — | 0520-settings.js |
| cycle | 34349 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34375 | 5 | — | 0530-about.js |
| shareApp | 34381 | 6 | — | 0530-about.js |
| sendFeedback | 34389 | 9 | — | 0530-about.js |
| openAbout | 34398 | 51 | — | 0530-about.js |
| loadLicenses | 34450 | 10 | — | 0530-about.js |
| openLicenses | 34460 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34490 | 1 | — | 0540-pro.js |
| proPrompt | 34496 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34533 | 5 | — | 0540-pro.js |
| openTerms | 34541 | 1 | — | 0540-pro.js |
| cautionLine | 34547 | 4 | — | 0540-pro.js |
| joinSentences | 34552 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34557 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34569 | 1 | — | 0540-pro.js |
| PRO_LINE | 34571 | 24 | — | 0540-pro.js |
| PRO_INFO | 34596 | 32 | — | 0540-pro.js |
| proFeatures | 34632 | 7 | — | 0540-pro.js |
| proIco | 34662 | 6 | — | 0540-pro.js |
| freeFeatures | 34669 | 6 | — | 0540-pro.js |
| openPro | 34675 | 7 | — | 0540-pro.js |
| proStrip | 34686 | 18 | — | 0540-pro.js |
| fillPro | 34704 | 78 | — | 0540-pro.js |
| buyPro | 34782 | 4 | — | 0540-pro.js |
| restorePro | 34786 | 5 | — | 0540-pro.js |
| proChanged | 34792 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34808 | 30 | — | 0550-export.js |
| plainNumber | 34843 | 4 | — | 0550-export.js |
| clearHistImport | 34855 | 4 | histImport | 0550-export.js |
| importHistory | 34859 | 6 | histImport | 0550-export.js |
| csvContext | 34880 | 6 | — | 0550-export.js |
| readContext | 34886 | 13 | — | 0550-export.js |
| mapSnapshot | 34899 | 1 | — | 0550-export.js |
| fitFormOk | 34904 | 1 | — | 0550-export.js |
| histArith | 34910 | 28 | — | 0550-export.js |
| histValueOk | 34938 | 1 | — | 0550-export.js |
| histDec | 34946 | 1 | — | 0550-export.js |
| histKindCell | 34954 | 1 | — | 0550-export.js |
| histValueCell | 34961 | 1 | — | 0550-export.js |
| histSolFits | 34964 | 9 | — | 0550-export.js |
| histValueFits | 34976 | 21 | — | 0550-export.js |
| histToolFromFile | 35001 | 15 | — | 0550-export.js |
| histKeyExpr | 35017 | 1 | — | 0550-export.js |
| histFromComma | 35019 | 7 | — | 0550-export.js |
| histFromFile | 35030 | 6 | — | 0550-export.js |
| histExprFromFile | 35039 | 4 | — | 0550-export.js |
| histMinute | 35045 | 1 | — | 0550-export.js |
| histFileSame | 35058 | 23 | — | 0550-export.js |
| histAnswerKey | 35084 | 6 | — | 0550-export.js |
| histSameLine | 35093 | 2 | — | 0550-export.js |
| renumberRead | 35099 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35114 | 6 | — | 0550-export.js |
| parseHistoryFile | 35121 | 91 | — | 0550-export.js |
| histCsvKey | 35237 | 1 | — | 0550-export.js |
| readHistoryFile | 35246 | 85 | histPinned | 0550-export.js |
| historyFileText | 35335 | 1 | — | 0550-export.js |
| exportHistory | 35338 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35369 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35374 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35382 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35392 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35398 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35407 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35425 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35455 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35478 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35485 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35520 | 7 | — | 0570-back-pause.js |
| resetKeys | 35531 | 5 | — | 0570-back-pause.js |
| resetSheet | 35536 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35561 | 12 | — | 0570-back-pause.js |
| undoReady | 35575 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35579 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35581 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35584 | 7 | — | 0570-back-pause.js |
| resetAll | 35591 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35621 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35630 | 23 | — | 0570-back-pause.js |
| defsOf | 35653 | 1 | — | 0570-back-pause.js |
| namesGone | 35655 | 10 | — | 0570-back-pause.js |
| putBackLater | 35668 | 7 | — | 0570-back-pause.js |
| lostSheet | 35677 | 10 | — | 0570-back-pause.js |
| resetUndo | 35687 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35748 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35757 | 4 | — | 0570-back-pause.js |
| plainObj | 35761 | 1 | — | 0570-back-pause.js |
| keptInner | 35763 | 1 | — | 0570-back-pause.js |
| nameOk | 35765 | 1 | — | 0570-back-pause.js |
| textOk | 35766 | 1 | — | 0570-back-pause.js |
| defVarOk | 35767 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35768 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35771 | 2 | — | 0570-back-pause.js |
| backupValue | 35774 | 56 | — | 0570-back-pause.js |
| backupCheck | 35833 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35882 | 4 | — | 0570-back-pause.js |
| utf8Size | 35907 | 10 | — | 0570-back-pause.js |
| megabytes | 35917 | 1 | — | 0570-back-pause.js |
| groupedInt | 35918 | 1 | — | 0570-back-pause.js |
| backupOver | 35920 | 35 | — | 0570-back-pause.js |
| backupData | 35956 | 24 | — | 0570-back-pause.js |
| backupExport | 35980 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36017 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36031 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36049 | 13 | — | 0570-back-pause.js |
| backupArrived | 36063 | 7 | — | 0570-back-pause.js |
| backupSheet | 36071 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36101 | 1 | — | 0570-back-pause.js |
| defineEach | 36103 | 12 | — | 0570-back-pause.js |
| backupApply | 36115 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36164 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36165 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36198 | 3 | — | 0580-boot.js |
| activeSkin | 36201 | 1 | — | 0580-boot.js |
| skinFace | 36203 | 6 | — | 0580-boot.js |
| openSettingAt | 36210 | 8 | — | 0580-boot.js |
| openThemes | 36219 | 5 | — | 0580-boot.js |
| closeSkinTip | 36229 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36230 | 21 | skinTip | 0580-boot.js |
| tellBars | 36254 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36264 | 7 | — | 0580-boot.js |
| addKeyHint | 36272 | 4 | — | 0580-boot.js |
| syncKeyHints | 36276 | 6 | — | 0580-boot.js |
| fitKeyHints | 36284 | 13 | — | 0580-boot.js |
| applyTheme | 36298 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36329 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36353 | 20 | — | 0580-boot.js |
| chooseLanguage | 36376 | 5 | — | 0580-boot.js |
| langAutoLabel | 36382 | 5 | — | 0580-boot.js |
| langAutoNote | 36387 | 1 | — | 0580-boot.js |
| setLanguage | 36388 | 25 | — | 0580-boot.js |
| boot | 36437 | 28 | — | 0580-boot.js |
| startupMark | 36470 | 8 | — | 0580-boot.js |
| startEngine | 36478 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
