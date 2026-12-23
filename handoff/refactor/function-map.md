# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,752、ページの関数の一番上の関数 1,612、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22886 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30729 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29763 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24273 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5202 | 260 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22630 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25709 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27639 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13511 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34245 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16440 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24925 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21716 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32490 | 193 | tools | 0480-tools-1.js |
| openWhole | 8918 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19034 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31467 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20709 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19800 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16663 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21508 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29363 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11256 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32243 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17226 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26049 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16185 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4689 | 138 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15938 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14213 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11417 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1714 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27873 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10648 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1721 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26219 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8047 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26347 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29636 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1718 | 46 | 2 | keepLine, releaseKept |
| histSel | 1696 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1723 | 7 | 2 | liveCell, liveCellOff |
| page | 2005 | 7 | 2 | setPage, settingsChanged |
| sugData | 12333 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1698 | 5 | 2 | memAdd, memOp |
| backupTip | 36380 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1696 | 4 | 2 | closeNews, showNews |
| fromBand | 1724 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5177 | 4 | 2 | commit, commitWork |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5177 | 3 | 2 | commit, commitWork |
| skinTip | 36445 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1696 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1723 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1794 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1722 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5177 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11790 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12333 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35066 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 44 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3268 | 11 | 1 | startEngine |
| ansNos | 1598 | 9 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2255 | 6 | 1 | foldKeys |
| dualKeys | 2211 | 5 | 1 | applyDualKeys |
| histTouching | 1737 | 4 | 1 | histTouchEnd |
| rpnKeys | 2164 | 4 | 1 | buildKeypad |
| digitsSeen | 27076 | 4 | 1 | digitsMark |
| histReveal | 1727 | 3 | 1 | revealHistLine |
| pinch | 1854 | 3 | 1 | bindPinch |
| engineName | 34579 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1722 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3268 | 2 | 1 | exprChanged |
| busyTimer | 5177 | 2 | 1 | commitWork |
| flashTimer | 5483 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 8 | — | 0050-number-format.js |
| mathSource | 1012 | 13 | — | 0050-number-format.js |
| commaMath | 1026 | 17 | — | 0050-number-format.js |
| decSign | 1044 | 1 | — | 0050-number-format.js |
| digitSpaces | 1056 | 23 | — | 0050-number-format.js |
| groupedRun | 1082 | 11 | — | 0050-number-format.js |
| barsProblem | 1096 | 5 | — | 0050-number-format.js |
| formatProblem | 1102 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1148 | 8 | — | 0060-pro.js |
| proOffered | 1156 | 1 | — | 0060-pro.js |
| hasPro | 1157 | 1 | — | 0060-pro.js |
| proGate | 1228 | 6 | — | 0060-pro.js |
| maxPrecision | 1234 | 1 | — | 0060-pro.js |
| try3dLeft | 1244 | 4 | — | 0060-pro.js |
| can3d | 1248 | 1 | — | 0060-pro.js |
| may3d | 1250 | 1 | — | 0060-pro.js |
| open3dOk | 1252 | 6 | — | 0060-pro.js |
| startTry3d | 1258 | 6 | — | 0060-pro.js |
| endTry3d | 1265 | 7 | — | 0060-pro.js |
| showTry3d | 1272 | 1 | — | 0060-pro.js |
| trycadLeft | 1277 | 1 | — | 0060-pro.js |
| trycadMark | 1281 | 1 | — | 0060-pro.js |
| trycadWasOn | 1282 | 1 | — | 0060-pro.js |
| cadOk | 1283 | 12 | — | 0060-pro.js |
| endTrycad | 1295 | 6 | — | 0060-pro.js |
| left3d | 1303 | 6 | — | 0060-pro.js |
| reviewApi | 1333 | 4 | — | 0060-pro.js |
| reviewRec | 1337 | 1 | — | 0060-pro.js |
| installTime | 1345 | 6 | — | 0060-pro.js |
| reviewWhy | 1352 | 22 | — | 0060-pro.js |
| reviewMoment | 1375 | 6 | — | 0060-pro.js |
| askReview | 1381 | 6 | — | 0060-pro.js |
| reviewNote | 1387 | 1 | — | 0060-pro.js |
| noteUse | 1393 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1398 | 9 | — | 0060-pro.js |
| reviewDone | 1408 | 7 | — | 0060-pro.js |
| decimalsOnly | 1422 | 1 | — | 0060-pro.js |
| optsFor | 1423 | 4 | — | 0060-pro.js |
| addNotes | 1430 | 4 | — | 0060-pro.js |
| exactBeside | 1437 | 4 | — | 0060-pro.js |
| plainerForms | 1441 | 17 | — | 0060-pro.js |
| engineOpts | 1458 | 7 | — | 0060-pro.js |
| timeLimit | 1488 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1506 | 14 | — | 0070-history.js |
| histLineCheck | 1546 | 16 | — | 0070-history.js |
| validAnsNo | 1562 | 1 | — | 0070-history.js |
| histNoOf | 1580 | 1 | — | 0070-history.js |
| numberLines | 1583 | 6 | histNo | 0070-history.js |
| ansSkip | 1597 | 1 | — | 0070-history.js |
| setAnsNos | 1606 | 4 | ansNos | 0070-history.js |
| ansOf | 1612 | 13 | — | 0070-history.js |
| ansFollowHistory | 1627 | 12 | — | 0070-history.js |
| ansNowIndex | 1640 | 6 | — | 0070-history.js |
| ansNowAt | 1647 | 6 | — | 0070-history.js |
| toAsk | 1668 | 1 | — | 0070-history.js |
| askUses | 1669 | 16 | — | 0070-history.js |
| saveHistoryNow | 1686 | 1 | — | 0070-history.js |
| trimHistory | 1689 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1748 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1754 | 1 | — | 0080-elements-1.js |
| histUser | 1755 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1756 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1782 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1797 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1808 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1830 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1836 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1855 | 1 | — | 0080-elements-1.js |
| pinchApply | 1858 | 9 | — | 0080-elements-1.js |
| freezeLong | 1871 | 9 | — | 0080-elements-1.js |
| thawLong | 1880 | 1 | — | 0080-elements-1.js |
| bindPinch | 1881 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1991 | 1 | — | 0080-elements-1.js |
| makeKey | 2030 | 44 | — | 0080-elements-1.js |
| bindPress | 2077 | 26 | — | 0080-elements-1.js |
| openVarPop | 2106 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2120 | 1 | — | 0080-elements-1.js |
| symPage | 2124 | 23 | — | 0080-elements-1.js |
| symFields | 2148 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2165 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2213 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2236 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2237 | 12 | — | 0080-elements-1.js |
| foldKeys | 2256 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2272 | 35 | — | 0080-elements-1.js |
| setPage | 2307 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2320 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2333 | 9 | — | 0080-elements-1.js |
| progOn | 2353 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2354 | 4 | — | 0080-elements-1.js |
| progType | 2359 | 7 | — | 0080-elements-1.js |
| progInt | 2367 | 5 | — | 0080-elements-1.js |
| progParts | 2372 | 11 | — | 0080-elements-1.js |
| progBand | 2384 | 10 | progEl | 0080-elements-1.js |
| progSave | 2394 | 1 | — | 0080-elements-1.js |
| rpnClean | 2410 | 10 | — | 0080-elements-1.js |
| rpnItem | 2421 | 8 | — | 0080-elements-1.js |
| rpnLine | 2430 | 1 | — | 0080-elements-1.js |
| rpnFill | 2432 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2439 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2446 | 1 | — | 0080-elements-1.js |
| rpnSave | 2448 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2449 | 1 | — | 0080-elements-1.js |
| rpnKey | 2453 | 7 | — | 0080-elements-1.js |
| rpnArg | 2463 | 14 | — | 0080-elements-1.js |
| rpnWork | 2480 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2490 | 1 | — | 0080-elements-1.js |
| rpnTake | 2491 | 15 | — | 0080-elements-1.js |
| rpnOp | 2506 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2531 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2542 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2553 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2559 | 7 | — | 0080-elements-1.js |
| rpnShown | 2570 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2583 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2614 | 6 | — | 0080-elements-1.js |
| progRefresh | 2621 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2626 | 37 | — | 0080-elements-1.js |
| offerUndo | 2672 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2677 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2695 | 8 | — | 0080-elements-1.js |
| tgt | 2707 | 1 | — | 0080-elements-1.js |
| targetChanged | 2708 | 1 | — | 0080-elements-1.js |
| boxSelected | 2710 | 1 | — | 0080-elements-1.js |
| insert | 2711 | 32 | — | 0080-elements-1.js |
| naturalKey | 2748 | 17 | — | 0080-elements-1.js |
| naturalMove | 2767 | 11 | — | 0080-elements-1.js |
| mlOn | 2785 | 1 | — | 0080-elements-1.js |
| mlSetup | 2796 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2825 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2827 | 1 | — | 0080-elements-1.js |
| mlFromField | 2830 | 12 | — | 0080-elements-1.js |
| mlChanged | 2843 | 12 | — | 0080-elements-1.js |
| mlWords | 2856 | 5 | — | 0080-elements-1.js |
| mlTeX | 2866 | 15 | — | 0080-elements-1.js |
| mlInsert | 2882 | 11 | — | 0080-elements-1.js |
| mlAction | 2894 | 9 | — | 0080-elements-1.js |
| action | 2903 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2993 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3111 | 14 | — | 0080-elements-1.js |
| autosize | 3125 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3147 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3154 | 15 | — | 0080-elements-1.js |
| revealX | 3169 | 15 | — | 0080-elements-1.js |
| focusExpr | 3184 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3202 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3235 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3251 | 7 | — | 0090-elements-2.js |
| normalizeField | 3258 | 7 | — | 0090-elements-2.js |
| noteField | 3275 | 9 | — | 0090-elements-2.js |
| stepField | 3284 | 13 | — | 0090-elements-2.js |
| syncTyping | 3299 | 1 | — | 0090-elements-2.js |
| exprChanged | 3300 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3321 | 1 | — | 0090-elements-2.js |
| asRead | 3322 | 1 | — | 0090-elements-2.js |
| treeProblem | 3324 | 16 | — | 0090-elements-2.js |
| isOpen | 3341 | 1 | — | 0090-elements-2.js |
| updateMathView | 3345 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3375 | 8 | — | 0090-elements-2.js |
| mathMarks | 3386 | 9 | — | 0090-elements-2.js |
| naturalSource | 3398 | 8 | — | 0090-elements-2.js |
| revealAt | 3406 | 10 | — | 0090-elements-2.js |
| revealIn | 3417 | 5 | — | 0090-elements-2.js |
| inputNotes | 3454 | 74 | — | 0090-elements-2.js |
| withNotes | 3530 | 10 | — | 0090-elements-2.js |
| previewFor | 3542 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3567 | 9 | — | 0090-elements-2.js |
| previewRefs | 3579 | 9 | — | 0090-elements-2.js |
| runPreview | 3588 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3625 | 16 | — | 0090-elements-2.js |
| shownText | 3642 | 6 | — | 0090-elements-2.js |
| displayResult | 3648 | 6 | — | 0090-elements-2.js |
| copyResultText | 3656 | 5 | — | 0090-elements-2.js |
| latexOf | 3664 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3698 | 20 | — | 0090-elements-2.js |
| ungroupText | 3720 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3726 | 4 | — | 0090-elements-2.js |
| resultText | 3730 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3741 | 40 | — | 0090-elements-2.js |
| supText | 3794 | 1 | — | 0090-elements-2.js |
| topApprox | 3796 | 13 | — | 0090-elements-2.js |
| resultLines | 3810 | 7 | — | 0090-elements-2.js |
| hasUnits | 3818 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3824 | 7 | — | 0090-elements-2.js |
| numberNodes | 3834 | 41 | — | 0090-elements-2.js |
| plainInto | 3876 | 14 | — | 0090-elements-2.js |
| groupText | 3896 | 14 | — | 0090-elements-2.js |
| mathWords | 3914 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3978 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4009 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4046 | 7 | — | 0090-elements-2.js |
| showResult | 4053 | 20 | — | 0090-elements-2.js |
| showReply | 4073 | 1 | — | 0090-elements-2.js |
| fitLines | 4076 | 27 | — | 0090-elements-2.js |
| isMathWord | 4106 | 1 | — | 0090-elements-2.js |
| mathResult | 4109 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4249 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4250 | 6 | — | 0090-elements-2.js |
| localMessage | 4256 | 13 | — | 0090-elements-2.js |
| sayable | 4277 | 1 | — | 0090-elements-2.js |
| POLE | 4278 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4279 | 1 | — | 0090-elements-2.js |
| typedCall | 4281 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4285 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4296 | 1 | — | 0100-giac-1.js |
| casKind | 4300 | 4 | — | 0100-giac-1.js |
| lateReply | 4304 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4306 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4317 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4318 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4328 | 7 | — | 0100-giac-1.js |
| casHint | 4336 | 13 | — | 0100-giac-1.js |
| casLoad | 4352 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4356 | 9 | — | 0100-giac-1.js |
| casFailText | 4367 | 1 | — | 0100-giac-1.js |
| casPlain | 4374 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4375 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4380 | 6 | — | 0100-giac-1.js |
| casSame | 4388 | 5 | — | 0100-giac-1.js |
| casNum | 4409 | 7 | — | 0100-giac-1.js |
| casClose | 4418 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4422 | 1 | — | 0100-giac-1.js |
| listOf | 4423 | 1 | — | 0100-giac-1.js |
| casCheck | 4424 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4531 | 4 | — | 0100-giac-1.js |
| casDefinite | 4540 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4592 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4622 | 21 | — | 0100-giac-1.js |
| topSplit | 4644 | 9 | — | 0100-giac-1.js |
| casAngled | 4658 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4664 | 12 | — | 0100-giac-1.js |
| casSigned | 4679 | 9 | — | 0100-giac-1.js |
| casTry | 4689 | 138 | casUsed | 0100-giac-1.js |
| withGiac | 4833 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4856 | 64 | — | 0100-giac-1.js |
| whyNone | 4921 | 6 | — | 0100-giac-1.js |
| topArgs | 4928 | 10 | — | 0100-giac-1.js |
| orderNote | 4940 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4943 | 1 | — | 0100-giac-1.js |
| engineForm | 4944 | 1 | — | 0100-giac-1.js |
| exactAgain | 4955 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4966 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5004 | 15 | — | 0100-giac-1.js |
| quantityName | 5019 | 1 | — | 0100-giac-1.js |
| dimText | 5021 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5033 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5038 | 25 | — | 0100-giac-1.js |
| showPreview | 5071 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5083 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5084 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5085 | 36 | — | 0100-giac-1.js |
| inchHint | 5124 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5135 | 1 | — | 0100-giac-1.js |
| symbolNote | 5138 | 20 | — | 0100-giac-1.js |
| inchNote | 5158 | 11 | — | 0100-giac-1.js |
| cutMessage | 5170 | 6 | — | 0100-giac-1.js |
| commit | 5189 | 13 | committing, stopping | 0100-giac-1.js |
| commitWork | 5202 | 260 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5477 | 1 | — | 0100-giac-1.js |
| keptStale | 5478 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5480 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5484 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5491 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5535 | 19 | — | 0100-giac-1.js |
| releaseKept | 5556 | 31 | kept | 0100-giac-1.js |
| keptCut | 5593 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5641 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5665 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5675 | 16 | — | 0100-giac-1.js |
| definitionMade | 5691 | 24 | — | 0100-giac-1.js |
| setInput | 5715 | 11 | — | 0100-giac-1.js |
| hasAns | 5732 | 1 | — | 0110-giac-2.js |
| ansResolved | 5733 | 14 | — | 0110-giac-2.js |
| ansAgain | 5752 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5776 | 7 | — | 0110-giac-2.js |
| announce | 5808 | 7 | — | 0110-giac-2.js |
| formBoxes | 5841 | 1 | — | 0110-giac-2.js |
| cfRow | 5843 | 1 | — | 0110-giac-2.js |
| cfCol | 5844 | 1 | — | 0110-giac-2.js |
| cfOp | 5845 | 1 | — | 0110-giac-2.js |
| cfBig | 5846 | 1 | — | 0110-giac-2.js |
| cfT | 5847 | 1 | — | 0110-giac-2.js |
| cfLbl | 5848 | 1 | — | 0110-giac-2.js |
| textWidth | 5948 | 1 | — | 0110-giac-2.js |
| cfTeX | 5950 | 1 | — | 0110-giac-2.js |
| renderTeX | 5951 | 4 | — | 0110-giac-2.js |
| scanBox | 5959 | 11 | — | 0110-giac-2.js |
| boxText | 5971 | 5 | — | 0110-giac-2.js |
| isName | 5976 | 1 | — | 0110-giac-2.js |
| asUnknown | 5979 | 5 | — | 0110-giac-2.js |
| formUnknown | 5987 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5989 | 9 | — | 0110-giac-2.js |
| formVar | 5999 | 5 | — | 0110-giac-2.js |
| formValue | 6004 | 10 | — | 0110-giac-2.js |
| eqNames | 6015 | 4 | — | 0110-giac-2.js |
| countEq | 6019 | 1 | — | 0110-giac-2.js |
| formProblems | 6021 | 36 | — | 0110-giac-2.js |
| formMissing | 6058 | 9 | — | 0110-giac-2.js |
| openForm | 6068 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6191 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6253 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6277 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6327 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6331 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6366 | 7 | — | 0110-giac-2.js |
| showCellPos | 6373 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6378 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6406 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6416 | 1 | — | 0110-giac-2.js |
| buildEquations | 6417 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6451 | 2 | — | 0110-giac-2.js |
| removeEquation | 6453 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6464 | 6 | — | 0110-giac-2.js |
| eqSide | 6471 | 5 | — | 0110-giac-2.js |
| solveExpr | 6476 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6490 | 4 | — | 0110-giac-2.js |
| closeForm | 6494 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6506 | 4 | — | 0110-giac-2.js |
| focusBox | 6513 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6522 | 11 | — | 0110-giac-2.js |
| formEnter | 6536 | 17 | — | 0110-giac-2.js |
| formChanged | 6553 | 68 | — | 0110-giac-2.js |
| revealResult | 6625 | 14 | — | 0110-giac-2.js |
| formInsert | 6640 | 17 | — | 0110-giac-2.js |
| formCalculate | 6657 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6690 | 8 | — | 0110-giac-2.js |
| formRestore | 6698 | 8 | — | 0110-giac-2.js |
| formRemember | 6707 | 19 | — | 0110-giac-2.js |
| keepDraft | 6729 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6734 | 5 | — | 0110-giac-2.js |
| formStep | 6740 | 14 | — | 0110-giac-2.js |
| formClear | 6754 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6765 | 23 | — | 0110-giac-2.js |
| matrixCells | 6789 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6799 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6812 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6829 | 11 | — | 0110-giac-2.js |
| pasteValue | 6842 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6850 | 10 | — | 0110-giac-2.js |
| pastedValues | 6861 | 12 | — | 0110-giac-2.js |
| pasteText | 6875 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6881 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6948 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6957 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6986 | 27 | — | 0110-giac-2.js |
| parseBlock | 7013 | 17 | — | 0110-giac-2.js |
| formPaste | 7030 | 42 | — | 0110-giac-2.js |
| splitTop | 7074 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7085 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7128 | 9 | — | 0110-giac-2.js |
| hasX | 7143 | 1 | — | 0110-giac-2.js |
| r6 | 7144 | 1 | — | 0110-giac-2.js |
| eqVars | 7145 | 4 | — | 0110-giac-2.js |
| formGraphable | 7149 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7169 | 12 | — | 0110-giac-2.js |
| around | 7181 | 1 | — | 0110-giac-2.js |
| pairText | 7182 | 1 | — | 0110-giac-2.js |
| formGraph | 7183 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7267 | 11 | — | 0120-giac-3.js |
| plotSystem | 7279 | 15 | — | 0120-giac-3.js |
| matrixRows | 7305 | 15 | — | 0120-giac-3.js |
| graphRoute | 7320 | 32 | — | 0120-giac-3.js |
| graphOf | 7352 | 23 | — | 0120-giac-3.js |
| graphLabel | 7376 | 2 | — | 0120-giac-3.js |
| plottable | 7383 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7392 | 1 | — | 0120-giac-3.js |
| beforeClose | 7394 | 4 | — | 0120-giac-3.js |
| selectBox | 7400 | 17 | — | 0120-giac-3.js |
| firstPart | 7419 | 1 | — | 0120-giac-3.js |
| referenceParts | 7433 | 1 | — | 0120-giac-3.js |
| referenceText | 7434 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7435 | 1 | — | 0120-giac-3.js |
| lineRefs | 7437 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7438 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7465 | 20 | — | 0120-giac-3.js |
| putAns | 7488 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7499 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7501 | 1 | — | 0120-giac-3.js |
| rowValue | 7532 | 8 | — | 0120-giac-3.js |
| insertText | 7543 | 1 | — | 0120-giac-3.js |
| wrapValue | 7544 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7547 | 7 | — | 0120-giac-3.js |
| roundHowText | 7555 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7561 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7567 | 1 | — | 0120-giac-3.js |
| sureZeros | 7572 | 5 | — | 0120-giac-3.js |
| farFrom | 7578 | 8 | — | 0120-giac-3.js |
| halfUlp | 7587 | 1 | — | 0120-giac-3.js |
| keptValue | 7595 | 7 | — | 0120-giac-3.js |
| applyUnc | 7604 | 1 | — | 0120-giac-3.js |
| settlePM | 7609 | 1 | — | 0120-giac-3.js |
| settleUnc | 7614 | 22 | — | 0120-giac-3.js |
| pmRight | 7653 | 1 | — | 0120-giac-3.js |
| lossKind | 7654 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7669 | 1 | — | 0120-giac-3.js |
| lossFound | 7672 | 18 | — | 0120-giac-3.js |
| settleLoss | 7692 | 34 | — | 0120-giac-3.js |
| lossPreview | 7728 | 6 | — | 0120-giac-3.js |
| decParts | 7736 | 1 | — | 0120-giac-3.js |
| sigDigits | 7738 | 1 | — | 0120-giac-3.js |
| roundSig | 7740 | 1 | — | 0120-giac-3.js |
| decAgree | 7742 | 1 | — | 0120-giac-3.js |
| curPrecision | 7744 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7748 | 1 | — | 0120-giac-3.js |
| ansBack | 7764 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7782 | 1 | — | 0120-giac-3.js |
| bigGet | 7788 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7791 | 1 | — | 0120-giac-3.js |
| bigTried | 7792 | 1 | — | 0120-giac-3.js |
| hpGet | 7793 | 1 | — | 0120-giac-3.js |
| selUnc | 7797 | 5 | — | 0120-giac-3.js |
| lineUsable | 7803 | 1 | — | 0120-giac-3.js |
| refApprox | 7805 | 6 | — | 0120-giac-3.js |
| refineRefs | 7815 | 36 | — | 0120-giac-3.js |
| askExact | 7857 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7865 | 10 | — | 0120-giac-3.js |
| knowSure | 7877 | 26 | — | 0120-giac-3.js |
| sureRefs | 7904 | 1 | — | 0120-giac-3.js |
| lineAgain | 7910 | 1 | — | 0120-giac-3.js |
| ungrouped | 7911 | 1 | — | 0120-giac-3.js |
| bigExact | 7912 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7953 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7965 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7971 | 4 | — | 0120-giac-3.js |
| insertResult | 7976 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8014 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8023 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8025 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8031 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8032 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8040 | 1 | — | 0120-giac-3.js |
| renderHistory | 8048 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8087 | 4 | — | 0120-giac-3.js |
| drawOlder | 8091 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8106 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8110 | 12 | — | 0120-giac-3.js |
| historyItem | 8123 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8186 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8212 | 16 | — | 0120-giac-3.js |
| oneItems | 8234 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8235 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8236 | 11 | — | 0120-giac-3.js |
| oneLines | 8247 | 14 | — | 0120-giac-3.js |
| edgeFade | 8263 | 6 | — | 0120-giac-3.js |
| fadeSel | 8273 | 1 | — | 0120-giac-3.js |
| fadesIn | 8274 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8287 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8296 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8322 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8373 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8374 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8382 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8416 | 93 | — | 0120-giac-3.js |
| functionOfX | 8512 | 8 | — | 0120-giac-3.js |
| outerParens | 8521 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8540 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8599 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8609 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8619 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8632 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8636 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8648 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8650 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8663 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8666 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8686 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8692 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8693 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8700 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8730 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8731 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8735 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8753 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8871 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8918 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9104 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9166 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9198 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9219 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10333 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10347 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10357 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10374 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10378 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10379 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10391 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10401 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10463 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10503 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10632 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10674 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10681 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10682 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10694 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10695 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10696 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10697 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10703 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10729 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10737 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10803 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10845 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10854 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10863 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10872 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10882 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10896 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10912 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10917 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10929 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10930 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10935 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10941 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10953 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10954 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10956 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10963 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10981 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10992 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10997 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11011 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11026 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11040 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11041 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11090 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11092 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11135 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11153 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11161 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11182 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11183 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11195 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11208 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11242 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11256 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11409 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11418 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11436 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11445 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11466 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11472 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11493 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11499 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11509 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11524 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11556 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11561 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11600 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11629 | 17 | — | 0150-a-line-of-the.js |
| panel | 11648 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11693 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11762 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11770 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11791 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11796 | 14 | — | 0160-examples.js |
| runStarter | 11810 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11820 | 1 | — | 0160-examples.js |
| useExample | 11962 | 5 | — | 0160-examples.js |
| openExamples | 11967 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12001 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12036 | 7 | — | 0170-catalogs.js |
| catName | 12080 | 1 | — | 0170-catalogs.js |
| openCatalog | 12199 | 73 | — | 0170-catalogs.js |
| catalogRow | 12272 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12306 | 11 | — | 0170-catalogs.js |
| useItem | 12317 | 5 | — | 0170-catalogs.js |
| unitText | 12359 | 5 | — | 0170-catalogs.js |
| loadSugData | 12364 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12371 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12399 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12415 | 15 | — | 0170-catalogs.js |
| unitsIn | 12432 | 14 | — | 0170-catalogs.js |
| unitNote | 12446 | 1 | — | 0170-catalogs.js |
| conversionChips | 12481 | 13 | — | 0170-catalogs.js |
| nameChips | 12496 | 40 | — | 0170-catalogs.js |
| unitCategory | 12537 | 4 | — | 0170-catalogs.js |
| showSuggest | 12541 | 11 | — | 0170-catalogs.js |
| applySuggest | 12553 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12574 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12616 | 62 | — | 0170-catalogs.js |
| argContext | 12683 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12701 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12737 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12765 | 1 | — | 0180-plot.js |
| topParts | 12767 | 12 | — | 0180-plot.js |
| topEquals | 12780 | 9 | — | 0180-plot.js |
| lineItems | 12792 | 28 | — | 0180-plot.js |
| equal2dKey | 12824 | 1 | — | 0180-plot.js |
| equal2dFor | 12825 | 9 | — | 0180-plot.js |
| plotItems | 12834 | 7 | — | 0180-plot.js |
| itemDefines | 12844 | 1 | — | 0180-plot.js |
| boxKind | 12859 | 1 | — | 0180-plot.js |
| tRange | 12861 | 1 | — | 0180-plot.js |
| sampleCurve | 12863 | 27 | — | 0180-plot.js |
| marchCells | 12892 | 48 | — | 0180-plot.js |
| gridAxis | 12940 | 1 | — | 0180-plot.js |
| computeImplicit | 12942 | 50 | — | 0180-plot.js |
| implicitWindow | 12993 | 8 | — | 0180-plot.js |
| shownExpr | 13004 | 1 | — | 0180-plot.js |
| setItems | 13005 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13045 | 1 | — | 0190-sliders.js |
| sliderLetters | 13047 | 10 | — | 0190-sliders.js |
| withSliders | 13058 | 7 | — | 0190-sliders.js |
| sliderOf | 13068 | 9 | — | 0190-sliders.js |
| sliderSet | 13077 | 5 | — | 0190-sliders.js |
| sliderValues | 13082 | 5 | — | 0190-sliders.js |
| sliderShown | 13087 | 1 | — | 0190-sliders.js |
| sliderBox | 13090 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13218 | 22 | — | 0190-sliders.js |
| sliderGif | 13242 | 39 | — | 0190-sliders.js |
| frameWithBand | 13282 | 12 | — | 0190-sliders.js |
| closedCurve | 13296 | 6 | — | 0190-sliders.js |
| selfCrossings | 13308 | 35 | — | 0190-sliders.js |
| crossesItself | 13343 | 38 | — | 0190-sliders.js |
| overlapShare | 13384 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13420 | 1 | — | 0190-sliders.js |
| curveValue | 13421 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13437 | 23 | — | 0190-sliders.js |
| computeCurves | 13460 | 12 | — | 0190-sliders.js |
| curvesBox | 13473 | 8 | — | 0190-sliders.js |
| drawCurves | 13481 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13501 | 10 | — | 0190-sliders.js |
| openPlot | 13511 | 207 | — | 0190-sliders.js |
| openPlotWith | 13726 | 30 | — | 0190-sliders.js |
| askEngine | 13761 | 4 | — | 0190-sliders.js |
| askNumber | 13770 | 4 | — | 0190-sliders.js |
| askText | 13776 | 1 | — | 0190-sliders.js |
| withoutC | 13780 | 8 | — | 0190-sliders.js |
| applyPending | 13789 | 45 | — | 0190-sliders.js |
| compute | 13834 | 98 | — | 0190-sliders.js |
| autoView | 13932 | 50 | — | 0190-sliders.js |
| ctlRoom | 13983 | 4 | — | 0190-sliders.js |
| withoutRoom | 13988 | 5 | — | 0190-sliders.js |
| gifRoom | 13994 | 5 | — | 0190-sliders.js |
| niceStep | 13999 | 6 | — | 0190-sliders.js |
| engineNum | 14006 | 3 | — | 0190-sliders.js |
| fmt | 14010 | 7 | — | 0190-sliders.js |
| gridValues | 14019 | 8 | — | 0190-sliders.js |
| viewOk | 14028 | 4 | — | 0190-sliders.js |
| draw | 14032 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14143 | 27 | — | 0190-sliders.js |
| shortValue | 14172 | 10 | — | 0190-sliders.js |
| zoom | 14182 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14213 | 134 | — | 0190-sliders.js |
| showPoint | 14347 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14373 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14421 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14422 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14427 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14443 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14447 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14448 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14463 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14492 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14502 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14523 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14575 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14579 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14582 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14586 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14597 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14608 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14618 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14644 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14660 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14681 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14688 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14695 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14714 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14732 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14734 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14747 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14774 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14776 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14781 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14794 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14802 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14804 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14824 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14847 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14853 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14860 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14879 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14910 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14922 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14935 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14937 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14942 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14948 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14949 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14951 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14952 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14959 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14970 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14998 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15066 | 62 | — | 0230-area.js |
| syncAreaBox | 15129 | 8 | — | 0230-area.js |
| setAreaOpen | 15139 | 11 | — | 0230-area.js |
| revToggled | 15152 | 11 | — | 0230-area.js |
| revFailed | 15171 | 6 | — | 0230-area.js |
| revLit | 15177 | 1 | — | 0230-area.js |
| revTo3d | 15178 | 25 | — | 0230-area.js |
| revHint | 15205 | 13 | — | 0230-area.js |
| revReady | 15220 | 7 | — | 0230-area.js |
| buildShapes | 15231 | 27 | — | 0230-area.js |
| buildShapes2d | 15258 | 1 | — | 0230-area.js |
| drawShape2d | 15261 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15273 | 23 | — | 0230-area.js |
| areaG | 15296 | 1 | — | 0230-area.js |
| areaTyped | 15300 | 1 | — | 0230-area.js |
| areaPairChanged | 15301 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15373 | 16 | — | 0230-area.js |
| findCrossings | 15393 | 35 | — | 0230-area.js |
| crossingsOver | 15431 | 12 | — | 0230-area.js |
| niceNumber | 15445 | 14 | — | 0230-area.js |
| short | 15459 | 1 | — | 0230-area.js |
| numberPart | 15461 | 4 | — | 0230-area.js |
| splitRoots | 15466 | 8 | — | 0230-area.js |
| computeArea | 15477 | 11 | — | 0230-area.js |
| areaNotDrawn | 15489 | 10 | — | 0230-area.js |
| areaKey | 15500 | 4 | — | 0230-area.js |
| showAreaMode | 15504 | 7 | — | 0230-area.js |
| setAreaMode | 15511 | 11 | — | 0230-area.js |
| revealArea | 15523 | 9 | — | 0230-area.js |
| computeAreaOnly | 15533 | 75 | — | 0230-area.js |
| seriesY | 15610 | 11 | — | 0230-area.js |
| drawArea | 15621 | 88 | — | 0230-area.js |
| fmtK | 15710 | 5 | — | 0230-area.js |
| revState | 15716 | 4 | — | 0230-area.js |
| revUndoable | 15720 | 12 | — | 0230-area.js |
| revRestore | 15732 | 7 | — | 0230-area.js |
| revOpen | 15740 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15759 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15760 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15762 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15767 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15779 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15782 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15797 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15831 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15838 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15846 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15867 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15877 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15881 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15936 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15938 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16076 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16103 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16185 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16329 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16361 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16374 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16390 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16391 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16393 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16405 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16418 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16425 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16429 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16440 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16646 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16663 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16828 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16846 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16849 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16873 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16893 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16900 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16925 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16938 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17004 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17117 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17152 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17165 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17195 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17217 | 1 | — | 0260-volume.js |
| shapeTo3d | 17219 | 7 | — | 0260-volume.js |
| buildVolume3d | 17226 | 143 | — | 0260-volume.js |
| volumeAuto | 17371 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17383 | 6 | — | 0260-volume.js |
| drawSphere | 17391 | 26 | — | 0260-volume.js |
| clearVolume | 17418 | 8 | — | 0260-volume.js |
| setVolumeShade | 17428 | 15 | — | 0260-volume.js |
| solidNow | 17451 | 7 | — | 0260-volume.js |
| showSolidValues | 17458 | 17 | — | 0260-volume.js |
| solidRefresh | 17476 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17481 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17488 | 30 | — | 0260-volume.js |
| volumeSetup | 17519 | 10 | — | 0260-volume.js |
| realRegion | 17539 | 10 | — | 0260-volume.js |
| findRealRegion | 17549 | 58 | — | 0260-volume.js |
| signChanges | 17608 | 9 | — | 0260-volume.js |
| polar | 17617 | 1 | — | 0260-volume.js |
| regionExpr | 17620 | 6 | — | 0260-volume.js |
| regionNumeric | 17628 | 10 | — | 0260-volume.js |
| regionDigits | 17639 | 1 | — | 0260-volume.js |
| regionExact | 17645 | 1 | — | 0260-volume.js |
| regionIntegral | 17648 | 9 | — | 0260-volume.js |
| aboutValue | 17658 | 1 | — | 0260-volume.js |
| computeVolume | 17661 | 32 | — | 0260-volume.js |
| encOffer | 17696 | 9 | — | 0260-volume.js |
| computeSurface | 17707 | 64 | — | 0260-volume.js |
| encD | 17794 | 1 | — | 0260-volume.js |
| encGrid | 17796 | 5 | — | 0260-volume.js |
| encParts | 17802 | 22 | — | 0260-volume.js |
| encEdge | 17826 | 14 | — | 0260-volume.js |
| nearSimples | 17841 | 12 | — | 0260-volume.js |
| nearSimple | 17853 | 1 | — | 0260-volume.js |
| shiftSq | 17855 | 1 | — | 0260-volume.js |
| encValues | 17857 | 1 | — | 0260-volume.js |
| encRound | 17859 | 39 | — | 0260-volume.js |
| encRect | 17900 | 33 | — | 0260-volume.js |
| encSum | 17935 | 28 | — | 0260-volume.js |
| encNumeric | 17965 | 6 | — | 0260-volume.js |
| encText | 17972 | 12 | — | 0260-volume.js |
| encExpr | 17986 | 13 | — | 0260-volume.js |
| encIntegral | 18001 | 20 | — | 0260-volume.js |
| encRegion | 18024 | 34 | — | 0260-volume.js |
| computeEnclosed | 18059 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18149 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18150 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18163 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18175 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18196 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18198 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18298 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18371 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18388 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18388 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18390 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18397 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18412 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18420 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18426 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18460 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18470 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18482 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18566 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18572 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18581 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18653 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18655 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18664 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18689 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18720 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18786 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18806 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18819 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18830 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18831 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18837 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18887 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18888 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18894 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18918 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18927 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18958 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18965 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18968 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18975 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18993 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18997 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19021 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19028 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19033 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19034 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19218 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19231 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19281 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19289 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19305 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19339 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19357 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19358 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19365 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19371 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19383 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19388 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19403 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19422 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19443 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19493 | 10 | — | 0290-3d-plot-1.js |
| labText | 19504 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19507 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19508 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19519 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19534 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19539 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19558 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19573 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19602 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19604 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19606 | 1 | — | 0290-3d-plot-1.js |
| digits | 19608 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19618 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19622 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19629 | 29 | — | 0290-3d-plot-1.js |
| digText | 19659 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19668 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19670 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19672 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19676 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19688 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19768 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19777 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19793 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19800 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19973 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20000 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20029 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20050 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20062 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20075 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20088 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20146 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20149 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20178 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20256 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20287 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20328 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20373 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20380 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20386 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20395 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20400 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20406 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20407 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20408 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20412 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20413 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20414 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20422 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20474 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20498 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20555 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20585 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20616 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20640 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20647 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20702 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20709 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20920 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20939 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20982 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20985 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20986 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20988 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20992 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20998 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21113 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21162 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21182 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21317 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21330 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21387 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21508 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21673 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21716 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21916 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21937 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21939 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21950 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21969 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22000 | 1 | — | 0310-3d-plot-3.js |
| pp | 22002 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22005 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22012 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22022 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22029 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22067 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22107 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22115 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22122 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22152 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22154 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22161 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22178 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22192 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22267 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22382 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22452 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22481 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22534 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22559 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22618 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22630 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22882 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22886 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23669 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23682 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23703 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23734 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23957 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23967 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23969 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23972 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23973 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23979 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23990 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23991 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24004 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24037 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24051 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24071 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24094 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24118 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24139 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24154 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24174 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24200 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24210 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24234 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24247 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24273 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24810 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24816 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24818 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24837 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24895 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24899 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24905 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24913 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24925 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25129 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25132 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25135 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25136 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25137 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25163 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25170 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25182 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25191 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25211 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25234 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25240 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25244 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25263 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25301 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25345 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25379 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25381 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25382 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25388 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25390 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25402 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25415 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25427 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25438 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25457 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25470 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25492 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25499 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25511 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25516 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25561 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25589 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25604 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25641 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25709 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25929 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25954 | 14 | — | 0380-user-definitions.js |
| noteNames | 25969 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25985 | 27 | — | 0380-user-definitions.js |
| renameDef | 26016 | 9 | — | 0380-user-definitions.js |
| defsNow | 26026 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26032 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26048 | 1 | — | 0380-user-definitions.js |
| openDefs | 26049 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26193 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26201 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26220 | 9 | — | 0390-exchange-rates.js |
| openRates | 26229 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26263 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26273 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26274 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26283 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26294 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26304 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26348 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26369 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26381 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26394 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26407 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26408 | 28 | — | 0400-history-search-selection.js |
| selKey | 26441 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26442 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26466 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26491 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26499 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26528 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26536 | 12 | — | 0400-history-search-selection.js |
| selMore | 26548 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26621 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26626 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26638 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26639 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26655 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26664 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26689 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26714 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26728 | 7 | — | 0410-memory-keys.js |
| showMemory | 26735 | 9 | — | 0410-memory-keys.js |
| memOp | 26750 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26767 | 3 | — | 0410-memory-keys.js |
| memAdd | 26770 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26821 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26838 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26848 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26854 | 5 | — | 0420-what-is-new.js |
| closeNews | 26861 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26862 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26907 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26930 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26931 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26934 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26945 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26947 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26976 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26986 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26991 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27000 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27050 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27052 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27068 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27077 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27086 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27104 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27126 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27144 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27153 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27170 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27173 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27179 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27188 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27198 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27209 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27233 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27254 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27255 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27269 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27275 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27281 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27296 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27400 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27407 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27435 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27441 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27450 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27457 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27465 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27467 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27473 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27478 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27483 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27484 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27485 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27494 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27499 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27510 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27517 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27541 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27544 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27561 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27592 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27599 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27602 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27605 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27609 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27620 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27639 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27858 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27876 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27878 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27886 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27889 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27898 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27905 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27912 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27940 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27941 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27945 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27957 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27971 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28033 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28066 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28154 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28167 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28200 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28264 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28266 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28304 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28313 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28329 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28330 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28331 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28333 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28335 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28348 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28352 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28353 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28357 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28416 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28426 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28436 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28534 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28608 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28657 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28731 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28771 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28777 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28835 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28842 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28844 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28864 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28865 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28871 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28872 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28918 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28933 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28937 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28943 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28949 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28995 | 1 | — | 0450-conversion.js |
| fuelFrom | 28996 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28999 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29018 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29020 | 5 | — | 0460-statistics-1.js |
| statNum | 29026 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29041 | 5 | — | 0460-statistics-1.js |
| statVal | 29050 | 4 | — | 0460-statistics-1.js |
| statPlain | 29062 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29073 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29085 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29097 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29110 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29117 | 4 | — | 0460-statistics-1.js |
| statMedian | 29127 | 1 | — | 0460-statistics-1.js |
| statSum | 29131 | 5 | — | 0460-statistics-1.js |
| statOne | 29137 | 17 | — | 0460-statistics-1.js |
| allSame | 29157 | 1 | — | 0460-statistics-1.js |
| statLine | 29160 | 17 | — | 0460-statistics-1.js |
| statR2 | 29179 | 10 | — | 0460-statistics-1.js |
| statModels | 29190 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29309 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29319 | 14 | — | 0460-statistics-1.js |
| slipKey | 29361 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29363 | 155 | — | 0460-statistics-1.js |
| importDecode | 29533 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29550 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29571 | 7 | — | 0460-statistics-1.js |
| importParse | 29579 | 33 | — | 0460-statistics-1.js |
| importFailText | 29612 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29623 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29638 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29713 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29737 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29743 | 2 | — | 0460-statistics-1.js |
| noteWord | 29747 | 1 | — | 0460-statistics-1.js |
| noteUses | 29749 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29763 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30434 | 9 | — | 0460-statistics-1.js |
| DISTS | 30444 | 7 | — | 0460-statistics-1.js |
| distCheck | 30453 | 7 | — | 0460-statistics-1.js |
| distPdf | 30461 | 14 | — | 0460-statistics-1.js |
| distMoments | 30496 | 7 | — | 0470-statistics-2.js |
| distRange | 30503 | 8 | — | 0470-statistics-2.js |
| distExpr | 30517 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30534 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30577 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30605 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30621 | 8 | — | 0470-statistics-2.js |
| tickNum | 30629 | 1 | — | 0470-statistics-2.js |
| binStep | 30633 | 10 | — | 0470-statistics-2.js |
| statPoly | 30644 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30665 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30667 | 1 | — | 0470-statistics-2.js |
| statsNow | 30673 | 1 | — | 0470-statistics-2.js |
| statsWith | 30680 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30692 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30715 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30729 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31467 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31854 | 1 | — | 0480-tools-1.js |
| toolMatches | 31855 | 6 | — | 0480-tools-1.js |
| toolTexts | 31866 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31879 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31888 | 4 | — | 0480-tools-1.js |
| toolMoment | 31897 | 1 | — | 0480-tools-1.js |
| toolCopy | 31898 | 1 | — | 0480-tools-1.js |
| toolKeep | 31899 | 1 | — | 0480-tools-1.js |
| toolMemo | 31901 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31902 | 1 | — | 0480-tools-1.js |
| itApi | 31903 | 8 | — | 0480-tools-1.js |
| loadCAD | 31912 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31918 | 4 | — | 0480-tools-1.js |
| cadApi | 31922 | 12 | — | 0480-tools-1.js |
| openCAD | 31934 | 4 | — | 0480-tools-1.js |
| pickCad | 31940 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31965 | 8 | — | 0480-tools-1.js |
| cadArrived | 31973 | 26 | — | 0480-tools-1.js |
| loadAR | 32000 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32003 | 4 | — | 0480-tools-1.js |
| arApi | 32009 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32016 | 3 | — | 0480-tools-1.js |
| loadTech | 32022 | 4 | — | 0480-tools-1.js |
| jsonOf | 32026 | 1 | — | 0480-tools-1.js |
| techApi | 32027 | 23 | — | 0480-tools-1.js |
| openTech | 32050 | 3 | — | 0480-tools-1.js |
| addToolLine | 32055 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32069 | 1 | — | 0480-tools-1.js |
| itKindOf | 32074 | 15 | — | 0480-tools-1.js |
| itWork | 32089 | 4 | — | 0480-tools-1.js |
| itPreview | 32094 | 8 | — | 0480-tools-1.js |
| itCommit | 32103 | 8 | — | 0480-tools-1.js |
| updateItBand | 32114 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32130 | 3 | — | 0480-tools-1.js |
| useTool | 32133 | 11 | — | 0480-tools-1.js |
| toolRow | 32144 | 5 | — | 0480-tools-1.js |
| openTools | 32149 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32215 | 2 | — | 0480-tools-1.js |
| PV | 32218 | 23 | — | 0480-tools-1.js |
| PHYS | 32243 | 144 | — | 0480-tools-1.js |
| sigDigits | 32388 | 8 | — | 0480-tools-1.js |
| sigRound | 32398 | 13 | — | 0480-tools-1.js |
| unitShow | 32412 | 1 | — | 0480-tools-1.js |
| supNum | 32413 | 1 | — | 0480-tools-1.js |
| unitDim | 32416 | 8 | — | 0480-tools-1.js |
| physValue | 32426 | 15 | — | 0480-tools-1.js |
| physParse | 32442 | 6 | — | 0480-tools-1.js |
| physSolve | 32449 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32490 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32691 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32692 | 1 | — | 0480-tools-1.js |
| prRng | 32695 | 5 | — | 0480-tools-1.js |
| prGcd | 32700 | 1 | — | 0480-tools-1.js |
| prQ | 32701 | 1 | — | 0480-tools-1.js |
| prQtext | 32702 | 1 | — | 0480-tools-1.js |
| prPoly | 32705 | 9 | — | 0480-tools-1.js |
| prMake | 32715 | 75 | — | 0480-tools-1.js |
| prSteps | 32791 | 1 | — | 0480-tools-1.js |
| prAsk | 32792 | 6 | — | 0480-tools-1.js |
| prAnswer | 32799 | 8 | — | 0480-tools-1.js |
| prParts | 32808 | 7 | — | 0480-tools-1.js |
| prJudge | 32816 | 23 | — | 0480-tools-1.js |
| prHint | 32840 | 11 | — | 0480-tools-1.js |
| prRedo | 32851 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32852 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32853 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32857 | 2 | — | 0480-tools-1.js |
| prIsIT | 32859 | 1 | — | 0480-tools-1.js |
| prSub | 32860 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32861 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32862 | 76 | — | 0480-tools-1.js |
| prAskIT | 32938 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32964 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32976 | 18 | — | 0480-tools-1.js |
| prHintIT | 32995 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33023 | 32 | — | 0480-tools-1.js |
| itGoName | 33171 | 6 | — | 0490-tools-2.js |
| itGo | 33177 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33182 | 23 | — | 0490-tools-2.js |
| openITIndex | 33205 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33219 | 13 | — | 0490-tools-2.js |
| prPrint | 33232 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33242 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33352 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33436 | 1 | — | 0490-tools-2.js |
| cardOf | 33445 | 1 | — | 0490-tools-2.js |
| levelName | 33446 | 1 | — | 0490-tools-2.js |
| openLearn | 33447 | 30 | — | 0490-tools-2.js |
| cardGraph | 33478 | 34 | — | 0490-tools-2.js |
| cardExample | 33516 | 18 | — | 0490-tools-2.js |
| cardSection | 33534 | 1 | — | 0490-tools-2.js |
| symLearned | 33551 | 1 | — | 0490-tools-2.js |
| symDictInto | 33552 | 26 | — | 0490-tools-2.js |
| symExample | 33582 | 7 | — | 0490-tools-2.js |
| symSlider | 33590 | 25 | — | 0490-tools-2.js |
| openSymCard | 33616 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33643 | 33 | — | 0490-tools-2.js |
| openCard | 33677 | 34 | — | 0490-tools-2.js |
| autoArgs | 33712 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33722 | 27 | — | 0490-tools-2.js |
| keyWhere | 33753 | 8 | — | 0490-tools-2.js |
| howShown | 33761 | 1 | — | 0490-tools-2.js |
| howGo | 33762 | 1 | — | 0490-tools-2.js |
| howRow | 33763 | 9 | — | 0490-tools-2.js |
| cardForLine | 33773 | 24 | — | 0490-tools-2.js |
| cardKeys | 33798 | 1 | — | 0490-tools-2.js |
| cardHow | 33803 | 7 | — | 0490-tools-2.js |
| lsE | 33811 | 1 | — | 0490-tools-2.js |
| lsS | 33812 | 1 | — | 0490-tools-2.js |
| ownText | 33814 | 1 | — | 0490-tools-2.js |
| lessonFill | 33825 | 10 | — | 0490-tools-2.js |
| prHow | 33837 | 1 | — | 0490-tools-2.js |
| unitSheet | 33840 | 10 | — | 0490-tools-2.js |
| newestLine | 33853 | 1 | — | 0490-tools-2.js |
| openToolId | 33854 | 1 | — | 0490-tools-2.js |
| open3dTry | 33855 | 7 | — | 0490-tools-2.js |
| needLine | 33862 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33863 | 36 | — | 0490-tools-2.js |
| openAppCard | 33899 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33918 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33923 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33931 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33943 | 8 | — | 0500-lists.js |
| openLists | 33951 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33961 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34028 | 2 | — | 0510-result-actions.js |
| copyActs | 34030 | 1 | — | 0510-result-actions.js |
| valueSheet | 34031 | 6 | — | 0510-result-actions.js |
| resultSheet | 34045 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34058 | 7 | — | 0510-result-actions.js |
| keepResult | 34072 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34245 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34450 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34487 | 11 | — | 0520-settings.js |
| fitBar | 34504 | 8 | — | 0520-settings.js |
| fitEntry | 34522 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34538 | 10 | — | 0520-settings.js |
| precisionSheet | 34549 | 14 | — | 0520-settings.js |
| cycle | 34563 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34589 | 5 | — | 0530-about.js |
| shareApp | 34595 | 6 | — | 0530-about.js |
| sendFeedback | 34603 | 9 | — | 0530-about.js |
| openAbout | 34612 | 51 | — | 0530-about.js |
| loadLicenses | 34664 | 10 | — | 0530-about.js |
| openLicenses | 34674 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34704 | 1 | — | 0540-pro.js |
| proPrompt | 34710 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34747 | 5 | — | 0540-pro.js |
| openTerms | 34755 | 1 | — | 0540-pro.js |
| cautionLine | 34761 | 4 | — | 0540-pro.js |
| joinSentences | 34766 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34771 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34783 | 1 | — | 0540-pro.js |
| PRO_LINE | 34785 | 24 | — | 0540-pro.js |
| PRO_INFO | 34810 | 32 | — | 0540-pro.js |
| proFeatures | 34846 | 7 | — | 0540-pro.js |
| proIco | 34876 | 6 | — | 0540-pro.js |
| freeFeatures | 34883 | 6 | — | 0540-pro.js |
| openPro | 34889 | 7 | — | 0540-pro.js |
| proStrip | 34900 | 18 | — | 0540-pro.js |
| fillPro | 34918 | 78 | — | 0540-pro.js |
| buyPro | 34996 | 4 | — | 0540-pro.js |
| restorePro | 35000 | 5 | — | 0540-pro.js |
| proChanged | 35006 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35022 | 30 | — | 0550-export.js |
| plainNumber | 35057 | 4 | — | 0550-export.js |
| clearHistImport | 35069 | 4 | histImport | 0550-export.js |
| importHistory | 35073 | 6 | histImport | 0550-export.js |
| csvContext | 35094 | 6 | — | 0550-export.js |
| readContext | 35100 | 13 | — | 0550-export.js |
| mapSnapshot | 35113 | 1 | — | 0550-export.js |
| fitFormOk | 35118 | 1 | — | 0550-export.js |
| histArith | 35124 | 28 | — | 0550-export.js |
| histValueOk | 35152 | 1 | — | 0550-export.js |
| histDec | 35160 | 1 | — | 0550-export.js |
| histKindCell | 35168 | 1 | — | 0550-export.js |
| histValueCell | 35175 | 1 | — | 0550-export.js |
| histSolFits | 35178 | 9 | — | 0550-export.js |
| histValueFits | 35190 | 21 | — | 0550-export.js |
| histToolFromFile | 35215 | 15 | — | 0550-export.js |
| histKeyExpr | 35231 | 1 | — | 0550-export.js |
| histFromComma | 35233 | 7 | — | 0550-export.js |
| histFromFile | 35244 | 6 | — | 0550-export.js |
| histExprFromFile | 35253 | 4 | — | 0550-export.js |
| histMinute | 35259 | 1 | — | 0550-export.js |
| histFileSame | 35272 | 23 | — | 0550-export.js |
| histAnswerKey | 35298 | 6 | — | 0550-export.js |
| histSameLine | 35307 | 2 | — | 0550-export.js |
| renumberRead | 35313 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35328 | 6 | — | 0550-export.js |
| parseHistoryFile | 35335 | 91 | — | 0550-export.js |
| histCsvKey | 35451 | 1 | — | 0550-export.js |
| readHistoryFile | 35460 | 85 | histPinned | 0550-export.js |
| historyFileText | 35549 | 1 | — | 0550-export.js |
| exportHistory | 35552 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35583 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35588 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35596 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35606 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35612 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35621 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35639 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35669 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35692 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35699 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35734 | 7 | — | 0570-back-pause.js |
| resetKeys | 35745 | 5 | — | 0570-back-pause.js |
| resetSheet | 35750 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35775 | 12 | — | 0570-back-pause.js |
| undoReady | 35789 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35793 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35795 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35798 | 7 | — | 0570-back-pause.js |
| resetAll | 35805 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35835 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35844 | 23 | — | 0570-back-pause.js |
| defsOf | 35867 | 1 | — | 0570-back-pause.js |
| namesGone | 35869 | 10 | — | 0570-back-pause.js |
| putBackLater | 35882 | 7 | — | 0570-back-pause.js |
| lostSheet | 35891 | 10 | — | 0570-back-pause.js |
| resetUndo | 35901 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35962 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35971 | 4 | — | 0570-back-pause.js |
| plainObj | 35975 | 1 | — | 0570-back-pause.js |
| keptInner | 35977 | 1 | — | 0570-back-pause.js |
| nameOk | 35979 | 1 | — | 0570-back-pause.js |
| textOk | 35980 | 1 | — | 0570-back-pause.js |
| defVarOk | 35981 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35982 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35985 | 2 | — | 0570-back-pause.js |
| backupValue | 35988 | 57 | — | 0570-back-pause.js |
| backupCheck | 36048 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36097 | 4 | — | 0570-back-pause.js |
| utf8Size | 36122 | 10 | — | 0570-back-pause.js |
| megabytes | 36132 | 1 | — | 0570-back-pause.js |
| groupedInt | 36133 | 1 | — | 0570-back-pause.js |
| backupOver | 36135 | 35 | — | 0570-back-pause.js |
| backupData | 36171 | 24 | — | 0570-back-pause.js |
| backupExport | 36195 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36232 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36246 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36264 | 13 | — | 0570-back-pause.js |
| backupArrived | 36278 | 7 | — | 0570-back-pause.js |
| backupSheet | 36286 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36316 | 1 | — | 0570-back-pause.js |
| defineEach | 36318 | 12 | — | 0570-back-pause.js |
| backupApply | 36330 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36381 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36382 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36415 | 3 | — | 0580-boot.js |
| activeSkin | 36418 | 1 | — | 0580-boot.js |
| skinFace | 36420 | 6 | — | 0580-boot.js |
| openSettingAt | 36427 | 8 | — | 0580-boot.js |
| openThemes | 36436 | 5 | — | 0580-boot.js |
| closeSkinTip | 36446 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36447 | 21 | skinTip | 0580-boot.js |
| tellBars | 36471 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36481 | 7 | — | 0580-boot.js |
| addKeyHint | 36489 | 4 | — | 0580-boot.js |
| syncKeyHints | 36493 | 6 | — | 0580-boot.js |
| fitKeyHints | 36501 | 13 | — | 0580-boot.js |
| applyTheme | 36515 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36546 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36570 | 20 | — | 0580-boot.js |
| chooseLanguage | 36593 | 5 | — | 0580-boot.js |
| langAutoLabel | 36599 | 5 | — | 0580-boot.js |
| langAutoNote | 36604 | 1 | — | 0580-boot.js |
| setLanguage | 36605 | 25 | — | 0580-boot.js |
| boot | 36654 | 28 | — | 0580-boot.js |
| startupMark | 36687 | 8 | — | 0580-boot.js |
| startEngine | 36695 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
