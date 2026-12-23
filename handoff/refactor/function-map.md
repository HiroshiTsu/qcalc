# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,687、ページの関数の一番上の関数 1,611、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22821 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30664 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29698 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24208 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5191 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22565 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25644 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27574 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13446 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34180 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16375 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24860 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21651 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32425 | 193 | tools | 0480-tools-1.js |
| openWhole | 8902 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18969 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31402 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20644 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19735 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16598 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21443 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29298 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11191 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32178 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17161 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25984 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16120 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15873 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14148 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4688 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11352 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1714 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27808 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10632 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1721 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26154 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8031 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26282 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29571 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1718 | 46 | 2 | keepLine, releaseKept |
| histSel | 1696 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1723 | 7 | 2 | liveCell, liveCellOff |
| page | 2005 | 7 | 2 | setPage, settingsChanged |
| sugData | 12268 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1698 | 5 | 2 | memAdd, memOp |
| backupTip | 36315 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1696 | 4 | 2 | closeNews, showNews |
| fromBand | 1724 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5168 | 3 | 2 | commit, commitWork |
| stopping | 5168 | 3 | 2 | commit, commitWork |
| skinTip | 36380 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1696 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1723 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1794 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1722 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5168 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11725 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12268 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35001 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27011 | 4 | 1 | digitsMark |
| histReveal | 1727 | 3 | 1 | revealHistLine |
| pinch | 1854 | 3 | 1 | bindPinch |
| engineName | 34514 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1722 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3268 | 2 | 1 | exprChanged |
| busyTimer | 5168 | 2 | 1 | commitWork |
| flashTimer | 5467 | 2 | 1 | flashRecorded |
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
| casTry | 4688 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4826 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4847 | 64 | — | 0100-giac-1.js |
| whyNone | 4912 | 6 | — | 0100-giac-1.js |
| topArgs | 4919 | 10 | — | 0100-giac-1.js |
| orderNote | 4931 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4934 | 1 | — | 0100-giac-1.js |
| engineForm | 4935 | 1 | — | 0100-giac-1.js |
| exactAgain | 4946 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4957 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4995 | 15 | — | 0100-giac-1.js |
| quantityName | 5010 | 1 | — | 0100-giac-1.js |
| dimText | 5012 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5024 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5029 | 25 | — | 0100-giac-1.js |
| showPreview | 5062 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5074 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5075 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5076 | 36 | — | 0100-giac-1.js |
| inchHint | 5115 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5126 | 1 | — | 0100-giac-1.js |
| symbolNote | 5129 | 20 | — | 0100-giac-1.js |
| inchNote | 5149 | 11 | — | 0100-giac-1.js |
| cutMessage | 5161 | 6 | — | 0100-giac-1.js |
| commit | 5179 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5191 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5461 | 1 | — | 0100-giac-1.js |
| keptStale | 5462 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5464 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5468 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5475 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5519 | 19 | — | 0100-giac-1.js |
| releaseKept | 5540 | 31 | kept | 0100-giac-1.js |
| keptCut | 5577 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5625 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5649 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5659 | 16 | — | 0100-giac-1.js |
| definitionMade | 5675 | 24 | — | 0100-giac-1.js |
| setInput | 5699 | 11 | — | 0100-giac-1.js |
| hasAns | 5716 | 1 | — | 0110-giac-2.js |
| ansResolved | 5717 | 14 | — | 0110-giac-2.js |
| ansAgain | 5736 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5760 | 7 | — | 0110-giac-2.js |
| announce | 5792 | 7 | — | 0110-giac-2.js |
| formBoxes | 5825 | 1 | — | 0110-giac-2.js |
| cfRow | 5827 | 1 | — | 0110-giac-2.js |
| cfCol | 5828 | 1 | — | 0110-giac-2.js |
| cfOp | 5829 | 1 | — | 0110-giac-2.js |
| cfBig | 5830 | 1 | — | 0110-giac-2.js |
| cfT | 5831 | 1 | — | 0110-giac-2.js |
| cfLbl | 5832 | 1 | — | 0110-giac-2.js |
| textWidth | 5932 | 1 | — | 0110-giac-2.js |
| cfTeX | 5934 | 1 | — | 0110-giac-2.js |
| renderTeX | 5935 | 4 | — | 0110-giac-2.js |
| scanBox | 5943 | 11 | — | 0110-giac-2.js |
| boxText | 5955 | 5 | — | 0110-giac-2.js |
| isName | 5960 | 1 | — | 0110-giac-2.js |
| asUnknown | 5963 | 5 | — | 0110-giac-2.js |
| formUnknown | 5971 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5973 | 9 | — | 0110-giac-2.js |
| formVar | 5983 | 5 | — | 0110-giac-2.js |
| formValue | 5988 | 10 | — | 0110-giac-2.js |
| eqNames | 5999 | 4 | — | 0110-giac-2.js |
| countEq | 6003 | 1 | — | 0110-giac-2.js |
| formProblems | 6005 | 36 | — | 0110-giac-2.js |
| formMissing | 6042 | 9 | — | 0110-giac-2.js |
| openForm | 6052 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6175 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6237 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6261 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6311 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6315 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6350 | 7 | — | 0110-giac-2.js |
| showCellPos | 6357 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6362 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6390 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6400 | 1 | — | 0110-giac-2.js |
| buildEquations | 6401 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6435 | 2 | — | 0110-giac-2.js |
| removeEquation | 6437 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6448 | 6 | — | 0110-giac-2.js |
| eqSide | 6455 | 5 | — | 0110-giac-2.js |
| solveExpr | 6460 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6474 | 4 | — | 0110-giac-2.js |
| closeForm | 6478 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6490 | 4 | — | 0110-giac-2.js |
| focusBox | 6497 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6506 | 11 | — | 0110-giac-2.js |
| formEnter | 6520 | 17 | — | 0110-giac-2.js |
| formChanged | 6537 | 68 | — | 0110-giac-2.js |
| revealResult | 6609 | 14 | — | 0110-giac-2.js |
| formInsert | 6624 | 17 | — | 0110-giac-2.js |
| formCalculate | 6641 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6674 | 8 | — | 0110-giac-2.js |
| formRestore | 6682 | 8 | — | 0110-giac-2.js |
| formRemember | 6691 | 19 | — | 0110-giac-2.js |
| keepDraft | 6713 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6718 | 5 | — | 0110-giac-2.js |
| formStep | 6724 | 14 | — | 0110-giac-2.js |
| formClear | 6738 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6749 | 23 | — | 0110-giac-2.js |
| matrixCells | 6773 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6783 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6796 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6813 | 11 | — | 0110-giac-2.js |
| pasteValue | 6826 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6834 | 10 | — | 0110-giac-2.js |
| pastedValues | 6845 | 12 | — | 0110-giac-2.js |
| pasteText | 6859 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6865 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6932 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6941 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6970 | 27 | — | 0110-giac-2.js |
| parseBlock | 6997 | 17 | — | 0110-giac-2.js |
| formPaste | 7014 | 42 | — | 0110-giac-2.js |
| splitTop | 7058 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7069 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7112 | 9 | — | 0110-giac-2.js |
| hasX | 7127 | 1 | — | 0110-giac-2.js |
| r6 | 7128 | 1 | — | 0110-giac-2.js |
| eqVars | 7129 | 4 | — | 0110-giac-2.js |
| formGraphable | 7133 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7153 | 12 | — | 0110-giac-2.js |
| around | 7165 | 1 | — | 0110-giac-2.js |
| pairText | 7166 | 1 | — | 0110-giac-2.js |
| formGraph | 7167 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7251 | 11 | — | 0120-giac-3.js |
| plotSystem | 7263 | 15 | — | 0120-giac-3.js |
| matrixRows | 7289 | 15 | — | 0120-giac-3.js |
| graphRoute | 7304 | 32 | — | 0120-giac-3.js |
| graphOf | 7336 | 23 | — | 0120-giac-3.js |
| graphLabel | 7360 | 2 | — | 0120-giac-3.js |
| plottable | 7367 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7376 | 1 | — | 0120-giac-3.js |
| beforeClose | 7378 | 4 | — | 0120-giac-3.js |
| selectBox | 7384 | 17 | — | 0120-giac-3.js |
| firstPart | 7403 | 1 | — | 0120-giac-3.js |
| referenceParts | 7417 | 1 | — | 0120-giac-3.js |
| referenceText | 7418 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7419 | 1 | — | 0120-giac-3.js |
| lineRefs | 7421 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7422 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7449 | 20 | — | 0120-giac-3.js |
| putAns | 7472 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7483 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7485 | 1 | — | 0120-giac-3.js |
| rowValue | 7516 | 8 | — | 0120-giac-3.js |
| insertText | 7527 | 1 | — | 0120-giac-3.js |
| wrapValue | 7528 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7531 | 7 | — | 0120-giac-3.js |
| roundHowText | 7539 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7545 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7551 | 1 | — | 0120-giac-3.js |
| sureZeros | 7556 | 5 | — | 0120-giac-3.js |
| farFrom | 7562 | 8 | — | 0120-giac-3.js |
| halfUlp | 7571 | 1 | — | 0120-giac-3.js |
| keptValue | 7579 | 7 | — | 0120-giac-3.js |
| applyUnc | 7588 | 1 | — | 0120-giac-3.js |
| settlePM | 7593 | 1 | — | 0120-giac-3.js |
| settleUnc | 7598 | 22 | — | 0120-giac-3.js |
| pmRight | 7637 | 1 | — | 0120-giac-3.js |
| lossKind | 7638 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7653 | 1 | — | 0120-giac-3.js |
| lossFound | 7656 | 18 | — | 0120-giac-3.js |
| settleLoss | 7676 | 34 | — | 0120-giac-3.js |
| lossPreview | 7712 | 6 | — | 0120-giac-3.js |
| decParts | 7720 | 1 | — | 0120-giac-3.js |
| sigDigits | 7722 | 1 | — | 0120-giac-3.js |
| roundSig | 7724 | 1 | — | 0120-giac-3.js |
| decAgree | 7726 | 1 | — | 0120-giac-3.js |
| curPrecision | 7728 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7732 | 1 | — | 0120-giac-3.js |
| ansBack | 7748 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7766 | 1 | — | 0120-giac-3.js |
| bigGet | 7772 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7775 | 1 | — | 0120-giac-3.js |
| bigTried | 7776 | 1 | — | 0120-giac-3.js |
| hpGet | 7777 | 1 | — | 0120-giac-3.js |
| selUnc | 7781 | 5 | — | 0120-giac-3.js |
| lineUsable | 7787 | 1 | — | 0120-giac-3.js |
| refApprox | 7789 | 6 | — | 0120-giac-3.js |
| refineRefs | 7799 | 36 | — | 0120-giac-3.js |
| askExact | 7841 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7849 | 10 | — | 0120-giac-3.js |
| knowSure | 7861 | 26 | — | 0120-giac-3.js |
| sureRefs | 7888 | 1 | — | 0120-giac-3.js |
| lineAgain | 7894 | 1 | — | 0120-giac-3.js |
| ungrouped | 7895 | 1 | — | 0120-giac-3.js |
| bigExact | 7896 | 28 | — | 0120-giac-3.js |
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
| historyMenu | 8400 | 93 | — | 0120-giac-3.js |
| functionOfX | 8496 | 8 | — | 0120-giac-3.js |
| outerParens | 8505 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8524 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8583 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8593 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8603 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8616 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8620 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8632 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8634 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8647 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8650 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8670 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8676 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8677 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8684 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8714 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8715 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8719 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8737 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8855 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8902 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9088 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9150 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9182 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9203 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10317 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10331 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10334 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10341 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10358 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10362 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10363 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10375 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10385 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10447 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10487 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10616 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10658 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10665 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10666 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10678 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10679 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10680 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10681 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10687 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10713 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10721 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10787 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10829 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10838 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10847 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10856 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10866 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10880 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10896 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10901 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10913 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10914 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10916 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10919 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10925 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10937 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10938 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10940 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10947 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10965 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10976 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10981 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10995 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11010 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11024 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11025 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11027 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11070 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11088 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11096 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11117 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11118 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11130 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11143 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11177 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11191 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11344 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11353 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11371 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11380 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11401 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11407 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11428 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11434 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11444 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11459 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11491 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11496 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11535 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11564 | 17 | — | 0150-a-line-of-the.js |
| panel | 11583 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11628 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11697 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11705 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11726 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11731 | 14 | — | 0160-examples.js |
| runStarter | 11745 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11755 | 1 | — | 0160-examples.js |
| useExample | 11897 | 5 | — | 0160-examples.js |
| openExamples | 11902 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11936 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11971 | 7 | — | 0170-catalogs.js |
| catName | 12015 | 1 | — | 0170-catalogs.js |
| openCatalog | 12134 | 73 | — | 0170-catalogs.js |
| catalogRow | 12207 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12241 | 11 | — | 0170-catalogs.js |
| useItem | 12252 | 5 | — | 0170-catalogs.js |
| unitText | 12294 | 5 | — | 0170-catalogs.js |
| loadSugData | 12299 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12306 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12334 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12350 | 15 | — | 0170-catalogs.js |
| unitsIn | 12367 | 14 | — | 0170-catalogs.js |
| unitNote | 12381 | 1 | — | 0170-catalogs.js |
| conversionChips | 12416 | 13 | — | 0170-catalogs.js |
| nameChips | 12431 | 40 | — | 0170-catalogs.js |
| unitCategory | 12472 | 4 | — | 0170-catalogs.js |
| showSuggest | 12476 | 11 | — | 0170-catalogs.js |
| applySuggest | 12488 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12509 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12551 | 62 | — | 0170-catalogs.js |
| argContext | 12618 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12636 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12672 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12700 | 1 | — | 0180-plot.js |
| topParts | 12702 | 12 | — | 0180-plot.js |
| topEquals | 12715 | 9 | — | 0180-plot.js |
| lineItems | 12727 | 28 | — | 0180-plot.js |
| equal2dKey | 12759 | 1 | — | 0180-plot.js |
| equal2dFor | 12760 | 9 | — | 0180-plot.js |
| plotItems | 12769 | 7 | — | 0180-plot.js |
| itemDefines | 12779 | 1 | — | 0180-plot.js |
| boxKind | 12794 | 1 | — | 0180-plot.js |
| tRange | 12796 | 1 | — | 0180-plot.js |
| sampleCurve | 12798 | 27 | — | 0180-plot.js |
| marchCells | 12827 | 48 | — | 0180-plot.js |
| gridAxis | 12875 | 1 | — | 0180-plot.js |
| computeImplicit | 12877 | 50 | — | 0180-plot.js |
| implicitWindow | 12928 | 8 | — | 0180-plot.js |
| shownExpr | 12939 | 1 | — | 0180-plot.js |
| setItems | 12940 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12980 | 1 | — | 0190-sliders.js |
| sliderLetters | 12982 | 10 | — | 0190-sliders.js |
| withSliders | 12993 | 7 | — | 0190-sliders.js |
| sliderOf | 13003 | 9 | — | 0190-sliders.js |
| sliderSet | 13012 | 5 | — | 0190-sliders.js |
| sliderValues | 13017 | 5 | — | 0190-sliders.js |
| sliderShown | 13022 | 1 | — | 0190-sliders.js |
| sliderBox | 13025 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13153 | 22 | — | 0190-sliders.js |
| sliderGif | 13177 | 39 | — | 0190-sliders.js |
| frameWithBand | 13217 | 12 | — | 0190-sliders.js |
| closedCurve | 13231 | 6 | — | 0190-sliders.js |
| selfCrossings | 13243 | 35 | — | 0190-sliders.js |
| crossesItself | 13278 | 38 | — | 0190-sliders.js |
| overlapShare | 13319 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13355 | 1 | — | 0190-sliders.js |
| curveValue | 13356 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13372 | 23 | — | 0190-sliders.js |
| computeCurves | 13395 | 12 | — | 0190-sliders.js |
| curvesBox | 13408 | 8 | — | 0190-sliders.js |
| drawCurves | 13416 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13436 | 10 | — | 0190-sliders.js |
| openPlot | 13446 | 207 | — | 0190-sliders.js |
| openPlotWith | 13661 | 30 | — | 0190-sliders.js |
| askEngine | 13696 | 4 | — | 0190-sliders.js |
| askNumber | 13705 | 4 | — | 0190-sliders.js |
| askText | 13711 | 1 | — | 0190-sliders.js |
| withoutC | 13715 | 8 | — | 0190-sliders.js |
| applyPending | 13724 | 45 | — | 0190-sliders.js |
| compute | 13769 | 98 | — | 0190-sliders.js |
| autoView | 13867 | 50 | — | 0190-sliders.js |
| ctlRoom | 13918 | 4 | — | 0190-sliders.js |
| withoutRoom | 13923 | 5 | — | 0190-sliders.js |
| gifRoom | 13929 | 5 | — | 0190-sliders.js |
| niceStep | 13934 | 6 | — | 0190-sliders.js |
| engineNum | 13941 | 3 | — | 0190-sliders.js |
| fmt | 13945 | 7 | — | 0190-sliders.js |
| gridValues | 13954 | 8 | — | 0190-sliders.js |
| viewOk | 13963 | 4 | — | 0190-sliders.js |
| draw | 13967 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14078 | 27 | — | 0190-sliders.js |
| shortValue | 14107 | 10 | — | 0190-sliders.js |
| zoom | 14117 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14148 | 134 | — | 0190-sliders.js |
| showPoint | 14282 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14308 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14356 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14357 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14362 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14378 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14382 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14383 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14398 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14427 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14437 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14458 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14515 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14517 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14521 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14532 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14543 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14553 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14579 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14595 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14616 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14630 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14649 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14667 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14669 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14682 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14711 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14716 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14737 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14739 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14759 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14782 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14788 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14795 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14814 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14845 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14857 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14870 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14872 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14877 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14883 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14884 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14886 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14887 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14894 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14905 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14933 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15001 | 62 | — | 0230-area.js |
| syncAreaBox | 15064 | 8 | — | 0230-area.js |
| setAreaOpen | 15074 | 11 | — | 0230-area.js |
| revToggled | 15087 | 11 | — | 0230-area.js |
| revFailed | 15106 | 6 | — | 0230-area.js |
| revLit | 15112 | 1 | — | 0230-area.js |
| revTo3d | 15113 | 25 | — | 0230-area.js |
| revHint | 15140 | 13 | — | 0230-area.js |
| revReady | 15155 | 7 | — | 0230-area.js |
| buildShapes | 15166 | 27 | — | 0230-area.js |
| buildShapes2d | 15193 | 1 | — | 0230-area.js |
| drawShape2d | 15196 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15208 | 23 | — | 0230-area.js |
| areaG | 15231 | 1 | — | 0230-area.js |
| areaTyped | 15235 | 1 | — | 0230-area.js |
| areaPairChanged | 15236 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15308 | 16 | — | 0230-area.js |
| findCrossings | 15328 | 35 | — | 0230-area.js |
| crossingsOver | 15366 | 12 | — | 0230-area.js |
| niceNumber | 15380 | 14 | — | 0230-area.js |
| short | 15394 | 1 | — | 0230-area.js |
| numberPart | 15396 | 4 | — | 0230-area.js |
| splitRoots | 15401 | 8 | — | 0230-area.js |
| computeArea | 15412 | 11 | — | 0230-area.js |
| areaNotDrawn | 15424 | 10 | — | 0230-area.js |
| areaKey | 15435 | 4 | — | 0230-area.js |
| showAreaMode | 15439 | 7 | — | 0230-area.js |
| setAreaMode | 15446 | 11 | — | 0230-area.js |
| revealArea | 15458 | 9 | — | 0230-area.js |
| computeAreaOnly | 15468 | 75 | — | 0230-area.js |
| seriesY | 15545 | 11 | — | 0230-area.js |
| drawArea | 15556 | 88 | — | 0230-area.js |
| fmtK | 15645 | 5 | — | 0230-area.js |
| revState | 15651 | 4 | — | 0230-area.js |
| revUndoable | 15655 | 12 | — | 0230-area.js |
| revRestore | 15667 | 7 | — | 0230-area.js |
| revOpen | 15675 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15694 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15695 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15697 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15702 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15714 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15717 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15732 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15766 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15773 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15781 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15802 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15812 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15816 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15871 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15873 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16011 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16038 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16120 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16264 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16296 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16309 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16325 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16326 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16328 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16340 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16353 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16360 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16364 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16375 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16581 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16598 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16763 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16781 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16784 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16808 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16828 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16835 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16860 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16873 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16939 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17052 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17087 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17100 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17130 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17152 | 1 | — | 0260-volume.js |
| shapeTo3d | 17154 | 7 | — | 0260-volume.js |
| buildVolume3d | 17161 | 143 | — | 0260-volume.js |
| volumeAuto | 17306 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17318 | 6 | — | 0260-volume.js |
| drawSphere | 17326 | 26 | — | 0260-volume.js |
| clearVolume | 17353 | 8 | — | 0260-volume.js |
| setVolumeShade | 17363 | 15 | — | 0260-volume.js |
| solidNow | 17386 | 7 | — | 0260-volume.js |
| showSolidValues | 17393 | 17 | — | 0260-volume.js |
| solidRefresh | 17411 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17416 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17423 | 30 | — | 0260-volume.js |
| volumeSetup | 17454 | 10 | — | 0260-volume.js |
| realRegion | 17474 | 10 | — | 0260-volume.js |
| findRealRegion | 17484 | 58 | — | 0260-volume.js |
| signChanges | 17543 | 9 | — | 0260-volume.js |
| polar | 17552 | 1 | — | 0260-volume.js |
| regionExpr | 17555 | 6 | — | 0260-volume.js |
| regionNumeric | 17563 | 10 | — | 0260-volume.js |
| regionDigits | 17574 | 1 | — | 0260-volume.js |
| regionExact | 17580 | 1 | — | 0260-volume.js |
| regionIntegral | 17583 | 9 | — | 0260-volume.js |
| aboutValue | 17593 | 1 | — | 0260-volume.js |
| computeVolume | 17596 | 32 | — | 0260-volume.js |
| encOffer | 17631 | 9 | — | 0260-volume.js |
| computeSurface | 17642 | 64 | — | 0260-volume.js |
| encD | 17729 | 1 | — | 0260-volume.js |
| encGrid | 17731 | 5 | — | 0260-volume.js |
| encParts | 17737 | 22 | — | 0260-volume.js |
| encEdge | 17761 | 14 | — | 0260-volume.js |
| nearSimples | 17776 | 12 | — | 0260-volume.js |
| nearSimple | 17788 | 1 | — | 0260-volume.js |
| shiftSq | 17790 | 1 | — | 0260-volume.js |
| encValues | 17792 | 1 | — | 0260-volume.js |
| encRound | 17794 | 39 | — | 0260-volume.js |
| encRect | 17835 | 33 | — | 0260-volume.js |
| encSum | 17870 | 28 | — | 0260-volume.js |
| encNumeric | 17900 | 6 | — | 0260-volume.js |
| encText | 17907 | 12 | — | 0260-volume.js |
| encExpr | 17921 | 13 | — | 0260-volume.js |
| encIntegral | 17936 | 20 | — | 0260-volume.js |
| encRegion | 17959 | 34 | — | 0260-volume.js |
| computeEnclosed | 17994 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18084 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18085 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18098 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18110 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18131 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18133 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18233 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18306 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18323 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18323 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18325 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18332 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18347 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18355 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18361 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18395 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18405 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18417 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18501 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18507 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18516 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18588 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18590 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18599 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18624 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18655 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18721 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18741 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18754 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18765 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18766 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18772 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18822 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18823 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18829 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18853 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18862 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18893 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18900 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18903 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18910 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18928 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18932 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18956 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18963 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18968 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18969 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19153 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19166 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19216 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19224 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19240 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19274 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19292 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19293 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19300 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19306 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19318 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19323 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19338 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19357 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19378 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19428 | 10 | — | 0290-3d-plot-1.js |
| labText | 19439 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19442 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19443 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19454 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19469 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19474 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19493 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19508 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19537 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19539 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19541 | 1 | — | 0290-3d-plot-1.js |
| digits | 19543 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19553 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19557 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19564 | 29 | — | 0290-3d-plot-1.js |
| digText | 19594 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19603 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19605 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19607 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19611 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19623 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19703 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19712 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19728 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19735 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19908 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19935 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19964 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19985 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19997 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20010 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20023 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20081 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20084 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20113 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20191 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20222 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20263 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20308 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20315 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20321 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20330 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20335 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20341 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20342 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20343 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20347 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20348 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20349 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20357 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20409 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20433 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20490 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20520 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20551 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20575 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20582 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20637 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20644 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20855 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20874 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20917 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20920 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20921 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20923 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20927 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20933 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21048 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21097 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21117 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21252 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21265 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21322 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21443 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21608 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21651 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21851 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21872 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21874 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21885 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21904 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21935 | 1 | — | 0310-3d-plot-3.js |
| pp | 21937 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21940 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21947 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21957 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21964 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22002 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22042 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22050 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22057 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22087 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22089 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22096 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22113 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22127 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22202 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22317 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22387 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22416 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22469 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22494 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22553 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22565 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22817 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22821 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23604 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23617 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23638 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23669 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23890 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23892 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23901 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23902 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23904 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23908 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23914 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23925 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23926 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23972 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23986 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24006 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24029 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24053 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24074 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24089 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24109 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24135 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24145 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24169 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24182 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24208 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24745 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24751 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24753 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24772 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24830 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24834 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24840 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24848 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24860 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25064 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25067 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25070 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25071 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25072 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25098 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25105 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25117 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25126 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25146 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25169 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25175 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25179 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25198 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25236 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25280 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25314 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25316 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25317 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25323 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25325 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25337 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25350 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25362 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25373 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25392 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25405 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25427 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25434 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25446 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25451 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25496 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25524 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25539 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25576 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25644 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25864 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25889 | 14 | — | 0380-user-definitions.js |
| noteNames | 25904 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25920 | 27 | — | 0380-user-definitions.js |
| renameDef | 25951 | 9 | — | 0380-user-definitions.js |
| defsNow | 25961 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25967 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25983 | 1 | — | 0380-user-definitions.js |
| openDefs | 25984 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26128 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26136 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26155 | 9 | — | 0390-exchange-rates.js |
| openRates | 26164 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26198 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26208 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26209 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26218 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26229 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26239 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26283 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26304 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26316 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26329 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26342 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26343 | 28 | — | 0400-history-search-selection.js |
| selKey | 26376 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26377 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26401 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26426 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26434 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26463 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26471 | 12 | — | 0400-history-search-selection.js |
| selMore | 26483 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26556 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26561 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26573 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26574 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26590 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26599 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26624 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26649 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26663 | 7 | — | 0410-memory-keys.js |
| showMemory | 26670 | 9 | — | 0410-memory-keys.js |
| memOp | 26685 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26702 | 3 | — | 0410-memory-keys.js |
| memAdd | 26705 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26756 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26773 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26783 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26789 | 5 | — | 0420-what-is-new.js |
| closeNews | 26796 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26797 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26842 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26865 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26866 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26869 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26880 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26882 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26911 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26921 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26926 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26935 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26985 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26987 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27003 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27012 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27021 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27039 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27061 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27079 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27088 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27105 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27108 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27114 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27123 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27133 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27144 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27168 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27189 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27190 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27204 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27210 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27216 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27231 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27335 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27342 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27370 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27376 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27385 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27392 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27400 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27402 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27408 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27413 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27418 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27419 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27420 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27429 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27434 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27445 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27452 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27476 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27479 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27496 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27527 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27534 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27537 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27540 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27544 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27555 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27574 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27793 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27811 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27813 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27821 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27824 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27833 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27840 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27847 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27875 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27876 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27880 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27892 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27906 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27968 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28001 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28089 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28102 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28135 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28199 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28201 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28239 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28270 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28292 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28351 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28361 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28371 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28469 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28543 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28592 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28666 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28706 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28712 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28770 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28777 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28779 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28800 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28803 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28807 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28853 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28872 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28878 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28884 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28930 | 1 | — | 0450-conversion.js |
| fuelFrom | 28931 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28934 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28953 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28955 | 5 | — | 0460-statistics-1.js |
| statNum | 28961 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28976 | 5 | — | 0460-statistics-1.js |
| statVal | 28985 | 4 | — | 0460-statistics-1.js |
| statPlain | 28997 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29008 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29020 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29032 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29045 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29052 | 4 | — | 0460-statistics-1.js |
| statMedian | 29062 | 1 | — | 0460-statistics-1.js |
| statSum | 29066 | 5 | — | 0460-statistics-1.js |
| statOne | 29072 | 17 | — | 0460-statistics-1.js |
| allSame | 29092 | 1 | — | 0460-statistics-1.js |
| statLine | 29095 | 17 | — | 0460-statistics-1.js |
| statR2 | 29114 | 10 | — | 0460-statistics-1.js |
| statModels | 29125 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29244 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29254 | 14 | — | 0460-statistics-1.js |
| slipKey | 29296 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29298 | 155 | — | 0460-statistics-1.js |
| importDecode | 29468 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29485 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29506 | 7 | — | 0460-statistics-1.js |
| importParse | 29514 | 33 | — | 0460-statistics-1.js |
| importFailText | 29547 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29558 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29573 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29648 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29672 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29678 | 2 | — | 0460-statistics-1.js |
| noteWord | 29682 | 1 | — | 0460-statistics-1.js |
| noteUses | 29684 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29698 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30369 | 9 | — | 0460-statistics-1.js |
| DISTS | 30379 | 7 | — | 0460-statistics-1.js |
| distCheck | 30388 | 7 | — | 0460-statistics-1.js |
| distPdf | 30396 | 14 | — | 0460-statistics-1.js |
| distMoments | 30431 | 7 | — | 0470-statistics-2.js |
| distRange | 30438 | 8 | — | 0470-statistics-2.js |
| distExpr | 30452 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30469 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30512 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30540 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30556 | 8 | — | 0470-statistics-2.js |
| tickNum | 30564 | 1 | — | 0470-statistics-2.js |
| binStep | 30568 | 10 | — | 0470-statistics-2.js |
| statPoly | 30579 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30600 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30602 | 1 | — | 0470-statistics-2.js |
| statsNow | 30608 | 1 | — | 0470-statistics-2.js |
| statsWith | 30615 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30627 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30650 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30664 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31402 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31789 | 1 | — | 0480-tools-1.js |
| toolMatches | 31790 | 6 | — | 0480-tools-1.js |
| toolTexts | 31801 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31814 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31823 | 4 | — | 0480-tools-1.js |
| toolMoment | 31832 | 1 | — | 0480-tools-1.js |
| toolCopy | 31833 | 1 | — | 0480-tools-1.js |
| toolKeep | 31834 | 1 | — | 0480-tools-1.js |
| toolMemo | 31836 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31837 | 1 | — | 0480-tools-1.js |
| itApi | 31838 | 8 | — | 0480-tools-1.js |
| loadCAD | 31847 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31853 | 4 | — | 0480-tools-1.js |
| cadApi | 31857 | 12 | — | 0480-tools-1.js |
| openCAD | 31869 | 4 | — | 0480-tools-1.js |
| pickCad | 31875 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31900 | 8 | — | 0480-tools-1.js |
| cadArrived | 31908 | 26 | — | 0480-tools-1.js |
| loadAR | 31935 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31938 | 4 | — | 0480-tools-1.js |
| arApi | 31944 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31951 | 3 | — | 0480-tools-1.js |
| loadTech | 31957 | 4 | — | 0480-tools-1.js |
| jsonOf | 31961 | 1 | — | 0480-tools-1.js |
| techApi | 31962 | 23 | — | 0480-tools-1.js |
| openTech | 31985 | 3 | — | 0480-tools-1.js |
| addToolLine | 31990 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32004 | 1 | — | 0480-tools-1.js |
| itKindOf | 32009 | 15 | — | 0480-tools-1.js |
| itWork | 32024 | 4 | — | 0480-tools-1.js |
| itPreview | 32029 | 8 | — | 0480-tools-1.js |
| itCommit | 32038 | 8 | — | 0480-tools-1.js |
| updateItBand | 32049 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32065 | 3 | — | 0480-tools-1.js |
| useTool | 32068 | 11 | — | 0480-tools-1.js |
| toolRow | 32079 | 5 | — | 0480-tools-1.js |
| openTools | 32084 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32150 | 2 | — | 0480-tools-1.js |
| PV | 32153 | 23 | — | 0480-tools-1.js |
| PHYS | 32178 | 144 | — | 0480-tools-1.js |
| sigDigits | 32323 | 8 | — | 0480-tools-1.js |
| sigRound | 32333 | 13 | — | 0480-tools-1.js |
| unitShow | 32347 | 1 | — | 0480-tools-1.js |
| supNum | 32348 | 1 | — | 0480-tools-1.js |
| unitDim | 32351 | 8 | — | 0480-tools-1.js |
| physValue | 32361 | 15 | — | 0480-tools-1.js |
| physParse | 32377 | 6 | — | 0480-tools-1.js |
| physSolve | 32384 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32425 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32626 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32627 | 1 | — | 0480-tools-1.js |
| prRng | 32630 | 5 | — | 0480-tools-1.js |
| prGcd | 32635 | 1 | — | 0480-tools-1.js |
| prQ | 32636 | 1 | — | 0480-tools-1.js |
| prQtext | 32637 | 1 | — | 0480-tools-1.js |
| prPoly | 32640 | 9 | — | 0480-tools-1.js |
| prMake | 32650 | 75 | — | 0480-tools-1.js |
| prSteps | 32726 | 1 | — | 0480-tools-1.js |
| prAsk | 32727 | 6 | — | 0480-tools-1.js |
| prAnswer | 32734 | 8 | — | 0480-tools-1.js |
| prParts | 32743 | 7 | — | 0480-tools-1.js |
| prJudge | 32751 | 23 | — | 0480-tools-1.js |
| prHint | 32775 | 11 | — | 0480-tools-1.js |
| prRedo | 32786 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32787 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32788 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32792 | 2 | — | 0480-tools-1.js |
| prIsIT | 32794 | 1 | — | 0480-tools-1.js |
| prSub | 32795 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32796 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32797 | 76 | — | 0480-tools-1.js |
| prAskIT | 32873 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32899 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32911 | 18 | — | 0480-tools-1.js |
| prHintIT | 32930 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32958 | 32 | — | 0480-tools-1.js |
| itGoName | 33106 | 6 | — | 0490-tools-2.js |
| itGo | 33112 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33117 | 23 | — | 0490-tools-2.js |
| openITIndex | 33140 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33154 | 13 | — | 0490-tools-2.js |
| prPrint | 33167 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33177 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33287 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33371 | 1 | — | 0490-tools-2.js |
| cardOf | 33380 | 1 | — | 0490-tools-2.js |
| levelName | 33381 | 1 | — | 0490-tools-2.js |
| openLearn | 33382 | 30 | — | 0490-tools-2.js |
| cardGraph | 33413 | 34 | — | 0490-tools-2.js |
| cardExample | 33451 | 18 | — | 0490-tools-2.js |
| cardSection | 33469 | 1 | — | 0490-tools-2.js |
| symLearned | 33486 | 1 | — | 0490-tools-2.js |
| symDictInto | 33487 | 26 | — | 0490-tools-2.js |
| symExample | 33517 | 7 | — | 0490-tools-2.js |
| symSlider | 33525 | 25 | — | 0490-tools-2.js |
| openSymCard | 33551 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33578 | 33 | — | 0490-tools-2.js |
| openCard | 33612 | 34 | — | 0490-tools-2.js |
| autoArgs | 33647 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33657 | 27 | — | 0490-tools-2.js |
| keyWhere | 33688 | 8 | — | 0490-tools-2.js |
| howShown | 33696 | 1 | — | 0490-tools-2.js |
| howGo | 33697 | 1 | — | 0490-tools-2.js |
| howRow | 33698 | 9 | — | 0490-tools-2.js |
| cardForLine | 33708 | 24 | — | 0490-tools-2.js |
| cardKeys | 33733 | 1 | — | 0490-tools-2.js |
| cardHow | 33738 | 7 | — | 0490-tools-2.js |
| lsE | 33746 | 1 | — | 0490-tools-2.js |
| lsS | 33747 | 1 | — | 0490-tools-2.js |
| ownText | 33749 | 1 | — | 0490-tools-2.js |
| lessonFill | 33760 | 10 | — | 0490-tools-2.js |
| prHow | 33772 | 1 | — | 0490-tools-2.js |
| unitSheet | 33775 | 10 | — | 0490-tools-2.js |
| newestLine | 33788 | 1 | — | 0490-tools-2.js |
| openToolId | 33789 | 1 | — | 0490-tools-2.js |
| open3dTry | 33790 | 7 | — | 0490-tools-2.js |
| needLine | 33797 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33798 | 36 | — | 0490-tools-2.js |
| openAppCard | 33834 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33853 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33858 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33866 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33878 | 8 | — | 0500-lists.js |
| openLists | 33886 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33896 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33963 | 2 | — | 0510-result-actions.js |
| copyActs | 33965 | 1 | — | 0510-result-actions.js |
| valueSheet | 33966 | 6 | — | 0510-result-actions.js |
| resultSheet | 33980 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33993 | 7 | — | 0510-result-actions.js |
| keepResult | 34007 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34180 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34385 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34422 | 11 | — | 0520-settings.js |
| fitBar | 34439 | 8 | — | 0520-settings.js |
| fitEntry | 34457 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34473 | 10 | — | 0520-settings.js |
| precisionSheet | 34484 | 14 | — | 0520-settings.js |
| cycle | 34498 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34524 | 5 | — | 0530-about.js |
| shareApp | 34530 | 6 | — | 0530-about.js |
| sendFeedback | 34538 | 9 | — | 0530-about.js |
| openAbout | 34547 | 51 | — | 0530-about.js |
| loadLicenses | 34599 | 10 | — | 0530-about.js |
| openLicenses | 34609 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34639 | 1 | — | 0540-pro.js |
| proPrompt | 34645 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34682 | 5 | — | 0540-pro.js |
| openTerms | 34690 | 1 | — | 0540-pro.js |
| cautionLine | 34696 | 4 | — | 0540-pro.js |
| joinSentences | 34701 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34706 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34718 | 1 | — | 0540-pro.js |
| PRO_LINE | 34720 | 24 | — | 0540-pro.js |
| PRO_INFO | 34745 | 32 | — | 0540-pro.js |
| proFeatures | 34781 | 7 | — | 0540-pro.js |
| proIco | 34811 | 6 | — | 0540-pro.js |
| freeFeatures | 34818 | 6 | — | 0540-pro.js |
| openPro | 34824 | 7 | — | 0540-pro.js |
| proStrip | 34835 | 18 | — | 0540-pro.js |
| fillPro | 34853 | 78 | — | 0540-pro.js |
| buyPro | 34931 | 4 | — | 0540-pro.js |
| restorePro | 34935 | 5 | — | 0540-pro.js |
| proChanged | 34941 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34957 | 30 | — | 0550-export.js |
| plainNumber | 34992 | 4 | — | 0550-export.js |
| clearHistImport | 35004 | 4 | histImport | 0550-export.js |
| importHistory | 35008 | 6 | histImport | 0550-export.js |
| csvContext | 35029 | 6 | — | 0550-export.js |
| readContext | 35035 | 13 | — | 0550-export.js |
| mapSnapshot | 35048 | 1 | — | 0550-export.js |
| fitFormOk | 35053 | 1 | — | 0550-export.js |
| histArith | 35059 | 28 | — | 0550-export.js |
| histValueOk | 35087 | 1 | — | 0550-export.js |
| histDec | 35095 | 1 | — | 0550-export.js |
| histKindCell | 35103 | 1 | — | 0550-export.js |
| histValueCell | 35110 | 1 | — | 0550-export.js |
| histSolFits | 35113 | 9 | — | 0550-export.js |
| histValueFits | 35125 | 21 | — | 0550-export.js |
| histToolFromFile | 35150 | 15 | — | 0550-export.js |
| histKeyExpr | 35166 | 1 | — | 0550-export.js |
| histFromComma | 35168 | 7 | — | 0550-export.js |
| histFromFile | 35179 | 6 | — | 0550-export.js |
| histExprFromFile | 35188 | 4 | — | 0550-export.js |
| histMinute | 35194 | 1 | — | 0550-export.js |
| histFileSame | 35207 | 23 | — | 0550-export.js |
| histAnswerKey | 35233 | 6 | — | 0550-export.js |
| histSameLine | 35242 | 2 | — | 0550-export.js |
| renumberRead | 35248 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35263 | 6 | — | 0550-export.js |
| parseHistoryFile | 35270 | 91 | — | 0550-export.js |
| histCsvKey | 35386 | 1 | — | 0550-export.js |
| readHistoryFile | 35395 | 85 | histPinned | 0550-export.js |
| historyFileText | 35484 | 1 | — | 0550-export.js |
| exportHistory | 35487 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35518 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35523 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35531 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35541 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35547 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35556 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35574 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35604 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35627 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35634 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35669 | 7 | — | 0570-back-pause.js |
| resetKeys | 35680 | 5 | — | 0570-back-pause.js |
| resetSheet | 35685 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35710 | 12 | — | 0570-back-pause.js |
| undoReady | 35724 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35728 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35730 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35733 | 7 | — | 0570-back-pause.js |
| resetAll | 35740 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35770 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35779 | 23 | — | 0570-back-pause.js |
| defsOf | 35802 | 1 | — | 0570-back-pause.js |
| namesGone | 35804 | 10 | — | 0570-back-pause.js |
| putBackLater | 35817 | 7 | — | 0570-back-pause.js |
| lostSheet | 35826 | 10 | — | 0570-back-pause.js |
| resetUndo | 35836 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35897 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35906 | 4 | — | 0570-back-pause.js |
| plainObj | 35910 | 1 | — | 0570-back-pause.js |
| keptInner | 35912 | 1 | — | 0570-back-pause.js |
| nameOk | 35914 | 1 | — | 0570-back-pause.js |
| textOk | 35915 | 1 | — | 0570-back-pause.js |
| defVarOk | 35916 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35917 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35920 | 2 | — | 0570-back-pause.js |
| backupValue | 35923 | 57 | — | 0570-back-pause.js |
| backupCheck | 35983 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36032 | 4 | — | 0570-back-pause.js |
| utf8Size | 36057 | 10 | — | 0570-back-pause.js |
| megabytes | 36067 | 1 | — | 0570-back-pause.js |
| groupedInt | 36068 | 1 | — | 0570-back-pause.js |
| backupOver | 36070 | 35 | — | 0570-back-pause.js |
| backupData | 36106 | 24 | — | 0570-back-pause.js |
| backupExport | 36130 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36167 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36181 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36199 | 13 | — | 0570-back-pause.js |
| backupArrived | 36213 | 7 | — | 0570-back-pause.js |
| backupSheet | 36221 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36251 | 1 | — | 0570-back-pause.js |
| defineEach | 36253 | 12 | — | 0570-back-pause.js |
| backupApply | 36265 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36316 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36317 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36350 | 3 | — | 0580-boot.js |
| activeSkin | 36353 | 1 | — | 0580-boot.js |
| skinFace | 36355 | 6 | — | 0580-boot.js |
| openSettingAt | 36362 | 8 | — | 0580-boot.js |
| openThemes | 36371 | 5 | — | 0580-boot.js |
| closeSkinTip | 36381 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36382 | 21 | skinTip | 0580-boot.js |
| tellBars | 36406 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36416 | 7 | — | 0580-boot.js |
| addKeyHint | 36424 | 4 | — | 0580-boot.js |
| syncKeyHints | 36428 | 6 | — | 0580-boot.js |
| fitKeyHints | 36436 | 13 | — | 0580-boot.js |
| applyTheme | 36450 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36481 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36505 | 20 | — | 0580-boot.js |
| chooseLanguage | 36528 | 5 | — | 0580-boot.js |
| langAutoLabel | 36534 | 5 | — | 0580-boot.js |
| langAutoNote | 36539 | 1 | — | 0580-boot.js |
| setLanguage | 36540 | 25 | — | 0580-boot.js |
| boot | 36589 | 28 | — | 0580-boot.js |
| startupMark | 36622 | 8 | — | 0580-boot.js |
| startEngine | 36630 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
