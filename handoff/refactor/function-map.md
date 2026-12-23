# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,663、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22775 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30660 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29691 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24162 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5057 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22519 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25598 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27557 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13398 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34181 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16329 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24814 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21605 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32430 | 189 | tools | 0480-tools-1.js |
| openWhole | 8796 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18923 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31398 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20598 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19689 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16552 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21397 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29291 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11138 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32174 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17115 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25949 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16074 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4536 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15826 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14101 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11299 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1747 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2739 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27791 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1614 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10526 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1754 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2244 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2480 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26119 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7925 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2704 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26247 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29564 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1751 | 47 | 2 | keepLine, releaseKept |
| histSel | 1729 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1756 | 7 | 2 | liveCell, liveCellOff |
| page | 2038 | 7 | 2 | setPage, settingsChanged |
| sugData | 12219 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1731 | 5 | 2 | memAdd, memOp |
| backupTip | 36291 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1729 | 4 | 2 | closeNews, showNews |
| fromBand | 1757 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5026 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5026 | 3 | 2 | commit, commitWork |
| skinTip | 36356 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1729 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1756 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1827 | 2 | 2 | autoFold, foldKeys |
| refitT | 801 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 882 | 1 | 2 | openSettings, saveSettings |
| livePending | 1755 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5026 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11676 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12219 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35002 | 1 | 2 | clearHistImport, importHistory |
| S | 850 | 81 | 1 | openSettings |
| NF | 921 | 44 | 1 | applyNumFmt |
| commaMode | 921 | 34 | 1 | applyNumFmt |
| engineReady | 3313 | 11 | 1 | startEngine |
| ansNos | 1631 | 9 | 1 | setAnsNos |
| PRO | 1180 | 6 | 1 | proChanged |
| keysFolded | 2288 | 6 | 1 | foldKeys |
| dualKeys | 2244 | 5 | 1 | applyDualKeys |
| histTouching | 1770 | 4 | 1 | histTouchEnd |
| rpnKeys | 2197 | 4 | 1 | buildKeypad |
| digitsSeen | 26995 | 4 | 1 | digitsMark |
| histReveal | 1760 | 3 | 1 | revealHistLine |
| pinch | 1887 | 3 | 1 | bindPinch |
| engineName | 34515 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1755 | 2 | 1 | showPreview |
| progEl | 2416 | 2 | 1 | progBand |
| previewTimer | 3313 | 2 | 1 | exprChanged |
| busyTimer | 5026 | 2 | 1 | commitWork |
| flashTimer | 5339 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 801 | 1 | 1 | applyTextSize |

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
| textMax | 779 | 1 | — | 0040-settings.js |
| clampText | 780 | 1 | — | 0040-settings.js |
| textFactor | 781 | 1 | — | 0040-settings.js |
| textScale | 782 | 1 | — | 0040-settings.js |
| histScale | 783 | 1 | — | 0040-settings.js |
| wrapMode | 791 | 1 | — | 0040-settings.js |
| wrapChars | 792 | 1 | — | 0040-settings.js |
| applyWrap | 793 | 5 | — | 0040-settings.js |
| applyTextSize | 802 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 818 | 5 | refitT | 0040-settings.js |
| setTextFactor | 825 | 8 | — | 0040-settings.js |
| saveSettings | 883 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 903 | 4 | — | 0050-number-format.js |
| localeFormat | 910 | 11 | — | 0050-number-format.js |
| groupLike | 928 | 14 | — | 0050-number-format.js |
| applyNumFmt | 943 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 975 | 14 | — | 0050-number-format.js |
| isDigit | 989 | 1 | — | 0050-number-format.js |
| ungroupDots | 995 | 5 | — | 0050-number-format.js |
| toInternal | 1000 | 10 | — | 0050-number-format.js |
| basedPoint | 1011 | 1 | — | 0050-number-format.js |
| toDisplay | 1014 | 1 | — | 0050-number-format.js |
| answerDisplay | 1016 | 1 | — | 0050-number-format.js |
| withSigns | 1017 | 9 | — | 0050-number-format.js |
| mathSource | 1043 | 13 | — | 0050-number-format.js |
| commaMath | 1057 | 17 | — | 0050-number-format.js |
| decSign | 1075 | 1 | — | 0050-number-format.js |
| digitSpaces | 1087 | 23 | — | 0050-number-format.js |
| groupedRun | 1113 | 11 | — | 0050-number-format.js |
| barsProblem | 1127 | 5 | — | 0050-number-format.js |
| formatProblem | 1133 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1181 | 8 | — | 0060-pro.js |
| proOffered | 1189 | 1 | — | 0060-pro.js |
| hasPro | 1190 | 1 | — | 0060-pro.js |
| proGate | 1261 | 6 | — | 0060-pro.js |
| maxPrecision | 1267 | 1 | — | 0060-pro.js |
| try3dLeft | 1277 | 4 | — | 0060-pro.js |
| can3d | 1281 | 1 | — | 0060-pro.js |
| may3d | 1283 | 1 | — | 0060-pro.js |
| open3dOk | 1285 | 6 | — | 0060-pro.js |
| startTry3d | 1291 | 6 | — | 0060-pro.js |
| endTry3d | 1298 | 7 | — | 0060-pro.js |
| showTry3d | 1305 | 1 | — | 0060-pro.js |
| trycadLeft | 1310 | 1 | — | 0060-pro.js |
| trycadMark | 1314 | 1 | — | 0060-pro.js |
| trycadWasOn | 1315 | 1 | — | 0060-pro.js |
| cadOk | 1316 | 12 | — | 0060-pro.js |
| endTrycad | 1328 | 6 | — | 0060-pro.js |
| left3d | 1336 | 6 | — | 0060-pro.js |
| reviewApi | 1366 | 4 | — | 0060-pro.js |
| reviewRec | 1370 | 1 | — | 0060-pro.js |
| installTime | 1378 | 6 | — | 0060-pro.js |
| reviewWhy | 1385 | 22 | — | 0060-pro.js |
| reviewMoment | 1408 | 6 | — | 0060-pro.js |
| askReview | 1414 | 6 | — | 0060-pro.js |
| reviewNote | 1420 | 1 | — | 0060-pro.js |
| noteUse | 1426 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1431 | 9 | — | 0060-pro.js |
| reviewDone | 1441 | 7 | — | 0060-pro.js |
| decimalsOnly | 1455 | 1 | — | 0060-pro.js |
| optsFor | 1456 | 4 | — | 0060-pro.js |
| addNotes | 1463 | 4 | — | 0060-pro.js |
| exactBeside | 1470 | 4 | — | 0060-pro.js |
| plainerForms | 1474 | 17 | — | 0060-pro.js |
| engineOpts | 1491 | 7 | — | 0060-pro.js |
| timeLimit | 1521 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1539 | 14 | — | 0070-history.js |
| histLineCheck | 1579 | 16 | — | 0070-history.js |
| validAnsNo | 1595 | 1 | — | 0070-history.js |
| histNoOf | 1613 | 1 | — | 0070-history.js |
| numberLines | 1616 | 6 | histNo | 0070-history.js |
| ansSkip | 1630 | 1 | — | 0070-history.js |
| setAnsNos | 1639 | 4 | ansNos | 0070-history.js |
| ansOf | 1645 | 13 | — | 0070-history.js |
| ansFollowHistory | 1660 | 12 | — | 0070-history.js |
| ansNowIndex | 1673 | 6 | — | 0070-history.js |
| ansNowAt | 1680 | 6 | — | 0070-history.js |
| toAsk | 1701 | 1 | — | 0070-history.js |
| askUses | 1702 | 16 | — | 0070-history.js |
| saveHistoryNow | 1719 | 1 | — | 0070-history.js |
| trimHistory | 1722 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1781 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1787 | 1 | — | 0080-elements-1.js |
| histUser | 1788 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1789 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1815 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1830 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1841 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1863 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1869 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1888 | 1 | — | 0080-elements-1.js |
| pinchApply | 1891 | 9 | — | 0080-elements-1.js |
| freezeLong | 1904 | 9 | — | 0080-elements-1.js |
| thawLong | 1913 | 1 | — | 0080-elements-1.js |
| bindPinch | 1914 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2024 | 1 | — | 0080-elements-1.js |
| makeKey | 2063 | 44 | — | 0080-elements-1.js |
| bindPress | 2110 | 26 | — | 0080-elements-1.js |
| openVarPop | 2139 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2153 | 1 | — | 0080-elements-1.js |
| symPage | 2157 | 23 | — | 0080-elements-1.js |
| symFields | 2181 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2198 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2246 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2269 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2270 | 12 | — | 0080-elements-1.js |
| foldKeys | 2289 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2305 | 35 | — | 0080-elements-1.js |
| setPage | 2340 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2353 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2366 | 9 | — | 0080-elements-1.js |
| progOn | 2386 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2387 | 4 | — | 0080-elements-1.js |
| progType | 2392 | 7 | — | 0080-elements-1.js |
| progInt | 2400 | 5 | — | 0080-elements-1.js |
| progParts | 2405 | 11 | — | 0080-elements-1.js |
| progBand | 2417 | 10 | progEl | 0080-elements-1.js |
| progSave | 2427 | 1 | — | 0080-elements-1.js |
| rpnClean | 2443 | 10 | — | 0080-elements-1.js |
| rpnItem | 2454 | 8 | — | 0080-elements-1.js |
| rpnLine | 2463 | 1 | — | 0080-elements-1.js |
| rpnFill | 2465 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2472 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2479 | 1 | — | 0080-elements-1.js |
| rpnSave | 2481 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2482 | 1 | — | 0080-elements-1.js |
| rpnKey | 2486 | 7 | — | 0080-elements-1.js |
| rpnArg | 2496 | 14 | — | 0080-elements-1.js |
| rpnWork | 2513 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2523 | 1 | — | 0080-elements-1.js |
| rpnTake | 2524 | 15 | — | 0080-elements-1.js |
| rpnOp | 2539 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2564 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2575 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2586 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2592 | 7 | — | 0080-elements-1.js |
| rpnShown | 2603 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2616 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2647 | 6 | — | 0080-elements-1.js |
| progRefresh | 2654 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2659 | 37 | — | 0080-elements-1.js |
| offerUndo | 2705 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2710 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2728 | 8 | — | 0080-elements-1.js |
| tgt | 2740 | 1 | — | 0080-elements-1.js |
| targetChanged | 2741 | 1 | — | 0080-elements-1.js |
| boxSelected | 2743 | 1 | — | 0080-elements-1.js |
| insert | 2744 | 32 | — | 0080-elements-1.js |
| naturalKey | 2781 | 17 | — | 0080-elements-1.js |
| naturalMove | 2800 | 11 | — | 0080-elements-1.js |
| mlOn | 2818 | 1 | — | 0080-elements-1.js |
| mlSetup | 2829 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2858 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2860 | 1 | — | 0080-elements-1.js |
| mlFromField | 2863 | 12 | — | 0080-elements-1.js |
| mlChanged | 2876 | 12 | — | 0080-elements-1.js |
| mlWords | 2889 | 5 | — | 0080-elements-1.js |
| mlTeX | 2899 | 15 | — | 0080-elements-1.js |
| mlInsert | 2915 | 11 | — | 0080-elements-1.js |
| mlAction | 2927 | 9 | — | 0080-elements-1.js |
| action | 2936 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3026 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3144 | 14 | — | 0080-elements-1.js |
| autosize | 3158 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3180 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3187 | 15 | — | 0080-elements-1.js |
| revealX | 3202 | 15 | — | 0080-elements-1.js |
| focusExpr | 3217 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3235 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3268 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3286 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3297 | 6 | — | 0090-elements-2.js |
| normalizeField | 3303 | 7 | — | 0090-elements-2.js |
| noteField | 3320 | 9 | — | 0090-elements-2.js |
| stepField | 3329 | 13 | — | 0090-elements-2.js |
| syncTyping | 3344 | 1 | — | 0090-elements-2.js |
| exprChanged | 3345 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3366 | 1 | — | 0090-elements-2.js |
| asRead | 3367 | 1 | — | 0090-elements-2.js |
| treeProblem | 3369 | 16 | — | 0090-elements-2.js |
| isOpen | 3386 | 1 | — | 0090-elements-2.js |
| updateMathView | 3390 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3420 | 8 | — | 0090-elements-2.js |
| mathMarks | 3431 | 9 | — | 0090-elements-2.js |
| naturalSource | 3443 | 8 | — | 0090-elements-2.js |
| revealAt | 3451 | 10 | — | 0090-elements-2.js |
| revealIn | 3462 | 5 | — | 0090-elements-2.js |
| inputNotes | 3499 | 74 | — | 0090-elements-2.js |
| withNotes | 3575 | 10 | — | 0090-elements-2.js |
| previewFor | 3587 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3612 | 9 | — | 0090-elements-2.js |
| previewRefs | 3624 | 9 | — | 0090-elements-2.js |
| runPreview | 3633 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3670 | 16 | — | 0090-elements-2.js |
| shownText | 3687 | 6 | — | 0090-elements-2.js |
| displayResult | 3693 | 6 | — | 0090-elements-2.js |
| copyResultText | 3701 | 5 | — | 0090-elements-2.js |
| latexOf | 3709 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3743 | 20 | — | 0090-elements-2.js |
| ungroupText | 3765 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3771 | 4 | — | 0090-elements-2.js |
| resultText | 3775 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3786 | 40 | — | 0090-elements-2.js |
| supText | 3839 | 1 | — | 0090-elements-2.js |
| topApprox | 3841 | 13 | — | 0090-elements-2.js |
| resultLines | 3855 | 7 | — | 0090-elements-2.js |
| hasUnits | 3863 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3869 | 7 | — | 0090-elements-2.js |
| numberNodes | 3879 | 41 | — | 0090-elements-2.js |
| plainInto | 3921 | 14 | — | 0090-elements-2.js |
| groupText | 3941 | 14 | — | 0090-elements-2.js |
| mathWords | 3959 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4023 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4054 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4091 | 7 | — | 0090-elements-2.js |
| showResult | 4098 | 20 | — | 0090-elements-2.js |
| showReply | 4118 | 1 | — | 0090-elements-2.js |
| fitLines | 4121 | 33 | — | 0090-elements-2.js |
| isMathWord | 4157 | 1 | — | 0090-elements-2.js |
| mathResult | 4160 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4300 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4301 | 6 | — | 0090-elements-2.js |
| localMessage | 4307 | 13 | — | 0090-elements-2.js |
| sayable | 4328 | 1 | — | 0090-elements-2.js |
| POLE | 4329 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4330 | 1 | — | 0090-elements-2.js |
| typedCall | 4332 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4336 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4347 | 1 | — | 0100-giac-1.js |
| casKind | 4351 | 4 | — | 0100-giac-1.js |
| lateReply | 4355 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4357 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4368 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4369 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4379 | 7 | — | 0100-giac-1.js |
| casHint | 4387 | 13 | — | 0100-giac-1.js |
| casLoad | 4403 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4407 | 9 | — | 0100-giac-1.js |
| casFailText | 4418 | 1 | — | 0100-giac-1.js |
| casPlain | 4425 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4426 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4431 | 6 | — | 0100-giac-1.js |
| casChecks | 4440 | 1 | — | 0100-giac-1.js |
| casSame | 4441 | 1 | — | 0100-giac-1.js |
| casClose | 4441 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4442 | 1 | — | 0100-giac-1.js |
| casCheck | 4442 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4449 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4479 | 21 | — | 0100-giac-1.js |
| casAngled | 4505 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4511 | 12 | — | 0100-giac-1.js |
| casSigned | 4526 | 9 | — | 0100-giac-1.js |
| casTry | 4536 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4682 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4705 | 64 | — | 0100-giac-1.js |
| whyNone | 4770 | 6 | — | 0100-giac-1.js |
| topArgs | 4777 | 10 | — | 0100-giac-1.js |
| orderNote | 4789 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4792 | 1 | — | 0100-giac-1.js |
| engineForm | 4793 | 1 | — | 0100-giac-1.js |
| exactAgain | 4804 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4815 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4853 | 15 | — | 0100-giac-1.js |
| quantityName | 4868 | 1 | — | 0100-giac-1.js |
| dimText | 4870 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4882 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4887 | 25 | — | 0100-giac-1.js |
| showPreview | 4920 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4932 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4933 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4934 | 36 | — | 0100-giac-1.js |
| inchHint | 4973 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4984 | 1 | — | 0100-giac-1.js |
| symbolNote | 4987 | 20 | — | 0100-giac-1.js |
| inchNote | 5007 | 11 | — | 0100-giac-1.js |
| cutMessage | 5019 | 6 | — | 0100-giac-1.js |
| commit | 5038 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5054 | 3 | — | 0100-giac-1.js |
| commitWork | 5057 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5333 | 1 | — | 0100-giac-1.js |
| keptStale | 5334 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5336 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5340 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5347 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5393 | 19 | — | 0100-giac-1.js |
| releaseKept | 5414 | 31 | kept | 0100-giac-1.js |
| keptCut | 5451 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5502 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5527 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5537 | 16 | — | 0100-giac-1.js |
| definitionMade | 5553 | 24 | — | 0100-giac-1.js |
| setInput | 5577 | 11 | — | 0100-giac-1.js |
| hasAns | 5594 | 1 | — | 0110-giac-2.js |
| ansResolved | 5595 | 14 | — | 0110-giac-2.js |
| ansAgain | 5614 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5638 | 7 | — | 0110-giac-2.js |
| announce | 5670 | 7 | — | 0110-giac-2.js |
| formBoxes | 5703 | 1 | — | 0110-giac-2.js |
| cfRow | 5705 | 1 | — | 0110-giac-2.js |
| cfCol | 5706 | 1 | — | 0110-giac-2.js |
| cfOp | 5707 | 1 | — | 0110-giac-2.js |
| cfBig | 5708 | 1 | — | 0110-giac-2.js |
| cfT | 5709 | 1 | — | 0110-giac-2.js |
| cfLbl | 5710 | 1 | — | 0110-giac-2.js |
| textWidth | 5810 | 1 | — | 0110-giac-2.js |
| cfTeX | 5812 | 1 | — | 0110-giac-2.js |
| renderTeX | 5813 | 4 | — | 0110-giac-2.js |
| scanBox | 5821 | 11 | — | 0110-giac-2.js |
| boxText | 5833 | 5 | — | 0110-giac-2.js |
| isName | 5838 | 1 | — | 0110-giac-2.js |
| asUnknown | 5841 | 5 | — | 0110-giac-2.js |
| formUnknown | 5849 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5851 | 9 | — | 0110-giac-2.js |
| formVar | 5861 | 5 | — | 0110-giac-2.js |
| formValue | 5866 | 10 | — | 0110-giac-2.js |
| eqNames | 5877 | 4 | — | 0110-giac-2.js |
| countEq | 5881 | 1 | — | 0110-giac-2.js |
| formProblems | 5883 | 36 | — | 0110-giac-2.js |
| formMissing | 5920 | 9 | — | 0110-giac-2.js |
| openForm | 5930 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6053 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6115 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6139 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6189 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6193 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6228 | 7 | — | 0110-giac-2.js |
| showCellPos | 6235 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6240 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6268 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6278 | 1 | — | 0110-giac-2.js |
| buildEquations | 6279 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6313 | 2 | — | 0110-giac-2.js |
| removeEquation | 6315 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6326 | 6 | — | 0110-giac-2.js |
| eqSide | 6333 | 5 | — | 0110-giac-2.js |
| solveExpr | 6338 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6352 | 4 | — | 0110-giac-2.js |
| closeForm | 6356 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6368 | 4 | — | 0110-giac-2.js |
| focusBox | 6375 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6384 | 11 | — | 0110-giac-2.js |
| formEnter | 6398 | 17 | — | 0110-giac-2.js |
| formChanged | 6415 | 68 | — | 0110-giac-2.js |
| revealResult | 6487 | 14 | — | 0110-giac-2.js |
| formInsert | 6502 | 17 | — | 0110-giac-2.js |
| formCalculate | 6519 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6552 | 8 | — | 0110-giac-2.js |
| formRestore | 6560 | 8 | — | 0110-giac-2.js |
| formRemember | 6569 | 19 | — | 0110-giac-2.js |
| keepDraft | 6591 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6596 | 5 | — | 0110-giac-2.js |
| formStep | 6602 | 14 | — | 0110-giac-2.js |
| formClear | 6616 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6627 | 23 | — | 0110-giac-2.js |
| matrixCells | 6651 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6661 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6674 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6691 | 11 | — | 0110-giac-2.js |
| pasteValue | 6704 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6712 | 10 | — | 0110-giac-2.js |
| pastedValues | 6723 | 12 | — | 0110-giac-2.js |
| pasteText | 6737 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6743 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6810 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6819 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6848 | 27 | — | 0110-giac-2.js |
| parseBlock | 6875 | 17 | — | 0110-giac-2.js |
| formPaste | 6892 | 42 | — | 0110-giac-2.js |
| splitTop | 6936 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6947 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6990 | 9 | — | 0110-giac-2.js |
| hasX | 7005 | 1 | — | 0110-giac-2.js |
| r6 | 7006 | 1 | — | 0110-giac-2.js |
| eqVars | 7007 | 4 | — | 0110-giac-2.js |
| formGraphable | 7011 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7031 | 12 | — | 0110-giac-2.js |
| around | 7043 | 1 | — | 0110-giac-2.js |
| pairText | 7044 | 1 | — | 0110-giac-2.js |
| formGraph | 7045 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7129 | 11 | — | 0120-giac-3.js |
| plotSystem | 7141 | 15 | — | 0120-giac-3.js |
| matrixRows | 7167 | 15 | — | 0120-giac-3.js |
| graphRoute | 7182 | 39 | — | 0120-giac-3.js |
| graphOf | 7221 | 23 | — | 0120-giac-3.js |
| graphLabel | 7245 | 2 | — | 0120-giac-3.js |
| plottable | 7252 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7261 | 1 | — | 0120-giac-3.js |
| beforeClose | 7263 | 4 | — | 0120-giac-3.js |
| selectBox | 7269 | 17 | — | 0120-giac-3.js |
| firstPart | 7288 | 1 | — | 0120-giac-3.js |
| referenceParts | 7302 | 1 | — | 0120-giac-3.js |
| referenceText | 7303 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7304 | 1 | — | 0120-giac-3.js |
| lineRefs | 7306 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7307 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7334 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7341 | 20 | — | 0120-giac-3.js |
| putAns | 7364 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7375 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7377 | 1 | — | 0120-giac-3.js |
| rowValue | 7408 | 8 | — | 0120-giac-3.js |
| insertText | 7419 | 1 | — | 0120-giac-3.js |
| wrapValue | 7420 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7423 | 7 | — | 0120-giac-3.js |
| roundHowText | 7431 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7437 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7443 | 1 | — | 0120-giac-3.js |
| sureZeros | 7448 | 5 | — | 0120-giac-3.js |
| farFrom | 7454 | 8 | — | 0120-giac-3.js |
| halfUlp | 7463 | 1 | — | 0120-giac-3.js |
| keptValue | 7471 | 7 | — | 0120-giac-3.js |
| applyUnc | 7480 | 1 | — | 0120-giac-3.js |
| settlePM | 7485 | 1 | — | 0120-giac-3.js |
| settleUnc | 7490 | 22 | — | 0120-giac-3.js |
| pmRight | 7529 | 1 | — | 0120-giac-3.js |
| lossKind | 7530 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7545 | 1 | — | 0120-giac-3.js |
| lossFound | 7549 | 18 | — | 0120-giac-3.js |
| settleLoss | 7569 | 35 | — | 0120-giac-3.js |
| lossPreview | 7606 | 6 | — | 0120-giac-3.js |
| decParts | 7614 | 1 | — | 0120-giac-3.js |
| sigDigits | 7616 | 1 | — | 0120-giac-3.js |
| roundSig | 7618 | 1 | — | 0120-giac-3.js |
| decAgree | 7620 | 1 | — | 0120-giac-3.js |
| curPrecision | 7622 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7626 | 1 | — | 0120-giac-3.js |
| ansBack | 7642 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7660 | 1 | — | 0120-giac-3.js |
| bigGet | 7666 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7669 | 1 | — | 0120-giac-3.js |
| bigTried | 7670 | 1 | — | 0120-giac-3.js |
| hpGet | 7671 | 1 | — | 0120-giac-3.js |
| selUnc | 7675 | 5 | — | 0120-giac-3.js |
| lineUsable | 7681 | 1 | — | 0120-giac-3.js |
| refApprox | 7683 | 6 | — | 0120-giac-3.js |
| refineRefs | 7693 | 36 | — | 0120-giac-3.js |
| askExact | 7735 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7743 | 10 | — | 0120-giac-3.js |
| knowSure | 7755 | 26 | — | 0120-giac-3.js |
| sureRefs | 7782 | 1 | — | 0120-giac-3.js |
| lineAgain | 7788 | 1 | — | 0120-giac-3.js |
| ungrouped | 7789 | 1 | — | 0120-giac-3.js |
| bigExact | 7790 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7831 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7843 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7849 | 4 | — | 0120-giac-3.js |
| insertResult | 7854 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7892 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7901 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7903 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7909 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7910 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7918 | 1 | — | 0120-giac-3.js |
| renderHistory | 7926 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7965 | 4 | — | 0120-giac-3.js |
| drawOlder | 7969 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7984 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7988 | 12 | — | 0120-giac-3.js |
| historyItem | 8001 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8064 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8090 | 16 | — | 0120-giac-3.js |
| oneItems | 8112 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8113 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8114 | 11 | — | 0120-giac-3.js |
| oneLines | 8125 | 14 | — | 0120-giac-3.js |
| edgeFade | 8141 | 6 | — | 0120-giac-3.js |
| fadeSel | 8151 | 1 | — | 0120-giac-3.js |
| fadesIn | 8152 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8165 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8174 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8200 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8251 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8252 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8260 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8294 | 93 | — | 0120-giac-3.js |
| functionOfX | 8390 | 8 | — | 0120-giac-3.js |
| outerParens | 8399 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8418 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8477 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8487 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8497 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8510 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8514 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8526 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8528 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8541 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8544 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8564 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8570 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8571 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8578 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8608 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8609 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8613 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8631 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8749 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8796 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8982 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9044 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9076 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9097 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10211 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10225 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10228 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10234 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10235 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10252 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10256 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10257 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10269 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10279 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10341 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10381 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10510 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10552 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10559 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10560 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10572 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10573 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10574 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10575 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10581 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10607 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10615 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10681 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10723 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10732 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10741 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10750 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10760 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10774 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10790 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10795 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10807 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10808 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10810 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10813 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10819 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10832 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10833 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10835 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10842 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10860 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10871 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10876 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10890 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10905 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10919 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10920 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10969 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10971 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11014 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11032 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11040 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11061 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11062 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11074 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11090 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11124 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11138 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11291 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11300 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11318 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11327 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11348 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11354 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11375 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11381 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11391 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11406 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11438 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11443 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11482 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11511 | 17 | — | 0150-a-line-of-the.js |
| panel | 11530 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11575 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11648 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11656 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11677 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11682 | 14 | — | 0160-examples.js |
| runStarter | 11696 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11706 | 1 | — | 0160-examples.js |
| useExample | 11848 | 5 | — | 0160-examples.js |
| openExamples | 11853 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11887 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11922 | 7 | — | 0170-catalogs.js |
| catName | 11966 | 1 | — | 0170-catalogs.js |
| openCatalog | 12085 | 73 | — | 0170-catalogs.js |
| catalogRow | 12158 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12192 | 11 | — | 0170-catalogs.js |
| useItem | 12203 | 5 | — | 0170-catalogs.js |
| unitText | 12245 | 5 | — | 0170-catalogs.js |
| loadSugData | 12250 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12257 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12285 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12301 | 15 | — | 0170-catalogs.js |
| unitsIn | 12318 | 14 | — | 0170-catalogs.js |
| unitNote | 12332 | 1 | — | 0170-catalogs.js |
| conversionChips | 12367 | 13 | — | 0170-catalogs.js |
| nameChips | 12382 | 40 | — | 0170-catalogs.js |
| unitCategory | 12423 | 4 | — | 0170-catalogs.js |
| showSuggest | 12427 | 11 | — | 0170-catalogs.js |
| applySuggest | 12439 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12460 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12502 | 62 | — | 0170-catalogs.js |
| argContext | 12569 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12587 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12623 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12651 | 1 | — | 0180-plot.js |
| topParts | 12653 | 12 | — | 0180-plot.js |
| topEquals | 12666 | 9 | — | 0180-plot.js |
| polarText | 12676 | 1 | — | 0180-plot.js |
| lineItems | 12678 | 28 | — | 0180-plot.js |
| equal2dKey | 12710 | 1 | — | 0180-plot.js |
| equal2dFor | 12711 | 9 | — | 0180-plot.js |
| plotItems | 12720 | 7 | — | 0180-plot.js |
| itemDefines | 12730 | 1 | — | 0180-plot.js |
| boxKind | 12745 | 1 | — | 0180-plot.js |
| tRange | 12747 | 1 | — | 0180-plot.js |
| sampleCurve | 12749 | 27 | — | 0180-plot.js |
| marchCells | 12778 | 48 | — | 0180-plot.js |
| gridAxis | 12826 | 1 | — | 0180-plot.js |
| computeImplicit | 12828 | 50 | — | 0180-plot.js |
| implicitWindow | 12879 | 8 | — | 0180-plot.js |
| shownExpr | 12890 | 1 | — | 0180-plot.js |
| setItems | 12891 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12931 | 1 | — | 0190-sliders.js |
| sliderLetters | 12933 | 10 | — | 0190-sliders.js |
| withSliders | 12944 | 8 | — | 0190-sliders.js |
| sliderOf | 12955 | 9 | — | 0190-sliders.js |
| sliderSet | 12964 | 5 | — | 0190-sliders.js |
| sliderValues | 12969 | 5 | — | 0190-sliders.js |
| sliderShown | 12974 | 1 | — | 0190-sliders.js |
| sliderBox | 12977 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13105 | 22 | — | 0190-sliders.js |
| sliderGif | 13129 | 39 | — | 0190-sliders.js |
| frameWithBand | 13169 | 12 | — | 0190-sliders.js |
| closedCurve | 13183 | 6 | — | 0190-sliders.js |
| selfCrossings | 13195 | 35 | — | 0190-sliders.js |
| crossesItself | 13230 | 38 | — | 0190-sliders.js |
| overlapShare | 13271 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13307 | 1 | — | 0190-sliders.js |
| curveValue | 13308 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13324 | 23 | — | 0190-sliders.js |
| computeCurves | 13347 | 12 | — | 0190-sliders.js |
| curvesBox | 13360 | 8 | — | 0190-sliders.js |
| drawCurves | 13368 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13388 | 10 | — | 0190-sliders.js |
| openPlot | 13398 | 207 | — | 0190-sliders.js |
| openPlotWith | 13613 | 30 | — | 0190-sliders.js |
| askEngine | 13648 | 4 | — | 0190-sliders.js |
| askNumber | 13657 | 4 | — | 0190-sliders.js |
| askText | 13663 | 1 | — | 0190-sliders.js |
| withoutC | 13667 | 8 | — | 0190-sliders.js |
| applyPending | 13676 | 45 | — | 0190-sliders.js |
| compute | 13721 | 98 | — | 0190-sliders.js |
| autoView | 13819 | 50 | — | 0190-sliders.js |
| ctlRoom | 13870 | 4 | — | 0190-sliders.js |
| withoutRoom | 13875 | 5 | — | 0190-sliders.js |
| gifRoom | 13881 | 5 | — | 0190-sliders.js |
| niceStep | 13886 | 6 | — | 0190-sliders.js |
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
| symText | 14496 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14506 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14532 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14548 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14569 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14576 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14583 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14602 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14622 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14635 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14662 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14664 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14669 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14690 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14692 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14712 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14735 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14741 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14748 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14767 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14798 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14810 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14823 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14825 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14830 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14836 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14837 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14839 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14840 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14847 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14858 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14886 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14954 | 62 | — | 0230-area.js |
| syncAreaBox | 15017 | 8 | — | 0230-area.js |
| setAreaOpen | 15027 | 11 | — | 0230-area.js |
| revToggled | 15040 | 11 | — | 0230-area.js |
| revFailed | 15059 | 6 | — | 0230-area.js |
| revLit | 15065 | 1 | — | 0230-area.js |
| revTo3d | 15066 | 25 | — | 0230-area.js |
| revHint | 15093 | 13 | — | 0230-area.js |
| revReady | 15108 | 7 | — | 0230-area.js |
| buildShapes | 15119 | 27 | — | 0230-area.js |
| buildShapes2d | 15146 | 1 | — | 0230-area.js |
| drawShape2d | 15149 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15161 | 23 | — | 0230-area.js |
| areaG | 15184 | 1 | — | 0230-area.js |
| areaTyped | 15188 | 1 | — | 0230-area.js |
| areaPairChanged | 15189 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15261 | 16 | — | 0230-area.js |
| findCrossings | 15281 | 35 | — | 0230-area.js |
| crossingsOver | 15319 | 12 | — | 0230-area.js |
| niceNumber | 15333 | 14 | — | 0230-area.js |
| short | 15347 | 1 | — | 0230-area.js |
| numberPart | 15349 | 4 | — | 0230-area.js |
| splitRoots | 15354 | 8 | — | 0230-area.js |
| computeArea | 15365 | 11 | — | 0230-area.js |
| areaNotDrawn | 15377 | 10 | — | 0230-area.js |
| areaKey | 15388 | 4 | — | 0230-area.js |
| showAreaMode | 15392 | 7 | — | 0230-area.js |
| setAreaMode | 15399 | 11 | — | 0230-area.js |
| revealArea | 15411 | 9 | — | 0230-area.js |
| computeAreaOnly | 15421 | 75 | — | 0230-area.js |
| seriesY | 15498 | 11 | — | 0230-area.js |
| drawArea | 15509 | 88 | — | 0230-area.js |
| fmtK | 15598 | 5 | — | 0230-area.js |
| revState | 15604 | 4 | — | 0230-area.js |
| revUndoable | 15608 | 12 | — | 0230-area.js |
| revRestore | 15620 | 7 | — | 0230-area.js |
| revOpen | 15628 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15647 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15648 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15650 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15655 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15667 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15670 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15685 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15719 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15726 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15734 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15755 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15765 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15769 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15824 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15826 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15964 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15991 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16074 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16218 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16250 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16263 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16279 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16280 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16282 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16294 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16307 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16314 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16318 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16329 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16535 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16552 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16717 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16735 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16738 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16762 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16782 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16789 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16814 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16827 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16893 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17006 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17041 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17054 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17084 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17106 | 1 | — | 0260-volume.js |
| shapeTo3d | 17108 | 7 | — | 0260-volume.js |
| buildVolume3d | 17115 | 143 | — | 0260-volume.js |
| volumeAuto | 17260 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17272 | 6 | — | 0260-volume.js |
| drawSphere | 17280 | 26 | — | 0260-volume.js |
| clearVolume | 17307 | 8 | — | 0260-volume.js |
| setVolumeShade | 17317 | 15 | — | 0260-volume.js |
| solidNow | 17340 | 7 | — | 0260-volume.js |
| showSolidValues | 17347 | 17 | — | 0260-volume.js |
| solidRefresh | 17365 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17370 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17377 | 30 | — | 0260-volume.js |
| volumeSetup | 17408 | 10 | — | 0260-volume.js |
| realRegion | 17428 | 10 | — | 0260-volume.js |
| findRealRegion | 17438 | 58 | — | 0260-volume.js |
| signChanges | 17497 | 9 | — | 0260-volume.js |
| polar | 17506 | 1 | — | 0260-volume.js |
| regionExpr | 17509 | 6 | — | 0260-volume.js |
| regionNumeric | 17517 | 10 | — | 0260-volume.js |
| regionDigits | 17528 | 1 | — | 0260-volume.js |
| regionExact | 17534 | 1 | — | 0260-volume.js |
| regionIntegral | 17537 | 9 | — | 0260-volume.js |
| aboutValue | 17547 | 1 | — | 0260-volume.js |
| computeVolume | 17550 | 32 | — | 0260-volume.js |
| encOffer | 17585 | 9 | — | 0260-volume.js |
| computeSurface | 17596 | 64 | — | 0260-volume.js |
| encD | 17683 | 1 | — | 0260-volume.js |
| encGrid | 17685 | 5 | — | 0260-volume.js |
| encParts | 17691 | 22 | — | 0260-volume.js |
| encEdge | 17715 | 14 | — | 0260-volume.js |
| nearSimples | 17730 | 12 | — | 0260-volume.js |
| nearSimple | 17742 | 1 | — | 0260-volume.js |
| shiftSq | 17744 | 1 | — | 0260-volume.js |
| encValues | 17746 | 1 | — | 0260-volume.js |
| encRound | 17748 | 39 | — | 0260-volume.js |
| encRect | 17789 | 33 | — | 0260-volume.js |
| encSum | 17824 | 28 | — | 0260-volume.js |
| encNumeric | 17854 | 6 | — | 0260-volume.js |
| encText | 17861 | 12 | — | 0260-volume.js |
| encExpr | 17875 | 13 | — | 0260-volume.js |
| encIntegral | 17890 | 20 | — | 0260-volume.js |
| encRegion | 17913 | 34 | — | 0260-volume.js |
| computeEnclosed | 17948 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18038 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18039 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18052 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18064 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18085 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18087 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18187 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18260 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18277 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18277 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18279 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18286 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18301 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18309 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18315 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18349 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18359 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18371 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18455 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18461 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18470 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18542 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18544 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18553 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18578 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18609 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18675 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18695 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18708 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18719 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18720 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18726 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18776 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18777 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18783 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18807 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18816 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18847 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18854 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18857 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18864 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18882 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18886 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18910 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18917 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18922 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18923 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19107 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19120 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19170 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19178 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19194 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19228 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19246 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19247 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19254 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19260 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19272 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19277 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19292 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19311 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19332 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19382 | 10 | — | 0290-3d-plot-1.js |
| labText | 19393 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19396 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19397 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19408 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19423 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19428 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19447 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19462 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19491 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19493 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19495 | 1 | — | 0290-3d-plot-1.js |
| digits | 19497 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19507 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19511 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19518 | 29 | — | 0290-3d-plot-1.js |
| digText | 19548 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19557 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19559 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19561 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19565 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19577 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19657 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19666 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19682 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19689 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19862 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19889 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19918 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19939 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19951 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19964 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19977 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20035 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20038 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20067 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20145 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20176 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20217 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20262 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20269 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20275 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20284 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20289 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20295 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20296 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20297 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20301 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20302 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20303 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20311 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20363 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20387 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20444 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20474 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20505 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20529 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20536 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20591 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20598 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20809 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20828 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20871 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20874 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20875 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20877 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20881 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20887 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21002 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21051 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21071 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21206 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21219 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21276 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21397 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21562 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21605 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21805 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21826 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21828 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21839 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21858 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21889 | 1 | — | 0310-3d-plot-3.js |
| pp | 21891 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21894 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21901 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21911 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21918 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21956 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21996 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22004 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22011 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22041 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22043 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22050 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22067 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22081 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22156 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22271 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22341 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22370 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22423 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22448 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22507 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22519 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22771 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22775 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23558 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23571 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23592 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23623 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23846 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23862 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23868 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23880 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23893 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23926 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23940 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23960 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23983 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24007 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24028 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24043 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24063 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24089 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24099 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24123 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24136 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24162 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24699 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24705 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24707 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24726 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24784 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24788 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24794 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24802 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24814 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25024 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25026 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25052 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25059 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25071 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25080 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25100 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25123 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25129 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25133 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25152 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25190 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25234 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25268 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25271 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25277 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25279 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25291 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25304 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25316 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25327 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25346 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25359 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25381 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25388 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25400 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25405 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25450 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25478 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25493 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25530 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25598 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25818 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25843 | 14 | — | 0380-user-definitions.js |
| noteNames | 25858 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25877 | 8 | — | 0380-user-definitions.js |
| defineAgain | 25885 | 27 | — | 0380-user-definitions.js |
| renameDef | 25916 | 9 | — | 0380-user-definitions.js |
| defsNow | 25926 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25932 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25948 | 1 | — | 0380-user-definitions.js |
| openDefs | 25949 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26093 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26101 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26120 | 9 | — | 0390-exchange-rates.js |
| openRates | 26129 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26163 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26173 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26174 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26183 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26194 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26204 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26248 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26269 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26281 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26294 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26307 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26308 | 28 | — | 0400-history-search-selection.js |
| selKey | 26341 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26342 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26366 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26391 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26399 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26428 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26436 | 12 | — | 0400-history-search-selection.js |
| selMore | 26448 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26521 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26526 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26538 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26539 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26555 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26564 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26589 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26614 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26628 | 7 | — | 0410-memory-keys.js |
| showMemory | 26635 | 9 | — | 0410-memory-keys.js |
| memOp | 26650 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26667 | 3 | — | 0410-memory-keys.js |
| memAdd | 26670 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26729 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26734 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26751 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26761 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26767 | 5 | — | 0420-what-is-new.js |
| closeNews | 26774 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26775 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26826 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26849 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26850 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26853 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26866 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26895 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26905 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26910 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26919 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26969 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26971 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26987 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26996 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27005 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27023 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27045 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27063 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27072 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27089 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27092 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27098 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27107 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27117 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27128 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27152 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27173 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27174 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27188 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27194 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27200 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27215 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27319 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27326 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27354 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27360 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27369 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27376 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27383 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27385 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27391 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27396 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27401 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27402 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27403 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27412 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27417 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27428 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27435 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27459 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27462 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27479 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27510 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27517 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27520 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27523 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27527 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27538 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27557 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27776 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27794 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27796 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27804 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27807 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27816 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27823 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27830 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27858 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27859 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27863 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27875 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27889 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27951 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27984 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28072 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28085 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28118 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28182 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28184 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28222 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28253 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28275 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28334 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28344 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28354 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28452 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28526 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28575 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28649 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28689 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28695 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28753 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28762 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28789 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28790 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28836 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28851 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28855 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28861 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28867 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28913 | 1 | — | 0450-conversion.js |
| fuelFrom | 28914 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28917 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28936 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28938 | 5 | — | 0460-statistics-1.js |
| statNum | 28944 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28959 | 5 | — | 0460-statistics-1.js |
| statVal | 28968 | 4 | — | 0460-statistics-1.js |
| statPlain | 28980 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28991 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29003 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29015 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29028 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29035 | 4 | — | 0460-statistics-1.js |
| statMedian | 29045 | 1 | — | 0460-statistics-1.js |
| statSum | 29049 | 5 | — | 0460-statistics-1.js |
| statOne | 29055 | 17 | — | 0460-statistics-1.js |
| allSame | 29075 | 1 | — | 0460-statistics-1.js |
| statLine | 29078 | 17 | — | 0460-statistics-1.js |
| statR2 | 29097 | 10 | — | 0460-statistics-1.js |
| statModels | 29108 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29227 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29240 | 21 | — | 0460-statistics-1.js |
| slipKey | 29289 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29291 | 155 | — | 0460-statistics-1.js |
| importDecode | 29461 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29478 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29499 | 7 | — | 0460-statistics-1.js |
| importParse | 29507 | 33 | — | 0460-statistics-1.js |
| importFailText | 29540 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29551 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29566 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29641 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29665 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29671 | 2 | — | 0460-statistics-1.js |
| noteWord | 29675 | 1 | — | 0460-statistics-1.js |
| noteUses | 29677 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29691 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30365 | 9 | — | 0460-statistics-1.js |
| DISTS | 30375 | 7 | — | 0460-statistics-1.js |
| distCheck | 30384 | 7 | — | 0460-statistics-1.js |
| distPdf | 30392 | 14 | — | 0460-statistics-1.js |
| distMoments | 30427 | 7 | — | 0470-statistics-2.js |
| distRange | 30434 | 8 | — | 0470-statistics-2.js |
| distExpr | 30448 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30465 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30508 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30536 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30552 | 8 | — | 0470-statistics-2.js |
| tickNum | 30560 | 1 | — | 0470-statistics-2.js |
| binStep | 30564 | 10 | — | 0470-statistics-2.js |
| statPoly | 30575 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30596 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30598 | 1 | — | 0470-statistics-2.js |
| statsNow | 30604 | 1 | — | 0470-statistics-2.js |
| statsWith | 30611 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30623 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30646 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30660 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31398 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31785 | 1 | — | 0480-tools-1.js |
| toolMatches | 31786 | 6 | — | 0480-tools-1.js |
| toolTexts | 31797 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31810 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31819 | 4 | — | 0480-tools-1.js |
| toolMoment | 31828 | 1 | — | 0480-tools-1.js |
| toolCopy | 31829 | 1 | — | 0480-tools-1.js |
| toolKeep | 31830 | 1 | — | 0480-tools-1.js |
| toolMemo | 31832 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31833 | 1 | — | 0480-tools-1.js |
| itApi | 31834 | 8 | — | 0480-tools-1.js |
| loadCAD | 31843 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31849 | 4 | — | 0480-tools-1.js |
| cadApi | 31853 | 12 | — | 0480-tools-1.js |
| openCAD | 31865 | 4 | — | 0480-tools-1.js |
| pickCad | 31871 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31896 | 8 | — | 0480-tools-1.js |
| cadArrived | 31904 | 26 | — | 0480-tools-1.js |
| loadAR | 31931 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31934 | 4 | — | 0480-tools-1.js |
| arApi | 31940 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31947 | 3 | — | 0480-tools-1.js |
| loadTech | 31953 | 4 | — | 0480-tools-1.js |
| jsonOf | 31957 | 1 | — | 0480-tools-1.js |
| techApi | 31958 | 23 | — | 0480-tools-1.js |
| openTech | 31981 | 3 | — | 0480-tools-1.js |
| addToolLine | 31986 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32000 | 1 | — | 0480-tools-1.js |
| itKindOf | 32005 | 15 | — | 0480-tools-1.js |
| itWork | 32020 | 4 | — | 0480-tools-1.js |
| itPreview | 32025 | 8 | — | 0480-tools-1.js |
| itCommit | 32034 | 8 | — | 0480-tools-1.js |
| updateItBand | 32045 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32061 | 3 | — | 0480-tools-1.js |
| useTool | 32064 | 11 | — | 0480-tools-1.js |
| toolRow | 32075 | 5 | — | 0480-tools-1.js |
| openTools | 32080 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32146 | 2 | — | 0480-tools-1.js |
| PV | 32149 | 23 | — | 0480-tools-1.js |
| PHYS | 32174 | 144 | — | 0480-tools-1.js |
| sigDigits | 32319 | 8 | — | 0480-tools-1.js |
| sigRound | 32329 | 13 | — | 0480-tools-1.js |
| unitShow | 32343 | 1 | — | 0480-tools-1.js |
| supNum | 32344 | 1 | — | 0480-tools-1.js |
| unitDim | 32347 | 8 | — | 0480-tools-1.js |
| ownPut | 32357 | 7 | — | 0480-tools-1.js |
| physValue | 32366 | 15 | — | 0480-tools-1.js |
| physParse | 32382 | 6 | — | 0480-tools-1.js |
| physSolve | 32389 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32430 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32627 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32628 | 1 | — | 0480-tools-1.js |
| prRng | 32631 | 5 | — | 0480-tools-1.js |
| prGcd | 32636 | 1 | — | 0480-tools-1.js |
| prQ | 32637 | 1 | — | 0480-tools-1.js |
| prQtext | 32638 | 1 | — | 0480-tools-1.js |
| prPoly | 32641 | 9 | — | 0480-tools-1.js |
| prMake | 32651 | 75 | — | 0480-tools-1.js |
| prSteps | 32727 | 1 | — | 0480-tools-1.js |
| prAsk | 32728 | 6 | — | 0480-tools-1.js |
| prAnswer | 32735 | 8 | — | 0480-tools-1.js |
| prParts | 32744 | 7 | — | 0480-tools-1.js |
| prJudge | 32752 | 23 | — | 0480-tools-1.js |
| prHint | 32776 | 11 | — | 0480-tools-1.js |
| prRedo | 32787 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32788 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32789 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32793 | 2 | — | 0480-tools-1.js |
| prIsIT | 32795 | 1 | — | 0480-tools-1.js |
| prSub | 32796 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32797 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32798 | 76 | — | 0480-tools-1.js |
| prAskIT | 32874 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32900 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32912 | 18 | — | 0480-tools-1.js |
| prHintIT | 32931 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32959 | 32 | — | 0480-tools-1.js |
| itGoName | 33107 | 6 | — | 0490-tools-2.js |
| itGo | 33113 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33118 | 23 | — | 0490-tools-2.js |
| openITIndex | 33141 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33155 | 13 | — | 0490-tools-2.js |
| prPrint | 33168 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33178 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33288 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33372 | 1 | — | 0490-tools-2.js |
| cardOf | 33381 | 1 | — | 0490-tools-2.js |
| levelName | 33382 | 1 | — | 0490-tools-2.js |
| openLearn | 33383 | 30 | — | 0490-tools-2.js |
| cardGraph | 33414 | 34 | — | 0490-tools-2.js |
| cardExample | 33452 | 18 | — | 0490-tools-2.js |
| cardSection | 33470 | 1 | — | 0490-tools-2.js |
| symLearned | 33487 | 1 | — | 0490-tools-2.js |
| symDictInto | 33488 | 26 | — | 0490-tools-2.js |
| symExample | 33518 | 7 | — | 0490-tools-2.js |
| symSlider | 33526 | 25 | — | 0490-tools-2.js |
| openSymCard | 33552 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33579 | 33 | — | 0490-tools-2.js |
| openCard | 33613 | 34 | — | 0490-tools-2.js |
| autoArgs | 33648 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33658 | 27 | — | 0490-tools-2.js |
| keyWhere | 33689 | 8 | — | 0490-tools-2.js |
| howShown | 33697 | 1 | — | 0490-tools-2.js |
| howGo | 33698 | 1 | — | 0490-tools-2.js |
| howRow | 33699 | 9 | — | 0490-tools-2.js |
| cardForLine | 33709 | 24 | — | 0490-tools-2.js |
| cardKeys | 33734 | 1 | — | 0490-tools-2.js |
| cardHow | 33739 | 7 | — | 0490-tools-2.js |
| lsE | 33747 | 1 | — | 0490-tools-2.js |
| lsS | 33748 | 1 | — | 0490-tools-2.js |
| ownText | 33750 | 1 | — | 0490-tools-2.js |
| lessonFill | 33761 | 10 | — | 0490-tools-2.js |
| prHow | 33773 | 1 | — | 0490-tools-2.js |
| unitSheet | 33776 | 10 | — | 0490-tools-2.js |
| newestLine | 33789 | 1 | — | 0490-tools-2.js |
| openToolId | 33790 | 1 | — | 0490-tools-2.js |
| open3dTry | 33791 | 7 | — | 0490-tools-2.js |
| needLine | 33798 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33799 | 36 | — | 0490-tools-2.js |
| openAppCard | 33835 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33854 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33859 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33867 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33879 | 8 | — | 0500-lists.js |
| openLists | 33887 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33897 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33964 | 2 | — | 0510-result-actions.js |
| copyActs | 33966 | 1 | — | 0510-result-actions.js |
| valueSheet | 33967 | 6 | — | 0510-result-actions.js |
| resultSheet | 33981 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33994 | 7 | — | 0510-result-actions.js |
| keepResult | 34008 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34181 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34386 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34423 | 11 | — | 0520-settings.js |
| fitBar | 34440 | 8 | — | 0520-settings.js |
| fitEntry | 34458 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34474 | 10 | — | 0520-settings.js |
| precisionSheet | 34485 | 14 | — | 0520-settings.js |
| cycle | 34499 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34525 | 5 | — | 0530-about.js |
| shareApp | 34531 | 6 | — | 0530-about.js |
| sendFeedback | 34539 | 9 | — | 0530-about.js |
| openAbout | 34548 | 51 | — | 0530-about.js |
| loadLicenses | 34600 | 10 | — | 0530-about.js |
| openLicenses | 34610 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34640 | 1 | — | 0540-pro.js |
| proPrompt | 34646 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34683 | 5 | — | 0540-pro.js |
| openTerms | 34691 | 1 | — | 0540-pro.js |
| cautionLine | 34697 | 4 | — | 0540-pro.js |
| joinSentences | 34702 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34707 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34719 | 1 | — | 0540-pro.js |
| PRO_LINE | 34721 | 24 | — | 0540-pro.js |
| PRO_INFO | 34746 | 32 | — | 0540-pro.js |
| proFeatures | 34782 | 7 | — | 0540-pro.js |
| proIco | 34812 | 6 | — | 0540-pro.js |
| freeFeatures | 34819 | 6 | — | 0540-pro.js |
| openPro | 34825 | 7 | — | 0540-pro.js |
| proStrip | 34836 | 18 | — | 0540-pro.js |
| fillPro | 34854 | 78 | — | 0540-pro.js |
| buyPro | 34932 | 4 | — | 0540-pro.js |
| restorePro | 34936 | 5 | — | 0540-pro.js |
| proChanged | 34942 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34958 | 30 | — | 0550-export.js |
| plainNumber | 34993 | 4 | — | 0550-export.js |
| clearHistImport | 35005 | 4 | histImport | 0550-export.js |
| importHistory | 35009 | 6 | histImport | 0550-export.js |
| csvContext | 35030 | 6 | — | 0550-export.js |
| readContext | 35036 | 13 | — | 0550-export.js |
| mapSnapshot | 35049 | 1 | — | 0550-export.js |
| fitFormOk | 35054 | 1 | — | 0550-export.js |
| histArith | 35055 | 1 | — | 0550-export.js |
| histValueOk | 35056 | 1 | — | 0550-export.js |
| saysExact | 35059 | 1 | — | 0550-export.js |
| keptValueOk | 35060 | 1 | — | 0550-export.js |
| histDec | 35068 | 1 | — | 0550-export.js |
| histKindCell | 35076 | 1 | — | 0550-export.js |
| histValueCell | 35083 | 1 | — | 0550-export.js |
| histSolFits | 35086 | 9 | — | 0550-export.js |
| histValueFits | 35098 | 21 | — | 0550-export.js |
| histToolFromFile | 35123 | 15 | — | 0550-export.js |
| withZeros | 35140 | 1 | — | 0550-export.js |
| histKeyExpr | 35141 | 1 | — | 0550-export.js |
| histFromComma | 35143 | 7 | — | 0550-export.js |
| histFromFile | 35154 | 6 | — | 0550-export.js |
| histExprFromFile | 35163 | 4 | — | 0550-export.js |
| histMinute | 35169 | 1 | — | 0550-export.js |
| histFileSame | 35182 | 23 | — | 0550-export.js |
| histAnswerKey | 35208 | 6 | — | 0550-export.js |
| histSameLine | 35217 | 2 | — | 0550-export.js |
| renumberRead | 35223 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35238 | 6 | — | 0550-export.js |
| parseHistoryFile | 35245 | 91 | — | 0550-export.js |
| histCsvKey | 35361 | 1 | — | 0550-export.js |
| readHistoryFile | 35370 | 85 | histPinned | 0550-export.js |
| historyFileText | 35459 | 1 | — | 0550-export.js |
| exportHistory | 35462 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35493 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35498 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35506 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35522 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35531 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35549 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35579 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35602 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35609 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35644 | 7 | — | 0570-back-pause.js |
| resetKeys | 35655 | 5 | — | 0570-back-pause.js |
| resetSheet | 35660 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35685 | 12 | — | 0570-back-pause.js |
| undoReady | 35699 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35703 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35705 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35708 | 7 | — | 0570-back-pause.js |
| resetAll | 35715 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35745 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35754 | 23 | — | 0570-back-pause.js |
| defsOf | 35777 | 1 | — | 0570-back-pause.js |
| namesGone | 35779 | 10 | — | 0570-back-pause.js |
| putBackLater | 35792 | 7 | — | 0570-back-pause.js |
| lostSheet | 35801 | 10 | — | 0570-back-pause.js |
| resetUndo | 35811 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35872 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35881 | 4 | — | 0570-back-pause.js |
| plainObj | 35885 | 1 | — | 0570-back-pause.js |
| keptInner | 35887 | 1 | — | 0570-back-pause.js |
| nameOk | 35889 | 1 | — | 0570-back-pause.js |
| textOk | 35890 | 1 | — | 0570-back-pause.js |
| defVarOk | 35891 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35892 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35895 | 2 | — | 0570-back-pause.js |
| backupValue | 35898 | 57 | — | 0570-back-pause.js |
| backupCheck | 35958 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36007 | 4 | — | 0570-back-pause.js |
| utf8Size | 36032 | 10 | — | 0570-back-pause.js |
| megabytes | 36042 | 1 | — | 0570-back-pause.js |
| groupedInt | 36043 | 1 | — | 0570-back-pause.js |
| backupOver | 36045 | 35 | — | 0570-back-pause.js |
| backupData | 36081 | 24 | — | 0570-back-pause.js |
| backupExport | 36105 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36142 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36156 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36174 | 13 | — | 0570-back-pause.js |
| backupArrived | 36188 | 7 | — | 0570-back-pause.js |
| backupSheet | 36196 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36226 | 1 | — | 0570-back-pause.js |
| defineEach | 36228 | 13 | — | 0570-back-pause.js |
| backupApply | 36241 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36292 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36293 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36326 | 3 | — | 0580-boot.js |
| activeSkin | 36329 | 1 | — | 0580-boot.js |
| skinFace | 36331 | 6 | — | 0580-boot.js |
| openSettingAt | 36338 | 8 | — | 0580-boot.js |
| openThemes | 36347 | 5 | — | 0580-boot.js |
| closeSkinTip | 36357 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36358 | 21 | skinTip | 0580-boot.js |
| tellBars | 36382 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36392 | 7 | — | 0580-boot.js |
| addKeyHint | 36400 | 4 | — | 0580-boot.js |
| syncKeyHints | 36404 | 6 | — | 0580-boot.js |
| fitKeyHints | 36412 | 13 | — | 0580-boot.js |
| applyTheme | 36426 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36457 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36481 | 20 | — | 0580-boot.js |
| chooseLanguage | 36504 | 5 | — | 0580-boot.js |
| langAutoLabel | 36510 | 5 | — | 0580-boot.js |
| langAutoNote | 36515 | 1 | — | 0580-boot.js |
| setLanguage | 36516 | 25 | — | 0580-boot.js |
| boot | 36565 | 28 | — | 0580-boot.js |
| startupMark | 36598 | 8 | — | 0580-boot.js |
| startEngine | 36606 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
