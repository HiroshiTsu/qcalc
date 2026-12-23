# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,655、ページの関数の一番上の関数 1,619、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22773 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30657 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29688 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24160 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5057 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22517 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25596 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27555 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13396 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34173 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16327 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24812 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21603 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32418 | 193 | tools | 0480-tools-1.js |
| openWhole | 8794 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18921 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31395 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20596 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19687 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16550 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21395 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29288 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11136 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32171 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17113 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25947 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16072 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4536 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15824 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14099 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11297 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1747 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2739 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27789 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1614 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10524 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1754 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2244 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2480 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26117 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7923 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2704 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26245 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29561 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1751 | 47 | 2 | keepLine, releaseKept |
| histSel | 1729 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1756 | 7 | 2 | liveCell, liveCellOff |
| page | 2038 | 7 | 2 | setPage, settingsChanged |
| sugData | 12217 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1731 | 5 | 2 | memAdd, memOp |
| backupTip | 36283 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1729 | 4 | 2 | closeNews, showNews |
| fromBand | 1757 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5026 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5026 | 3 | 2 | commit, commitWork |
| skinTip | 36348 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1729 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1756 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1827 | 2 | 2 | autoFold, foldKeys |
| refitT | 801 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 882 | 1 | 2 | openSettings, saveSettings |
| livePending | 1755 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5026 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11674 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12217 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34994 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26993 | 4 | 1 | digitsMark |
| histReveal | 1760 | 3 | 1 | revealHistLine |
| pinch | 1887 | 3 | 1 | bindPinch |
| engineName | 34507 | 3 | 1 | startEngine |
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
| lossFound | 7548 | 18 | — | 0120-giac-3.js |
| settleLoss | 7568 | 34 | — | 0120-giac-3.js |
| lossPreview | 7604 | 6 | — | 0120-giac-3.js |
| decParts | 7612 | 1 | — | 0120-giac-3.js |
| sigDigits | 7614 | 1 | — | 0120-giac-3.js |
| roundSig | 7616 | 1 | — | 0120-giac-3.js |
| decAgree | 7618 | 1 | — | 0120-giac-3.js |
| curPrecision | 7620 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7624 | 1 | — | 0120-giac-3.js |
| ansBack | 7640 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7658 | 1 | — | 0120-giac-3.js |
| bigGet | 7664 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7667 | 1 | — | 0120-giac-3.js |
| bigTried | 7668 | 1 | — | 0120-giac-3.js |
| hpGet | 7669 | 1 | — | 0120-giac-3.js |
| selUnc | 7673 | 5 | — | 0120-giac-3.js |
| lineUsable | 7679 | 1 | — | 0120-giac-3.js |
| refApprox | 7681 | 6 | — | 0120-giac-3.js |
| refineRefs | 7691 | 36 | — | 0120-giac-3.js |
| askExact | 7733 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7741 | 10 | — | 0120-giac-3.js |
| knowSure | 7753 | 26 | — | 0120-giac-3.js |
| sureRefs | 7780 | 1 | — | 0120-giac-3.js |
| lineAgain | 7786 | 1 | — | 0120-giac-3.js |
| ungrouped | 7787 | 1 | — | 0120-giac-3.js |
| bigExact | 7788 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7829 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7841 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7847 | 4 | — | 0120-giac-3.js |
| insertResult | 7852 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7890 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7899 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7901 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7907 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7908 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7916 | 1 | — | 0120-giac-3.js |
| renderHistory | 7924 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7963 | 4 | — | 0120-giac-3.js |
| drawOlder | 7967 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7982 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7986 | 12 | — | 0120-giac-3.js |
| historyItem | 7999 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8062 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8088 | 16 | — | 0120-giac-3.js |
| oneItems | 8110 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8111 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8112 | 11 | — | 0120-giac-3.js |
| oneLines | 8123 | 14 | — | 0120-giac-3.js |
| edgeFade | 8139 | 6 | — | 0120-giac-3.js |
| fadeSel | 8149 | 1 | — | 0120-giac-3.js |
| fadesIn | 8150 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8163 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8172 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8198 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8249 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8250 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8258 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8292 | 93 | — | 0120-giac-3.js |
| functionOfX | 8388 | 8 | — | 0120-giac-3.js |
| outerParens | 8397 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8416 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8475 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8485 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8495 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8508 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8512 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8524 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8526 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8539 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8542 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8568 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8569 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8576 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8606 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8607 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8611 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8629 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8747 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8794 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8980 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9042 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9074 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9095 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10209 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10223 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10226 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10233 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10250 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10254 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10255 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10267 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10277 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10339 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10379 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10508 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10550 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10557 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10558 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10570 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10571 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10572 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10573 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10579 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10605 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10613 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10679 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10721 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10730 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10739 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10748 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10758 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10772 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10788 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10793 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10805 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10806 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10808 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10811 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10817 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10830 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10831 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10833 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10840 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10858 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10869 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10874 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10888 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10903 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10917 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10918 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10967 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10969 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11012 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11030 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11038 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11059 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11060 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11072 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11088 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11122 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11136 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11289 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11298 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11316 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11325 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11346 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11352 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11373 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11379 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11389 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11404 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11436 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11441 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11480 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11509 | 17 | — | 0150-a-line-of-the.js |
| panel | 11528 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11573 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11646 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11654 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11675 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11680 | 14 | — | 0160-examples.js |
| runStarter | 11694 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11704 | 1 | — | 0160-examples.js |
| useExample | 11846 | 5 | — | 0160-examples.js |
| openExamples | 11851 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11885 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11920 | 7 | — | 0170-catalogs.js |
| catName | 11964 | 1 | — | 0170-catalogs.js |
| openCatalog | 12083 | 73 | — | 0170-catalogs.js |
| catalogRow | 12156 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12190 | 11 | — | 0170-catalogs.js |
| useItem | 12201 | 5 | — | 0170-catalogs.js |
| unitText | 12243 | 5 | — | 0170-catalogs.js |
| loadSugData | 12248 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12255 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12283 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12299 | 15 | — | 0170-catalogs.js |
| unitsIn | 12316 | 14 | — | 0170-catalogs.js |
| unitNote | 12330 | 1 | — | 0170-catalogs.js |
| conversionChips | 12365 | 13 | — | 0170-catalogs.js |
| nameChips | 12380 | 40 | — | 0170-catalogs.js |
| unitCategory | 12421 | 4 | — | 0170-catalogs.js |
| showSuggest | 12425 | 11 | — | 0170-catalogs.js |
| applySuggest | 12437 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12458 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12500 | 62 | — | 0170-catalogs.js |
| argContext | 12567 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12585 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12621 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12649 | 1 | — | 0180-plot.js |
| topParts | 12651 | 12 | — | 0180-plot.js |
| topEquals | 12664 | 9 | — | 0180-plot.js |
| polarText | 12674 | 1 | — | 0180-plot.js |
| lineItems | 12676 | 28 | — | 0180-plot.js |
| equal2dKey | 12708 | 1 | — | 0180-plot.js |
| equal2dFor | 12709 | 9 | — | 0180-plot.js |
| plotItems | 12718 | 7 | — | 0180-plot.js |
| itemDefines | 12728 | 1 | — | 0180-plot.js |
| boxKind | 12743 | 1 | — | 0180-plot.js |
| tRange | 12745 | 1 | — | 0180-plot.js |
| sampleCurve | 12747 | 27 | — | 0180-plot.js |
| marchCells | 12776 | 48 | — | 0180-plot.js |
| gridAxis | 12824 | 1 | — | 0180-plot.js |
| computeImplicit | 12826 | 50 | — | 0180-plot.js |
| implicitWindow | 12877 | 8 | — | 0180-plot.js |
| shownExpr | 12888 | 1 | — | 0180-plot.js |
| setItems | 12889 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12929 | 1 | — | 0190-sliders.js |
| sliderLetters | 12931 | 10 | — | 0190-sliders.js |
| withSliders | 12942 | 8 | — | 0190-sliders.js |
| sliderOf | 12953 | 9 | — | 0190-sliders.js |
| sliderSet | 12962 | 5 | — | 0190-sliders.js |
| sliderValues | 12967 | 5 | — | 0190-sliders.js |
| sliderShown | 12972 | 1 | — | 0190-sliders.js |
| sliderBox | 12975 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13103 | 22 | — | 0190-sliders.js |
| sliderGif | 13127 | 39 | — | 0190-sliders.js |
| frameWithBand | 13167 | 12 | — | 0190-sliders.js |
| closedCurve | 13181 | 6 | — | 0190-sliders.js |
| selfCrossings | 13193 | 35 | — | 0190-sliders.js |
| crossesItself | 13228 | 38 | — | 0190-sliders.js |
| overlapShare | 13269 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13305 | 1 | — | 0190-sliders.js |
| curveValue | 13306 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13322 | 23 | — | 0190-sliders.js |
| computeCurves | 13345 | 12 | — | 0190-sliders.js |
| curvesBox | 13358 | 8 | — | 0190-sliders.js |
| drawCurves | 13366 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13386 | 10 | — | 0190-sliders.js |
| openPlot | 13396 | 207 | — | 0190-sliders.js |
| openPlotWith | 13611 | 30 | — | 0190-sliders.js |
| askEngine | 13646 | 4 | — | 0190-sliders.js |
| askNumber | 13655 | 4 | — | 0190-sliders.js |
| askText | 13661 | 1 | — | 0190-sliders.js |
| withoutC | 13665 | 8 | — | 0190-sliders.js |
| applyPending | 13674 | 45 | — | 0190-sliders.js |
| compute | 13719 | 98 | — | 0190-sliders.js |
| autoView | 13817 | 50 | — | 0190-sliders.js |
| ctlRoom | 13868 | 4 | — | 0190-sliders.js |
| withoutRoom | 13873 | 5 | — | 0190-sliders.js |
| gifRoom | 13879 | 5 | — | 0190-sliders.js |
| niceStep | 13884 | 6 | — | 0190-sliders.js |
| engineNum | 13892 | 3 | — | 0190-sliders.js |
| fmt | 13896 | 7 | — | 0190-sliders.js |
| gridValues | 13905 | 8 | — | 0190-sliders.js |
| viewOk | 13914 | 4 | — | 0190-sliders.js |
| draw | 13918 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14029 | 27 | — | 0190-sliders.js |
| shortValue | 14058 | 10 | — | 0190-sliders.js |
| zoom | 14068 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14099 | 134 | — | 0190-sliders.js |
| showPoint | 14233 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14259 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14307 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14308 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14313 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14329 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14333 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14334 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14349 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14378 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14388 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14409 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14472 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14483 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14494 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14504 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14530 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14546 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14567 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14581 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14600 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14618 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14620 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14633 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14660 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14662 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14667 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14688 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14690 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14710 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14733 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14739 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14746 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14765 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14796 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14808 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14821 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14823 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14828 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14834 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14835 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14837 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14838 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14845 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14856 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14884 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14952 | 62 | — | 0230-area.js |
| syncAreaBox | 15015 | 8 | — | 0230-area.js |
| setAreaOpen | 15025 | 11 | — | 0230-area.js |
| revToggled | 15038 | 11 | — | 0230-area.js |
| revFailed | 15057 | 6 | — | 0230-area.js |
| revLit | 15063 | 1 | — | 0230-area.js |
| revTo3d | 15064 | 25 | — | 0230-area.js |
| revHint | 15091 | 13 | — | 0230-area.js |
| revReady | 15106 | 7 | — | 0230-area.js |
| buildShapes | 15117 | 27 | — | 0230-area.js |
| buildShapes2d | 15144 | 1 | — | 0230-area.js |
| drawShape2d | 15147 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15159 | 23 | — | 0230-area.js |
| areaG | 15182 | 1 | — | 0230-area.js |
| areaTyped | 15186 | 1 | — | 0230-area.js |
| areaPairChanged | 15187 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15259 | 16 | — | 0230-area.js |
| findCrossings | 15279 | 35 | — | 0230-area.js |
| crossingsOver | 15317 | 12 | — | 0230-area.js |
| niceNumber | 15331 | 14 | — | 0230-area.js |
| short | 15345 | 1 | — | 0230-area.js |
| numberPart | 15347 | 4 | — | 0230-area.js |
| splitRoots | 15352 | 8 | — | 0230-area.js |
| computeArea | 15363 | 11 | — | 0230-area.js |
| areaNotDrawn | 15375 | 10 | — | 0230-area.js |
| areaKey | 15386 | 4 | — | 0230-area.js |
| showAreaMode | 15390 | 7 | — | 0230-area.js |
| setAreaMode | 15397 | 11 | — | 0230-area.js |
| revealArea | 15409 | 9 | — | 0230-area.js |
| computeAreaOnly | 15419 | 75 | — | 0230-area.js |
| seriesY | 15496 | 11 | — | 0230-area.js |
| drawArea | 15507 | 88 | — | 0230-area.js |
| fmtK | 15596 | 5 | — | 0230-area.js |
| revState | 15602 | 4 | — | 0230-area.js |
| revUndoable | 15606 | 12 | — | 0230-area.js |
| revRestore | 15618 | 7 | — | 0230-area.js |
| revOpen | 15626 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15648 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15653 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15665 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15668 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15683 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15717 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15724 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15732 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15753 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15763 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15767 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15822 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15824 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15962 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15989 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16072 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16216 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16248 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16261 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16277 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16278 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16280 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16292 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16305 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16312 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16316 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16327 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16533 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16550 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16715 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16733 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16736 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16760 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16780 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16787 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16812 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16825 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16891 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17004 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17039 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17052 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17082 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17104 | 1 | — | 0260-volume.js |
| shapeTo3d | 17106 | 7 | — | 0260-volume.js |
| buildVolume3d | 17113 | 143 | — | 0260-volume.js |
| volumeAuto | 17258 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17270 | 6 | — | 0260-volume.js |
| drawSphere | 17278 | 26 | — | 0260-volume.js |
| clearVolume | 17305 | 8 | — | 0260-volume.js |
| setVolumeShade | 17315 | 15 | — | 0260-volume.js |
| solidNow | 17338 | 7 | — | 0260-volume.js |
| showSolidValues | 17345 | 17 | — | 0260-volume.js |
| solidRefresh | 17363 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17368 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17375 | 30 | — | 0260-volume.js |
| volumeSetup | 17406 | 10 | — | 0260-volume.js |
| realRegion | 17426 | 10 | — | 0260-volume.js |
| findRealRegion | 17436 | 58 | — | 0260-volume.js |
| signChanges | 17495 | 9 | — | 0260-volume.js |
| polar | 17504 | 1 | — | 0260-volume.js |
| regionExpr | 17507 | 6 | — | 0260-volume.js |
| regionNumeric | 17515 | 10 | — | 0260-volume.js |
| regionDigits | 17526 | 1 | — | 0260-volume.js |
| regionExact | 17532 | 1 | — | 0260-volume.js |
| regionIntegral | 17535 | 9 | — | 0260-volume.js |
| aboutValue | 17545 | 1 | — | 0260-volume.js |
| computeVolume | 17548 | 32 | — | 0260-volume.js |
| encOffer | 17583 | 9 | — | 0260-volume.js |
| computeSurface | 17594 | 64 | — | 0260-volume.js |
| encD | 17681 | 1 | — | 0260-volume.js |
| encGrid | 17683 | 5 | — | 0260-volume.js |
| encParts | 17689 | 22 | — | 0260-volume.js |
| encEdge | 17713 | 14 | — | 0260-volume.js |
| nearSimples | 17728 | 12 | — | 0260-volume.js |
| nearSimple | 17740 | 1 | — | 0260-volume.js |
| shiftSq | 17742 | 1 | — | 0260-volume.js |
| encValues | 17744 | 1 | — | 0260-volume.js |
| encRound | 17746 | 39 | — | 0260-volume.js |
| encRect | 17787 | 33 | — | 0260-volume.js |
| encSum | 17822 | 28 | — | 0260-volume.js |
| encNumeric | 17852 | 6 | — | 0260-volume.js |
| encText | 17859 | 12 | — | 0260-volume.js |
| encExpr | 17873 | 13 | — | 0260-volume.js |
| encIntegral | 17888 | 20 | — | 0260-volume.js |
| encRegion | 17911 | 34 | — | 0260-volume.js |
| computeEnclosed | 17946 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18036 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18037 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18050 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18062 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18083 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18085 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18185 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18258 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18275 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18275 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18277 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18284 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18299 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18307 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18313 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18347 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18357 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18369 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18453 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18459 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18468 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18540 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18542 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18551 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18576 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18607 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18673 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18693 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18706 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18717 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18718 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18724 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18774 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18775 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18781 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18805 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18814 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18845 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18852 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18855 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18862 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18880 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18884 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18908 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18915 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18920 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18921 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19105 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19118 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19168 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19176 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19192 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19226 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19244 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19245 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19252 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19258 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19270 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19275 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19290 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19309 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19330 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19380 | 10 | — | 0290-3d-plot-1.js |
| labText | 19391 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19394 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19395 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19406 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19421 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19426 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19445 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19460 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19489 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19491 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19493 | 1 | — | 0290-3d-plot-1.js |
| digits | 19495 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19505 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19509 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19516 | 29 | — | 0290-3d-plot-1.js |
| digText | 19546 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19555 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19557 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19559 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19563 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19575 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19655 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19664 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19680 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19687 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19860 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19887 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19916 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19937 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19949 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19962 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19975 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20033 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20036 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20065 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20143 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20174 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20215 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20260 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20267 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20273 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20282 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20287 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20293 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20294 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20295 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20299 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20300 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20301 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20309 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20361 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20385 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20442 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20472 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20503 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20527 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20534 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20589 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20596 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20807 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20826 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20869 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20872 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20873 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20875 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20879 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20885 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21000 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21049 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21069 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21204 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21217 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21274 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21395 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21560 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21603 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21803 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21824 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21826 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21837 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21856 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21887 | 1 | — | 0310-3d-plot-3.js |
| pp | 21889 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21892 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21899 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21909 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21916 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21954 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21994 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22002 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22009 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22039 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22041 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22048 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22065 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22079 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22154 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22269 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22339 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22368 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22421 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22446 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22505 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22517 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22769 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22773 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23556 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23569 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23590 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23621 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23841 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23842 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23844 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23860 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23866 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23877 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23878 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23891 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23924 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23938 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23958 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23981 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24005 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24026 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24041 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24061 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24087 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24097 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24121 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24134 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24160 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24697 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24703 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24705 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24724 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24782 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24786 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24792 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24800 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24812 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25016 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25019 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25023 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25024 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25050 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25057 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25069 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25078 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25098 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25121 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25127 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25131 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25150 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25188 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25232 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25266 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25268 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25269 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25275 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25277 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25289 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25302 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25314 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25325 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25344 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25357 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25379 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25386 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25398 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25403 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25448 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25476 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25491 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25528 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25596 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25816 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25841 | 14 | — | 0380-user-definitions.js |
| noteNames | 25856 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25875 | 8 | — | 0380-user-definitions.js |
| defineAgain | 25883 | 27 | — | 0380-user-definitions.js |
| renameDef | 25914 | 9 | — | 0380-user-definitions.js |
| defsNow | 25924 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25930 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25946 | 1 | — | 0380-user-definitions.js |
| openDefs | 25947 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26091 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26099 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26118 | 9 | — | 0390-exchange-rates.js |
| openRates | 26127 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26161 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26171 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26172 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26181 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26192 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26202 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26246 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26267 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26279 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26292 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26305 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26306 | 28 | — | 0400-history-search-selection.js |
| selKey | 26339 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26340 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26364 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26389 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26397 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26426 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26434 | 12 | — | 0400-history-search-selection.js |
| selMore | 26446 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26519 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26524 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26536 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26537 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26553 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26562 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26587 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26612 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26626 | 7 | — | 0410-memory-keys.js |
| showMemory | 26633 | 9 | — | 0410-memory-keys.js |
| memOp | 26648 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26665 | 3 | — | 0410-memory-keys.js |
| memAdd | 26668 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26727 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26765 | 5 | — | 0420-what-is-new.js |
| closeNews | 26772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26773 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26824 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26848 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26851 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26862 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26864 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26893 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26903 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26908 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26917 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26967 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26969 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26985 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26994 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27003 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27021 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27043 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27061 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27070 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27090 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27105 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27126 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27150 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27171 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27172 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27186 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27198 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27213 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27317 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27324 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27352 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27358 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27367 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27374 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27381 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27383 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27389 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27394 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27399 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27400 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27401 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27410 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27415 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27426 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27433 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27457 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27460 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27477 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27508 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27515 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27518 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27521 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27525 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27536 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27555 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27774 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27792 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27794 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27802 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27805 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27814 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27821 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27828 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27856 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27857 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27861 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27873 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27887 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27949 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27982 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28070 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28083 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28116 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28180 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28182 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28220 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28251 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28273 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28332 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28342 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28352 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28450 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28524 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28573 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28647 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28687 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28693 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28751 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28760 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28788 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28834 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28849 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28853 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28859 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28865 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28911 | 1 | — | 0450-conversion.js |
| fuelFrom | 28912 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28915 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28934 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28936 | 5 | — | 0460-statistics-1.js |
| statNum | 28942 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28957 | 5 | — | 0460-statistics-1.js |
| statVal | 28966 | 4 | — | 0460-statistics-1.js |
| statPlain | 28978 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28989 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29001 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29013 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29026 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29033 | 4 | — | 0460-statistics-1.js |
| statMedian | 29043 | 1 | — | 0460-statistics-1.js |
| statSum | 29047 | 5 | — | 0460-statistics-1.js |
| statOne | 29053 | 17 | — | 0460-statistics-1.js |
| allSame | 29073 | 1 | — | 0460-statistics-1.js |
| statLine | 29076 | 17 | — | 0460-statistics-1.js |
| statR2 | 29095 | 10 | — | 0460-statistics-1.js |
| statModels | 29106 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29225 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29238 | 20 | — | 0460-statistics-1.js |
| slipKey | 29286 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29288 | 155 | — | 0460-statistics-1.js |
| importDecode | 29458 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29475 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29496 | 7 | — | 0460-statistics-1.js |
| importParse | 29504 | 33 | — | 0460-statistics-1.js |
| importFailText | 29537 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29548 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29563 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29638 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29662 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29668 | 2 | — | 0460-statistics-1.js |
| noteWord | 29672 | 1 | — | 0460-statistics-1.js |
| noteUses | 29674 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29688 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30362 | 9 | — | 0460-statistics-1.js |
| DISTS | 30372 | 7 | — | 0460-statistics-1.js |
| distCheck | 30381 | 7 | — | 0460-statistics-1.js |
| distPdf | 30389 | 14 | — | 0460-statistics-1.js |
| distMoments | 30424 | 7 | — | 0470-statistics-2.js |
| distRange | 30431 | 8 | — | 0470-statistics-2.js |
| distExpr | 30445 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30462 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30505 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30533 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30549 | 8 | — | 0470-statistics-2.js |
| tickNum | 30557 | 1 | — | 0470-statistics-2.js |
| binStep | 30561 | 10 | — | 0470-statistics-2.js |
| statPoly | 30572 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30593 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30595 | 1 | — | 0470-statistics-2.js |
| statsNow | 30601 | 1 | — | 0470-statistics-2.js |
| statsWith | 30608 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30620 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30643 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30657 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31395 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31782 | 1 | — | 0480-tools-1.js |
| toolMatches | 31783 | 6 | — | 0480-tools-1.js |
| toolTexts | 31794 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31807 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31816 | 4 | — | 0480-tools-1.js |
| toolMoment | 31825 | 1 | — | 0480-tools-1.js |
| toolCopy | 31826 | 1 | — | 0480-tools-1.js |
| toolKeep | 31827 | 1 | — | 0480-tools-1.js |
| toolMemo | 31829 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31830 | 1 | — | 0480-tools-1.js |
| itApi | 31831 | 8 | — | 0480-tools-1.js |
| loadCAD | 31840 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31846 | 4 | — | 0480-tools-1.js |
| cadApi | 31850 | 12 | — | 0480-tools-1.js |
| openCAD | 31862 | 4 | — | 0480-tools-1.js |
| pickCad | 31868 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31893 | 8 | — | 0480-tools-1.js |
| cadArrived | 31901 | 26 | — | 0480-tools-1.js |
| loadAR | 31928 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31931 | 4 | — | 0480-tools-1.js |
| arApi | 31937 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31944 | 3 | — | 0480-tools-1.js |
| loadTech | 31950 | 4 | — | 0480-tools-1.js |
| jsonOf | 31954 | 1 | — | 0480-tools-1.js |
| techApi | 31955 | 23 | — | 0480-tools-1.js |
| openTech | 31978 | 3 | — | 0480-tools-1.js |
| addToolLine | 31983 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31997 | 1 | — | 0480-tools-1.js |
| itKindOf | 32002 | 15 | — | 0480-tools-1.js |
| itWork | 32017 | 4 | — | 0480-tools-1.js |
| itPreview | 32022 | 8 | — | 0480-tools-1.js |
| itCommit | 32031 | 8 | — | 0480-tools-1.js |
| updateItBand | 32042 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32058 | 3 | — | 0480-tools-1.js |
| useTool | 32061 | 11 | — | 0480-tools-1.js |
| toolRow | 32072 | 5 | — | 0480-tools-1.js |
| openTools | 32077 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32143 | 2 | — | 0480-tools-1.js |
| PV | 32146 | 23 | — | 0480-tools-1.js |
| PHYS | 32171 | 144 | — | 0480-tools-1.js |
| sigDigits | 32316 | 8 | — | 0480-tools-1.js |
| sigRound | 32326 | 13 | — | 0480-tools-1.js |
| unitShow | 32340 | 1 | — | 0480-tools-1.js |
| supNum | 32341 | 1 | — | 0480-tools-1.js |
| unitDim | 32344 | 8 | — | 0480-tools-1.js |
| physValue | 32354 | 15 | — | 0480-tools-1.js |
| physParse | 32370 | 6 | — | 0480-tools-1.js |
| physSolve | 32377 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32418 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32619 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32620 | 1 | — | 0480-tools-1.js |
| prRng | 32623 | 5 | — | 0480-tools-1.js |
| prGcd | 32628 | 1 | — | 0480-tools-1.js |
| prQ | 32629 | 1 | — | 0480-tools-1.js |
| prQtext | 32630 | 1 | — | 0480-tools-1.js |
| prPoly | 32633 | 9 | — | 0480-tools-1.js |
| prMake | 32643 | 75 | — | 0480-tools-1.js |
| prSteps | 32719 | 1 | — | 0480-tools-1.js |
| prAsk | 32720 | 6 | — | 0480-tools-1.js |
| prAnswer | 32727 | 8 | — | 0480-tools-1.js |
| prParts | 32736 | 7 | — | 0480-tools-1.js |
| prJudge | 32744 | 23 | — | 0480-tools-1.js |
| prHint | 32768 | 11 | — | 0480-tools-1.js |
| prRedo | 32779 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32780 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32781 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32785 | 2 | — | 0480-tools-1.js |
| prIsIT | 32787 | 1 | — | 0480-tools-1.js |
| prSub | 32788 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32789 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32790 | 76 | — | 0480-tools-1.js |
| prAskIT | 32866 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32892 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32904 | 18 | — | 0480-tools-1.js |
| prHintIT | 32923 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32951 | 32 | — | 0480-tools-1.js |
| itGoName | 33099 | 6 | — | 0490-tools-2.js |
| itGo | 33105 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33110 | 23 | — | 0490-tools-2.js |
| openITIndex | 33133 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33147 | 13 | — | 0490-tools-2.js |
| prPrint | 33160 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33170 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33280 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33364 | 1 | — | 0490-tools-2.js |
| cardOf | 33373 | 1 | — | 0490-tools-2.js |
| levelName | 33374 | 1 | — | 0490-tools-2.js |
| openLearn | 33375 | 30 | — | 0490-tools-2.js |
| cardGraph | 33406 | 34 | — | 0490-tools-2.js |
| cardExample | 33444 | 18 | — | 0490-tools-2.js |
| cardSection | 33462 | 1 | — | 0490-tools-2.js |
| symLearned | 33479 | 1 | — | 0490-tools-2.js |
| symDictInto | 33480 | 26 | — | 0490-tools-2.js |
| symExample | 33510 | 7 | — | 0490-tools-2.js |
| symSlider | 33518 | 25 | — | 0490-tools-2.js |
| openSymCard | 33544 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33571 | 33 | — | 0490-tools-2.js |
| openCard | 33605 | 34 | — | 0490-tools-2.js |
| autoArgs | 33640 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33650 | 27 | — | 0490-tools-2.js |
| keyWhere | 33681 | 8 | — | 0490-tools-2.js |
| howShown | 33689 | 1 | — | 0490-tools-2.js |
| howGo | 33690 | 1 | — | 0490-tools-2.js |
| howRow | 33691 | 9 | — | 0490-tools-2.js |
| cardForLine | 33701 | 24 | — | 0490-tools-2.js |
| cardKeys | 33726 | 1 | — | 0490-tools-2.js |
| cardHow | 33731 | 7 | — | 0490-tools-2.js |
| lsE | 33739 | 1 | — | 0490-tools-2.js |
| lsS | 33740 | 1 | — | 0490-tools-2.js |
| ownText | 33742 | 1 | — | 0490-tools-2.js |
| lessonFill | 33753 | 10 | — | 0490-tools-2.js |
| prHow | 33765 | 1 | — | 0490-tools-2.js |
| unitSheet | 33768 | 10 | — | 0490-tools-2.js |
| newestLine | 33781 | 1 | — | 0490-tools-2.js |
| openToolId | 33782 | 1 | — | 0490-tools-2.js |
| open3dTry | 33783 | 7 | — | 0490-tools-2.js |
| needLine | 33790 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33791 | 36 | — | 0490-tools-2.js |
| openAppCard | 33827 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33846 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33851 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33859 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33871 | 8 | — | 0500-lists.js |
| openLists | 33879 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33889 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33956 | 2 | — | 0510-result-actions.js |
| copyActs | 33958 | 1 | — | 0510-result-actions.js |
| valueSheet | 33959 | 6 | — | 0510-result-actions.js |
| resultSheet | 33973 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33986 | 7 | — | 0510-result-actions.js |
| keepResult | 34000 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34173 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34378 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34415 | 11 | — | 0520-settings.js |
| fitBar | 34432 | 8 | — | 0520-settings.js |
| fitEntry | 34450 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34466 | 10 | — | 0520-settings.js |
| precisionSheet | 34477 | 14 | — | 0520-settings.js |
| cycle | 34491 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34517 | 5 | — | 0530-about.js |
| shareApp | 34523 | 6 | — | 0530-about.js |
| sendFeedback | 34531 | 9 | — | 0530-about.js |
| openAbout | 34540 | 51 | — | 0530-about.js |
| loadLicenses | 34592 | 10 | — | 0530-about.js |
| openLicenses | 34602 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34632 | 1 | — | 0540-pro.js |
| proPrompt | 34638 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34675 | 5 | — | 0540-pro.js |
| openTerms | 34683 | 1 | — | 0540-pro.js |
| cautionLine | 34689 | 4 | — | 0540-pro.js |
| joinSentences | 34694 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34699 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34711 | 1 | — | 0540-pro.js |
| PRO_LINE | 34713 | 24 | — | 0540-pro.js |
| PRO_INFO | 34738 | 32 | — | 0540-pro.js |
| proFeatures | 34774 | 7 | — | 0540-pro.js |
| proIco | 34804 | 6 | — | 0540-pro.js |
| freeFeatures | 34811 | 6 | — | 0540-pro.js |
| openPro | 34817 | 7 | — | 0540-pro.js |
| proStrip | 34828 | 18 | — | 0540-pro.js |
| fillPro | 34846 | 78 | — | 0540-pro.js |
| buyPro | 34924 | 4 | — | 0540-pro.js |
| restorePro | 34928 | 5 | — | 0540-pro.js |
| proChanged | 34934 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34950 | 30 | — | 0550-export.js |
| plainNumber | 34985 | 4 | — | 0550-export.js |
| clearHistImport | 34997 | 4 | histImport | 0550-export.js |
| importHistory | 35001 | 6 | histImport | 0550-export.js |
| csvContext | 35022 | 6 | — | 0550-export.js |
| readContext | 35028 | 13 | — | 0550-export.js |
| mapSnapshot | 35041 | 1 | — | 0550-export.js |
| fitFormOk | 35046 | 1 | — | 0550-export.js |
| histArith | 35047 | 1 | — | 0550-export.js |
| histValueOk | 35048 | 1 | — | 0550-export.js |
| saysExact | 35051 | 1 | — | 0550-export.js |
| keptValueOk | 35052 | 1 | — | 0550-export.js |
| histDec | 35060 | 1 | — | 0550-export.js |
| histKindCell | 35068 | 1 | — | 0550-export.js |
| histValueCell | 35075 | 1 | — | 0550-export.js |
| histSolFits | 35078 | 9 | — | 0550-export.js |
| histValueFits | 35090 | 21 | — | 0550-export.js |
| histToolFromFile | 35115 | 15 | — | 0550-export.js |
| withZeros | 35132 | 1 | — | 0550-export.js |
| histKeyExpr | 35133 | 1 | — | 0550-export.js |
| histFromComma | 35135 | 7 | — | 0550-export.js |
| histFromFile | 35146 | 6 | — | 0550-export.js |
| histExprFromFile | 35155 | 4 | — | 0550-export.js |
| histMinute | 35161 | 1 | — | 0550-export.js |
| histFileSame | 35174 | 23 | — | 0550-export.js |
| histAnswerKey | 35200 | 6 | — | 0550-export.js |
| histSameLine | 35209 | 2 | — | 0550-export.js |
| renumberRead | 35215 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35230 | 6 | — | 0550-export.js |
| parseHistoryFile | 35237 | 91 | — | 0550-export.js |
| histCsvKey | 35353 | 1 | — | 0550-export.js |
| readHistoryFile | 35362 | 85 | histPinned | 0550-export.js |
| historyFileText | 35451 | 1 | — | 0550-export.js |
| exportHistory | 35454 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35485 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35490 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35498 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35508 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35514 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35523 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35541 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35571 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35594 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35601 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35636 | 7 | — | 0570-back-pause.js |
| resetKeys | 35647 | 5 | — | 0570-back-pause.js |
| resetSheet | 35652 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35677 | 12 | — | 0570-back-pause.js |
| undoReady | 35691 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35695 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35697 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35700 | 7 | — | 0570-back-pause.js |
| resetAll | 35707 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35737 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35746 | 23 | — | 0570-back-pause.js |
| defsOf | 35769 | 1 | — | 0570-back-pause.js |
| namesGone | 35771 | 10 | — | 0570-back-pause.js |
| putBackLater | 35784 | 7 | — | 0570-back-pause.js |
| lostSheet | 35793 | 10 | — | 0570-back-pause.js |
| resetUndo | 35803 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35864 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35873 | 4 | — | 0570-back-pause.js |
| plainObj | 35877 | 1 | — | 0570-back-pause.js |
| keptInner | 35879 | 1 | — | 0570-back-pause.js |
| nameOk | 35881 | 1 | — | 0570-back-pause.js |
| textOk | 35882 | 1 | — | 0570-back-pause.js |
| defVarOk | 35883 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35884 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35887 | 2 | — | 0570-back-pause.js |
| backupValue | 35890 | 57 | — | 0570-back-pause.js |
| backupCheck | 35950 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35999 | 4 | — | 0570-back-pause.js |
| utf8Size | 36024 | 10 | — | 0570-back-pause.js |
| megabytes | 36034 | 1 | — | 0570-back-pause.js |
| groupedInt | 36035 | 1 | — | 0570-back-pause.js |
| backupOver | 36037 | 35 | — | 0570-back-pause.js |
| backupData | 36073 | 24 | — | 0570-back-pause.js |
| backupExport | 36097 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36134 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36148 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36166 | 13 | — | 0570-back-pause.js |
| backupArrived | 36180 | 7 | — | 0570-back-pause.js |
| backupSheet | 36188 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36218 | 1 | — | 0570-back-pause.js |
| defineEach | 36220 | 13 | — | 0570-back-pause.js |
| backupApply | 36233 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36284 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36285 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36318 | 3 | — | 0580-boot.js |
| activeSkin | 36321 | 1 | — | 0580-boot.js |
| skinFace | 36323 | 6 | — | 0580-boot.js |
| openSettingAt | 36330 | 8 | — | 0580-boot.js |
| openThemes | 36339 | 5 | — | 0580-boot.js |
| closeSkinTip | 36349 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36350 | 21 | skinTip | 0580-boot.js |
| tellBars | 36374 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36384 | 7 | — | 0580-boot.js |
| addKeyHint | 36392 | 4 | — | 0580-boot.js |
| syncKeyHints | 36396 | 6 | — | 0580-boot.js |
| fitKeyHints | 36404 | 13 | — | 0580-boot.js |
| applyTheme | 36418 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36449 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36473 | 20 | — | 0580-boot.js |
| chooseLanguage | 36496 | 5 | — | 0580-boot.js |
| langAutoLabel | 36502 | 5 | — | 0580-boot.js |
| langAutoNote | 36507 | 1 | — | 0580-boot.js |
| setLanguage | 36508 | 25 | — | 0580-boot.js |
| boot | 36557 | 28 | — | 0580-boot.js |
| startupMark | 36590 | 8 | — | 0580-boot.js |
| startEngine | 36598 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
