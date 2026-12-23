# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,613、ページの関数の一番上の関数 1,619、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22759 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30616 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29650 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24146 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5026 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22503 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25582 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27526 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13384 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34132 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16313 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24798 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21589 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32377 | 193 | tools | 0480-tools-1.js |
| openWhole | 8760 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18907 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31354 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20582 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19673 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16536 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21381 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11120 | 157 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29250 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32130 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17099 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25922 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16058 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4505 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15811 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14086 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11286 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1728 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2720 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27760 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1595 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10490 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1735 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2225 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2461 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26092 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7889 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2685 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26220 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29523 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1732 | 47 | 2 | keepLine, releaseKept |
| histSel | 1710 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1737 | 7 | 2 | liveCell, liveCellOff |
| page | 2019 | 7 | 2 | setPage, settingsChanged |
| sugData | 12206 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1712 | 5 | 2 | memAdd, memOp |
| backupTip | 36241 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1710 | 4 | 2 | closeNews, showNews |
| fromBand | 1738 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4995 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4995 | 3 | 2 | commit, commitWork |
| skinTip | 36306 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1710 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1737 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1808 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1736 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4995 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11663 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12206 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34953 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 35 | 1 | applyNumFmt |
| engineReady | 3282 | 11 | 1 | startEngine |
| ansNos | 1612 | 9 | 1 | setAnsNos |
| PRO | 1161 | 6 | 1 | proChanged |
| keysFolded | 2269 | 6 | 1 | foldKeys |
| dualKeys | 2225 | 5 | 1 | applyDualKeys |
| histTouching | 1751 | 4 | 1 | histTouchEnd |
| rpnKeys | 2178 | 4 | 1 | buildKeypad |
| digitsSeen | 26964 | 4 | 1 | digitsMark |
| histReveal | 1741 | 3 | 1 | revealHistLine |
| pinch | 1868 | 3 | 1 | bindPinch |
| engineName | 34466 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1736 | 2 | 1 | showPreview |
| progEl | 2397 | 2 | 1 | progBand |
| previewTimer | 3282 | 2 | 1 | exprChanged |
| busyTimer | 4995 | 2 | 1 | commitWork |
| flashTimer | 5311 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 776 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 754 | 1 | — | 0040-settings.js |
| clampText | 755 | 1 | — | 0040-settings.js |
| textFactor | 756 | 1 | — | 0040-settings.js |
| textScale | 757 | 1 | — | 0040-settings.js |
| histScale | 758 | 1 | — | 0040-settings.js |
| wrapMode | 766 | 1 | — | 0040-settings.js |
| wrapChars | 767 | 1 | — | 0040-settings.js |
| applyWrap | 768 | 5 | — | 0040-settings.js |
| applyTextSize | 777 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 793 | 5 | refitT | 0040-settings.js |
| setTextFactor | 800 | 8 | — | 0040-settings.js |
| saveSettings | 858 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 878 | 4 | — | 0050-number-format.js |
| localeFormat | 885 | 11 | — | 0050-number-format.js |
| groupLike | 903 | 14 | — | 0050-number-format.js |
| applyNumFmt | 918 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 950 | 14 | — | 0050-number-format.js |
| isDigit | 964 | 1 | — | 0050-number-format.js |
| ungroupDots | 970 | 5 | — | 0050-number-format.js |
| unApart | 978 | 1 | — | 0050-number-format.js |
| toInternal | 979 | 12 | — | 0050-number-format.js |
| basedPoint | 992 | 1 | — | 0050-number-format.js |
| toDisplay | 994 | 7 | — | 0050-number-format.js |
| displayed | 1001 | 8 | — | 0050-number-format.js |
| mathSource | 1026 | 13 | — | 0050-number-format.js |
| commaMath | 1040 | 17 | — | 0050-number-format.js |
| decSign | 1058 | 1 | — | 0050-number-format.js |
| digitSpaces | 1070 | 23 | — | 0050-number-format.js |
| groupedRun | 1096 | 11 | — | 0050-number-format.js |
| barsProblem | 1110 | 5 | — | 0050-number-format.js |
| formatProblem | 1116 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1162 | 8 | — | 0060-pro.js |
| proOffered | 1170 | 1 | — | 0060-pro.js |
| hasPro | 1171 | 1 | — | 0060-pro.js |
| proGate | 1242 | 6 | — | 0060-pro.js |
| maxPrecision | 1248 | 1 | — | 0060-pro.js |
| try3dLeft | 1258 | 4 | — | 0060-pro.js |
| can3d | 1262 | 1 | — | 0060-pro.js |
| may3d | 1264 | 1 | — | 0060-pro.js |
| open3dOk | 1266 | 6 | — | 0060-pro.js |
| startTry3d | 1272 | 6 | — | 0060-pro.js |
| endTry3d | 1279 | 7 | — | 0060-pro.js |
| showTry3d | 1286 | 1 | — | 0060-pro.js |
| trycadLeft | 1291 | 1 | — | 0060-pro.js |
| trycadMark | 1295 | 1 | — | 0060-pro.js |
| trycadWasOn | 1296 | 1 | — | 0060-pro.js |
| cadOk | 1297 | 12 | — | 0060-pro.js |
| endTrycad | 1309 | 6 | — | 0060-pro.js |
| left3d | 1317 | 6 | — | 0060-pro.js |
| reviewApi | 1347 | 4 | — | 0060-pro.js |
| reviewRec | 1351 | 1 | — | 0060-pro.js |
| installTime | 1359 | 6 | — | 0060-pro.js |
| reviewWhy | 1366 | 22 | — | 0060-pro.js |
| reviewMoment | 1389 | 6 | — | 0060-pro.js |
| askReview | 1395 | 6 | — | 0060-pro.js |
| reviewNote | 1401 | 1 | — | 0060-pro.js |
| noteUse | 1407 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1412 | 9 | — | 0060-pro.js |
| reviewDone | 1422 | 7 | — | 0060-pro.js |
| decimalsOnly | 1436 | 1 | — | 0060-pro.js |
| optsFor | 1437 | 4 | — | 0060-pro.js |
| addNotes | 1444 | 4 | — | 0060-pro.js |
| exactBeside | 1451 | 4 | — | 0060-pro.js |
| plainerForms | 1455 | 17 | — | 0060-pro.js |
| engineOpts | 1472 | 7 | — | 0060-pro.js |
| timeLimit | 1502 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1520 | 14 | — | 0070-history.js |
| histLineCheck | 1560 | 16 | — | 0070-history.js |
| validAnsNo | 1576 | 1 | — | 0070-history.js |
| histNoOf | 1594 | 1 | — | 0070-history.js |
| numberLines | 1597 | 6 | histNo | 0070-history.js |
| ansSkip | 1611 | 1 | — | 0070-history.js |
| setAnsNos | 1620 | 4 | ansNos | 0070-history.js |
| ansOf | 1626 | 13 | — | 0070-history.js |
| ansFollowHistory | 1641 | 12 | — | 0070-history.js |
| ansNowIndex | 1654 | 6 | — | 0070-history.js |
| ansNowAt | 1661 | 6 | — | 0070-history.js |
| toAsk | 1682 | 1 | — | 0070-history.js |
| askUses | 1683 | 16 | — | 0070-history.js |
| saveHistoryNow | 1700 | 1 | — | 0070-history.js |
| trimHistory | 1703 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1762 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1768 | 1 | — | 0080-elements-1.js |
| histUser | 1769 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1770 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1796 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1811 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1822 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1844 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1850 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1869 | 1 | — | 0080-elements-1.js |
| pinchApply | 1872 | 9 | — | 0080-elements-1.js |
| freezeLong | 1885 | 9 | — | 0080-elements-1.js |
| thawLong | 1894 | 1 | — | 0080-elements-1.js |
| bindPinch | 1895 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2005 | 1 | — | 0080-elements-1.js |
| makeKey | 2044 | 44 | — | 0080-elements-1.js |
| bindPress | 2091 | 26 | — | 0080-elements-1.js |
| openVarPop | 2120 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2134 | 1 | — | 0080-elements-1.js |
| symPage | 2138 | 23 | — | 0080-elements-1.js |
| symFields | 2162 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2179 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2227 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2250 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2251 | 12 | — | 0080-elements-1.js |
| foldKeys | 2270 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2286 | 35 | — | 0080-elements-1.js |
| setPage | 2321 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2334 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2347 | 9 | — | 0080-elements-1.js |
| progOn | 2367 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2368 | 4 | — | 0080-elements-1.js |
| progType | 2373 | 7 | — | 0080-elements-1.js |
| progInt | 2381 | 5 | — | 0080-elements-1.js |
| progParts | 2386 | 11 | — | 0080-elements-1.js |
| progBand | 2398 | 10 | progEl | 0080-elements-1.js |
| progSave | 2408 | 1 | — | 0080-elements-1.js |
| rpnClean | 2424 | 10 | — | 0080-elements-1.js |
| rpnItem | 2435 | 8 | — | 0080-elements-1.js |
| rpnLine | 2444 | 1 | — | 0080-elements-1.js |
| rpnFill | 2446 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2453 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2460 | 1 | — | 0080-elements-1.js |
| rpnSave | 2462 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2463 | 1 | — | 0080-elements-1.js |
| rpnKey | 2467 | 7 | — | 0080-elements-1.js |
| rpnArg | 2477 | 14 | — | 0080-elements-1.js |
| rpnWork | 2494 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2504 | 1 | — | 0080-elements-1.js |
| rpnTake | 2505 | 15 | — | 0080-elements-1.js |
| rpnOp | 2520 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2545 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2556 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2567 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2573 | 7 | — | 0080-elements-1.js |
| rpnShown | 2584 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2597 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2628 | 6 | — | 0080-elements-1.js |
| progRefresh | 2635 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2640 | 37 | — | 0080-elements-1.js |
| offerUndo | 2686 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2691 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2709 | 8 | — | 0080-elements-1.js |
| tgt | 2721 | 1 | — | 0080-elements-1.js |
| targetChanged | 2722 | 1 | — | 0080-elements-1.js |
| boxSelected | 2724 | 1 | — | 0080-elements-1.js |
| insert | 2725 | 32 | — | 0080-elements-1.js |
| naturalKey | 2762 | 17 | — | 0080-elements-1.js |
| naturalMove | 2781 | 11 | — | 0080-elements-1.js |
| mlOn | 2799 | 1 | — | 0080-elements-1.js |
| mlSetup | 2810 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2839 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2841 | 1 | — | 0080-elements-1.js |
| mlFromField | 2844 | 12 | — | 0080-elements-1.js |
| mlChanged | 2857 | 12 | — | 0080-elements-1.js |
| mlWords | 2870 | 5 | — | 0080-elements-1.js |
| mlTeX | 2880 | 15 | — | 0080-elements-1.js |
| mlInsert | 2896 | 11 | — | 0080-elements-1.js |
| mlAction | 2908 | 9 | — | 0080-elements-1.js |
| action | 2917 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3007 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3125 | 14 | — | 0080-elements-1.js |
| autosize | 3139 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3161 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3168 | 15 | — | 0080-elements-1.js |
| revealX | 3183 | 15 | — | 0080-elements-1.js |
| focusExpr | 3198 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3216 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3249 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3265 | 7 | — | 0090-elements-2.js |
| normalizeField | 3272 | 7 | — | 0090-elements-2.js |
| noteField | 3289 | 9 | — | 0090-elements-2.js |
| stepField | 3298 | 13 | — | 0090-elements-2.js |
| syncTyping | 3313 | 1 | — | 0090-elements-2.js |
| exprChanged | 3314 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3335 | 1 | — | 0090-elements-2.js |
| asRead | 3336 | 1 | — | 0090-elements-2.js |
| treeProblem | 3338 | 16 | — | 0090-elements-2.js |
| isOpen | 3355 | 1 | — | 0090-elements-2.js |
| updateMathView | 3359 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3389 | 8 | — | 0090-elements-2.js |
| mathMarks | 3400 | 9 | — | 0090-elements-2.js |
| naturalSource | 3412 | 8 | — | 0090-elements-2.js |
| revealAt | 3420 | 10 | — | 0090-elements-2.js |
| revealIn | 3431 | 5 | — | 0090-elements-2.js |
| inputNotes | 3468 | 74 | — | 0090-elements-2.js |
| withNotes | 3544 | 10 | — | 0090-elements-2.js |
| previewFor | 3556 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3581 | 9 | — | 0090-elements-2.js |
| previewRefs | 3593 | 9 | — | 0090-elements-2.js |
| runPreview | 3602 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3639 | 16 | — | 0090-elements-2.js |
| shownText | 3656 | 6 | — | 0090-elements-2.js |
| displayResult | 3662 | 6 | — | 0090-elements-2.js |
| copyResultText | 3670 | 5 | — | 0090-elements-2.js |
| latexOf | 3678 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3712 | 20 | — | 0090-elements-2.js |
| ungroupText | 3734 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3740 | 4 | — | 0090-elements-2.js |
| resultText | 3744 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3755 | 40 | — | 0090-elements-2.js |
| supText | 3808 | 1 | — | 0090-elements-2.js |
| topApprox | 3810 | 13 | — | 0090-elements-2.js |
| resultLines | 3824 | 7 | — | 0090-elements-2.js |
| hasUnits | 3832 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3838 | 7 | — | 0090-elements-2.js |
| numberNodes | 3848 | 41 | — | 0090-elements-2.js |
| plainInto | 3890 | 14 | — | 0090-elements-2.js |
| groupText | 3910 | 14 | — | 0090-elements-2.js |
| mathWords | 3928 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3992 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4023 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4060 | 7 | — | 0090-elements-2.js |
| showResult | 4067 | 20 | — | 0090-elements-2.js |
| showReply | 4087 | 1 | — | 0090-elements-2.js |
| fitLines | 4090 | 33 | — | 0090-elements-2.js |
| isMathWord | 4126 | 1 | — | 0090-elements-2.js |
| mathResult | 4129 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4269 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4270 | 6 | — | 0090-elements-2.js |
| localMessage | 4276 | 13 | — | 0090-elements-2.js |
| sayable | 4297 | 1 | — | 0090-elements-2.js |
| POLE | 4298 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4299 | 1 | — | 0090-elements-2.js |
| typedCall | 4301 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4305 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4316 | 1 | — | 0100-giac-1.js |
| casKind | 4320 | 4 | — | 0100-giac-1.js |
| lateReply | 4324 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4326 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4337 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4338 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4348 | 7 | — | 0100-giac-1.js |
| casHint | 4356 | 13 | — | 0100-giac-1.js |
| casLoad | 4372 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4376 | 9 | — | 0100-giac-1.js |
| casFailText | 4387 | 1 | — | 0100-giac-1.js |
| casPlain | 4394 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4395 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4400 | 6 | — | 0100-giac-1.js |
| casChecks | 4409 | 1 | — | 0100-giac-1.js |
| casSame | 4410 | 1 | — | 0100-giac-1.js |
| casClose | 4410 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4411 | 1 | — | 0100-giac-1.js |
| casCheck | 4411 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4418 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4448 | 21 | — | 0100-giac-1.js |
| casAngled | 4474 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4480 | 12 | — | 0100-giac-1.js |
| casSigned | 4495 | 9 | — | 0100-giac-1.js |
| casTry | 4505 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4651 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4674 | 64 | — | 0100-giac-1.js |
| whyNone | 4739 | 6 | — | 0100-giac-1.js |
| topArgs | 4746 | 10 | — | 0100-giac-1.js |
| orderNote | 4758 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4761 | 1 | — | 0100-giac-1.js |
| engineForm | 4762 | 1 | — | 0100-giac-1.js |
| exactAgain | 4773 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4784 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4822 | 15 | — | 0100-giac-1.js |
| quantityName | 4837 | 1 | — | 0100-giac-1.js |
| dimText | 4839 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4851 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4856 | 25 | — | 0100-giac-1.js |
| showPreview | 4889 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4901 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4902 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4903 | 36 | — | 0100-giac-1.js |
| inchHint | 4942 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4953 | 1 | — | 0100-giac-1.js |
| symbolNote | 4956 | 20 | — | 0100-giac-1.js |
| inchNote | 4976 | 11 | — | 0100-giac-1.js |
| cutMessage | 4988 | 6 | — | 0100-giac-1.js |
| commit | 5007 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5023 | 3 | — | 0100-giac-1.js |
| commitWork | 5026 | 264 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5305 | 1 | — | 0100-giac-1.js |
| keptStale | 5306 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5308 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5312 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5319 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5365 | 19 | — | 0100-giac-1.js |
| releaseKept | 5386 | 31 | kept | 0100-giac-1.js |
| keptCut | 5423 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5474 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5498 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5508 | 16 | — | 0100-giac-1.js |
| definitionMade | 5524 | 24 | — | 0100-giac-1.js |
| setInput | 5548 | 11 | — | 0100-giac-1.js |
| hasAns | 5565 | 1 | — | 0110-giac-2.js |
| ansResolved | 5566 | 14 | — | 0110-giac-2.js |
| ansAgain | 5585 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5609 | 7 | — | 0110-giac-2.js |
| announce | 5641 | 7 | — | 0110-giac-2.js |
| formBoxes | 5674 | 1 | — | 0110-giac-2.js |
| cfRow | 5676 | 1 | — | 0110-giac-2.js |
| cfCol | 5677 | 1 | — | 0110-giac-2.js |
| cfOp | 5678 | 1 | — | 0110-giac-2.js |
| cfBig | 5679 | 1 | — | 0110-giac-2.js |
| cfT | 5680 | 1 | — | 0110-giac-2.js |
| cfLbl | 5681 | 1 | — | 0110-giac-2.js |
| textWidth | 5781 | 1 | — | 0110-giac-2.js |
| cfTeX | 5783 | 1 | — | 0110-giac-2.js |
| renderTeX | 5784 | 4 | — | 0110-giac-2.js |
| scanBox | 5792 | 11 | — | 0110-giac-2.js |
| boxText | 5804 | 5 | — | 0110-giac-2.js |
| isName | 5809 | 1 | — | 0110-giac-2.js |
| asUnknown | 5812 | 5 | — | 0110-giac-2.js |
| formUnknown | 5820 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5822 | 9 | — | 0110-giac-2.js |
| formVar | 5832 | 5 | — | 0110-giac-2.js |
| formValue | 5837 | 10 | — | 0110-giac-2.js |
| eqNames | 5848 | 4 | — | 0110-giac-2.js |
| countEq | 5852 | 1 | — | 0110-giac-2.js |
| formProblems | 5854 | 36 | — | 0110-giac-2.js |
| formMissing | 5891 | 9 | — | 0110-giac-2.js |
| openForm | 5901 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6024 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6086 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6110 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6160 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6164 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6199 | 7 | — | 0110-giac-2.js |
| showCellPos | 6206 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6211 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6239 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6249 | 1 | — | 0110-giac-2.js |
| buildEquations | 6250 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6284 | 2 | — | 0110-giac-2.js |
| removeEquation | 6286 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6297 | 6 | — | 0110-giac-2.js |
| eqSide | 6304 | 5 | — | 0110-giac-2.js |
| solveExpr | 6309 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6323 | 4 | — | 0110-giac-2.js |
| closeForm | 6327 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6339 | 4 | — | 0110-giac-2.js |
| focusBox | 6346 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6355 | 11 | — | 0110-giac-2.js |
| formEnter | 6369 | 17 | — | 0110-giac-2.js |
| formChanged | 6386 | 68 | — | 0110-giac-2.js |
| revealResult | 6458 | 14 | — | 0110-giac-2.js |
| formInsert | 6473 | 17 | — | 0110-giac-2.js |
| formCalculate | 6490 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6523 | 8 | — | 0110-giac-2.js |
| formRestore | 6531 | 8 | — | 0110-giac-2.js |
| formRemember | 6540 | 19 | — | 0110-giac-2.js |
| keepDraft | 6562 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6567 | 5 | — | 0110-giac-2.js |
| formStep | 6573 | 14 | — | 0110-giac-2.js |
| formClear | 6587 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6598 | 23 | — | 0110-giac-2.js |
| matrixCells | 6622 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6632 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6645 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6662 | 11 | — | 0110-giac-2.js |
| pasteValue | 6675 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6683 | 10 | — | 0110-giac-2.js |
| pastedValues | 6694 | 12 | — | 0110-giac-2.js |
| pasteText | 6708 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6714 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6781 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6790 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6819 | 27 | — | 0110-giac-2.js |
| parseBlock | 6846 | 17 | — | 0110-giac-2.js |
| formPaste | 6863 | 42 | — | 0110-giac-2.js |
| splitTop | 6907 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6918 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6961 | 9 | — | 0110-giac-2.js |
| hasX | 6976 | 1 | — | 0110-giac-2.js |
| r6 | 6977 | 1 | — | 0110-giac-2.js |
| eqVars | 6978 | 4 | — | 0110-giac-2.js |
| formGraphable | 6982 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7002 | 12 | — | 0110-giac-2.js |
| around | 7014 | 1 | — | 0110-giac-2.js |
| pairText | 7015 | 1 | — | 0110-giac-2.js |
| formGraph | 7016 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7100 | 11 | — | 0120-giac-3.js |
| plotSystem | 7112 | 15 | — | 0120-giac-3.js |
| matrixRows | 7138 | 15 | — | 0120-giac-3.js |
| graphRoute | 7153 | 39 | — | 0120-giac-3.js |
| graphOf | 7192 | 23 | — | 0120-giac-3.js |
| graphLabel | 7216 | 2 | — | 0120-giac-3.js |
| plottable | 7223 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7232 | 1 | — | 0120-giac-3.js |
| beforeClose | 7234 | 4 | — | 0120-giac-3.js |
| selectBox | 7240 | 17 | — | 0120-giac-3.js |
| firstPart | 7259 | 1 | — | 0120-giac-3.js |
| referenceParts | 7273 | 1 | — | 0120-giac-3.js |
| referenceText | 7274 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7275 | 1 | — | 0120-giac-3.js |
| lineRefs | 7277 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7278 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7305 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7307 | 20 | — | 0120-giac-3.js |
| putAns | 7330 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7341 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7343 | 1 | — | 0120-giac-3.js |
| rowValue | 7374 | 8 | — | 0120-giac-3.js |
| insertText | 7385 | 1 | — | 0120-giac-3.js |
| wrapValue | 7386 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7389 | 7 | — | 0120-giac-3.js |
| roundHowText | 7397 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7403 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7409 | 1 | — | 0120-giac-3.js |
| sureZeros | 7414 | 5 | — | 0120-giac-3.js |
| farFrom | 7420 | 8 | — | 0120-giac-3.js |
| halfUlp | 7429 | 1 | — | 0120-giac-3.js |
| keptValue | 7437 | 7 | — | 0120-giac-3.js |
| applyUnc | 7446 | 1 | — | 0120-giac-3.js |
| settlePM | 7451 | 1 | — | 0120-giac-3.js |
| settleUnc | 7456 | 22 | — | 0120-giac-3.js |
| pmRight | 7495 | 1 | — | 0120-giac-3.js |
| lossKind | 7496 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7511 | 1 | — | 0120-giac-3.js |
| lossFound | 7514 | 18 | — | 0120-giac-3.js |
| settleLoss | 7534 | 34 | — | 0120-giac-3.js |
| lossPreview | 7570 | 6 | — | 0120-giac-3.js |
| decParts | 7578 | 1 | — | 0120-giac-3.js |
| sigDigits | 7580 | 1 | — | 0120-giac-3.js |
| roundSig | 7582 | 1 | — | 0120-giac-3.js |
| decAgree | 7584 | 1 | — | 0120-giac-3.js |
| curPrecision | 7586 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7590 | 1 | — | 0120-giac-3.js |
| ansBack | 7606 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7624 | 1 | — | 0120-giac-3.js |
| bigGet | 7630 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7633 | 1 | — | 0120-giac-3.js |
| bigTried | 7634 | 1 | — | 0120-giac-3.js |
| hpGet | 7635 | 1 | — | 0120-giac-3.js |
| selUnc | 7639 | 5 | — | 0120-giac-3.js |
| lineUsable | 7645 | 1 | — | 0120-giac-3.js |
| refApprox | 7647 | 6 | — | 0120-giac-3.js |
| refineRefs | 7657 | 36 | — | 0120-giac-3.js |
| askExact | 7699 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7707 | 10 | — | 0120-giac-3.js |
| knowSure | 7719 | 26 | — | 0120-giac-3.js |
| sureRefs | 7746 | 1 | — | 0120-giac-3.js |
| lineAgain | 7752 | 1 | — | 0120-giac-3.js |
| ungrouped | 7753 | 1 | — | 0120-giac-3.js |
| bigExact | 7754 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7795 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7807 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7813 | 4 | — | 0120-giac-3.js |
| insertResult | 7818 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7856 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7865 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7867 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7873 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7874 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7882 | 1 | — | 0120-giac-3.js |
| renderHistory | 7890 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7929 | 4 | — | 0120-giac-3.js |
| drawOlder | 7933 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7948 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7952 | 12 | — | 0120-giac-3.js |
| historyItem | 7965 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8028 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8054 | 16 | — | 0120-giac-3.js |
| oneItems | 8076 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8077 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8078 | 11 | — | 0120-giac-3.js |
| oneLines | 8089 | 14 | — | 0120-giac-3.js |
| edgeFade | 8105 | 6 | — | 0120-giac-3.js |
| fadeSel | 8115 | 1 | — | 0120-giac-3.js |
| fadesIn | 8116 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8129 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8138 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8164 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8215 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8216 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8224 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8258 | 93 | — | 0120-giac-3.js |
| functionOfX | 8354 | 8 | — | 0120-giac-3.js |
| outerParens | 8363 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8382 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8441 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8451 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8461 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8474 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8478 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8490 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8492 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8505 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8508 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8528 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8534 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8535 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8542 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8572 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8573 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8577 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8595 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8713 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8760 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8946 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9008 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9040 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9061 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10175 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10189 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10192 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10198 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10199 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10216 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10220 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10221 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10233 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10243 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10305 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10345 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10474 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10516 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10523 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10524 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10536 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10537 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10538 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10539 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10545 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10571 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10579 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10645 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10687 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10696 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10705 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10714 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10724 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10738 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10754 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10759 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10771 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10772 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10774 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10777 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10783 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10796 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10797 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10799 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10806 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10824 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10835 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10840 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10854 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10869 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10883 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10884 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10933 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10935 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10978 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10996 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11004 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11025 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11026 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11038 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11054 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11088 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11102 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11109 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11110 | 7 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11120 | 157 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11278 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11287 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11305 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11314 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11335 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11341 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11362 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11368 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11378 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11393 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11425 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11430 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11469 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11498 | 17 | — | 0150-a-line-of-the.js |
| panel | 11517 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11562 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11635 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11643 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11664 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11669 | 14 | — | 0160-examples.js |
| runStarter | 11683 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11693 | 1 | — | 0160-examples.js |
| useExample | 11835 | 5 | — | 0160-examples.js |
| openExamples | 11840 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11874 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11909 | 7 | — | 0170-catalogs.js |
| catName | 11953 | 1 | — | 0170-catalogs.js |
| openCatalog | 12072 | 73 | — | 0170-catalogs.js |
| catalogRow | 12145 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12179 | 11 | — | 0170-catalogs.js |
| useItem | 12190 | 5 | — | 0170-catalogs.js |
| unitText | 12232 | 5 | — | 0170-catalogs.js |
| loadSugData | 12237 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12244 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12272 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12288 | 15 | — | 0170-catalogs.js |
| unitsIn | 12305 | 14 | — | 0170-catalogs.js |
| unitNote | 12319 | 1 | — | 0170-catalogs.js |
| conversionChips | 12354 | 13 | — | 0170-catalogs.js |
| nameChips | 12369 | 40 | — | 0170-catalogs.js |
| unitCategory | 12410 | 4 | — | 0170-catalogs.js |
| showSuggest | 12414 | 11 | — | 0170-catalogs.js |
| applySuggest | 12426 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12447 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12489 | 62 | — | 0170-catalogs.js |
| argContext | 12556 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12574 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12610 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12638 | 1 | — | 0180-plot.js |
| topParts | 12640 | 12 | — | 0180-plot.js |
| topEquals | 12653 | 9 | — | 0180-plot.js |
| lineItems | 12665 | 28 | — | 0180-plot.js |
| equal2dKey | 12697 | 1 | — | 0180-plot.js |
| equal2dFor | 12698 | 9 | — | 0180-plot.js |
| plotItems | 12707 | 7 | — | 0180-plot.js |
| itemDefines | 12717 | 1 | — | 0180-plot.js |
| boxKind | 12732 | 1 | — | 0180-plot.js |
| tRange | 12734 | 1 | — | 0180-plot.js |
| sampleCurve | 12736 | 27 | — | 0180-plot.js |
| marchCells | 12765 | 48 | — | 0180-plot.js |
| gridAxis | 12813 | 1 | — | 0180-plot.js |
| computeImplicit | 12815 | 50 | — | 0180-plot.js |
| implicitWindow | 12866 | 8 | — | 0180-plot.js |
| shownExpr | 12877 | 1 | — | 0180-plot.js |
| setItems | 12878 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12918 | 1 | — | 0190-sliders.js |
| sliderLetters | 12920 | 10 | — | 0190-sliders.js |
| withSliders | 12931 | 7 | — | 0190-sliders.js |
| sliderOf | 12941 | 9 | — | 0190-sliders.js |
| sliderSet | 12950 | 5 | — | 0190-sliders.js |
| sliderValues | 12955 | 5 | — | 0190-sliders.js |
| sliderShown | 12960 | 1 | — | 0190-sliders.js |
| sliderBox | 12963 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13091 | 22 | — | 0190-sliders.js |
| sliderGif | 13115 | 39 | — | 0190-sliders.js |
| frameWithBand | 13155 | 12 | — | 0190-sliders.js |
| closedCurve | 13169 | 6 | — | 0190-sliders.js |
| selfCrossings | 13181 | 35 | — | 0190-sliders.js |
| crossesItself | 13216 | 38 | — | 0190-sliders.js |
| overlapShare | 13257 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13293 | 1 | — | 0190-sliders.js |
| curveValue | 13294 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13310 | 23 | — | 0190-sliders.js |
| computeCurves | 13333 | 12 | — | 0190-sliders.js |
| curvesBox | 13346 | 8 | — | 0190-sliders.js |
| drawCurves | 13354 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13374 | 10 | — | 0190-sliders.js |
| openPlot | 13384 | 207 | — | 0190-sliders.js |
| openPlotWith | 13599 | 30 | — | 0190-sliders.js |
| askEngine | 13634 | 4 | — | 0190-sliders.js |
| askNumber | 13643 | 4 | — | 0190-sliders.js |
| askText | 13649 | 1 | — | 0190-sliders.js |
| withoutC | 13653 | 8 | — | 0190-sliders.js |
| applyPending | 13662 | 45 | — | 0190-sliders.js |
| compute | 13707 | 98 | — | 0190-sliders.js |
| autoView | 13805 | 50 | — | 0190-sliders.js |
| ctlRoom | 13856 | 4 | — | 0190-sliders.js |
| withoutRoom | 13861 | 5 | — | 0190-sliders.js |
| gifRoom | 13867 | 5 | — | 0190-sliders.js |
| niceStep | 13872 | 6 | — | 0190-sliders.js |
| engineNum | 13879 | 3 | — | 0190-sliders.js |
| fmt | 13883 | 7 | — | 0190-sliders.js |
| gridValues | 13892 | 8 | — | 0190-sliders.js |
| viewOk | 13901 | 4 | — | 0190-sliders.js |
| draw | 13905 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14016 | 27 | — | 0190-sliders.js |
| shortValue | 14045 | 10 | — | 0190-sliders.js |
| zoom | 14055 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14086 | 134 | — | 0190-sliders.js |
| showPoint | 14220 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14246 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14294 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14295 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14300 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14316 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14320 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14321 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14336 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14365 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14375 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14396 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14448 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14452 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14459 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14470 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14481 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14491 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14517 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14533 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14554 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14561 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14568 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14587 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14607 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14620 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14649 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14654 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14667 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14677 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14697 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14720 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14726 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14733 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14752 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14783 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14795 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14808 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14810 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14815 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14821 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14822 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14824 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14825 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14832 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14843 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14871 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14939 | 62 | — | 0230-area.js |
| syncAreaBox | 15002 | 8 | — | 0230-area.js |
| setAreaOpen | 15012 | 11 | — | 0230-area.js |
| revToggled | 15025 | 11 | — | 0230-area.js |
| revFailed | 15044 | 6 | — | 0230-area.js |
| revLit | 15050 | 1 | — | 0230-area.js |
| revTo3d | 15051 | 25 | — | 0230-area.js |
| revHint | 15078 | 13 | — | 0230-area.js |
| revReady | 15093 | 7 | — | 0230-area.js |
| buildShapes | 15104 | 27 | — | 0230-area.js |
| buildShapes2d | 15131 | 1 | — | 0230-area.js |
| drawShape2d | 15134 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15146 | 23 | — | 0230-area.js |
| areaG | 15169 | 1 | — | 0230-area.js |
| areaTyped | 15173 | 1 | — | 0230-area.js |
| areaPairChanged | 15174 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15246 | 16 | — | 0230-area.js |
| findCrossings | 15266 | 35 | — | 0230-area.js |
| crossingsOver | 15304 | 12 | — | 0230-area.js |
| niceNumber | 15318 | 14 | — | 0230-area.js |
| short | 15332 | 1 | — | 0230-area.js |
| numberPart | 15334 | 4 | — | 0230-area.js |
| splitRoots | 15339 | 8 | — | 0230-area.js |
| computeArea | 15350 | 11 | — | 0230-area.js |
| areaNotDrawn | 15362 | 10 | — | 0230-area.js |
| areaKey | 15373 | 4 | — | 0230-area.js |
| showAreaMode | 15377 | 7 | — | 0230-area.js |
| setAreaMode | 15384 | 11 | — | 0230-area.js |
| revealArea | 15396 | 9 | — | 0230-area.js |
| computeAreaOnly | 15406 | 75 | — | 0230-area.js |
| seriesY | 15483 | 11 | — | 0230-area.js |
| drawArea | 15494 | 88 | — | 0230-area.js |
| fmtK | 15583 | 5 | — | 0230-area.js |
| revState | 15589 | 4 | — | 0230-area.js |
| revUndoable | 15593 | 12 | — | 0230-area.js |
| revRestore | 15605 | 7 | — | 0230-area.js |
| revOpen | 15613 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15632 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15633 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15635 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15640 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15652 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15655 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15670 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15704 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15711 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15719 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15740 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15750 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15754 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15809 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15811 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15949 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15976 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16058 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16202 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16234 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16247 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16263 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16264 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16266 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16278 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16291 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16298 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16302 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16313 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16519 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16536 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16701 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16719 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16722 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16746 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16766 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16773 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16798 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16811 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16877 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16990 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17025 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17038 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17068 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17090 | 1 | — | 0260-volume.js |
| shapeTo3d | 17092 | 7 | — | 0260-volume.js |
| buildVolume3d | 17099 | 143 | — | 0260-volume.js |
| volumeAuto | 17244 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17256 | 6 | — | 0260-volume.js |
| drawSphere | 17264 | 26 | — | 0260-volume.js |
| clearVolume | 17291 | 8 | — | 0260-volume.js |
| setVolumeShade | 17301 | 15 | — | 0260-volume.js |
| solidNow | 17324 | 7 | — | 0260-volume.js |
| showSolidValues | 17331 | 17 | — | 0260-volume.js |
| solidRefresh | 17349 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17354 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17361 | 30 | — | 0260-volume.js |
| volumeSetup | 17392 | 10 | — | 0260-volume.js |
| realRegion | 17412 | 10 | — | 0260-volume.js |
| findRealRegion | 17422 | 58 | — | 0260-volume.js |
| signChanges | 17481 | 9 | — | 0260-volume.js |
| polar | 17490 | 1 | — | 0260-volume.js |
| regionExpr | 17493 | 6 | — | 0260-volume.js |
| regionNumeric | 17501 | 10 | — | 0260-volume.js |
| regionDigits | 17512 | 1 | — | 0260-volume.js |
| regionExact | 17518 | 1 | — | 0260-volume.js |
| regionIntegral | 17521 | 9 | — | 0260-volume.js |
| aboutValue | 17531 | 1 | — | 0260-volume.js |
| computeVolume | 17534 | 32 | — | 0260-volume.js |
| encOffer | 17569 | 9 | — | 0260-volume.js |
| computeSurface | 17580 | 64 | — | 0260-volume.js |
| encD | 17667 | 1 | — | 0260-volume.js |
| encGrid | 17669 | 5 | — | 0260-volume.js |
| encParts | 17675 | 22 | — | 0260-volume.js |
| encEdge | 17699 | 14 | — | 0260-volume.js |
| nearSimples | 17714 | 12 | — | 0260-volume.js |
| nearSimple | 17726 | 1 | — | 0260-volume.js |
| shiftSq | 17728 | 1 | — | 0260-volume.js |
| encValues | 17730 | 1 | — | 0260-volume.js |
| encRound | 17732 | 39 | — | 0260-volume.js |
| encRect | 17773 | 33 | — | 0260-volume.js |
| encSum | 17808 | 28 | — | 0260-volume.js |
| encNumeric | 17838 | 6 | — | 0260-volume.js |
| encText | 17845 | 12 | — | 0260-volume.js |
| encExpr | 17859 | 13 | — | 0260-volume.js |
| encIntegral | 17874 | 20 | — | 0260-volume.js |
| encRegion | 17897 | 34 | — | 0260-volume.js |
| computeEnclosed | 17932 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18022 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18023 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18036 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18048 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18069 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18071 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18171 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18244 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18261 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18261 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18263 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18270 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18285 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18293 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18299 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18333 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18343 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18355 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18439 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18445 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18454 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18526 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18528 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18537 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18562 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18593 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18659 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18679 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18692 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18703 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18704 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18710 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18760 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18761 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18767 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18791 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18800 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18831 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18838 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18841 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18848 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18866 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18870 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18894 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18901 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18906 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18907 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19091 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19104 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19154 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19162 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19178 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19212 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19230 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19231 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19238 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19244 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19256 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19261 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19276 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19295 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19316 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19366 | 10 | — | 0290-3d-plot-1.js |
| labText | 19377 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19380 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19381 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19392 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19407 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19412 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19431 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19446 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19475 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19477 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19479 | 1 | — | 0290-3d-plot-1.js |
| digits | 19481 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19491 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19495 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19502 | 29 | — | 0290-3d-plot-1.js |
| digText | 19532 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19541 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19543 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19545 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19549 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19561 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19641 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19650 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19666 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19673 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19846 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19873 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19902 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19923 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19935 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19948 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19961 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20019 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20022 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20051 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20129 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20160 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20201 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20246 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20253 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20259 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20268 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20273 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20279 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20280 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20281 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20285 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20286 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20287 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20295 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20347 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20371 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20428 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20458 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20489 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20513 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20520 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20575 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20582 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20793 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20812 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20855 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20858 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20859 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20861 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20865 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20871 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20986 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21035 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21055 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21190 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21203 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21260 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21381 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21546 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21589 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21789 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21810 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21812 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21823 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21842 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21873 | 1 | — | 0310-3d-plot-3.js |
| pp | 21875 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21878 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21885 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21895 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21902 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21940 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21980 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21988 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21995 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22025 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22027 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22034 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22051 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22065 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22140 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22255 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22325 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22354 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22407 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22432 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22491 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22503 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22755 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22759 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23542 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23555 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23576 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23607 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23830 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23842 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23846 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23852 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23863 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23864 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23877 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23910 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23924 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23944 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23967 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23991 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24012 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24027 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24047 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24073 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24083 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24107 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24120 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24146 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24683 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24689 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24691 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24710 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24768 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24772 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24778 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24786 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24798 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25002 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25005 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25008 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25009 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25010 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25036 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25043 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25055 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25064 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25084 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25107 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25113 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25117 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25136 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25174 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25218 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25252 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25254 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25255 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25261 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25263 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25275 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25288 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25300 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25311 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25330 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25343 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25365 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25372 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25384 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25389 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25434 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25462 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25477 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25514 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25582 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25802 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25827 | 14 | — | 0380-user-definitions.js |
| noteNames | 25842 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25858 | 27 | — | 0380-user-definitions.js |
| renameDef | 25889 | 9 | — | 0380-user-definitions.js |
| defsNow | 25899 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25905 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25921 | 1 | — | 0380-user-definitions.js |
| openDefs | 25922 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26066 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26074 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26093 | 9 | — | 0390-exchange-rates.js |
| openRates | 26102 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26136 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26146 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26147 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26156 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26167 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26177 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26221 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26242 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26254 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26267 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26280 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26281 | 28 | — | 0400-history-search-selection.js |
| selKey | 26314 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26315 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26339 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26364 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26372 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26401 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26409 | 12 | — | 0400-history-search-selection.js |
| selMore | 26421 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26494 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26499 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26511 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26512 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26528 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26537 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26562 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26587 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26601 | 7 | — | 0410-memory-keys.js |
| showMemory | 26608 | 9 | — | 0410-memory-keys.js |
| memOp | 26623 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26640 | 3 | — | 0410-memory-keys.js |
| memAdd | 26643 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26698 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26703 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26720 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26730 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26736 | 5 | — | 0420-what-is-new.js |
| closeNews | 26743 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26744 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26795 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26818 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26819 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26822 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26833 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26835 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26864 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26874 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26879 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26888 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26938 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26940 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26956 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26965 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26974 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26992 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27014 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27032 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27041 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27058 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27061 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27067 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27076 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27086 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27097 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27121 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27142 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27143 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27157 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27163 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27169 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27184 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27288 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27295 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27323 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27329 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27338 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27345 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27352 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27354 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27360 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27365 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27370 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27371 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27372 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27381 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27386 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27397 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27404 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27428 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27431 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27448 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27479 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27486 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27489 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27492 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27496 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27507 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27526 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27745 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27763 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27765 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27773 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27776 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27785 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27792 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27799 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27827 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27828 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27832 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27844 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27858 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27920 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27953 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28041 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28054 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28087 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28151 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28153 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28191 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28222 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28244 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28303 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28313 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28323 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28421 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28495 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28544 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28618 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28658 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28664 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28722 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28729 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28731 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28751 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28752 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28753 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28755 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28759 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28805 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28824 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28830 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28836 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28882 | 1 | — | 0450-conversion.js |
| fuelFrom | 28883 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28886 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28905 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28907 | 5 | — | 0460-statistics-1.js |
| statNum | 28913 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28928 | 5 | — | 0460-statistics-1.js |
| statVal | 28937 | 4 | — | 0460-statistics-1.js |
| statPlain | 28949 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28960 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28972 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28984 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28997 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29004 | 4 | — | 0460-statistics-1.js |
| statMedian | 29014 | 1 | — | 0460-statistics-1.js |
| statSum | 29018 | 5 | — | 0460-statistics-1.js |
| statOne | 29024 | 17 | — | 0460-statistics-1.js |
| allSame | 29044 | 1 | — | 0460-statistics-1.js |
| statLine | 29047 | 17 | — | 0460-statistics-1.js |
| statR2 | 29066 | 10 | — | 0460-statistics-1.js |
| statModels | 29077 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29196 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29206 | 14 | — | 0460-statistics-1.js |
| slipKey | 29248 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29250 | 155 | — | 0460-statistics-1.js |
| importDecode | 29420 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29437 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29458 | 7 | — | 0460-statistics-1.js |
| importParse | 29466 | 33 | — | 0460-statistics-1.js |
| importFailText | 29499 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29510 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29525 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29600 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29624 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29630 | 2 | — | 0460-statistics-1.js |
| noteWord | 29634 | 1 | — | 0460-statistics-1.js |
| noteUses | 29636 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29650 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30321 | 9 | — | 0460-statistics-1.js |
| DISTS | 30331 | 7 | — | 0460-statistics-1.js |
| distCheck | 30340 | 7 | — | 0460-statistics-1.js |
| distPdf | 30348 | 14 | — | 0460-statistics-1.js |
| distMoments | 30383 | 7 | — | 0470-statistics-2.js |
| distRange | 30390 | 8 | — | 0470-statistics-2.js |
| distExpr | 30404 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30421 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30464 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30492 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30508 | 8 | — | 0470-statistics-2.js |
| tickNum | 30516 | 1 | — | 0470-statistics-2.js |
| binStep | 30520 | 10 | — | 0470-statistics-2.js |
| statPoly | 30531 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30552 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30554 | 1 | — | 0470-statistics-2.js |
| statsNow | 30560 | 1 | — | 0470-statistics-2.js |
| statsWith | 30567 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30579 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30602 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30616 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31354 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31741 | 1 | — | 0480-tools-1.js |
| toolMatches | 31742 | 6 | — | 0480-tools-1.js |
| toolTexts | 31753 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31766 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31775 | 4 | — | 0480-tools-1.js |
| toolMoment | 31784 | 1 | — | 0480-tools-1.js |
| toolCopy | 31785 | 1 | — | 0480-tools-1.js |
| toolKeep | 31786 | 1 | — | 0480-tools-1.js |
| toolMemo | 31788 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31789 | 1 | — | 0480-tools-1.js |
| itApi | 31790 | 8 | — | 0480-tools-1.js |
| loadCAD | 31799 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31805 | 4 | — | 0480-tools-1.js |
| cadApi | 31809 | 12 | — | 0480-tools-1.js |
| openCAD | 31821 | 4 | — | 0480-tools-1.js |
| pickCad | 31827 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31852 | 8 | — | 0480-tools-1.js |
| cadArrived | 31860 | 26 | — | 0480-tools-1.js |
| loadAR | 31887 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31890 | 4 | — | 0480-tools-1.js |
| arApi | 31896 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31903 | 3 | — | 0480-tools-1.js |
| loadTech | 31909 | 4 | — | 0480-tools-1.js |
| jsonOf | 31913 | 1 | — | 0480-tools-1.js |
| techApi | 31914 | 23 | — | 0480-tools-1.js |
| openTech | 31937 | 3 | — | 0480-tools-1.js |
| addToolLine | 31942 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31956 | 1 | — | 0480-tools-1.js |
| itKindOf | 31961 | 15 | — | 0480-tools-1.js |
| itWork | 31976 | 4 | — | 0480-tools-1.js |
| itPreview | 31981 | 8 | — | 0480-tools-1.js |
| itCommit | 31990 | 8 | — | 0480-tools-1.js |
| updateItBand | 32001 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32017 | 3 | — | 0480-tools-1.js |
| useTool | 32020 | 11 | — | 0480-tools-1.js |
| toolRow | 32031 | 5 | — | 0480-tools-1.js |
| openTools | 32036 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32102 | 2 | — | 0480-tools-1.js |
| PV | 32105 | 23 | — | 0480-tools-1.js |
| PHYS | 32130 | 144 | — | 0480-tools-1.js |
| sigDigits | 32275 | 8 | — | 0480-tools-1.js |
| sigRound | 32285 | 13 | — | 0480-tools-1.js |
| unitShow | 32299 | 1 | — | 0480-tools-1.js |
| supNum | 32300 | 1 | — | 0480-tools-1.js |
| unitDim | 32303 | 8 | — | 0480-tools-1.js |
| physValue | 32313 | 15 | — | 0480-tools-1.js |
| physParse | 32329 | 6 | — | 0480-tools-1.js |
| physSolve | 32336 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32377 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32578 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32579 | 1 | — | 0480-tools-1.js |
| prRng | 32582 | 5 | — | 0480-tools-1.js |
| prGcd | 32587 | 1 | — | 0480-tools-1.js |
| prQ | 32588 | 1 | — | 0480-tools-1.js |
| prQtext | 32589 | 1 | — | 0480-tools-1.js |
| prPoly | 32592 | 9 | — | 0480-tools-1.js |
| prMake | 32602 | 75 | — | 0480-tools-1.js |
| prSteps | 32678 | 1 | — | 0480-tools-1.js |
| prAsk | 32679 | 6 | — | 0480-tools-1.js |
| prAnswer | 32686 | 8 | — | 0480-tools-1.js |
| prParts | 32695 | 7 | — | 0480-tools-1.js |
| prJudge | 32703 | 23 | — | 0480-tools-1.js |
| prHint | 32727 | 11 | — | 0480-tools-1.js |
| prRedo | 32738 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32739 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32740 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32744 | 2 | — | 0480-tools-1.js |
| prIsIT | 32746 | 1 | — | 0480-tools-1.js |
| prSub | 32747 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32748 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32749 | 76 | — | 0480-tools-1.js |
| prAskIT | 32825 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32851 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32863 | 18 | — | 0480-tools-1.js |
| prHintIT | 32882 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32910 | 32 | — | 0480-tools-1.js |
| itGoName | 33058 | 6 | — | 0490-tools-2.js |
| itGo | 33064 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33069 | 23 | — | 0490-tools-2.js |
| openITIndex | 33092 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33106 | 13 | — | 0490-tools-2.js |
| prPrint | 33119 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33129 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33239 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33323 | 1 | — | 0490-tools-2.js |
| cardOf | 33332 | 1 | — | 0490-tools-2.js |
| levelName | 33333 | 1 | — | 0490-tools-2.js |
| openLearn | 33334 | 30 | — | 0490-tools-2.js |
| cardGraph | 33365 | 34 | — | 0490-tools-2.js |
| cardExample | 33403 | 18 | — | 0490-tools-2.js |
| cardSection | 33421 | 1 | — | 0490-tools-2.js |
| symLearned | 33438 | 1 | — | 0490-tools-2.js |
| symDictInto | 33439 | 26 | — | 0490-tools-2.js |
| symExample | 33469 | 7 | — | 0490-tools-2.js |
| symSlider | 33477 | 25 | — | 0490-tools-2.js |
| openSymCard | 33503 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33530 | 33 | — | 0490-tools-2.js |
| openCard | 33564 | 34 | — | 0490-tools-2.js |
| autoArgs | 33599 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33609 | 27 | — | 0490-tools-2.js |
| keyWhere | 33640 | 8 | — | 0490-tools-2.js |
| howShown | 33648 | 1 | — | 0490-tools-2.js |
| howGo | 33649 | 1 | — | 0490-tools-2.js |
| howRow | 33650 | 9 | — | 0490-tools-2.js |
| cardForLine | 33660 | 24 | — | 0490-tools-2.js |
| cardKeys | 33685 | 1 | — | 0490-tools-2.js |
| cardHow | 33690 | 7 | — | 0490-tools-2.js |
| lsE | 33698 | 1 | — | 0490-tools-2.js |
| lsS | 33699 | 1 | — | 0490-tools-2.js |
| ownText | 33701 | 1 | — | 0490-tools-2.js |
| lessonFill | 33712 | 10 | — | 0490-tools-2.js |
| prHow | 33724 | 1 | — | 0490-tools-2.js |
| unitSheet | 33727 | 10 | — | 0490-tools-2.js |
| newestLine | 33740 | 1 | — | 0490-tools-2.js |
| openToolId | 33741 | 1 | — | 0490-tools-2.js |
| open3dTry | 33742 | 7 | — | 0490-tools-2.js |
| needLine | 33749 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33750 | 36 | — | 0490-tools-2.js |
| openAppCard | 33786 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33805 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33810 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33818 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33830 | 8 | — | 0500-lists.js |
| openLists | 33838 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33848 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33915 | 2 | — | 0510-result-actions.js |
| copyActs | 33917 | 1 | — | 0510-result-actions.js |
| valueSheet | 33918 | 6 | — | 0510-result-actions.js |
| resultSheet | 33932 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33945 | 7 | — | 0510-result-actions.js |
| keepResult | 33959 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34132 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34337 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34374 | 11 | — | 0520-settings.js |
| fitBar | 34391 | 8 | — | 0520-settings.js |
| fitEntry | 34409 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34425 | 10 | — | 0520-settings.js |
| precisionSheet | 34436 | 14 | — | 0520-settings.js |
| cycle | 34450 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34476 | 5 | — | 0530-about.js |
| shareApp | 34482 | 6 | — | 0530-about.js |
| sendFeedback | 34490 | 9 | — | 0530-about.js |
| openAbout | 34499 | 51 | — | 0530-about.js |
| loadLicenses | 34551 | 10 | — | 0530-about.js |
| openLicenses | 34561 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34591 | 1 | — | 0540-pro.js |
| proPrompt | 34597 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34634 | 5 | — | 0540-pro.js |
| openTerms | 34642 | 1 | — | 0540-pro.js |
| cautionLine | 34648 | 4 | — | 0540-pro.js |
| joinSentences | 34653 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34658 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34670 | 1 | — | 0540-pro.js |
| PRO_LINE | 34672 | 24 | — | 0540-pro.js |
| PRO_INFO | 34697 | 32 | — | 0540-pro.js |
| proFeatures | 34733 | 7 | — | 0540-pro.js |
| proIco | 34763 | 6 | — | 0540-pro.js |
| freeFeatures | 34770 | 6 | — | 0540-pro.js |
| openPro | 34776 | 7 | — | 0540-pro.js |
| proStrip | 34787 | 18 | — | 0540-pro.js |
| fillPro | 34805 | 78 | — | 0540-pro.js |
| buyPro | 34883 | 4 | — | 0540-pro.js |
| restorePro | 34887 | 5 | — | 0540-pro.js |
| proChanged | 34893 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34909 | 30 | — | 0550-export.js |
| plainNumber | 34944 | 4 | — | 0550-export.js |
| clearHistImport | 34956 | 4 | histImport | 0550-export.js |
| importHistory | 34960 | 6 | histImport | 0550-export.js |
| csvContext | 34981 | 6 | — | 0550-export.js |
| readContext | 34987 | 13 | — | 0550-export.js |
| mapSnapshot | 35000 | 1 | — | 0550-export.js |
| fitFormOk | 35005 | 1 | — | 0550-export.js |
| histArith | 35006 | 1 | — | 0550-export.js |
| histValueOk | 35007 | 1 | — | 0550-export.js |
| saysExact | 35010 | 1 | — | 0550-export.js |
| keptValueOk | 35011 | 1 | — | 0550-export.js |
| histDec | 35019 | 1 | — | 0550-export.js |
| histKindCell | 35027 | 1 | — | 0550-export.js |
| histValueCell | 35034 | 1 | — | 0550-export.js |
| histSolFits | 35037 | 9 | — | 0550-export.js |
| histValueFits | 35049 | 21 | — | 0550-export.js |
| histToolFromFile | 35074 | 15 | — | 0550-export.js |
| withZeros | 35091 | 1 | — | 0550-export.js |
| histKeyExpr | 35092 | 1 | — | 0550-export.js |
| histFromComma | 35094 | 7 | — | 0550-export.js |
| histFromFile | 35105 | 6 | — | 0550-export.js |
| histExprFromFile | 35114 | 4 | — | 0550-export.js |
| histMinute | 35120 | 1 | — | 0550-export.js |
| histFileSame | 35133 | 23 | — | 0550-export.js |
| histAnswerKey | 35159 | 6 | — | 0550-export.js |
| histSameLine | 35168 | 2 | — | 0550-export.js |
| renumberRead | 35174 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35189 | 6 | — | 0550-export.js |
| parseHistoryFile | 35196 | 91 | — | 0550-export.js |
| histCsvKey | 35312 | 1 | — | 0550-export.js |
| readHistoryFile | 35321 | 85 | histPinned | 0550-export.js |
| historyFileText | 35410 | 1 | — | 0550-export.js |
| exportHistory | 35413 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35444 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35449 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35457 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35467 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35473 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35482 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35500 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35530 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35553 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35560 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35595 | 7 | — | 0570-back-pause.js |
| resetKeys | 35606 | 5 | — | 0570-back-pause.js |
| resetSheet | 35611 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35636 | 12 | — | 0570-back-pause.js |
| undoReady | 35650 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35654 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35656 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35659 | 7 | — | 0570-back-pause.js |
| resetAll | 35666 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35696 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35705 | 23 | — | 0570-back-pause.js |
| defsOf | 35728 | 1 | — | 0570-back-pause.js |
| namesGone | 35730 | 10 | — | 0570-back-pause.js |
| putBackLater | 35743 | 7 | — | 0570-back-pause.js |
| lostSheet | 35752 | 10 | — | 0570-back-pause.js |
| resetUndo | 35762 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35823 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35832 | 4 | — | 0570-back-pause.js |
| plainObj | 35836 | 1 | — | 0570-back-pause.js |
| keptInner | 35838 | 1 | — | 0570-back-pause.js |
| nameOk | 35840 | 1 | — | 0570-back-pause.js |
| textOk | 35841 | 1 | — | 0570-back-pause.js |
| defVarOk | 35842 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35843 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35846 | 2 | — | 0570-back-pause.js |
| backupValue | 35849 | 57 | — | 0570-back-pause.js |
| backupCheck | 35909 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35958 | 4 | — | 0570-back-pause.js |
| utf8Size | 35983 | 10 | — | 0570-back-pause.js |
| megabytes | 35993 | 1 | — | 0570-back-pause.js |
| groupedInt | 35994 | 1 | — | 0570-back-pause.js |
| backupOver | 35996 | 35 | — | 0570-back-pause.js |
| backupData | 36032 | 24 | — | 0570-back-pause.js |
| backupExport | 36056 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36093 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36107 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36125 | 13 | — | 0570-back-pause.js |
| backupArrived | 36139 | 7 | — | 0570-back-pause.js |
| backupSheet | 36147 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36177 | 1 | — | 0570-back-pause.js |
| defineEach | 36179 | 12 | — | 0570-back-pause.js |
| backupApply | 36191 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36242 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36243 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36276 | 3 | — | 0580-boot.js |
| activeSkin | 36279 | 1 | — | 0580-boot.js |
| skinFace | 36281 | 6 | — | 0580-boot.js |
| openSettingAt | 36288 | 8 | — | 0580-boot.js |
| openThemes | 36297 | 5 | — | 0580-boot.js |
| closeSkinTip | 36307 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36308 | 21 | skinTip | 0580-boot.js |
| tellBars | 36332 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36342 | 7 | — | 0580-boot.js |
| addKeyHint | 36350 | 4 | — | 0580-boot.js |
| syncKeyHints | 36354 | 6 | — | 0580-boot.js |
| fitKeyHints | 36362 | 13 | — | 0580-boot.js |
| applyTheme | 36376 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36407 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36431 | 20 | — | 0580-boot.js |
| chooseLanguage | 36454 | 5 | — | 0580-boot.js |
| langAutoLabel | 36460 | 5 | — | 0580-boot.js |
| langAutoNote | 36465 | 1 | — | 0580-boot.js |
| setLanguage | 36466 | 25 | — | 0580-boot.js |
| boot | 36515 | 28 | — | 0580-boot.js |
| startupMark | 36548 | 8 | — | 0580-boot.js |
| startEngine | 36556 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
