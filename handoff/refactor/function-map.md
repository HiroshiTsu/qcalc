# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,708、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22885 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30693 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29722 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24271 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5220 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22629 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27580 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25699 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34202 | 205 | settings | 0520-settings.js |
| openPlot | 13517 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16435 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24916 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21715 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32451 | 193 | tools | 0480-tools-1.js |
| openWhole | 8955 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19029 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31431 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20708 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19795 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16658 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21507 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29322 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11284 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26008 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32205 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17223 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16180 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15934 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14219 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21181 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11446 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2681 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27814 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10707 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2422 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26181 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8089 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2646 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26309 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29595 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12360 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36336 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 536 | 3 | 2 | ansAgain, ansBack |
| committing | 5197 | 3 | 2 | commit, commitWork |
| stopping | 5197 | 3 | 2 | commit, commitWork |
| skinTip | 36401 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 752 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 833 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5197 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11819 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12360 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35023 | 1 | 2 | clearHistImport, importHistory |
| S | 801 | 80 | 1 | openSettings |
| NF | 872 | 45 | 1 | applyNumFmt |
| commaMode | 872 | 35 | 1 | applyNumFmt |
| engineReady | 3246 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1131 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 27024 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34536 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 546 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3246 | 2 | 1 | exprChanged |
| busyTimer | 5197 | 2 | 1 | commitWork |
| flashTimer | 5494 | 2 | 1 | flashRecorded |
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
| normalizeExpr | 3224 | 12 | — | 0090-elements-2.js |
| normalizeField | 3236 | 7 | — | 0090-elements-2.js |
| noteField | 3253 | 9 | — | 0090-elements-2.js |
| stepField | 3262 | 13 | — | 0090-elements-2.js |
| syncTyping | 3277 | 1 | — | 0090-elements-2.js |
| exprChanged | 3278 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3299 | 1 | — | 0090-elements-2.js |
| updateMathView | 3303 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3333 | 8 | — | 0090-elements-2.js |
| mathMarks | 3344 | 9 | — | 0090-elements-2.js |
| naturalSource | 3356 | 8 | — | 0090-elements-2.js |
| revealAt | 3364 | 10 | — | 0090-elements-2.js |
| revealIn | 3375 | 5 | — | 0090-elements-2.js |
| inputNotes | 3415 | 82 | — | 0090-elements-2.js |
| withNotes | 3498 | 10 | — | 0090-elements-2.js |
| previewFor | 3510 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3537 | 9 | — | 0090-elements-2.js |
| previewRefs | 3549 | 9 | — | 0090-elements-2.js |
| runPreview | 3558 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3594 | 16 | — | 0090-elements-2.js |
| shownText | 3611 | 6 | — | 0090-elements-2.js |
| displayResult | 3617 | 6 | — | 0090-elements-2.js |
| copyResultText | 3625 | 5 | — | 0090-elements-2.js |
| latexOf | 3633 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3667 | 20 | — | 0090-elements-2.js |
| ungroupText | 3689 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3695 | 4 | — | 0090-elements-2.js |
| resultText | 3699 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3710 | 40 | — | 0090-elements-2.js |
| supText | 3763 | 1 | — | 0090-elements-2.js |
| topApprox | 3765 | 13 | — | 0090-elements-2.js |
| resultLines | 3779 | 7 | — | 0090-elements-2.js |
| hasUnits | 3787 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3793 | 7 | — | 0090-elements-2.js |
| numberNodes | 3803 | 41 | — | 0090-elements-2.js |
| plainInto | 3845 | 14 | — | 0090-elements-2.js |
| groupText | 3865 | 14 | — | 0090-elements-2.js |
| mathWords | 3883 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3947 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3978 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4015 | 7 | — | 0090-elements-2.js |
| showResult | 4022 | 20 | — | 0090-elements-2.js |
| showReply | 4042 | 1 | — | 0090-elements-2.js |
| fitLines | 4045 | 27 | — | 0090-elements-2.js |
| isMathWord | 4075 | 1 | — | 0090-elements-2.js |
| mathResult | 4078 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4219 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4220 | 6 | — | 0090-elements-2.js |
| endsOpen | 4227 | 1 | — | 0090-elements-2.js |
| localMessage | 4228 | 13 | — | 0090-elements-2.js |
| sayable | 4249 | 1 | — | 0090-elements-2.js |
| POLE | 4250 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4251 | 1 | — | 0090-elements-2.js |
| typedCall | 4253 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4264 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4276 | 1 | — | 0100-giac-1.js |
| casKind | 4277 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4296 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4308 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4318 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4328 | 10 | — | 0100-giac-1.js |
| casHint | 4339 | 13 | — | 0100-giac-1.js |
| casLoad | 4355 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4359 | 9 | — | 0100-giac-1.js |
| casFailText | 4370 | 1 | — | 0100-giac-1.js |
| casPlain | 4377 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4378 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4383 | 6 | — | 0100-giac-1.js |
| casSame | 4391 | 5 | — | 0100-giac-1.js |
| casNum | 4412 | 6 | — | 0100-giac-1.js |
| casClose | 4420 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4425 | 1 | — | 0100-giac-1.js |
| listOf | 4426 | 1 | — | 0100-giac-1.js |
| casCheck | 4427 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4535 | 5 | — | 0100-giac-1.js |
| casDefinite | 4545 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4597 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4629 | 23 | — | 0100-giac-1.js |
| topSplit | 4653 | 9 | — | 0100-giac-1.js |
| casAngled | 4668 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4674 | 12 | — | 0100-giac-1.js |
| casTry | 4686 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4821 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4842 | 58 | — | 0100-giac-1.js |
| topArgs | 4901 | 10 | — | 0100-giac-1.js |
| orderNote | 4915 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4918 | 1 | — | 0100-giac-1.js |
| engineForm | 4919 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4920 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4921 | 44 | — | 0100-giac-1.js |
| exactAgain | 4976 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4987 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5024 | 15 | — | 0100-giac-1.js |
| quantityName | 5039 | 1 | — | 0100-giac-1.js |
| dimText | 5041 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5053 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5058 | 25 | — | 0100-giac-1.js |
| showPreview | 5091 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5103 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5104 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5105 | 36 | — | 0100-giac-1.js |
| inchHint | 5144 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5155 | 1 | — | 0100-giac-1.js |
| symbolNote | 5158 | 20 | — | 0100-giac-1.js |
| inchNote | 5178 | 11 | — | 0100-giac-1.js |
| cutMessage | 5190 | 6 | — | 0100-giac-1.js |
| commit | 5208 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5220 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5488 | 1 | — | 0100-giac-1.js |
| keptStale | 5489 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5491 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5495 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5502 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5546 | 19 | — | 0100-giac-1.js |
| releaseKept | 5567 | 31 | kept | 0100-giac-1.js |
| keptCut | 5604 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5652 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5676 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5686 | 16 | — | 0100-giac-1.js |
| definitionMade | 5702 | 30 | — | 0100-giac-1.js |
| setInput | 5732 | 8 | — | 0100-giac-1.js |
| hasAns | 5746 | 1 | — | 0110-giac-2.js |
| ansResolved | 5747 | 13 | — | 0110-giac-2.js |
| ansAgain | 5765 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5789 | 7 | — | 0110-giac-2.js |
| announce | 5821 | 7 | — | 0110-giac-2.js |
| formBoxes | 5854 | 1 | — | 0110-giac-2.js |
| cfRow | 5856 | 1 | — | 0110-giac-2.js |
| cfCol | 5857 | 1 | — | 0110-giac-2.js |
| cfOp | 5858 | 1 | — | 0110-giac-2.js |
| cfBig | 5859 | 1 | — | 0110-giac-2.js |
| cfT | 5860 | 1 | — | 0110-giac-2.js |
| cfLbl | 5861 | 1 | — | 0110-giac-2.js |
| textWidth | 5961 | 1 | — | 0110-giac-2.js |
| cfTeX | 5963 | 1 | — | 0110-giac-2.js |
| renderTeX | 5964 | 4 | — | 0110-giac-2.js |
| scanBox | 5972 | 11 | — | 0110-giac-2.js |
| boxText | 5984 | 5 | — | 0110-giac-2.js |
| isName | 5989 | 1 | — | 0110-giac-2.js |
| asUnknown | 5992 | 5 | — | 0110-giac-2.js |
| formUnknown | 6000 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6002 | 9 | — | 0110-giac-2.js |
| formVar | 6012 | 5 | — | 0110-giac-2.js |
| formValue | 6017 | 10 | — | 0110-giac-2.js |
| eqNames | 6028 | 4 | — | 0110-giac-2.js |
| countEq | 6032 | 1 | — | 0110-giac-2.js |
| formProblems | 6034 | 36 | — | 0110-giac-2.js |
| formMissing | 6071 | 9 | — | 0110-giac-2.js |
| openForm | 6081 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6204 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6266 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6290 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6340 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6344 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6379 | 7 | — | 0110-giac-2.js |
| showCellPos | 6386 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6391 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6419 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6429 | 1 | — | 0110-giac-2.js |
| buildEquations | 6430 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6464 | 2 | — | 0110-giac-2.js |
| removeEquation | 6466 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6477 | 6 | — | 0110-giac-2.js |
| eqSide | 6484 | 5 | — | 0110-giac-2.js |
| solveExpr | 6489 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6503 | 4 | — | 0110-giac-2.js |
| closeForm | 6507 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6519 | 4 | — | 0110-giac-2.js |
| focusBox | 6526 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6535 | 11 | — | 0110-giac-2.js |
| formEnter | 6549 | 17 | — | 0110-giac-2.js |
| formChanged | 6566 | 67 | — | 0110-giac-2.js |
| revealResult | 6637 | 14 | — | 0110-giac-2.js |
| formInsert | 6652 | 17 | — | 0110-giac-2.js |
| formCalculate | 6669 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6702 | 8 | — | 0110-giac-2.js |
| formRestore | 6710 | 8 | — | 0110-giac-2.js |
| formRemember | 6719 | 19 | — | 0110-giac-2.js |
| keepDraft | 6741 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6746 | 5 | — | 0110-giac-2.js |
| formStep | 6752 | 14 | — | 0110-giac-2.js |
| formClear | 6766 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6777 | 23 | — | 0110-giac-2.js |
| matrixCells | 6801 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6811 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6824 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6841 | 11 | — | 0110-giac-2.js |
| pasteValue | 6854 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6862 | 10 | — | 0110-giac-2.js |
| pastedValues | 6873 | 12 | — | 0110-giac-2.js |
| pasteText | 6887 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6893 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6960 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6969 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6998 | 27 | — | 0110-giac-2.js |
| parseBlock | 7025 | 17 | — | 0110-giac-2.js |
| formPaste | 7042 | 42 | — | 0110-giac-2.js |
| splitTop | 7086 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7097 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7140 | 8 | — | 0110-giac-2.js |
| hasX | 7154 | 1 | — | 0110-giac-2.js |
| r6 | 7155 | 1 | — | 0110-giac-2.js |
| eqVars | 7156 | 4 | — | 0110-giac-2.js |
| formGraphable | 7160 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7180 | 11 | — | 0110-giac-2.js |
| around | 7191 | 1 | — | 0110-giac-2.js |
| pairText | 7192 | 1 | — | 0110-giac-2.js |
| formGraph | 7193 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7277 | 11 | — | 0120-giac-3.js |
| plotSystem | 7289 | 15 | — | 0120-giac-3.js |
| matrixRows | 7315 | 15 | — | 0120-giac-3.js |
| graphRoute | 7330 | 32 | — | 0120-giac-3.js |
| graphOf | 7362 | 23 | — | 0120-giac-3.js |
| graphLabel | 7386 | 2 | — | 0120-giac-3.js |
| plottable | 7393 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7402 | 1 | — | 0120-giac-3.js |
| beforeClose | 7404 | 4 | — | 0120-giac-3.js |
| selectBox | 7410 | 17 | — | 0120-giac-3.js |
| firstPart | 7429 | 5 | — | 0120-giac-3.js |
| referenceParts | 7447 | 1 | — | 0120-giac-3.js |
| referenceText | 7448 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7449 | 1 | — | 0120-giac-3.js |
| lineRefs | 7451 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7452 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7474 | 16 | — | 0120-giac-3.js |
| rowValue | 7520 | 7 | — | 0120-giac-3.js |
| insertText | 7530 | 7 | — | 0120-giac-3.js |
| wrapValue | 7537 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7551 | 7 | — | 0120-giac-3.js |
| roundHowText | 7559 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7565 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7590 | 4 | — | 0120-giac-3.js |
| halfUlp | 7595 | 6 | — | 0120-giac-3.js |
| keptValue | 7608 | 7 | — | 0120-giac-3.js |
| applyUnc | 7617 | 10 | — | 0120-giac-3.js |
| settlePM | 7631 | 1 | — | 0120-giac-3.js |
| settleUnc | 7636 | 21 | — | 0120-giac-3.js |
| pmRight | 7675 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7676 | 1 | — | 0120-giac-3.js |
| lossKind | 7677 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7692 | 1 | — | 0120-giac-3.js |
| lossFound | 7695 | 17 | — | 0120-giac-3.js |
| settleLoss | 7714 | 31 | — | 0120-giac-3.js |
| lossPreview | 7747 | 6 | — | 0120-giac-3.js |
| decParts | 7755 | 6 | — | 0120-giac-3.js |
| sigDigits | 7762 | 1 | — | 0120-giac-3.js |
| roundSig | 7764 | 12 | — | 0120-giac-3.js |
| decAgree | 7777 | 7 | — | 0120-giac-3.js |
| curPrecision | 7785 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7789 | 1 | — | 0120-giac-3.js |
| ansBack | 7805 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7823 | 1 | — | 0120-giac-3.js |
| bigGet | 7829 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7832 | 1 | — | 0120-giac-3.js |
| bigTried | 7833 | 1 | — | 0120-giac-3.js |
| hpGet | 7834 | 1 | — | 0120-giac-3.js |
| selUnc | 7838 | 5 | — | 0120-giac-3.js |
| lineUsable | 7844 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7846 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7850 | 5 | — | 0120-giac-3.js |
| refApprox | 7856 | 12 | — | 0120-giac-3.js |
| refineRefs | 7872 | 31 | — | 0120-giac-3.js |
| askExact | 7909 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7916 | 10 | — | 0120-giac-3.js |
| knowSure | 7928 | 17 | — | 0120-giac-3.js |
| sureRefs | 7946 | 1 | — | 0120-giac-3.js |
| lineAgain | 7952 | 1 | — | 0120-giac-3.js |
| bigExact | 7953 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7995 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8007 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8013 | 4 | — | 0120-giac-3.js |
| insertResult | 8018 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8056 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8065 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8067 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8073 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8074 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8082 | 1 | — | 0120-giac-3.js |
| renderHistory | 8090 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8129 | 4 | — | 0120-giac-3.js |
| drawOlder | 8133 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8148 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8152 | 12 | — | 0120-giac-3.js |
| historyItem | 8165 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8228 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8254 | 16 | — | 0120-giac-3.js |
| oneItems | 8276 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8277 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8278 | 11 | — | 0120-giac-3.js |
| oneLines | 8289 | 14 | — | 0120-giac-3.js |
| edgeFade | 8305 | 6 | — | 0120-giac-3.js |
| fadeSel | 8315 | 1 | — | 0120-giac-3.js |
| fadesIn | 8316 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8329 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8338 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8364 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8415 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8416 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8424 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8458 | 92 | — | 0120-giac-3.js |
| functionOfX | 8553 | 8 | — | 0120-giac-3.js |
| outerParens | 8562 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8581 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8640 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8650 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8660 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8673 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8677 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8689 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8702 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8705 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8725 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8731 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8732 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8739 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8768 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8769 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8773 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8793 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8908 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8955 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9144 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9209 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9241 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9262 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10374 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10386 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10409 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10412 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10416 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10437 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10438 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10450 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10461 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10523 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10562 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10691 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10733 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10740 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10741 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10754 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10755 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10756 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10762 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10788 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10796 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10862 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10904 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10913 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10922 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10931 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10941 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10955 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10971 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10976 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10988 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10989 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10991 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10994 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11001 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11013 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11014 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11016 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11025 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11040 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11051 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11052 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11069 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11085 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11100 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11114 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11115 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11117 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11164 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11182 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11190 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11211 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11212 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11223 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11236 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11270 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11284 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11438 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11447 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11465 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11474 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11495 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11501 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11522 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11528 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11538 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11553 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11585 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11590 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11629 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11658 | 17 | — | 0150-a-line-of-the.js |
| panel | 11677 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11722 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11791 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11799 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11820 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11825 | 14 | — | 0160-examples.js |
| runStarter | 11839 | 6 | nextOpts | 0160-examples.js |
| useExample | 11989 | 5 | — | 0160-examples.js |
| openExamples | 11994 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12028 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12063 | 7 | — | 0170-catalogs.js |
| catName | 12107 | 1 | — | 0170-catalogs.js |
| openCatalog | 12226 | 73 | — | 0170-catalogs.js |
| catalogRow | 12299 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12333 | 11 | — | 0170-catalogs.js |
| useItem | 12344 | 5 | — | 0170-catalogs.js |
| unitText | 12386 | 5 | — | 0170-catalogs.js |
| loadSugData | 12391 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12398 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12426 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12442 | 15 | — | 0170-catalogs.js |
| unitsIn | 12459 | 14 | — | 0170-catalogs.js |
| unitNote | 12473 | 1 | — | 0170-catalogs.js |
| conversionChips | 12489 | 13 | — | 0170-catalogs.js |
| nameChips | 12504 | 40 | — | 0170-catalogs.js |
| unitCategory | 12545 | 4 | — | 0170-catalogs.js |
| showSuggest | 12549 | 11 | — | 0170-catalogs.js |
| applySuggest | 12561 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12582 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12624 | 62 | — | 0170-catalogs.js |
| argContext | 12691 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12709 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12745 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12773 | 1 | — | 0180-plot.js |
| topParts | 12775 | 12 | — | 0180-plot.js |
| topEquals | 12788 | 9 | — | 0180-plot.js |
| lineItems | 12800 | 28 | — | 0180-plot.js |
| equal2dKey | 12832 | 1 | — | 0180-plot.js |
| equal2dFor | 12833 | 9 | — | 0180-plot.js |
| plotItems | 12842 | 7 | — | 0180-plot.js |
| itemDefines | 12852 | 1 | — | 0180-plot.js |
| boxKind | 12866 | 1 | — | 0180-plot.js |
| tRange | 12868 | 1 | — | 0180-plot.js |
| sampleCurve | 12870 | 27 | — | 0180-plot.js |
| marchCells | 12899 | 48 | — | 0180-plot.js |
| gridAxis | 12947 | 1 | — | 0180-plot.js |
| computeImplicit | 12949 | 50 | — | 0180-plot.js |
| implicitWindow | 13000 | 8 | — | 0180-plot.js |
| shownExpr | 13011 | 1 | — | 0180-plot.js |
| setItems | 13012 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13053 | 1 | — | 0190-sliders.js |
| sliderLetters | 13055 | 13 | — | 0190-sliders.js |
| withSliders | 13069 | 4 | — | 0190-sliders.js |
| sliderOf | 13076 | 9 | — | 0190-sliders.js |
| sliderSet | 13085 | 5 | — | 0190-sliders.js |
| sliderValues | 13090 | 5 | — | 0190-sliders.js |
| sliderShown | 13095 | 1 | — | 0190-sliders.js |
| sliderBox | 13098 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13224 | 22 | — | 0190-sliders.js |
| sliderGif | 13248 | 39 | — | 0190-sliders.js |
| frameWithBand | 13288 | 12 | — | 0190-sliders.js |
| closedCurve | 13302 | 6 | — | 0190-sliders.js |
| selfCrossings | 13314 | 35 | — | 0190-sliders.js |
| crossesItself | 13349 | 38 | — | 0190-sliders.js |
| overlapShare | 13390 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13426 | 1 | — | 0190-sliders.js |
| curveValue | 13427 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13443 | 23 | — | 0190-sliders.js |
| computeCurves | 13466 | 12 | — | 0190-sliders.js |
| curvesBox | 13479 | 8 | — | 0190-sliders.js |
| drawCurves | 13487 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13507 | 10 | — | 0190-sliders.js |
| openPlot | 13517 | 204 | — | 0190-sliders.js |
| openPlotWith | 13729 | 30 | — | 0190-sliders.js |
| askEngine | 13765 | 4 | — | 0190-sliders.js |
| numValue | 13773 | 5 | — | 0190-sliders.js |
| exactText | 13779 | 4 | — | 0190-sliders.js |
| withoutC | 13786 | 8 | — | 0190-sliders.js |
| applyPending | 13795 | 45 | — | 0190-sliders.js |
| compute | 13840 | 98 | — | 0190-sliders.js |
| autoView | 13938 | 50 | — | 0190-sliders.js |
| ctlRoom | 13989 | 4 | — | 0190-sliders.js |
| withoutRoom | 13994 | 5 | — | 0190-sliders.js |
| gifRoom | 14000 | 5 | — | 0190-sliders.js |
| niceStep | 14005 | 6 | — | 0190-sliders.js |
| engineNum | 14012 | 3 | — | 0190-sliders.js |
| fmt | 14016 | 7 | — | 0190-sliders.js |
| gridValues | 14025 | 8 | — | 0190-sliders.js |
| viewOk | 14034 | 4 | — | 0190-sliders.js |
| draw | 14038 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14149 | 27 | — | 0190-sliders.js |
| shortValue | 14178 | 10 | — | 0190-sliders.js |
| zoom | 14188 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14219 | 134 | — | 0190-sliders.js |
| showPoint | 14353 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14379 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14427 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14428 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14433 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14449 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14453 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14454 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14469 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14498 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14508 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14529 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14585 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14586 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14588 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14592 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14603 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14614 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14625 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14650 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14665 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14686 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14693 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14700 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14719 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14737 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14739 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14752 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14781 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14786 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14799 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14807 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14809 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14828 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14851 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14857 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14865 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14884 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14915 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14927 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14940 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14942 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14947 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14953 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14954 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14956 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14957 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14964 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14982 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15009 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15077 | 62 | — | 0230-area.js |
| syncAreaBox | 15140 | 8 | — | 0230-area.js |
| setAreaOpen | 15150 | 11 | — | 0230-area.js |
| revToggled | 15163 | 11 | — | 0230-area.js |
| revFailed | 15182 | 6 | — | 0230-area.js |
| revLit | 15188 | 1 | — | 0230-area.js |
| revTo3d | 15189 | 25 | — | 0230-area.js |
| revHint | 15216 | 13 | — | 0230-area.js |
| revReady | 15231 | 7 | — | 0230-area.js |
| buildShapes | 15242 | 27 | — | 0230-area.js |
| buildShapes2d | 15269 | 1 | — | 0230-area.js |
| drawShape2d | 15272 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15283 | 23 | — | 0230-area.js |
| areaG | 15306 | 1 | — | 0230-area.js |
| areaTyped | 15310 | 1 | — | 0230-area.js |
| areaPairChanged | 15311 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15383 | 16 | — | 0230-area.js |
| findCrossings | 15403 | 34 | — | 0230-area.js |
| crossingsOver | 15440 | 12 | — | 0230-area.js |
| niceNumber | 15454 | 14 | — | 0230-area.js |
| short | 15468 | 1 | — | 0230-area.js |
| numberPart | 15470 | 4 | — | 0230-area.js |
| splitRoots | 15475 | 8 | — | 0230-area.js |
| computeArea | 15486 | 11 | — | 0230-area.js |
| areaKey | 15498 | 4 | — | 0230-area.js |
| showAreaMode | 15502 | 7 | — | 0230-area.js |
| setAreaMode | 15509 | 11 | — | 0230-area.js |
| revealArea | 15521 | 9 | — | 0230-area.js |
| computeAreaOnly | 15531 | 75 | — | 0230-area.js |
| seriesY | 15608 | 11 | — | 0230-area.js |
| drawArea | 15619 | 88 | — | 0230-area.js |
| fmtK | 15708 | 5 | — | 0230-area.js |
| revState | 15714 | 4 | — | 0230-area.js |
| revUndoable | 15718 | 12 | — | 0230-area.js |
| revRestore | 15730 | 7 | — | 0230-area.js |
| revOpen | 15738 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15757 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15758 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15760 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15765 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15777 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15780 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15794 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15828 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15835 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15843 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15863 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15873 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15877 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15932 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15934 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16072 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16099 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16180 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16324 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16356 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16369 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16385 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16386 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16388 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16400 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16413 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16420 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16424 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16435 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16641 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16658 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16824 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16842 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16845 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16869 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16889 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16896 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16921 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16934 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17000 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17114 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17149 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17162 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17192 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17214 | 1 | — | 0260-volume.js |
| shapeTo3d | 17216 | 7 | — | 0260-volume.js |
| buildVolume3d | 17223 | 143 | — | 0260-volume.js |
| volumeAuto | 17368 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17380 | 6 | — | 0260-volume.js |
| drawSphere | 17388 | 25 | — | 0260-volume.js |
| clearVolume | 17414 | 8 | — | 0260-volume.js |
| setVolumeShade | 17424 | 15 | — | 0260-volume.js |
| solidNow | 17447 | 7 | — | 0260-volume.js |
| showSolidValues | 17454 | 17 | — | 0260-volume.js |
| solidRefresh | 17472 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17477 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17484 | 30 | — | 0260-volume.js |
| volumeSetup | 17515 | 10 | — | 0260-volume.js |
| realRegion | 17535 | 10 | — | 0260-volume.js |
| findRealRegion | 17545 | 58 | — | 0260-volume.js |
| signChanges | 17604 | 9 | — | 0260-volume.js |
| polar | 17613 | 1 | — | 0260-volume.js |
| regionExpr | 17616 | 6 | — | 0260-volume.js |
| regionNumeric | 17624 | 10 | — | 0260-volume.js |
| regionDigits | 17635 | 1 | — | 0260-volume.js |
| regionExact | 17641 | 1 | — | 0260-volume.js |
| regionIntegral | 17644 | 9 | — | 0260-volume.js |
| aboutValue | 17654 | 1 | — | 0260-volume.js |
| computeVolume | 17657 | 32 | — | 0260-volume.js |
| encOffer | 17692 | 9 | — | 0260-volume.js |
| computeSurface | 17703 | 64 | — | 0260-volume.js |
| encD | 17790 | 1 | — | 0260-volume.js |
| encGrid | 17792 | 5 | — | 0260-volume.js |
| encParts | 17798 | 22 | — | 0260-volume.js |
| encEdge | 17822 | 14 | — | 0260-volume.js |
| nearSimples | 17837 | 12 | — | 0260-volume.js |
| nearSimple | 17849 | 1 | — | 0260-volume.js |
| shiftSq | 17851 | 1 | — | 0260-volume.js |
| encValues | 17853 | 1 | — | 0260-volume.js |
| encRound | 17855 | 39 | — | 0260-volume.js |
| encRect | 17896 | 33 | — | 0260-volume.js |
| encSum | 17931 | 28 | — | 0260-volume.js |
| encNumeric | 17961 | 6 | — | 0260-volume.js |
| encText | 17968 | 12 | — | 0260-volume.js |
| encExpr | 17982 | 13 | — | 0260-volume.js |
| encIntegral | 17997 | 20 | — | 0260-volume.js |
| encRegion | 18020 | 34 | — | 0260-volume.js |
| computeEnclosed | 18055 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18145 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18146 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18159 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18171 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18192 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18194 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18293 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18365 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18382 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18382 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18384 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18391 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18406 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18414 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18420 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18454 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18464 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18476 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18560 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18566 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18575 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18648 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18650 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18659 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18684 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18715 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18781 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18801 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18814 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18825 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18826 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18832 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18882 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18883 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18889 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18913 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18922 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18953 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18960 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18963 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18970 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18988 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18992 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19016 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19023 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19028 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19029 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19213 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19226 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19276 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19284 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19300 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19334 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19352 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19353 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19360 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19366 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19378 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19383 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19398 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19417 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19438 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19488 | 10 | — | 0290-3d-plot-1.js |
| labText | 19499 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19502 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19503 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19514 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19529 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19534 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19553 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19568 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19597 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19599 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19601 | 1 | — | 0290-3d-plot-1.js |
| digits | 19603 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19613 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19617 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19624 | 29 | — | 0290-3d-plot-1.js |
| digText | 19654 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19663 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19665 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19667 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19671 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19683 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19763 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19772 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19788 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19795 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19968 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19995 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20024 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20045 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20057 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20070 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20083 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20143 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20146 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20175 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20253 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20284 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20326 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20372 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20379 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20385 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20394 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20399 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20405 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20406 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20407 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20411 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20412 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20413 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20421 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20473 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20497 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20554 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20584 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20615 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20639 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20646 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20701 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20708 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20919 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20938 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20981 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20984 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20985 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20987 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20991 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20997 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21112 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21161 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21181 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21316 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21329 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21386 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21507 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21672 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21715 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21915 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21936 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21938 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21949 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21968 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21999 | 1 | — | 0310-3d-plot-3.js |
| pp | 22001 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22004 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22011 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22021 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22028 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22066 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22106 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22114 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22121 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22151 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22153 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22160 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22177 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22191 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22266 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22381 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22451 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22480 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22533 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22558 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22617 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22629 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22881 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22885 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23668 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23681 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23702 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23733 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23953 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23956 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23965 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23968 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23971 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23972 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23978 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23989 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23990 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24003 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24036 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24050 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24070 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24093 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24117 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24138 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24153 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24173 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24199 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24209 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24232 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24245 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24271 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24801 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24807 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24809 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24828 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24886 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24890 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24896 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24904 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24916 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25119 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25122 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25125 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25126 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25127 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25153 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25160 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25172 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25181 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25201 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25224 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25230 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25234 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25253 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25291 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25335 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25369 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25371 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25372 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25378 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25380 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25392 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25405 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25417 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25428 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25447 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25460 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25482 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25489 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25501 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25506 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25551 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25579 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25594 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25631 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25699 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25912 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25937 | 14 | — | 0380-user-definitions.js |
| noteNames | 25952 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25968 | 26 | — | 0380-user-definitions.js |
| renameDef | 25998 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26007 | 1 | — | 0380-user-definitions.js |
| openDefs | 26008 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26155 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26163 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26182 | 9 | — | 0390-exchange-rates.js |
| openRates | 26191 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26225 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26235 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26236 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26245 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26256 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26266 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26310 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26331 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26343 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26356 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26369 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26370 | 28 | — | 0400-history-search-selection.js |
| selKey | 26403 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26404 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26428 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26453 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26461 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26489 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26497 | 12 | — | 0400-history-search-selection.js |
| selMore | 26509 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26582 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26587 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26599 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26600 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26616 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26625 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26650 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26675 | 12 | — | 0410-memory-keys.js |
| showMemory | 26687 | 6 | — | 0410-memory-keys.js |
| memOp | 26699 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26716 | 3 | — | 0410-memory-keys.js |
| memAdd | 26719 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26769 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26786 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26796 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26802 | 5 | — | 0420-what-is-new.js |
| closeNews | 26809 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26810 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26855 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26878 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26879 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26882 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26893 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26895 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26924 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26934 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26939 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26948 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26998 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27000 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27016 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27025 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27034 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27052 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27074 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27092 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27101 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27118 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27121 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27127 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27136 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27146 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27157 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27181 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27202 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27203 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27217 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27223 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27229 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27244 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27348 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27355 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27383 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27389 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27398 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27405 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27414 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27419 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27424 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27425 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27426 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27435 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27440 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27451 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27458 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27482 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27485 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27502 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27533 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27540 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27543 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27546 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27550 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27561 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27580 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27799 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27817 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27819 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27827 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27830 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27839 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27846 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27853 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27881 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27882 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27886 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27898 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27912 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27974 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28007 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28096 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28109 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28142 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28205 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28207 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28243 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28276 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28289 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28299 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28303 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28364 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28374 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28384 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28487 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28562 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28612 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28685 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28725 | 4 | — | 0445-everyday-calculations-2.js |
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
| noteExpand | 29278 | 14 | — | 0460-statistics-1.js |
| slipKey | 29320 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29322 | 155 | — | 0460-statistics-1.js |
| importDecode | 29492 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29509 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29530 | 7 | — | 0460-statistics-1.js |
| importParse | 29538 | 33 | — | 0460-statistics-1.js |
| importFailText | 29571 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29582 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29597 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29672 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29696 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29702 | 2 | — | 0460-statistics-1.js |
| noteWord | 29706 | 1 | — | 0460-statistics-1.js |
| noteUses | 29708 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29722 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30398 | 9 | — | 0460-statistics-1.js |
| DISTS | 30408 | 7 | — | 0460-statistics-1.js |
| distCheck | 30417 | 7 | — | 0460-statistics-1.js |
| distPdf | 30425 | 14 | — | 0460-statistics-1.js |
| distMoments | 30460 | 7 | — | 0470-statistics-2.js |
| distRange | 30467 | 8 | — | 0470-statistics-2.js |
| distExpr | 30481 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30498 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30541 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30569 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30585 | 8 | — | 0470-statistics-2.js |
| tickNum | 30593 | 1 | — | 0470-statistics-2.js |
| binStep | 30597 | 10 | — | 0470-statistics-2.js |
| statPoly | 30608 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30629 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30631 | 1 | — | 0470-statistics-2.js |
| statsNow | 30637 | 1 | — | 0470-statistics-2.js |
| statsWith | 30644 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30656 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30679 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30693 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31431 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31816 | 1 | — | 0480-tools-1.js |
| toolMatches | 31817 | 6 | — | 0480-tools-1.js |
| toolTexts | 31828 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31841 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31850 | 4 | — | 0480-tools-1.js |
| toolMoment | 31859 | 1 | — | 0480-tools-1.js |
| toolCopy | 31860 | 1 | — | 0480-tools-1.js |
| toolKeep | 31861 | 1 | — | 0480-tools-1.js |
| toolMemo | 31863 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31864 | 1 | — | 0480-tools-1.js |
| itApi | 31865 | 8 | — | 0480-tools-1.js |
| loadCAD | 31874 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31880 | 4 | — | 0480-tools-1.js |
| cadApi | 31884 | 12 | — | 0480-tools-1.js |
| openCAD | 31896 | 4 | — | 0480-tools-1.js |
| pickCad | 31902 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31927 | 8 | — | 0480-tools-1.js |
| cadArrived | 31935 | 26 | — | 0480-tools-1.js |
| loadAR | 31962 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31965 | 4 | — | 0480-tools-1.js |
| arApi | 31971 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31978 | 3 | — | 0480-tools-1.js |
| loadTech | 31984 | 4 | — | 0480-tools-1.js |
| jsonOf | 31988 | 1 | — | 0480-tools-1.js |
| techApi | 31989 | 23 | — | 0480-tools-1.js |
| openTech | 32012 | 3 | — | 0480-tools-1.js |
| addToolLine | 32017 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32031 | 1 | — | 0480-tools-1.js |
| itKindOf | 32036 | 15 | — | 0480-tools-1.js |
| itWork | 32051 | 4 | — | 0480-tools-1.js |
| itPreview | 32056 | 8 | — | 0480-tools-1.js |
| itCommit | 32065 | 8 | — | 0480-tools-1.js |
| updateItBand | 32076 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32092 | 3 | — | 0480-tools-1.js |
| useTool | 32095 | 11 | — | 0480-tools-1.js |
| toolRow | 32106 | 5 | — | 0480-tools-1.js |
| openTools | 32111 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32177 | 2 | — | 0480-tools-1.js |
| PV | 32180 | 23 | — | 0480-tools-1.js |
| PHYS | 32205 | 144 | — | 0480-tools-1.js |
| sigDigits | 32350 | 8 | — | 0480-tools-1.js |
| sigRound | 32360 | 13 | — | 0480-tools-1.js |
| unitShow | 32374 | 1 | — | 0480-tools-1.js |
| supNum | 32375 | 1 | — | 0480-tools-1.js |
| unitDim | 32378 | 8 | — | 0480-tools-1.js |
| physValue | 32388 | 14 | — | 0480-tools-1.js |
| physParse | 32403 | 6 | — | 0480-tools-1.js |
| physSolve | 32410 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32451 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32652 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32653 | 1 | — | 0480-tools-1.js |
| prRng | 32656 | 5 | — | 0480-tools-1.js |
| prGcd | 32661 | 1 | — | 0480-tools-1.js |
| prQ | 32662 | 1 | — | 0480-tools-1.js |
| prQtext | 32663 | 1 | — | 0480-tools-1.js |
| prPoly | 32666 | 9 | — | 0480-tools-1.js |
| prMake | 32676 | 75 | — | 0480-tools-1.js |
| prSteps | 32752 | 1 | — | 0480-tools-1.js |
| prAsk | 32753 | 6 | — | 0480-tools-1.js |
| prAnswer | 32760 | 8 | — | 0480-tools-1.js |
| prParts | 32769 | 7 | — | 0480-tools-1.js |
| prJudge | 32777 | 23 | — | 0480-tools-1.js |
| prHint | 32801 | 11 | — | 0480-tools-1.js |
| prRedo | 32812 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32813 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32814 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32818 | 2 | — | 0480-tools-1.js |
| prIsIT | 32820 | 1 | — | 0480-tools-1.js |
| prSub | 32821 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32822 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32823 | 76 | — | 0480-tools-1.js |
| prAskIT | 32899 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32925 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32937 | 18 | — | 0480-tools-1.js |
| prHintIT | 32956 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32984 | 32 | — | 0480-tools-1.js |
| itGoName | 33132 | 6 | — | 0490-tools-2.js |
| itGo | 33138 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33143 | 23 | — | 0490-tools-2.js |
| openITIndex | 33166 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33180 | 13 | — | 0490-tools-2.js |
| prPrint | 33193 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33203 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33313 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33397 | 1 | — | 0490-tools-2.js |
| cardOf | 33406 | 1 | — | 0490-tools-2.js |
| levelName | 33407 | 1 | — | 0490-tools-2.js |
| openLearn | 33408 | 30 | — | 0490-tools-2.js |
| cardGraph | 33439 | 34 | — | 0490-tools-2.js |
| cardExample | 33477 | 18 | — | 0490-tools-2.js |
| cardSection | 33495 | 1 | — | 0490-tools-2.js |
| symLearned | 33512 | 1 | — | 0490-tools-2.js |
| symDictInto | 33513 | 26 | — | 0490-tools-2.js |
| symExample | 33543 | 7 | — | 0490-tools-2.js |
| symSlider | 33551 | 25 | — | 0490-tools-2.js |
| openSymCard | 33577 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33604 | 33 | — | 0490-tools-2.js |
| openCard | 33638 | 34 | — | 0490-tools-2.js |
| autoArgs | 33673 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33683 | 27 | — | 0490-tools-2.js |
| keyWhere | 33714 | 8 | — | 0490-tools-2.js |
| howShown | 33722 | 1 | — | 0490-tools-2.js |
| howGo | 33723 | 1 | — | 0490-tools-2.js |
| howRow | 33724 | 9 | — | 0490-tools-2.js |
| cardForLine | 33734 | 24 | — | 0490-tools-2.js |
| cardKeys | 33759 | 1 | — | 0490-tools-2.js |
| cardHow | 33764 | 7 | — | 0490-tools-2.js |
| lsE | 33772 | 1 | — | 0490-tools-2.js |
| lsS | 33773 | 1 | — | 0490-tools-2.js |
| lessonFill | 33784 | 10 | — | 0490-tools-2.js |
| prHow | 33795 | 1 | — | 0490-tools-2.js |
| unitSheet | 33798 | 10 | — | 0490-tools-2.js |
| newestLine | 33811 | 1 | — | 0490-tools-2.js |
| openToolId | 33812 | 1 | — | 0490-tools-2.js |
| open3dTry | 33813 | 7 | — | 0490-tools-2.js |
| needLine | 33820 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33821 | 36 | — | 0490-tools-2.js |
| openAppCard | 33857 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33876 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33881 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33889 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33901 | 8 | — | 0500-lists.js |
| openLists | 33909 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33919 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33985 | 2 | — | 0510-result-actions.js |
| copyActs | 33987 | 1 | — | 0510-result-actions.js |
| valueSheet | 33988 | 6 | — | 0510-result-actions.js |
| resultSheet | 34002 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34015 | 7 | — | 0510-result-actions.js |
| keepResult | 34029 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34202 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34407 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34444 | 11 | — | 0520-settings.js |
| fitBar | 34461 | 8 | — | 0520-settings.js |
| fitEntry | 34479 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34495 | 10 | — | 0520-settings.js |
| precisionSheet | 34506 | 14 | — | 0520-settings.js |
| cycle | 34520 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34546 | 5 | — | 0530-about.js |
| shareApp | 34552 | 6 | — | 0530-about.js |
| sendFeedback | 34560 | 9 | — | 0530-about.js |
| openAbout | 34569 | 51 | — | 0530-about.js |
| loadLicenses | 34621 | 10 | — | 0530-about.js |
| openLicenses | 34631 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34661 | 1 | — | 0540-pro.js |
| proPrompt | 34667 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34704 | 5 | — | 0540-pro.js |
| openTerms | 34712 | 1 | — | 0540-pro.js |
| cautionLine | 34718 | 4 | — | 0540-pro.js |
| joinSentences | 34723 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34728 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34740 | 1 | — | 0540-pro.js |
| PRO_LINE | 34742 | 24 | — | 0540-pro.js |
| PRO_INFO | 34767 | 32 | — | 0540-pro.js |
| proFeatures | 34803 | 7 | — | 0540-pro.js |
| proIco | 34833 | 6 | — | 0540-pro.js |
| freeFeatures | 34840 | 6 | — | 0540-pro.js |
| openPro | 34846 | 7 | — | 0540-pro.js |
| proStrip | 34857 | 18 | — | 0540-pro.js |
| fillPro | 34875 | 78 | — | 0540-pro.js |
| buyPro | 34953 | 4 | — | 0540-pro.js |
| restorePro | 34957 | 5 | — | 0540-pro.js |
| proChanged | 34963 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34979 | 30 | — | 0550-export.js |
| plainNumber | 35014 | 4 | — | 0550-export.js |
| clearHistImport | 35026 | 4 | histImport | 0550-export.js |
| importHistory | 35030 | 6 | histImport | 0550-export.js |
| csvContext | 35051 | 6 | — | 0550-export.js |
| readContext | 35057 | 13 | — | 0550-export.js |
| mapSnapshot | 35070 | 1 | — | 0550-export.js |
| fitFormOk | 35075 | 1 | — | 0550-export.js |
| histArith | 35081 | 28 | — | 0550-export.js |
| histValueOk | 35109 | 1 | — | 0550-export.js |
| histDec | 35117 | 1 | — | 0550-export.js |
| histKindCell | 35125 | 1 | — | 0550-export.js |
| histValueCell | 35132 | 1 | — | 0550-export.js |
| histSolFits | 35135 | 9 | — | 0550-export.js |
| histValueFits | 35147 | 21 | — | 0550-export.js |
| histToolFromFile | 35172 | 15 | — | 0550-export.js |
| histKeyExpr | 35188 | 1 | — | 0550-export.js |
| histFromComma | 35190 | 7 | — | 0550-export.js |
| histFromFile | 35201 | 6 | — | 0550-export.js |
| histExprFromFile | 35210 | 4 | — | 0550-export.js |
| histMinute | 35216 | 1 | — | 0550-export.js |
| histFileSame | 35229 | 23 | — | 0550-export.js |
| histAnswerKey | 35255 | 6 | — | 0550-export.js |
| histSameLine | 35264 | 2 | — | 0550-export.js |
| renumberRead | 35270 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35285 | 6 | — | 0550-export.js |
| parseHistoryFile | 35292 | 91 | — | 0550-export.js |
| histCsvKey | 35408 | 1 | — | 0550-export.js |
| readHistoryFile | 35417 | 85 | histPinned | 0550-export.js |
| historyFileText | 35506 | 1 | — | 0550-export.js |
| exportHistory | 35509 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35540 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35545 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35553 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35563 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35569 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35578 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35596 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35626 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35649 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35656 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35691 | 7 | — | 0570-back-pause.js |
| resetKeys | 35702 | 5 | — | 0570-back-pause.js |
| resetSheet | 35707 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35732 | 12 | — | 0570-back-pause.js |
| undoReady | 35746 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35750 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35752 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35755 | 7 | — | 0570-back-pause.js |
| resetAll | 35762 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35792 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35801 | 23 | — | 0570-back-pause.js |
| defsOf | 35824 | 1 | — | 0570-back-pause.js |
| namesGone | 35826 | 10 | — | 0570-back-pause.js |
| putBackLater | 35839 | 7 | — | 0570-back-pause.js |
| lostSheet | 35848 | 10 | — | 0570-back-pause.js |
| resetUndo | 35858 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35919 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35928 | 4 | — | 0570-back-pause.js |
| plainObj | 35932 | 1 | — | 0570-back-pause.js |
| keptInner | 35934 | 1 | — | 0570-back-pause.js |
| nameOk | 35936 | 1 | — | 0570-back-pause.js |
| textOk | 35937 | 1 | — | 0570-back-pause.js |
| defVarOk | 35938 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35939 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35942 | 2 | — | 0570-back-pause.js |
| backupValue | 35945 | 56 | — | 0570-back-pause.js |
| backupCheck | 36004 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36053 | 4 | — | 0570-back-pause.js |
| utf8Size | 36078 | 10 | — | 0570-back-pause.js |
| megabytes | 36088 | 1 | — | 0570-back-pause.js |
| groupedInt | 36089 | 1 | — | 0570-back-pause.js |
| backupOver | 36091 | 35 | — | 0570-back-pause.js |
| backupData | 36127 | 24 | — | 0570-back-pause.js |
| backupExport | 36151 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36188 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36202 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36220 | 13 | — | 0570-back-pause.js |
| backupArrived | 36234 | 7 | — | 0570-back-pause.js |
| backupSheet | 36242 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36272 | 1 | — | 0570-back-pause.js |
| defineEach | 36274 | 12 | — | 0570-back-pause.js |
| backupApply | 36286 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36337 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36338 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36371 | 3 | — | 0580-boot.js |
| activeSkin | 36374 | 1 | — | 0580-boot.js |
| skinFace | 36376 | 6 | — | 0580-boot.js |
| openSettingAt | 36383 | 8 | — | 0580-boot.js |
| openThemes | 36392 | 5 | — | 0580-boot.js |
| closeSkinTip | 36402 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36403 | 21 | skinTip | 0580-boot.js |
| tellBars | 36427 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36437 | 7 | — | 0580-boot.js |
| addKeyHint | 36445 | 4 | — | 0580-boot.js |
| syncKeyHints | 36449 | 6 | — | 0580-boot.js |
| fitKeyHints | 36457 | 13 | — | 0580-boot.js |
| applyTheme | 36471 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36502 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36526 | 20 | — | 0580-boot.js |
| chooseLanguage | 36549 | 5 | — | 0580-boot.js |
| langAutoLabel | 36555 | 5 | — | 0580-boot.js |
| langAutoNote | 36560 | 1 | — | 0580-boot.js |
| setLanguage | 36561 | 25 | — | 0580-boot.js |
| boot | 36610 | 28 | — | 0580-boot.js |
| startupMark | 36643 | 8 | — | 0580-boot.js |
| startEngine | 36651 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
