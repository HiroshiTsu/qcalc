# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,706、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22883 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30691 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29720 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24269 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5218 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22627 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27578 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25697 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34200 | 205 | settings | 0520-settings.js |
| openPlot | 13515 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16433 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24914 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21713 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32449 | 193 | tools | 0480-tools-1.js |
| openWhole | 8953 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19027 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31429 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20706 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19793 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16656 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21505 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29320 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11282 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26006 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32203 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17221 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16178 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15932 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14217 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21179 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11444 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2681 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27812 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10705 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2422 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26179 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8087 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2646 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26307 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29593 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12358 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36334 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 536 | 3 | 2 | ansAgain, ansBack |
| committing | 5195 | 3 | 2 | commit, commitWork |
| stopping | 5195 | 3 | 2 | commit, commitWork |
| skinTip | 36399 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 752 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 833 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5195 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11817 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12358 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35021 | 1 | 2 | clearHistImport, importHistory |
| S | 801 | 80 | 1 | openSettings |
| NF | 872 | 45 | 1 | applyNumFmt |
| commaMode | 872 | 35 | 1 | applyNumFmt |
| engineReady | 3244 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1131 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 27022 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34534 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 546 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3244 | 2 | 1 | exprChanged |
| busyTimer | 5195 | 2 | 1 | commitWork |
| flashTimer | 5492 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 752 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 552 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 730 | 1 | — | 0040-settings.js |
| clampText | 731 | 1 | — | 0040-settings.js |
| textFactor | 732 | 1 | — | 0040-settings.js |
| textScale | 733 | 1 | — | 0040-settings.js |
| histScale | 734 | 1 | — | 0040-settings.js |
| wrapMode | 742 | 1 | — | 0040-settings.js |
| wrapChars | 743 | 1 | — | 0040-settings.js |
| applyWrap | 744 | 5 | — | 0040-settings.js |
| applyTextSize | 753 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 769 | 5 | refitT | 0040-settings.js |
| setTextFactor | 776 | 8 | — | 0040-settings.js |
| saveSettings | 834 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 854 | 4 | — | 0050-number-format.js |
| localeFormat | 861 | 11 | — | 0050-number-format.js |
| groupLike | 879 | 14 | — | 0050-number-format.js |
| applyNumFmt | 894 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 924 | 13 | — | 0050-number-format.js |
| isDigit | 937 | 1 | — | 0050-number-format.js |
| ungroupDots | 943 | 4 | — | 0050-number-format.js |
| toInternal | 947 | 10 | — | 0050-number-format.js |
| basedPoint | 958 | 1 | — | 0050-number-format.js |
| toDisplay | 960 | 8 | — | 0050-number-format.js |
| mathSource | 984 | 13 | — | 0050-number-format.js |
| commaMath | 998 | 17 | — | 0050-number-format.js |
| decSign | 1016 | 1 | — | 0050-number-format.js |
| digitSpaces | 1028 | 22 | — | 0050-number-format.js |
| groupedRun | 1053 | 11 | — | 0050-number-format.js |
| inverseProblem | 1067 | 7 | — | 0050-number-format.js |
| treeProblem | 1076 | 10 | — | 0050-number-format.js |
| formatProblem | 1086 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1132 | 8 | — | 0060-pro.js |
| proOffered | 1140 | 1 | — | 0060-pro.js |
| hasPro | 1141 | 1 | — | 0060-pro.js |
| proGate | 1212 | 6 | — | 0060-pro.js |
| maxPrecision | 1218 | 1 | — | 0060-pro.js |
| try3dLeft | 1228 | 4 | — | 0060-pro.js |
| can3d | 1232 | 1 | — | 0060-pro.js |
| may3d | 1234 | 1 | — | 0060-pro.js |
| open3dOk | 1236 | 6 | — | 0060-pro.js |
| startTry3d | 1242 | 6 | — | 0060-pro.js |
| endTry3d | 1249 | 7 | — | 0060-pro.js |
| showTry3d | 1256 | 1 | — | 0060-pro.js |
| trycadLeft | 1261 | 1 | — | 0060-pro.js |
| trycadMark | 1265 | 1 | — | 0060-pro.js |
| trycadWasOn | 1266 | 1 | — | 0060-pro.js |
| cadOk | 1267 | 12 | — | 0060-pro.js |
| endTrycad | 1279 | 6 | — | 0060-pro.js |
| left3d | 1287 | 6 | — | 0060-pro.js |
| reviewApi | 1317 | 4 | — | 0060-pro.js |
| reviewRec | 1321 | 1 | — | 0060-pro.js |
| installTime | 1329 | 6 | — | 0060-pro.js |
| reviewWhy | 1336 | 22 | — | 0060-pro.js |
| reviewMoment | 1359 | 6 | — | 0060-pro.js |
| askReview | 1365 | 6 | — | 0060-pro.js |
| reviewNote | 1371 | 1 | — | 0060-pro.js |
| noteUse | 1377 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1382 | 9 | — | 0060-pro.js |
| reviewDone | 1392 | 7 | — | 0060-pro.js |
| decimalsOnly | 1406 | 1 | — | 0060-pro.js |
| optsFor | 1407 | 4 | — | 0060-pro.js |
| addNotes | 1414 | 4 | — | 0060-pro.js |
| exactBeside | 1421 | 4 | — | 0060-pro.js |
| plainerForms | 1425 | 16 | — | 0060-pro.js |
| engineOpts | 1441 | 7 | — | 0060-pro.js |
| timeLimit | 1471 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1489 | 14 | — | 0070-history.js |
| histLineCheck | 1529 | 16 | — | 0070-history.js |
| validAnsNo | 1545 | 1 | — | 0070-history.js |
| histNoOf | 1563 | 1 | — | 0070-history.js |
| numberLines | 1566 | 6 | histNo | 0070-history.js |
| ansSkip | 1580 | 1 | — | 0070-history.js |
| setAnsNos | 1589 | 4 | ansNos | 0070-history.js |
| ansOf | 1595 | 13 | — | 0070-history.js |
| ansFollowHistory | 1610 | 12 | — | 0070-history.js |
| ansNowIndex | 1623 | 6 | — | 0070-history.js |
| toAsk | 1644 | 1 | — | 0070-history.js |
| askUses | 1645 | 16 | — | 0070-history.js |
| saveHistoryNow | 1662 | 1 | — | 0070-history.js |
| trimHistory | 1665 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1724 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1730 | 1 | — | 0080-elements-1.js |
| histUser | 1731 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1732 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1758 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1773 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1784 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1806 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1812 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1831 | 1 | — | 0080-elements-1.js |
| pinchApply | 1834 | 9 | — | 0080-elements-1.js |
| freezeLong | 1847 | 9 | — | 0080-elements-1.js |
| thawLong | 1856 | 1 | — | 0080-elements-1.js |
| bindPinch | 1857 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1967 | 1 | — | 0080-elements-1.js |
| makeKey | 2006 | 44 | — | 0080-elements-1.js |
| bindPress | 2053 | 26 | — | 0080-elements-1.js |
| openVarPop | 2082 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2096 | 1 | — | 0080-elements-1.js |
| symPage | 2100 | 23 | — | 0080-elements-1.js |
| symFields | 2124 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2141 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2189 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2212 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2213 | 12 | — | 0080-elements-1.js |
| foldKeys | 2232 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2248 | 35 | — | 0080-elements-1.js |
| setPage | 2283 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2296 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2309 | 9 | — | 0080-elements-1.js |
| progOn | 2329 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2330 | 4 | — | 0080-elements-1.js |
| progType | 2335 | 7 | — | 0080-elements-1.js |
| progInt | 2343 | 5 | — | 0080-elements-1.js |
| progParts | 2348 | 11 | — | 0080-elements-1.js |
| progBand | 2360 | 10 | progEl | 0080-elements-1.js |
| progSave | 2370 | 1 | — | 0080-elements-1.js |
| rpnClean | 2386 | 9 | — | 0080-elements-1.js |
| rpnItem | 2396 | 8 | — | 0080-elements-1.js |
| rpnLine | 2405 | 1 | — | 0080-elements-1.js |
| rpnFill | 2407 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2414 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2421 | 1 | — | 0080-elements-1.js |
| rpnSave | 2423 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2424 | 1 | — | 0080-elements-1.js |
| rpnKey | 2428 | 7 | — | 0080-elements-1.js |
| rpnArg | 2438 | 14 | — | 0080-elements-1.js |
| rpnWork | 2455 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2465 | 1 | — | 0080-elements-1.js |
| rpnTake | 2466 | 15 | — | 0080-elements-1.js |
| rpnOp | 2481 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2506 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2517 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2528 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2534 | 7 | — | 0080-elements-1.js |
| rpnShown | 2545 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2558 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2589 | 6 | — | 0080-elements-1.js |
| progRefresh | 2596 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2601 | 37 | — | 0080-elements-1.js |
| offerUndo | 2647 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2652 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2670 | 8 | — | 0080-elements-1.js |
| tgt | 2682 | 1 | — | 0080-elements-1.js |
| targetChanged | 2683 | 1 | — | 0080-elements-1.js |
| boxSelected | 2685 | 1 | — | 0080-elements-1.js |
| insert | 2686 | 32 | — | 0080-elements-1.js |
| naturalKey | 2723 | 17 | — | 0080-elements-1.js |
| naturalMove | 2742 | 11 | — | 0080-elements-1.js |
| mlOn | 2760 | 1 | — | 0080-elements-1.js |
| mlSetup | 2771 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2800 | 1 | — | 0080-elements-1.js |
| mlFromField | 2803 | 12 | — | 0080-elements-1.js |
| mlChanged | 2816 | 12 | — | 0080-elements-1.js |
| mlWords | 2829 | 5 | — | 0080-elements-1.js |
| mlTeX | 2839 | 15 | — | 0080-elements-1.js |
| mlInsert | 2855 | 11 | — | 0080-elements-1.js |
| mlAction | 2867 | 9 | — | 0080-elements-1.js |
| action | 2876 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2966 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3084 | 14 | — | 0080-elements-1.js |
| autosize | 3098 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3120 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3127 | 15 | — | 0080-elements-1.js |
| revealX | 3142 | 15 | — | 0080-elements-1.js |
| focusExpr | 3157 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3175 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3208 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3224 | 10 | — | 0090-elements-2.js |
| normalizeField | 3234 | 7 | — | 0090-elements-2.js |
| noteField | 3251 | 9 | — | 0090-elements-2.js |
| stepField | 3260 | 13 | — | 0090-elements-2.js |
| syncTyping | 3275 | 1 | — | 0090-elements-2.js |
| exprChanged | 3276 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3297 | 1 | — | 0090-elements-2.js |
| updateMathView | 3301 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3331 | 8 | — | 0090-elements-2.js |
| mathMarks | 3342 | 9 | — | 0090-elements-2.js |
| naturalSource | 3354 | 8 | — | 0090-elements-2.js |
| revealAt | 3362 | 10 | — | 0090-elements-2.js |
| revealIn | 3373 | 5 | — | 0090-elements-2.js |
| inputNotes | 3413 | 82 | — | 0090-elements-2.js |
| withNotes | 3496 | 10 | — | 0090-elements-2.js |
| previewFor | 3508 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3535 | 9 | — | 0090-elements-2.js |
| previewRefs | 3547 | 9 | — | 0090-elements-2.js |
| runPreview | 3556 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3592 | 16 | — | 0090-elements-2.js |
| shownText | 3609 | 6 | — | 0090-elements-2.js |
| displayResult | 3615 | 6 | — | 0090-elements-2.js |
| copyResultText | 3623 | 5 | — | 0090-elements-2.js |
| latexOf | 3631 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3665 | 20 | — | 0090-elements-2.js |
| ungroupText | 3687 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3693 | 4 | — | 0090-elements-2.js |
| resultText | 3697 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3708 | 40 | — | 0090-elements-2.js |
| supText | 3761 | 1 | — | 0090-elements-2.js |
| topApprox | 3763 | 13 | — | 0090-elements-2.js |
| resultLines | 3777 | 7 | — | 0090-elements-2.js |
| hasUnits | 3785 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3791 | 7 | — | 0090-elements-2.js |
| numberNodes | 3801 | 41 | — | 0090-elements-2.js |
| plainInto | 3843 | 14 | — | 0090-elements-2.js |
| groupText | 3863 | 14 | — | 0090-elements-2.js |
| mathWords | 3881 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3945 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3976 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4013 | 7 | — | 0090-elements-2.js |
| showResult | 4020 | 20 | — | 0090-elements-2.js |
| showReply | 4040 | 1 | — | 0090-elements-2.js |
| fitLines | 4043 | 27 | — | 0090-elements-2.js |
| isMathWord | 4073 | 1 | — | 0090-elements-2.js |
| mathResult | 4076 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4217 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4218 | 6 | — | 0090-elements-2.js |
| endsOpen | 4225 | 1 | — | 0090-elements-2.js |
| localMessage | 4226 | 13 | — | 0090-elements-2.js |
| sayable | 4247 | 1 | — | 0090-elements-2.js |
| POLE | 4248 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4249 | 1 | — | 0090-elements-2.js |
| typedCall | 4251 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4262 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4274 | 1 | — | 0100-giac-1.js |
| casKind | 4275 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4294 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4306 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4316 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4326 | 10 | — | 0100-giac-1.js |
| casHint | 4337 | 13 | — | 0100-giac-1.js |
| casLoad | 4353 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4357 | 9 | — | 0100-giac-1.js |
| casFailText | 4368 | 1 | — | 0100-giac-1.js |
| casPlain | 4375 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4376 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4381 | 6 | — | 0100-giac-1.js |
| casSame | 4389 | 5 | — | 0100-giac-1.js |
| casNum | 4410 | 6 | — | 0100-giac-1.js |
| casClose | 4418 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4423 | 1 | — | 0100-giac-1.js |
| listOf | 4424 | 1 | — | 0100-giac-1.js |
| casCheck | 4425 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4533 | 5 | — | 0100-giac-1.js |
| casDefinite | 4543 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4595 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4627 | 23 | — | 0100-giac-1.js |
| topSplit | 4651 | 9 | — | 0100-giac-1.js |
| casAngled | 4666 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4672 | 12 | — | 0100-giac-1.js |
| casTry | 4684 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4819 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4840 | 58 | — | 0100-giac-1.js |
| topArgs | 4899 | 10 | — | 0100-giac-1.js |
| orderNote | 4913 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4916 | 1 | — | 0100-giac-1.js |
| engineForm | 4917 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4918 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4919 | 44 | — | 0100-giac-1.js |
| exactAgain | 4974 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4985 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5022 | 15 | — | 0100-giac-1.js |
| quantityName | 5037 | 1 | — | 0100-giac-1.js |
| dimText | 5039 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5051 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5056 | 25 | — | 0100-giac-1.js |
| showPreview | 5089 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5101 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5102 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5103 | 36 | — | 0100-giac-1.js |
| inchHint | 5142 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5153 | 1 | — | 0100-giac-1.js |
| symbolNote | 5156 | 20 | — | 0100-giac-1.js |
| inchNote | 5176 | 11 | — | 0100-giac-1.js |
| cutMessage | 5188 | 6 | — | 0100-giac-1.js |
| commit | 5206 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5218 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5486 | 1 | — | 0100-giac-1.js |
| keptStale | 5487 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5489 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5493 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5500 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5544 | 19 | — | 0100-giac-1.js |
| releaseKept | 5565 | 31 | kept | 0100-giac-1.js |
| keptCut | 5602 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5650 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5674 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5684 | 16 | — | 0100-giac-1.js |
| definitionMade | 5700 | 30 | — | 0100-giac-1.js |
| setInput | 5730 | 8 | — | 0100-giac-1.js |
| hasAns | 5744 | 1 | — | 0110-giac-2.js |
| ansResolved | 5745 | 13 | — | 0110-giac-2.js |
| ansAgain | 5763 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5787 | 7 | — | 0110-giac-2.js |
| announce | 5819 | 7 | — | 0110-giac-2.js |
| formBoxes | 5852 | 1 | — | 0110-giac-2.js |
| cfRow | 5854 | 1 | — | 0110-giac-2.js |
| cfCol | 5855 | 1 | — | 0110-giac-2.js |
| cfOp | 5856 | 1 | — | 0110-giac-2.js |
| cfBig | 5857 | 1 | — | 0110-giac-2.js |
| cfT | 5858 | 1 | — | 0110-giac-2.js |
| cfLbl | 5859 | 1 | — | 0110-giac-2.js |
| textWidth | 5959 | 1 | — | 0110-giac-2.js |
| cfTeX | 5961 | 1 | — | 0110-giac-2.js |
| renderTeX | 5962 | 4 | — | 0110-giac-2.js |
| scanBox | 5970 | 11 | — | 0110-giac-2.js |
| boxText | 5982 | 5 | — | 0110-giac-2.js |
| isName | 5987 | 1 | — | 0110-giac-2.js |
| asUnknown | 5990 | 5 | — | 0110-giac-2.js |
| formUnknown | 5998 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6000 | 9 | — | 0110-giac-2.js |
| formVar | 6010 | 5 | — | 0110-giac-2.js |
| formValue | 6015 | 10 | — | 0110-giac-2.js |
| eqNames | 6026 | 4 | — | 0110-giac-2.js |
| countEq | 6030 | 1 | — | 0110-giac-2.js |
| formProblems | 6032 | 36 | — | 0110-giac-2.js |
| formMissing | 6069 | 9 | — | 0110-giac-2.js |
| openForm | 6079 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6202 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6264 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6288 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6338 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6342 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6377 | 7 | — | 0110-giac-2.js |
| showCellPos | 6384 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6389 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6417 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6427 | 1 | — | 0110-giac-2.js |
| buildEquations | 6428 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6462 | 2 | — | 0110-giac-2.js |
| removeEquation | 6464 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6475 | 6 | — | 0110-giac-2.js |
| eqSide | 6482 | 5 | — | 0110-giac-2.js |
| solveExpr | 6487 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6501 | 4 | — | 0110-giac-2.js |
| closeForm | 6505 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6517 | 4 | — | 0110-giac-2.js |
| focusBox | 6524 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6533 | 11 | — | 0110-giac-2.js |
| formEnter | 6547 | 17 | — | 0110-giac-2.js |
| formChanged | 6564 | 67 | — | 0110-giac-2.js |
| revealResult | 6635 | 14 | — | 0110-giac-2.js |
| formInsert | 6650 | 17 | — | 0110-giac-2.js |
| formCalculate | 6667 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6700 | 8 | — | 0110-giac-2.js |
| formRestore | 6708 | 8 | — | 0110-giac-2.js |
| formRemember | 6717 | 19 | — | 0110-giac-2.js |
| keepDraft | 6739 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6744 | 5 | — | 0110-giac-2.js |
| formStep | 6750 | 14 | — | 0110-giac-2.js |
| formClear | 6764 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6775 | 23 | — | 0110-giac-2.js |
| matrixCells | 6799 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6809 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6822 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6839 | 11 | — | 0110-giac-2.js |
| pasteValue | 6852 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6860 | 10 | — | 0110-giac-2.js |
| pastedValues | 6871 | 12 | — | 0110-giac-2.js |
| pasteText | 6885 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6891 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6958 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6967 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6996 | 27 | — | 0110-giac-2.js |
| parseBlock | 7023 | 17 | — | 0110-giac-2.js |
| formPaste | 7040 | 42 | — | 0110-giac-2.js |
| splitTop | 7084 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7095 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7138 | 8 | — | 0110-giac-2.js |
| hasX | 7152 | 1 | — | 0110-giac-2.js |
| r6 | 7153 | 1 | — | 0110-giac-2.js |
| eqVars | 7154 | 4 | — | 0110-giac-2.js |
| formGraphable | 7158 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7178 | 11 | — | 0110-giac-2.js |
| around | 7189 | 1 | — | 0110-giac-2.js |
| pairText | 7190 | 1 | — | 0110-giac-2.js |
| formGraph | 7191 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7275 | 11 | — | 0120-giac-3.js |
| plotSystem | 7287 | 15 | — | 0120-giac-3.js |
| matrixRows | 7313 | 15 | — | 0120-giac-3.js |
| graphRoute | 7328 | 32 | — | 0120-giac-3.js |
| graphOf | 7360 | 23 | — | 0120-giac-3.js |
| graphLabel | 7384 | 2 | — | 0120-giac-3.js |
| plottable | 7391 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7400 | 1 | — | 0120-giac-3.js |
| beforeClose | 7402 | 4 | — | 0120-giac-3.js |
| selectBox | 7408 | 17 | — | 0120-giac-3.js |
| firstPart | 7427 | 5 | — | 0120-giac-3.js |
| referenceParts | 7445 | 1 | — | 0120-giac-3.js |
| referenceText | 7446 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7447 | 1 | — | 0120-giac-3.js |
| lineRefs | 7449 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7450 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7472 | 16 | — | 0120-giac-3.js |
| rowValue | 7518 | 7 | — | 0120-giac-3.js |
| insertText | 7528 | 7 | — | 0120-giac-3.js |
| wrapValue | 7535 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7549 | 7 | — | 0120-giac-3.js |
| roundHowText | 7557 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7563 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7588 | 4 | — | 0120-giac-3.js |
| halfUlp | 7593 | 6 | — | 0120-giac-3.js |
| keptValue | 7606 | 7 | — | 0120-giac-3.js |
| applyUnc | 7615 | 10 | — | 0120-giac-3.js |
| settlePM | 7629 | 1 | — | 0120-giac-3.js |
| settleUnc | 7634 | 21 | — | 0120-giac-3.js |
| pmRight | 7673 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7674 | 1 | — | 0120-giac-3.js |
| lossKind | 7675 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7690 | 1 | — | 0120-giac-3.js |
| lossFound | 7693 | 17 | — | 0120-giac-3.js |
| settleLoss | 7712 | 31 | — | 0120-giac-3.js |
| lossPreview | 7745 | 6 | — | 0120-giac-3.js |
| decParts | 7753 | 6 | — | 0120-giac-3.js |
| sigDigits | 7760 | 1 | — | 0120-giac-3.js |
| roundSig | 7762 | 12 | — | 0120-giac-3.js |
| decAgree | 7775 | 7 | — | 0120-giac-3.js |
| curPrecision | 7783 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7787 | 1 | — | 0120-giac-3.js |
| ansBack | 7803 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7821 | 1 | — | 0120-giac-3.js |
| bigGet | 7827 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7830 | 1 | — | 0120-giac-3.js |
| bigTried | 7831 | 1 | — | 0120-giac-3.js |
| hpGet | 7832 | 1 | — | 0120-giac-3.js |
| selUnc | 7836 | 5 | — | 0120-giac-3.js |
| lineUsable | 7842 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7844 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7848 | 5 | — | 0120-giac-3.js |
| refApprox | 7854 | 12 | — | 0120-giac-3.js |
| refineRefs | 7870 | 31 | — | 0120-giac-3.js |
| askExact | 7907 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7914 | 10 | — | 0120-giac-3.js |
| knowSure | 7926 | 17 | — | 0120-giac-3.js |
| sureRefs | 7944 | 1 | — | 0120-giac-3.js |
| lineAgain | 7950 | 1 | — | 0120-giac-3.js |
| bigExact | 7951 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7993 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8005 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8011 | 4 | — | 0120-giac-3.js |
| insertResult | 8016 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8054 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8063 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8065 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8071 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8072 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8080 | 1 | — | 0120-giac-3.js |
| renderHistory | 8088 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8127 | 4 | — | 0120-giac-3.js |
| drawOlder | 8131 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8146 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8150 | 12 | — | 0120-giac-3.js |
| historyItem | 8163 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8226 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8252 | 16 | — | 0120-giac-3.js |
| oneItems | 8274 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8275 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8276 | 11 | — | 0120-giac-3.js |
| oneLines | 8287 | 14 | — | 0120-giac-3.js |
| edgeFade | 8303 | 6 | — | 0120-giac-3.js |
| fadeSel | 8313 | 1 | — | 0120-giac-3.js |
| fadesIn | 8314 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8327 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8336 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8362 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8413 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8414 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8422 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8456 | 92 | — | 0120-giac-3.js |
| functionOfX | 8551 | 8 | — | 0120-giac-3.js |
| outerParens | 8560 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8579 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8638 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8648 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8658 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8671 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8675 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8687 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8700 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8703 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8723 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8729 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8730 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8737 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8766 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8767 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8771 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8791 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8906 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8953 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9142 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9207 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9239 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9260 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10372 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10384 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10407 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10410 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10414 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10431 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10436 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10448 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10459 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10521 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10560 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10689 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10731 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10738 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10739 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10752 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10753 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10754 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10760 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10786 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10794 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10860 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10902 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10911 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10920 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10929 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10939 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10953 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10969 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10974 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10986 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10987 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10989 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10992 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10999 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11011 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11012 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11014 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11023 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11038 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11049 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11050 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11067 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11083 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11098 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11112 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11113 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11115 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11162 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11180 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11188 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11209 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11210 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11221 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11234 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11268 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11282 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11436 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11445 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11463 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11472 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11493 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11499 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11520 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11526 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11536 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11551 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11583 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11588 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11627 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11656 | 17 | — | 0150-a-line-of-the.js |
| panel | 11675 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11720 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11789 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11797 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11818 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11823 | 14 | — | 0160-examples.js |
| runStarter | 11837 | 6 | nextOpts | 0160-examples.js |
| useExample | 11987 | 5 | — | 0160-examples.js |
| openExamples | 11992 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12026 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12061 | 7 | — | 0170-catalogs.js |
| catName | 12105 | 1 | — | 0170-catalogs.js |
| openCatalog | 12224 | 73 | — | 0170-catalogs.js |
| catalogRow | 12297 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12331 | 11 | — | 0170-catalogs.js |
| useItem | 12342 | 5 | — | 0170-catalogs.js |
| unitText | 12384 | 5 | — | 0170-catalogs.js |
| loadSugData | 12389 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12396 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12424 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12440 | 15 | — | 0170-catalogs.js |
| unitsIn | 12457 | 14 | — | 0170-catalogs.js |
| unitNote | 12471 | 1 | — | 0170-catalogs.js |
| conversionChips | 12487 | 13 | — | 0170-catalogs.js |
| nameChips | 12502 | 40 | — | 0170-catalogs.js |
| unitCategory | 12543 | 4 | — | 0170-catalogs.js |
| showSuggest | 12547 | 11 | — | 0170-catalogs.js |
| applySuggest | 12559 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12580 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12622 | 62 | — | 0170-catalogs.js |
| argContext | 12689 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12707 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12743 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12771 | 1 | — | 0180-plot.js |
| topParts | 12773 | 12 | — | 0180-plot.js |
| topEquals | 12786 | 9 | — | 0180-plot.js |
| lineItems | 12798 | 28 | — | 0180-plot.js |
| equal2dKey | 12830 | 1 | — | 0180-plot.js |
| equal2dFor | 12831 | 9 | — | 0180-plot.js |
| plotItems | 12840 | 7 | — | 0180-plot.js |
| itemDefines | 12850 | 1 | — | 0180-plot.js |
| boxKind | 12864 | 1 | — | 0180-plot.js |
| tRange | 12866 | 1 | — | 0180-plot.js |
| sampleCurve | 12868 | 27 | — | 0180-plot.js |
| marchCells | 12897 | 48 | — | 0180-plot.js |
| gridAxis | 12945 | 1 | — | 0180-plot.js |
| computeImplicit | 12947 | 50 | — | 0180-plot.js |
| implicitWindow | 12998 | 8 | — | 0180-plot.js |
| shownExpr | 13009 | 1 | — | 0180-plot.js |
| setItems | 13010 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13051 | 1 | — | 0190-sliders.js |
| sliderLetters | 13053 | 13 | — | 0190-sliders.js |
| withSliders | 13067 | 4 | — | 0190-sliders.js |
| sliderOf | 13074 | 9 | — | 0190-sliders.js |
| sliderSet | 13083 | 5 | — | 0190-sliders.js |
| sliderValues | 13088 | 5 | — | 0190-sliders.js |
| sliderShown | 13093 | 1 | — | 0190-sliders.js |
| sliderBox | 13096 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13222 | 22 | — | 0190-sliders.js |
| sliderGif | 13246 | 39 | — | 0190-sliders.js |
| frameWithBand | 13286 | 12 | — | 0190-sliders.js |
| closedCurve | 13300 | 6 | — | 0190-sliders.js |
| selfCrossings | 13312 | 35 | — | 0190-sliders.js |
| crossesItself | 13347 | 38 | — | 0190-sliders.js |
| overlapShare | 13388 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13424 | 1 | — | 0190-sliders.js |
| curveValue | 13425 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13441 | 23 | — | 0190-sliders.js |
| computeCurves | 13464 | 12 | — | 0190-sliders.js |
| curvesBox | 13477 | 8 | — | 0190-sliders.js |
| drawCurves | 13485 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13505 | 10 | — | 0190-sliders.js |
| openPlot | 13515 | 204 | — | 0190-sliders.js |
| openPlotWith | 13727 | 30 | — | 0190-sliders.js |
| askEngine | 13763 | 4 | — | 0190-sliders.js |
| numValue | 13771 | 5 | — | 0190-sliders.js |
| exactText | 13777 | 4 | — | 0190-sliders.js |
| withoutC | 13784 | 8 | — | 0190-sliders.js |
| applyPending | 13793 | 45 | — | 0190-sliders.js |
| compute | 13838 | 98 | — | 0190-sliders.js |
| autoView | 13936 | 50 | — | 0190-sliders.js |
| ctlRoom | 13987 | 4 | — | 0190-sliders.js |
| withoutRoom | 13992 | 5 | — | 0190-sliders.js |
| gifRoom | 13998 | 5 | — | 0190-sliders.js |
| niceStep | 14003 | 6 | — | 0190-sliders.js |
| engineNum | 14010 | 3 | — | 0190-sliders.js |
| fmt | 14014 | 7 | — | 0190-sliders.js |
| gridValues | 14023 | 8 | — | 0190-sliders.js |
| viewOk | 14032 | 4 | — | 0190-sliders.js |
| draw | 14036 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14147 | 27 | — | 0190-sliders.js |
| shortValue | 14176 | 10 | — | 0190-sliders.js |
| zoom | 14186 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14217 | 134 | — | 0190-sliders.js |
| showPoint | 14351 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14377 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14425 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14426 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14431 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14447 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14451 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14452 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14467 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14496 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14506 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14527 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14579 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14584 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14586 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14590 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14601 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14612 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14623 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14648 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14663 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14684 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14698 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14717 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14737 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14750 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14777 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14779 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14784 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14797 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14805 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14807 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14826 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14849 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14855 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14863 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14882 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14913 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14925 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14938 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14940 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14945 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14951 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14952 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14954 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14955 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14962 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14980 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15007 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15075 | 62 | — | 0230-area.js |
| syncAreaBox | 15138 | 8 | — | 0230-area.js |
| setAreaOpen | 15148 | 11 | — | 0230-area.js |
| revToggled | 15161 | 11 | — | 0230-area.js |
| revFailed | 15180 | 6 | — | 0230-area.js |
| revLit | 15186 | 1 | — | 0230-area.js |
| revTo3d | 15187 | 25 | — | 0230-area.js |
| revHint | 15214 | 13 | — | 0230-area.js |
| revReady | 15229 | 7 | — | 0230-area.js |
| buildShapes | 15240 | 27 | — | 0230-area.js |
| buildShapes2d | 15267 | 1 | — | 0230-area.js |
| drawShape2d | 15270 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15281 | 23 | — | 0230-area.js |
| areaG | 15304 | 1 | — | 0230-area.js |
| areaTyped | 15308 | 1 | — | 0230-area.js |
| areaPairChanged | 15309 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15381 | 16 | — | 0230-area.js |
| findCrossings | 15401 | 34 | — | 0230-area.js |
| crossingsOver | 15438 | 12 | — | 0230-area.js |
| niceNumber | 15452 | 14 | — | 0230-area.js |
| short | 15466 | 1 | — | 0230-area.js |
| numberPart | 15468 | 4 | — | 0230-area.js |
| splitRoots | 15473 | 8 | — | 0230-area.js |
| computeArea | 15484 | 11 | — | 0230-area.js |
| areaKey | 15496 | 4 | — | 0230-area.js |
| showAreaMode | 15500 | 7 | — | 0230-area.js |
| setAreaMode | 15507 | 11 | — | 0230-area.js |
| revealArea | 15519 | 9 | — | 0230-area.js |
| computeAreaOnly | 15529 | 75 | — | 0230-area.js |
| seriesY | 15606 | 11 | — | 0230-area.js |
| drawArea | 15617 | 88 | — | 0230-area.js |
| fmtK | 15706 | 5 | — | 0230-area.js |
| revState | 15712 | 4 | — | 0230-area.js |
| revUndoable | 15716 | 12 | — | 0230-area.js |
| revRestore | 15728 | 7 | — | 0230-area.js |
| revOpen | 15736 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15755 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15756 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15758 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15763 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15775 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15778 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15792 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15826 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15833 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15841 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15861 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15871 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15875 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15930 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15932 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16070 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16097 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16178 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16322 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16354 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16367 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16383 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16384 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16386 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16398 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16411 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16418 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16422 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16433 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16639 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16656 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16822 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16840 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16843 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16867 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16887 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16894 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16919 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16932 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16998 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17112 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17147 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17160 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17190 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17212 | 1 | — | 0260-volume.js |
| shapeTo3d | 17214 | 7 | — | 0260-volume.js |
| buildVolume3d | 17221 | 143 | — | 0260-volume.js |
| volumeAuto | 17366 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17378 | 6 | — | 0260-volume.js |
| drawSphere | 17386 | 25 | — | 0260-volume.js |
| clearVolume | 17412 | 8 | — | 0260-volume.js |
| setVolumeShade | 17422 | 15 | — | 0260-volume.js |
| solidNow | 17445 | 7 | — | 0260-volume.js |
| showSolidValues | 17452 | 17 | — | 0260-volume.js |
| solidRefresh | 17470 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17475 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17482 | 30 | — | 0260-volume.js |
| volumeSetup | 17513 | 10 | — | 0260-volume.js |
| realRegion | 17533 | 10 | — | 0260-volume.js |
| findRealRegion | 17543 | 58 | — | 0260-volume.js |
| signChanges | 17602 | 9 | — | 0260-volume.js |
| polar | 17611 | 1 | — | 0260-volume.js |
| regionExpr | 17614 | 6 | — | 0260-volume.js |
| regionNumeric | 17622 | 10 | — | 0260-volume.js |
| regionDigits | 17633 | 1 | — | 0260-volume.js |
| regionExact | 17639 | 1 | — | 0260-volume.js |
| regionIntegral | 17642 | 9 | — | 0260-volume.js |
| aboutValue | 17652 | 1 | — | 0260-volume.js |
| computeVolume | 17655 | 32 | — | 0260-volume.js |
| encOffer | 17690 | 9 | — | 0260-volume.js |
| computeSurface | 17701 | 64 | — | 0260-volume.js |
| encD | 17788 | 1 | — | 0260-volume.js |
| encGrid | 17790 | 5 | — | 0260-volume.js |
| encParts | 17796 | 22 | — | 0260-volume.js |
| encEdge | 17820 | 14 | — | 0260-volume.js |
| nearSimples | 17835 | 12 | — | 0260-volume.js |
| nearSimple | 17847 | 1 | — | 0260-volume.js |
| shiftSq | 17849 | 1 | — | 0260-volume.js |
| encValues | 17851 | 1 | — | 0260-volume.js |
| encRound | 17853 | 39 | — | 0260-volume.js |
| encRect | 17894 | 33 | — | 0260-volume.js |
| encSum | 17929 | 28 | — | 0260-volume.js |
| encNumeric | 17959 | 6 | — | 0260-volume.js |
| encText | 17966 | 12 | — | 0260-volume.js |
| encExpr | 17980 | 13 | — | 0260-volume.js |
| encIntegral | 17995 | 20 | — | 0260-volume.js |
| encRegion | 18018 | 34 | — | 0260-volume.js |
| computeEnclosed | 18053 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18143 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18144 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18157 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18169 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18190 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18192 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18291 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18363 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18380 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18380 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18382 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18389 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18404 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18412 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18418 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18452 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18462 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18474 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18558 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18564 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18573 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18646 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18648 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18657 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18682 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18713 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18779 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18799 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18812 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18823 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18824 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18830 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18880 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18881 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18887 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18911 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18920 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18951 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18958 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18961 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18968 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18986 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18990 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19014 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19021 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19026 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19027 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19211 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19224 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19274 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19282 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19298 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19332 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19350 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19351 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19358 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19364 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19376 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19381 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19396 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19415 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19436 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19486 | 10 | — | 0290-3d-plot-1.js |
| labText | 19497 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19500 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19501 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19512 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19527 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19532 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19551 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19566 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19595 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19597 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19599 | 1 | — | 0290-3d-plot-1.js |
| digits | 19601 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19611 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19615 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19622 | 29 | — | 0290-3d-plot-1.js |
| digText | 19652 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19661 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19663 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19665 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19669 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19681 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19761 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19770 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19786 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19793 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19966 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19993 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20022 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20043 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20055 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20068 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20081 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20141 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20144 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20173 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20251 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20282 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20324 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20370 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20377 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20383 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20392 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20397 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20403 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20404 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20405 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20409 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20410 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20411 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20419 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20471 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20495 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20552 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20582 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20613 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20637 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20644 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20699 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20706 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20917 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20936 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20979 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20982 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20983 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20985 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20989 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20995 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21110 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21159 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21179 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21314 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21327 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21384 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21505 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21670 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21713 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21913 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21934 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21936 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21947 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21966 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21997 | 1 | — | 0310-3d-plot-3.js |
| pp | 21999 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22002 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22009 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22019 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22026 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22064 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22104 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22112 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22119 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22149 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22151 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22158 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22175 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22189 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22264 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22379 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22449 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22478 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22531 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22556 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22615 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22627 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22879 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22883 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23666 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23679 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23700 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23731 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23951 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23952 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23954 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23963 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23964 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23969 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23970 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23976 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23987 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23988 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24001 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24034 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24048 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24068 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24091 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24115 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24136 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24151 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24171 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24197 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24207 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24230 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24243 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24269 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24799 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24805 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24807 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24826 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24884 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24888 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24894 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24902 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24914 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25117 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25120 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25123 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25124 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25125 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25151 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25158 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25170 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25179 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25199 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25222 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25228 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25232 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25251 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25289 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25333 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25367 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25369 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25370 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25376 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25378 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25390 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25403 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25415 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25426 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25445 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25458 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25480 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25487 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25499 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25504 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25549 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25577 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25592 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25629 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25697 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25910 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25935 | 14 | — | 0380-user-definitions.js |
| noteNames | 25950 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25966 | 26 | — | 0380-user-definitions.js |
| renameDef | 25996 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26005 | 1 | — | 0380-user-definitions.js |
| openDefs | 26006 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26153 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26161 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26180 | 9 | — | 0390-exchange-rates.js |
| openRates | 26189 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26223 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26233 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26234 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26243 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26254 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26264 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26308 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26329 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26341 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26354 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26367 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26368 | 28 | — | 0400-history-search-selection.js |
| selKey | 26401 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26402 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26426 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26451 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26459 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26487 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26495 | 12 | — | 0400-history-search-selection.js |
| selMore | 26507 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26580 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26585 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26597 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26598 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26614 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26623 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26648 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26673 | 12 | — | 0410-memory-keys.js |
| showMemory | 26685 | 6 | — | 0410-memory-keys.js |
| memOp | 26697 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26714 | 3 | — | 0410-memory-keys.js |
| memAdd | 26717 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26767 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26784 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26794 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26800 | 5 | — | 0420-what-is-new.js |
| closeNews | 26807 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26808 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26853 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26876 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26877 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26880 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26891 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26893 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26922 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26932 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26937 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26946 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26996 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26998 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27014 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27023 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27032 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27050 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27072 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27090 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27099 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27116 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27119 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27125 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27134 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27144 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27155 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27179 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27200 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27201 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27215 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27221 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27227 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27242 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27346 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27353 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27381 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27387 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27396 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27403 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27412 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27417 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27422 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27423 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27424 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27433 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27438 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27449 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27456 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27480 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27483 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27500 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27531 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27538 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27541 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27544 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27548 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27559 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27578 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27797 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27815 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27817 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27825 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27828 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27837 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27844 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27851 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27879 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27880 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27884 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27896 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27910 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27972 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28005 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28094 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28107 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28140 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28203 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28205 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28241 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28274 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28287 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28296 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28301 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28362 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28372 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28382 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28485 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28560 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28610 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28683 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28723 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28728 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28734 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28792 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28801 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28823 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28825 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28828 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28829 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28875 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28890 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28894 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28900 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28906 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28952 | 1 | — | 0450-conversion.js |
| fuelFrom | 28953 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28956 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28975 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28977 | 5 | — | 0460-statistics-1.js |
| statNum | 28983 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28998 | 5 | — | 0460-statistics-1.js |
| statVal | 29007 | 4 | — | 0460-statistics-1.js |
| statPlain | 29019 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29030 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29042 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29054 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29067 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29074 | 4 | — | 0460-statistics-1.js |
| statMedian | 29084 | 1 | — | 0460-statistics-1.js |
| statSum | 29088 | 5 | — | 0460-statistics-1.js |
| statOne | 29094 | 17 | — | 0460-statistics-1.js |
| allSame | 29114 | 1 | — | 0460-statistics-1.js |
| statLine | 29117 | 17 | — | 0460-statistics-1.js |
| statR2 | 29136 | 10 | — | 0460-statistics-1.js |
| statModels | 29147 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29266 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29276 | 14 | — | 0460-statistics-1.js |
| slipKey | 29318 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29320 | 155 | — | 0460-statistics-1.js |
| importDecode | 29490 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29507 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29528 | 7 | — | 0460-statistics-1.js |
| importParse | 29536 | 33 | — | 0460-statistics-1.js |
| importFailText | 29569 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29580 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29595 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29670 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29694 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29700 | 2 | — | 0460-statistics-1.js |
| noteWord | 29704 | 1 | — | 0460-statistics-1.js |
| noteUses | 29706 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29720 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30396 | 9 | — | 0460-statistics-1.js |
| DISTS | 30406 | 7 | — | 0460-statistics-1.js |
| distCheck | 30415 | 7 | — | 0460-statistics-1.js |
| distPdf | 30423 | 14 | — | 0460-statistics-1.js |
| distMoments | 30458 | 7 | — | 0470-statistics-2.js |
| distRange | 30465 | 8 | — | 0470-statistics-2.js |
| distExpr | 30479 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30496 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30539 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30567 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30583 | 8 | — | 0470-statistics-2.js |
| tickNum | 30591 | 1 | — | 0470-statistics-2.js |
| binStep | 30595 | 10 | — | 0470-statistics-2.js |
| statPoly | 30606 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30627 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30629 | 1 | — | 0470-statistics-2.js |
| statsNow | 30635 | 1 | — | 0470-statistics-2.js |
| statsWith | 30642 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30654 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30677 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30691 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31429 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31814 | 1 | — | 0480-tools-1.js |
| toolMatches | 31815 | 6 | — | 0480-tools-1.js |
| toolTexts | 31826 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31839 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31848 | 4 | — | 0480-tools-1.js |
| toolMoment | 31857 | 1 | — | 0480-tools-1.js |
| toolCopy | 31858 | 1 | — | 0480-tools-1.js |
| toolKeep | 31859 | 1 | — | 0480-tools-1.js |
| toolMemo | 31861 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31862 | 1 | — | 0480-tools-1.js |
| itApi | 31863 | 8 | — | 0480-tools-1.js |
| loadCAD | 31872 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31878 | 4 | — | 0480-tools-1.js |
| cadApi | 31882 | 12 | — | 0480-tools-1.js |
| openCAD | 31894 | 4 | — | 0480-tools-1.js |
| pickCad | 31900 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31925 | 8 | — | 0480-tools-1.js |
| cadArrived | 31933 | 26 | — | 0480-tools-1.js |
| loadAR | 31960 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31963 | 4 | — | 0480-tools-1.js |
| arApi | 31969 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31976 | 3 | — | 0480-tools-1.js |
| loadTech | 31982 | 4 | — | 0480-tools-1.js |
| jsonOf | 31986 | 1 | — | 0480-tools-1.js |
| techApi | 31987 | 23 | — | 0480-tools-1.js |
| openTech | 32010 | 3 | — | 0480-tools-1.js |
| addToolLine | 32015 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32029 | 1 | — | 0480-tools-1.js |
| itKindOf | 32034 | 15 | — | 0480-tools-1.js |
| itWork | 32049 | 4 | — | 0480-tools-1.js |
| itPreview | 32054 | 8 | — | 0480-tools-1.js |
| itCommit | 32063 | 8 | — | 0480-tools-1.js |
| updateItBand | 32074 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32090 | 3 | — | 0480-tools-1.js |
| useTool | 32093 | 11 | — | 0480-tools-1.js |
| toolRow | 32104 | 5 | — | 0480-tools-1.js |
| openTools | 32109 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32175 | 2 | — | 0480-tools-1.js |
| PV | 32178 | 23 | — | 0480-tools-1.js |
| PHYS | 32203 | 144 | — | 0480-tools-1.js |
| sigDigits | 32348 | 8 | — | 0480-tools-1.js |
| sigRound | 32358 | 13 | — | 0480-tools-1.js |
| unitShow | 32372 | 1 | — | 0480-tools-1.js |
| supNum | 32373 | 1 | — | 0480-tools-1.js |
| unitDim | 32376 | 8 | — | 0480-tools-1.js |
| physValue | 32386 | 14 | — | 0480-tools-1.js |
| physParse | 32401 | 6 | — | 0480-tools-1.js |
| physSolve | 32408 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32449 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32650 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32651 | 1 | — | 0480-tools-1.js |
| prRng | 32654 | 5 | — | 0480-tools-1.js |
| prGcd | 32659 | 1 | — | 0480-tools-1.js |
| prQ | 32660 | 1 | — | 0480-tools-1.js |
| prQtext | 32661 | 1 | — | 0480-tools-1.js |
| prPoly | 32664 | 9 | — | 0480-tools-1.js |
| prMake | 32674 | 75 | — | 0480-tools-1.js |
| prSteps | 32750 | 1 | — | 0480-tools-1.js |
| prAsk | 32751 | 6 | — | 0480-tools-1.js |
| prAnswer | 32758 | 8 | — | 0480-tools-1.js |
| prParts | 32767 | 7 | — | 0480-tools-1.js |
| prJudge | 32775 | 23 | — | 0480-tools-1.js |
| prHint | 32799 | 11 | — | 0480-tools-1.js |
| prRedo | 32810 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32811 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32812 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32816 | 2 | — | 0480-tools-1.js |
| prIsIT | 32818 | 1 | — | 0480-tools-1.js |
| prSub | 32819 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32820 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32821 | 76 | — | 0480-tools-1.js |
| prAskIT | 32897 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32923 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32935 | 18 | — | 0480-tools-1.js |
| prHintIT | 32954 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32982 | 32 | — | 0480-tools-1.js |
| itGoName | 33130 | 6 | — | 0490-tools-2.js |
| itGo | 33136 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33141 | 23 | — | 0490-tools-2.js |
| openITIndex | 33164 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33178 | 13 | — | 0490-tools-2.js |
| prPrint | 33191 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33201 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33311 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33395 | 1 | — | 0490-tools-2.js |
| cardOf | 33404 | 1 | — | 0490-tools-2.js |
| levelName | 33405 | 1 | — | 0490-tools-2.js |
| openLearn | 33406 | 30 | — | 0490-tools-2.js |
| cardGraph | 33437 | 34 | — | 0490-tools-2.js |
| cardExample | 33475 | 18 | — | 0490-tools-2.js |
| cardSection | 33493 | 1 | — | 0490-tools-2.js |
| symLearned | 33510 | 1 | — | 0490-tools-2.js |
| symDictInto | 33511 | 26 | — | 0490-tools-2.js |
| symExample | 33541 | 7 | — | 0490-tools-2.js |
| symSlider | 33549 | 25 | — | 0490-tools-2.js |
| openSymCard | 33575 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33602 | 33 | — | 0490-tools-2.js |
| openCard | 33636 | 34 | — | 0490-tools-2.js |
| autoArgs | 33671 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33681 | 27 | — | 0490-tools-2.js |
| keyWhere | 33712 | 8 | — | 0490-tools-2.js |
| howShown | 33720 | 1 | — | 0490-tools-2.js |
| howGo | 33721 | 1 | — | 0490-tools-2.js |
| howRow | 33722 | 9 | — | 0490-tools-2.js |
| cardForLine | 33732 | 24 | — | 0490-tools-2.js |
| cardKeys | 33757 | 1 | — | 0490-tools-2.js |
| cardHow | 33762 | 7 | — | 0490-tools-2.js |
| lsE | 33770 | 1 | — | 0490-tools-2.js |
| lsS | 33771 | 1 | — | 0490-tools-2.js |
| lessonFill | 33782 | 10 | — | 0490-tools-2.js |
| prHow | 33793 | 1 | — | 0490-tools-2.js |
| unitSheet | 33796 | 10 | — | 0490-tools-2.js |
| newestLine | 33809 | 1 | — | 0490-tools-2.js |
| openToolId | 33810 | 1 | — | 0490-tools-2.js |
| open3dTry | 33811 | 7 | — | 0490-tools-2.js |
| needLine | 33818 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33819 | 36 | — | 0490-tools-2.js |
| openAppCard | 33855 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33874 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33879 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33887 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33899 | 8 | — | 0500-lists.js |
| openLists | 33907 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33917 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33983 | 2 | — | 0510-result-actions.js |
| copyActs | 33985 | 1 | — | 0510-result-actions.js |
| valueSheet | 33986 | 6 | — | 0510-result-actions.js |
| resultSheet | 34000 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34013 | 7 | — | 0510-result-actions.js |
| keepResult | 34027 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34200 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34405 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34442 | 11 | — | 0520-settings.js |
| fitBar | 34459 | 8 | — | 0520-settings.js |
| fitEntry | 34477 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34493 | 10 | — | 0520-settings.js |
| precisionSheet | 34504 | 14 | — | 0520-settings.js |
| cycle | 34518 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34544 | 5 | — | 0530-about.js |
| shareApp | 34550 | 6 | — | 0530-about.js |
| sendFeedback | 34558 | 9 | — | 0530-about.js |
| openAbout | 34567 | 51 | — | 0530-about.js |
| loadLicenses | 34619 | 10 | — | 0530-about.js |
| openLicenses | 34629 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34659 | 1 | — | 0540-pro.js |
| proPrompt | 34665 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34702 | 5 | — | 0540-pro.js |
| openTerms | 34710 | 1 | — | 0540-pro.js |
| cautionLine | 34716 | 4 | — | 0540-pro.js |
| joinSentences | 34721 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34726 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34738 | 1 | — | 0540-pro.js |
| PRO_LINE | 34740 | 24 | — | 0540-pro.js |
| PRO_INFO | 34765 | 32 | — | 0540-pro.js |
| proFeatures | 34801 | 7 | — | 0540-pro.js |
| proIco | 34831 | 6 | — | 0540-pro.js |
| freeFeatures | 34838 | 6 | — | 0540-pro.js |
| openPro | 34844 | 7 | — | 0540-pro.js |
| proStrip | 34855 | 18 | — | 0540-pro.js |
| fillPro | 34873 | 78 | — | 0540-pro.js |
| buyPro | 34951 | 4 | — | 0540-pro.js |
| restorePro | 34955 | 5 | — | 0540-pro.js |
| proChanged | 34961 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34977 | 30 | — | 0550-export.js |
| plainNumber | 35012 | 4 | — | 0550-export.js |
| clearHistImport | 35024 | 4 | histImport | 0550-export.js |
| importHistory | 35028 | 6 | histImport | 0550-export.js |
| csvContext | 35049 | 6 | — | 0550-export.js |
| readContext | 35055 | 13 | — | 0550-export.js |
| mapSnapshot | 35068 | 1 | — | 0550-export.js |
| fitFormOk | 35073 | 1 | — | 0550-export.js |
| histArith | 35079 | 28 | — | 0550-export.js |
| histValueOk | 35107 | 1 | — | 0550-export.js |
| histDec | 35115 | 1 | — | 0550-export.js |
| histKindCell | 35123 | 1 | — | 0550-export.js |
| histValueCell | 35130 | 1 | — | 0550-export.js |
| histSolFits | 35133 | 9 | — | 0550-export.js |
| histValueFits | 35145 | 21 | — | 0550-export.js |
| histToolFromFile | 35170 | 15 | — | 0550-export.js |
| histKeyExpr | 35186 | 1 | — | 0550-export.js |
| histFromComma | 35188 | 7 | — | 0550-export.js |
| histFromFile | 35199 | 6 | — | 0550-export.js |
| histExprFromFile | 35208 | 4 | — | 0550-export.js |
| histMinute | 35214 | 1 | — | 0550-export.js |
| histFileSame | 35227 | 23 | — | 0550-export.js |
| histAnswerKey | 35253 | 6 | — | 0550-export.js |
| histSameLine | 35262 | 2 | — | 0550-export.js |
| renumberRead | 35268 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35283 | 6 | — | 0550-export.js |
| parseHistoryFile | 35290 | 91 | — | 0550-export.js |
| histCsvKey | 35406 | 1 | — | 0550-export.js |
| readHistoryFile | 35415 | 85 | histPinned | 0550-export.js |
| historyFileText | 35504 | 1 | — | 0550-export.js |
| exportHistory | 35507 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35538 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35543 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35551 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35561 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35567 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35576 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35594 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35624 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35647 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35654 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35689 | 7 | — | 0570-back-pause.js |
| resetKeys | 35700 | 5 | — | 0570-back-pause.js |
| resetSheet | 35705 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35730 | 12 | — | 0570-back-pause.js |
| undoReady | 35744 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35748 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35750 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35753 | 7 | — | 0570-back-pause.js |
| resetAll | 35760 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35790 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35799 | 23 | — | 0570-back-pause.js |
| defsOf | 35822 | 1 | — | 0570-back-pause.js |
| namesGone | 35824 | 10 | — | 0570-back-pause.js |
| putBackLater | 35837 | 7 | — | 0570-back-pause.js |
| lostSheet | 35846 | 10 | — | 0570-back-pause.js |
| resetUndo | 35856 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35917 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35926 | 4 | — | 0570-back-pause.js |
| plainObj | 35930 | 1 | — | 0570-back-pause.js |
| keptInner | 35932 | 1 | — | 0570-back-pause.js |
| nameOk | 35934 | 1 | — | 0570-back-pause.js |
| textOk | 35935 | 1 | — | 0570-back-pause.js |
| defVarOk | 35936 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35937 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35940 | 2 | — | 0570-back-pause.js |
| backupValue | 35943 | 56 | — | 0570-back-pause.js |
| backupCheck | 36002 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36051 | 4 | — | 0570-back-pause.js |
| utf8Size | 36076 | 10 | — | 0570-back-pause.js |
| megabytes | 36086 | 1 | — | 0570-back-pause.js |
| groupedInt | 36087 | 1 | — | 0570-back-pause.js |
| backupOver | 36089 | 35 | — | 0570-back-pause.js |
| backupData | 36125 | 24 | — | 0570-back-pause.js |
| backupExport | 36149 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36186 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36200 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36218 | 13 | — | 0570-back-pause.js |
| backupArrived | 36232 | 7 | — | 0570-back-pause.js |
| backupSheet | 36240 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36270 | 1 | — | 0570-back-pause.js |
| defineEach | 36272 | 12 | — | 0570-back-pause.js |
| backupApply | 36284 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36335 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36336 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36369 | 3 | — | 0580-boot.js |
| activeSkin | 36372 | 1 | — | 0580-boot.js |
| skinFace | 36374 | 6 | — | 0580-boot.js |
| openSettingAt | 36381 | 8 | — | 0580-boot.js |
| openThemes | 36390 | 5 | — | 0580-boot.js |
| closeSkinTip | 36400 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36401 | 21 | skinTip | 0580-boot.js |
| tellBars | 36425 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36435 | 7 | — | 0580-boot.js |
| addKeyHint | 36443 | 4 | — | 0580-boot.js |
| syncKeyHints | 36447 | 6 | — | 0580-boot.js |
| fitKeyHints | 36455 | 13 | — | 0580-boot.js |
| applyTheme | 36469 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36500 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36524 | 20 | — | 0580-boot.js |
| chooseLanguage | 36547 | 5 | — | 0580-boot.js |
| langAutoLabel | 36553 | 5 | — | 0580-boot.js |
| langAutoNote | 36558 | 1 | — | 0580-boot.js |
| setLanguage | 36559 | 25 | — | 0580-boot.js |
| boot | 36608 | 28 | — | 0580-boot.js |
| startupMark | 36641 | 8 | — | 0580-boot.js |
| startEngine | 36649 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
