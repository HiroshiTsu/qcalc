# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,652、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22771 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30655 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29686 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24158 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5053 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22515 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25594 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27553 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13394 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34171 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16325 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24810 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21601 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32416 | 193 | tools | 0480-tools-1.js |
| openWhole | 8792 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18919 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31393 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20594 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19685 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16548 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21393 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29286 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11134 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32169 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17111 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25945 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16070 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4532 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15822 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14097 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11295 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1722 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2714 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27787 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1589 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10522 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1729 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2219 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2455 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26115 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7921 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2679 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26243 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29559 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1726 | 47 | 2 | keepLine, releaseKept |
| histSel | 1704 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1731 | 7 | 2 | liveCell, liveCellOff |
| page | 2013 | 7 | 2 | setPage, settingsChanged |
| sugData | 12215 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1706 | 5 | 2 | memAdd, memOp |
| backupTip | 36280 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1704 | 4 | 2 | closeNews, showNews |
| fromBand | 1732 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5022 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5022 | 3 | 2 | commit, commitWork |
| skinTip | 36345 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1704 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1731 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1802 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1730 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5022 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11672 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12215 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34992 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 34 | 1 | applyNumFmt |
| engineReady | 3309 | 11 | 1 | startEngine |
| ansNos | 1606 | 9 | 1 | setAnsNos |
| PRO | 1155 | 6 | 1 | proChanged |
| keysFolded | 2263 | 6 | 1 | foldKeys |
| dualKeys | 2219 | 5 | 1 | applyDualKeys |
| histTouching | 1745 | 4 | 1 | histTouchEnd |
| rpnKeys | 2172 | 4 | 1 | buildKeypad |
| digitsSeen | 26991 | 4 | 1 | digitsMark |
| histReveal | 1735 | 3 | 1 | revealHistLine |
| pinch | 1862 | 3 | 1 | bindPinch |
| engineName | 34505 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1730 | 2 | 1 | showPreview |
| progEl | 2391 | 2 | 1 | progBand |
| previewTimer | 3309 | 2 | 1 | exprChanged |
| busyTimer | 5022 | 2 | 1 | commitWork |
| flashTimer | 5335 | 2 | 1 | flashRecorded |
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
| toInternal | 975 | 10 | — | 0050-number-format.js |
| basedPoint | 986 | 1 | — | 0050-number-format.js |
| toDisplay | 989 | 1 | — | 0050-number-format.js |
| answerDisplay | 991 | 1 | — | 0050-number-format.js |
| withSigns | 992 | 9 | — | 0050-number-format.js |
| mathSource | 1018 | 13 | — | 0050-number-format.js |
| commaMath | 1032 | 17 | — | 0050-number-format.js |
| decSign | 1050 | 1 | — | 0050-number-format.js |
| digitSpaces | 1062 | 23 | — | 0050-number-format.js |
| groupedRun | 1088 | 11 | — | 0050-number-format.js |
| barsProblem | 1102 | 5 | — | 0050-number-format.js |
| formatProblem | 1108 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1156 | 8 | — | 0060-pro.js |
| proOffered | 1164 | 1 | — | 0060-pro.js |
| hasPro | 1165 | 1 | — | 0060-pro.js |
| proGate | 1236 | 6 | — | 0060-pro.js |
| maxPrecision | 1242 | 1 | — | 0060-pro.js |
| try3dLeft | 1252 | 4 | — | 0060-pro.js |
| can3d | 1256 | 1 | — | 0060-pro.js |
| may3d | 1258 | 1 | — | 0060-pro.js |
| open3dOk | 1260 | 6 | — | 0060-pro.js |
| startTry3d | 1266 | 6 | — | 0060-pro.js |
| endTry3d | 1273 | 7 | — | 0060-pro.js |
| showTry3d | 1280 | 1 | — | 0060-pro.js |
| trycadLeft | 1285 | 1 | — | 0060-pro.js |
| trycadMark | 1289 | 1 | — | 0060-pro.js |
| trycadWasOn | 1290 | 1 | — | 0060-pro.js |
| cadOk | 1291 | 12 | — | 0060-pro.js |
| endTrycad | 1303 | 6 | — | 0060-pro.js |
| left3d | 1311 | 6 | — | 0060-pro.js |
| reviewApi | 1341 | 4 | — | 0060-pro.js |
| reviewRec | 1345 | 1 | — | 0060-pro.js |
| installTime | 1353 | 6 | — | 0060-pro.js |
| reviewWhy | 1360 | 22 | — | 0060-pro.js |
| reviewMoment | 1383 | 6 | — | 0060-pro.js |
| askReview | 1389 | 6 | — | 0060-pro.js |
| reviewNote | 1395 | 1 | — | 0060-pro.js |
| noteUse | 1401 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1406 | 9 | — | 0060-pro.js |
| reviewDone | 1416 | 7 | — | 0060-pro.js |
| decimalsOnly | 1430 | 1 | — | 0060-pro.js |
| optsFor | 1431 | 4 | — | 0060-pro.js |
| addNotes | 1438 | 4 | — | 0060-pro.js |
| exactBeside | 1445 | 4 | — | 0060-pro.js |
| plainerForms | 1449 | 17 | — | 0060-pro.js |
| engineOpts | 1466 | 7 | — | 0060-pro.js |
| timeLimit | 1496 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1514 | 14 | — | 0070-history.js |
| histLineCheck | 1554 | 16 | — | 0070-history.js |
| validAnsNo | 1570 | 1 | — | 0070-history.js |
| histNoOf | 1588 | 1 | — | 0070-history.js |
| numberLines | 1591 | 6 | histNo | 0070-history.js |
| ansSkip | 1605 | 1 | — | 0070-history.js |
| setAnsNos | 1614 | 4 | ansNos | 0070-history.js |
| ansOf | 1620 | 13 | — | 0070-history.js |
| ansFollowHistory | 1635 | 12 | — | 0070-history.js |
| ansNowIndex | 1648 | 6 | — | 0070-history.js |
| ansNowAt | 1655 | 6 | — | 0070-history.js |
| toAsk | 1676 | 1 | — | 0070-history.js |
| askUses | 1677 | 16 | — | 0070-history.js |
| saveHistoryNow | 1694 | 1 | — | 0070-history.js |
| trimHistory | 1697 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1756 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1762 | 1 | — | 0080-elements-1.js |
| histUser | 1763 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1764 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1790 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1805 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1816 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1838 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1844 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1863 | 1 | — | 0080-elements-1.js |
| pinchApply | 1866 | 9 | — | 0080-elements-1.js |
| freezeLong | 1879 | 9 | — | 0080-elements-1.js |
| thawLong | 1888 | 1 | — | 0080-elements-1.js |
| bindPinch | 1889 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1999 | 1 | — | 0080-elements-1.js |
| makeKey | 2038 | 44 | — | 0080-elements-1.js |
| bindPress | 2085 | 26 | — | 0080-elements-1.js |
| openVarPop | 2114 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2128 | 1 | — | 0080-elements-1.js |
| symPage | 2132 | 23 | — | 0080-elements-1.js |
| symFields | 2156 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2173 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2221 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2244 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2245 | 12 | — | 0080-elements-1.js |
| foldKeys | 2264 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2280 | 35 | — | 0080-elements-1.js |
| setPage | 2315 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2328 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2341 | 9 | — | 0080-elements-1.js |
| progOn | 2361 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2362 | 4 | — | 0080-elements-1.js |
| progType | 2367 | 7 | — | 0080-elements-1.js |
| progInt | 2375 | 5 | — | 0080-elements-1.js |
| progParts | 2380 | 11 | — | 0080-elements-1.js |
| progBand | 2392 | 10 | progEl | 0080-elements-1.js |
| progSave | 2402 | 1 | — | 0080-elements-1.js |
| rpnClean | 2418 | 10 | — | 0080-elements-1.js |
| rpnItem | 2429 | 8 | — | 0080-elements-1.js |
| rpnLine | 2438 | 1 | — | 0080-elements-1.js |
| rpnFill | 2440 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2447 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2454 | 1 | — | 0080-elements-1.js |
| rpnSave | 2456 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2457 | 1 | — | 0080-elements-1.js |
| rpnKey | 2461 | 7 | — | 0080-elements-1.js |
| rpnArg | 2471 | 14 | — | 0080-elements-1.js |
| rpnWork | 2488 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2498 | 1 | — | 0080-elements-1.js |
| rpnTake | 2499 | 15 | — | 0080-elements-1.js |
| rpnOp | 2514 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2539 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2550 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2561 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2567 | 7 | — | 0080-elements-1.js |
| rpnShown | 2578 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2591 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2622 | 6 | — | 0080-elements-1.js |
| progRefresh | 2629 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2634 | 37 | — | 0080-elements-1.js |
| offerUndo | 2680 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2685 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2703 | 8 | — | 0080-elements-1.js |
| tgt | 2715 | 1 | — | 0080-elements-1.js |
| targetChanged | 2716 | 1 | — | 0080-elements-1.js |
| boxSelected | 2718 | 1 | — | 0080-elements-1.js |
| insert | 2719 | 32 | — | 0080-elements-1.js |
| naturalKey | 2756 | 17 | — | 0080-elements-1.js |
| naturalMove | 2775 | 11 | — | 0080-elements-1.js |
| mlOn | 2793 | 1 | — | 0080-elements-1.js |
| mlSetup | 2804 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2833 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2835 | 1 | — | 0080-elements-1.js |
| mlFromField | 2838 | 12 | — | 0080-elements-1.js |
| mlChanged | 2851 | 12 | — | 0080-elements-1.js |
| mlWords | 2864 | 5 | — | 0080-elements-1.js |
| mlTeX | 2874 | 15 | — | 0080-elements-1.js |
| mlInsert | 2890 | 11 | — | 0080-elements-1.js |
| mlAction | 2902 | 9 | — | 0080-elements-1.js |
| action | 2911 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3001 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3119 | 14 | — | 0080-elements-1.js |
| autosize | 3133 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3155 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3162 | 15 | — | 0080-elements-1.js |
| revealX | 3177 | 15 | — | 0080-elements-1.js |
| focusExpr | 3192 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3210 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3243 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3262 | 9 | — | 0090-elements-2.js |
| givenExpr | 3278 | 21 | — | 0090-elements-2.js |
| normalizeField | 3299 | 7 | — | 0090-elements-2.js |
| noteField | 3316 | 9 | — | 0090-elements-2.js |
| stepField | 3325 | 13 | — | 0090-elements-2.js |
| syncTyping | 3340 | 1 | — | 0090-elements-2.js |
| exprChanged | 3341 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3362 | 1 | — | 0090-elements-2.js |
| asRead | 3363 | 1 | — | 0090-elements-2.js |
| treeProblem | 3365 | 16 | — | 0090-elements-2.js |
| isOpen | 3382 | 1 | — | 0090-elements-2.js |
| updateMathView | 3386 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3416 | 8 | — | 0090-elements-2.js |
| mathMarks | 3427 | 9 | — | 0090-elements-2.js |
| naturalSource | 3439 | 8 | — | 0090-elements-2.js |
| revealAt | 3447 | 10 | — | 0090-elements-2.js |
| revealIn | 3458 | 5 | — | 0090-elements-2.js |
| inputNotes | 3495 | 74 | — | 0090-elements-2.js |
| withNotes | 3571 | 10 | — | 0090-elements-2.js |
| previewFor | 3583 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3608 | 9 | — | 0090-elements-2.js |
| previewRefs | 3620 | 9 | — | 0090-elements-2.js |
| runPreview | 3629 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3666 | 16 | — | 0090-elements-2.js |
| shownText | 3683 | 6 | — | 0090-elements-2.js |
| displayResult | 3689 | 6 | — | 0090-elements-2.js |
| copyResultText | 3697 | 5 | — | 0090-elements-2.js |
| latexOf | 3705 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3739 | 20 | — | 0090-elements-2.js |
| ungroupText | 3761 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3767 | 4 | — | 0090-elements-2.js |
| resultText | 3771 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3782 | 40 | — | 0090-elements-2.js |
| supText | 3835 | 1 | — | 0090-elements-2.js |
| topApprox | 3837 | 13 | — | 0090-elements-2.js |
| resultLines | 3851 | 7 | — | 0090-elements-2.js |
| hasUnits | 3859 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3865 | 7 | — | 0090-elements-2.js |
| numberNodes | 3875 | 41 | — | 0090-elements-2.js |
| plainInto | 3917 | 14 | — | 0090-elements-2.js |
| groupText | 3937 | 14 | — | 0090-elements-2.js |
| mathWords | 3955 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4019 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4050 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4087 | 7 | — | 0090-elements-2.js |
| showResult | 4094 | 20 | — | 0090-elements-2.js |
| showReply | 4114 | 1 | — | 0090-elements-2.js |
| fitLines | 4117 | 33 | — | 0090-elements-2.js |
| isMathWord | 4153 | 1 | — | 0090-elements-2.js |
| mathResult | 4156 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4296 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4297 | 6 | — | 0090-elements-2.js |
| localMessage | 4303 | 13 | — | 0090-elements-2.js |
| sayable | 4324 | 1 | — | 0090-elements-2.js |
| POLE | 4325 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4326 | 1 | — | 0090-elements-2.js |
| typedCall | 4328 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4332 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4343 | 1 | — | 0100-giac-1.js |
| casKind | 4347 | 4 | — | 0100-giac-1.js |
| lateReply | 4351 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4353 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4364 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4365 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4375 | 7 | — | 0100-giac-1.js |
| casHint | 4383 | 13 | — | 0100-giac-1.js |
| casLoad | 4399 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4403 | 9 | — | 0100-giac-1.js |
| casFailText | 4414 | 1 | — | 0100-giac-1.js |
| casPlain | 4421 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4422 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4427 | 6 | — | 0100-giac-1.js |
| casChecks | 4436 | 1 | — | 0100-giac-1.js |
| casSame | 4437 | 1 | — | 0100-giac-1.js |
| casClose | 4437 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4438 | 1 | — | 0100-giac-1.js |
| casCheck | 4438 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4445 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4475 | 21 | — | 0100-giac-1.js |
| casAngled | 4501 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4507 | 12 | — | 0100-giac-1.js |
| casSigned | 4522 | 9 | — | 0100-giac-1.js |
| casTry | 4532 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4678 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4701 | 64 | — | 0100-giac-1.js |
| whyNone | 4766 | 6 | — | 0100-giac-1.js |
| topArgs | 4773 | 10 | — | 0100-giac-1.js |
| orderNote | 4785 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4788 | 1 | — | 0100-giac-1.js |
| engineForm | 4789 | 1 | — | 0100-giac-1.js |
| exactAgain | 4800 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4811 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4849 | 15 | — | 0100-giac-1.js |
| quantityName | 4864 | 1 | — | 0100-giac-1.js |
| dimText | 4866 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4878 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4883 | 25 | — | 0100-giac-1.js |
| showPreview | 4916 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4928 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4929 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4930 | 36 | — | 0100-giac-1.js |
| inchHint | 4969 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4980 | 1 | — | 0100-giac-1.js |
| symbolNote | 4983 | 20 | — | 0100-giac-1.js |
| inchNote | 5003 | 11 | — | 0100-giac-1.js |
| cutMessage | 5015 | 6 | — | 0100-giac-1.js |
| commit | 5034 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5050 | 3 | — | 0100-giac-1.js |
| commitWork | 5053 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5329 | 1 | — | 0100-giac-1.js |
| keptStale | 5330 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5332 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5336 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5343 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5389 | 19 | — | 0100-giac-1.js |
| releaseKept | 5410 | 31 | kept | 0100-giac-1.js |
| keptCut | 5447 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5498 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5522 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5532 | 16 | — | 0100-giac-1.js |
| definitionMade | 5548 | 24 | — | 0100-giac-1.js |
| setInput | 5572 | 11 | — | 0100-giac-1.js |
| hasAns | 5589 | 1 | — | 0110-giac-2.js |
| ansResolved | 5590 | 14 | — | 0110-giac-2.js |
| ansAgain | 5609 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5633 | 7 | — | 0110-giac-2.js |
| announce | 5665 | 7 | — | 0110-giac-2.js |
| formBoxes | 5698 | 1 | — | 0110-giac-2.js |
| cfRow | 5700 | 1 | — | 0110-giac-2.js |
| cfCol | 5701 | 1 | — | 0110-giac-2.js |
| cfOp | 5702 | 1 | — | 0110-giac-2.js |
| cfBig | 5703 | 1 | — | 0110-giac-2.js |
| cfT | 5704 | 1 | — | 0110-giac-2.js |
| cfLbl | 5705 | 1 | — | 0110-giac-2.js |
| textWidth | 5805 | 1 | — | 0110-giac-2.js |
| cfTeX | 5807 | 1 | — | 0110-giac-2.js |
| renderTeX | 5808 | 4 | — | 0110-giac-2.js |
| scanBox | 5816 | 11 | — | 0110-giac-2.js |
| boxText | 5828 | 5 | — | 0110-giac-2.js |
| isName | 5833 | 1 | — | 0110-giac-2.js |
| asUnknown | 5836 | 5 | — | 0110-giac-2.js |
| formUnknown | 5844 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5846 | 9 | — | 0110-giac-2.js |
| formVar | 5856 | 5 | — | 0110-giac-2.js |
| formValue | 5861 | 10 | — | 0110-giac-2.js |
| eqNames | 5872 | 4 | — | 0110-giac-2.js |
| countEq | 5876 | 1 | — | 0110-giac-2.js |
| formProblems | 5878 | 36 | — | 0110-giac-2.js |
| formMissing | 5915 | 9 | — | 0110-giac-2.js |
| openForm | 5925 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6048 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6110 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6134 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6184 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6188 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6223 | 7 | — | 0110-giac-2.js |
| showCellPos | 6230 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6235 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6263 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6273 | 1 | — | 0110-giac-2.js |
| buildEquations | 6274 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6308 | 2 | — | 0110-giac-2.js |
| removeEquation | 6310 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6321 | 6 | — | 0110-giac-2.js |
| eqSide | 6328 | 5 | — | 0110-giac-2.js |
| solveExpr | 6333 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6347 | 4 | — | 0110-giac-2.js |
| closeForm | 6351 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6363 | 4 | — | 0110-giac-2.js |
| focusBox | 6370 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6379 | 11 | — | 0110-giac-2.js |
| formEnter | 6393 | 17 | — | 0110-giac-2.js |
| formChanged | 6410 | 68 | — | 0110-giac-2.js |
| revealResult | 6482 | 14 | — | 0110-giac-2.js |
| formInsert | 6497 | 17 | — | 0110-giac-2.js |
| formCalculate | 6514 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6547 | 8 | — | 0110-giac-2.js |
| formRestore | 6555 | 8 | — | 0110-giac-2.js |
| formRemember | 6564 | 19 | — | 0110-giac-2.js |
| keepDraft | 6586 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6591 | 5 | — | 0110-giac-2.js |
| formStep | 6597 | 14 | — | 0110-giac-2.js |
| formClear | 6611 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6622 | 23 | — | 0110-giac-2.js |
| matrixCells | 6646 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6656 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6669 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6686 | 11 | — | 0110-giac-2.js |
| pasteValue | 6699 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6707 | 10 | — | 0110-giac-2.js |
| pastedValues | 6718 | 12 | — | 0110-giac-2.js |
| pasteText | 6732 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6738 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6805 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6814 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6843 | 27 | — | 0110-giac-2.js |
| parseBlock | 6870 | 17 | — | 0110-giac-2.js |
| formPaste | 6887 | 42 | — | 0110-giac-2.js |
| splitTop | 6931 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6942 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6985 | 9 | — | 0110-giac-2.js |
| hasX | 7000 | 1 | — | 0110-giac-2.js |
| r6 | 7001 | 1 | — | 0110-giac-2.js |
| eqVars | 7002 | 4 | — | 0110-giac-2.js |
| formGraphable | 7006 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7026 | 12 | — | 0110-giac-2.js |
| around | 7038 | 1 | — | 0110-giac-2.js |
| pairText | 7039 | 1 | — | 0110-giac-2.js |
| formGraph | 7040 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7124 | 11 | — | 0120-giac-3.js |
| plotSystem | 7136 | 15 | — | 0120-giac-3.js |
| matrixRows | 7162 | 15 | — | 0120-giac-3.js |
| graphRoute | 7177 | 39 | — | 0120-giac-3.js |
| graphOf | 7216 | 23 | — | 0120-giac-3.js |
| graphLabel | 7240 | 2 | — | 0120-giac-3.js |
| plottable | 7247 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7256 | 1 | — | 0120-giac-3.js |
| beforeClose | 7258 | 4 | — | 0120-giac-3.js |
| selectBox | 7264 | 17 | — | 0120-giac-3.js |
| firstPart | 7283 | 1 | — | 0120-giac-3.js |
| referenceParts | 7297 | 1 | — | 0120-giac-3.js |
| referenceText | 7298 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7299 | 1 | — | 0120-giac-3.js |
| lineRefs | 7301 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7302 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7329 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7336 | 20 | — | 0120-giac-3.js |
| spreadOf | 7357 | 1 | — | 0120-giac-3.js |
| putAns | 7361 | 9 | — | 0120-giac-3.js |
| ansPutIn | 7373 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7375 | 1 | — | 0120-giac-3.js |
| rowValue | 7406 | 8 | — | 0120-giac-3.js |
| insertText | 7417 | 1 | — | 0120-giac-3.js |
| wrapValue | 7418 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7421 | 7 | — | 0120-giac-3.js |
| roundHowText | 7429 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7435 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7441 | 1 | — | 0120-giac-3.js |
| sureZeros | 7446 | 5 | — | 0120-giac-3.js |
| farFrom | 7452 | 8 | — | 0120-giac-3.js |
| halfUlp | 7461 | 1 | — | 0120-giac-3.js |
| keptValue | 7469 | 7 | — | 0120-giac-3.js |
| applyUnc | 7478 | 1 | — | 0120-giac-3.js |
| settlePM | 7483 | 1 | — | 0120-giac-3.js |
| settleUnc | 7488 | 22 | — | 0120-giac-3.js |
| pmRight | 7527 | 1 | — | 0120-giac-3.js |
| lossKind | 7528 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7543 | 1 | — | 0120-giac-3.js |
| lossFound | 7546 | 18 | — | 0120-giac-3.js |
| settleLoss | 7566 | 34 | — | 0120-giac-3.js |
| lossPreview | 7602 | 6 | — | 0120-giac-3.js |
| decParts | 7610 | 1 | — | 0120-giac-3.js |
| sigDigits | 7612 | 1 | — | 0120-giac-3.js |
| roundSig | 7614 | 1 | — | 0120-giac-3.js |
| decAgree | 7616 | 1 | — | 0120-giac-3.js |
| curPrecision | 7618 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7622 | 1 | — | 0120-giac-3.js |
| ansBack | 7638 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7656 | 1 | — | 0120-giac-3.js |
| bigGet | 7662 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7665 | 1 | — | 0120-giac-3.js |
| bigTried | 7666 | 1 | — | 0120-giac-3.js |
| hpGet | 7667 | 1 | — | 0120-giac-3.js |
| selUnc | 7671 | 5 | — | 0120-giac-3.js |
| lineUsable | 7677 | 1 | — | 0120-giac-3.js |
| refApprox | 7679 | 6 | — | 0120-giac-3.js |
| refineRefs | 7689 | 36 | — | 0120-giac-3.js |
| askExact | 7731 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7739 | 10 | — | 0120-giac-3.js |
| knowSure | 7751 | 26 | — | 0120-giac-3.js |
| sureRefs | 7778 | 1 | — | 0120-giac-3.js |
| lineAgain | 7784 | 1 | — | 0120-giac-3.js |
| ungrouped | 7785 | 1 | — | 0120-giac-3.js |
| bigExact | 7786 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7827 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7839 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7845 | 4 | — | 0120-giac-3.js |
| insertResult | 7850 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7888 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7897 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7899 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7905 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7906 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7914 | 1 | — | 0120-giac-3.js |
| renderHistory | 7922 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7961 | 4 | — | 0120-giac-3.js |
| drawOlder | 7965 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7980 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7984 | 12 | — | 0120-giac-3.js |
| historyItem | 7997 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8060 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8086 | 16 | — | 0120-giac-3.js |
| oneItems | 8108 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8109 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8110 | 11 | — | 0120-giac-3.js |
| oneLines | 8121 | 14 | — | 0120-giac-3.js |
| edgeFade | 8137 | 6 | — | 0120-giac-3.js |
| fadeSel | 8147 | 1 | — | 0120-giac-3.js |
| fadesIn | 8148 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8161 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8170 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8196 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8247 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8248 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8256 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8290 | 93 | — | 0120-giac-3.js |
| functionOfX | 8386 | 8 | — | 0120-giac-3.js |
| outerParens | 8395 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8414 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8473 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8483 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8493 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8506 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8510 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8522 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8524 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8537 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8540 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8560 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8566 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8567 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8574 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8604 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8605 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8609 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8627 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8745 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8792 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8978 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9040 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9072 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9093 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10207 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10221 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10224 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10230 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10231 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10248 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10252 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10253 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10265 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10275 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10337 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10377 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10506 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10548 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10555 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10556 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10568 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10569 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10570 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10571 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10577 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10603 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10611 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10677 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10719 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10728 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10737 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10746 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10756 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10770 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10786 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10791 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10803 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10804 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10806 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10809 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10815 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10828 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10829 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10831 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10838 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10856 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10867 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10872 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10886 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10901 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10915 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10916 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10965 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10967 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11010 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11028 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11036 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11057 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11058 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11070 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11086 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11120 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11134 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11287 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11296 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11314 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11323 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11344 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11350 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11371 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11377 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11387 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11402 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11434 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11439 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11478 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11507 | 17 | — | 0150-a-line-of-the.js |
| panel | 11526 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11571 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11644 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11652 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11673 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11678 | 14 | — | 0160-examples.js |
| runStarter | 11692 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11702 | 1 | — | 0160-examples.js |
| useExample | 11844 | 5 | — | 0160-examples.js |
| openExamples | 11849 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11883 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11918 | 7 | — | 0170-catalogs.js |
| catName | 11962 | 1 | — | 0170-catalogs.js |
| openCatalog | 12081 | 73 | — | 0170-catalogs.js |
| catalogRow | 12154 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12188 | 11 | — | 0170-catalogs.js |
| useItem | 12199 | 5 | — | 0170-catalogs.js |
| unitText | 12241 | 5 | — | 0170-catalogs.js |
| loadSugData | 12246 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12253 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12281 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12297 | 15 | — | 0170-catalogs.js |
| unitsIn | 12314 | 14 | — | 0170-catalogs.js |
| unitNote | 12328 | 1 | — | 0170-catalogs.js |
| conversionChips | 12363 | 13 | — | 0170-catalogs.js |
| nameChips | 12378 | 40 | — | 0170-catalogs.js |
| unitCategory | 12419 | 4 | — | 0170-catalogs.js |
| showSuggest | 12423 | 11 | — | 0170-catalogs.js |
| applySuggest | 12435 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12456 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12498 | 62 | — | 0170-catalogs.js |
| argContext | 12565 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12583 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12619 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12647 | 1 | — | 0180-plot.js |
| topParts | 12649 | 12 | — | 0180-plot.js |
| topEquals | 12662 | 9 | — | 0180-plot.js |
| polarText | 12672 | 1 | — | 0180-plot.js |
| lineItems | 12674 | 28 | — | 0180-plot.js |
| equal2dKey | 12706 | 1 | — | 0180-plot.js |
| equal2dFor | 12707 | 9 | — | 0180-plot.js |
| plotItems | 12716 | 7 | — | 0180-plot.js |
| itemDefines | 12726 | 1 | — | 0180-plot.js |
| boxKind | 12741 | 1 | — | 0180-plot.js |
| tRange | 12743 | 1 | — | 0180-plot.js |
| sampleCurve | 12745 | 27 | — | 0180-plot.js |
| marchCells | 12774 | 48 | — | 0180-plot.js |
| gridAxis | 12822 | 1 | — | 0180-plot.js |
| computeImplicit | 12824 | 50 | — | 0180-plot.js |
| implicitWindow | 12875 | 8 | — | 0180-plot.js |
| shownExpr | 12886 | 1 | — | 0180-plot.js |
| setItems | 12887 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12927 | 1 | — | 0190-sliders.js |
| sliderLetters | 12929 | 10 | — | 0190-sliders.js |
| withSliders | 12940 | 8 | — | 0190-sliders.js |
| sliderOf | 12951 | 9 | — | 0190-sliders.js |
| sliderSet | 12960 | 5 | — | 0190-sliders.js |
| sliderValues | 12965 | 5 | — | 0190-sliders.js |
| sliderShown | 12970 | 1 | — | 0190-sliders.js |
| sliderBox | 12973 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13101 | 22 | — | 0190-sliders.js |
| sliderGif | 13125 | 39 | — | 0190-sliders.js |
| frameWithBand | 13165 | 12 | — | 0190-sliders.js |
| closedCurve | 13179 | 6 | — | 0190-sliders.js |
| selfCrossings | 13191 | 35 | — | 0190-sliders.js |
| crossesItself | 13226 | 38 | — | 0190-sliders.js |
| overlapShare | 13267 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13303 | 1 | — | 0190-sliders.js |
| curveValue | 13304 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13320 | 23 | — | 0190-sliders.js |
| computeCurves | 13343 | 12 | — | 0190-sliders.js |
| curvesBox | 13356 | 8 | — | 0190-sliders.js |
| drawCurves | 13364 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13384 | 10 | — | 0190-sliders.js |
| openPlot | 13394 | 207 | — | 0190-sliders.js |
| openPlotWith | 13609 | 30 | — | 0190-sliders.js |
| askEngine | 13644 | 4 | — | 0190-sliders.js |
| askNumber | 13653 | 4 | — | 0190-sliders.js |
| askText | 13659 | 1 | — | 0190-sliders.js |
| withoutC | 13663 | 8 | — | 0190-sliders.js |
| applyPending | 13672 | 45 | — | 0190-sliders.js |
| compute | 13717 | 98 | — | 0190-sliders.js |
| autoView | 13815 | 50 | — | 0190-sliders.js |
| ctlRoom | 13866 | 4 | — | 0190-sliders.js |
| withoutRoom | 13871 | 5 | — | 0190-sliders.js |
| gifRoom | 13877 | 5 | — | 0190-sliders.js |
| niceStep | 13882 | 6 | — | 0190-sliders.js |
| engineNum | 13890 | 3 | — | 0190-sliders.js |
| fmt | 13894 | 7 | — | 0190-sliders.js |
| gridValues | 13903 | 8 | — | 0190-sliders.js |
| viewOk | 13912 | 4 | — | 0190-sliders.js |
| draw | 13916 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14027 | 27 | — | 0190-sliders.js |
| shortValue | 14056 | 10 | — | 0190-sliders.js |
| zoom | 14066 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14097 | 134 | — | 0190-sliders.js |
| showPoint | 14231 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14257 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14305 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14306 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14311 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14327 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14331 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14332 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14347 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14376 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14386 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14407 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14470 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14481 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14492 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14502 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14528 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14544 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14565 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14579 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14598 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14616 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14618 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14631 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14660 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14665 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14688 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14708 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14731 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14737 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14744 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14763 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14794 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14806 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14819 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14821 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14826 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14833 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14835 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14836 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14843 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14854 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14882 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14950 | 62 | — | 0230-area.js |
| syncAreaBox | 15013 | 8 | — | 0230-area.js |
| setAreaOpen | 15023 | 11 | — | 0230-area.js |
| revToggled | 15036 | 11 | — | 0230-area.js |
| revFailed | 15055 | 6 | — | 0230-area.js |
| revLit | 15061 | 1 | — | 0230-area.js |
| revTo3d | 15062 | 25 | — | 0230-area.js |
| revHint | 15089 | 13 | — | 0230-area.js |
| revReady | 15104 | 7 | — | 0230-area.js |
| buildShapes | 15115 | 27 | — | 0230-area.js |
| buildShapes2d | 15142 | 1 | — | 0230-area.js |
| drawShape2d | 15145 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15157 | 23 | — | 0230-area.js |
| areaG | 15180 | 1 | — | 0230-area.js |
| areaTyped | 15184 | 1 | — | 0230-area.js |
| areaPairChanged | 15185 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15257 | 16 | — | 0230-area.js |
| findCrossings | 15277 | 35 | — | 0230-area.js |
| crossingsOver | 15315 | 12 | — | 0230-area.js |
| niceNumber | 15329 | 14 | — | 0230-area.js |
| short | 15343 | 1 | — | 0230-area.js |
| numberPart | 15345 | 4 | — | 0230-area.js |
| splitRoots | 15350 | 8 | — | 0230-area.js |
| computeArea | 15361 | 11 | — | 0230-area.js |
| areaNotDrawn | 15373 | 10 | — | 0230-area.js |
| areaKey | 15384 | 4 | — | 0230-area.js |
| showAreaMode | 15388 | 7 | — | 0230-area.js |
| setAreaMode | 15395 | 11 | — | 0230-area.js |
| revealArea | 15407 | 9 | — | 0230-area.js |
| computeAreaOnly | 15417 | 75 | — | 0230-area.js |
| seriesY | 15494 | 11 | — | 0230-area.js |
| drawArea | 15505 | 88 | — | 0230-area.js |
| fmtK | 15594 | 5 | — | 0230-area.js |
| revState | 15600 | 4 | — | 0230-area.js |
| revUndoable | 15604 | 12 | — | 0230-area.js |
| revRestore | 15616 | 7 | — | 0230-area.js |
| revOpen | 15624 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15651 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15663 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15666 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15681 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15715 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15722 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15730 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15751 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15761 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15765 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15820 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15822 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15960 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15987 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16070 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16214 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16246 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16259 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16275 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16276 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16278 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16290 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16303 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16310 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16314 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16325 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16531 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16548 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16713 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16731 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16734 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16758 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16778 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16785 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16810 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16823 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16889 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17002 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17037 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17050 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17080 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17102 | 1 | — | 0260-volume.js |
| shapeTo3d | 17104 | 7 | — | 0260-volume.js |
| buildVolume3d | 17111 | 143 | — | 0260-volume.js |
| volumeAuto | 17256 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17268 | 6 | — | 0260-volume.js |
| drawSphere | 17276 | 26 | — | 0260-volume.js |
| clearVolume | 17303 | 8 | — | 0260-volume.js |
| setVolumeShade | 17313 | 15 | — | 0260-volume.js |
| solidNow | 17336 | 7 | — | 0260-volume.js |
| showSolidValues | 17343 | 17 | — | 0260-volume.js |
| solidRefresh | 17361 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17366 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17373 | 30 | — | 0260-volume.js |
| volumeSetup | 17404 | 10 | — | 0260-volume.js |
| realRegion | 17424 | 10 | — | 0260-volume.js |
| findRealRegion | 17434 | 58 | — | 0260-volume.js |
| signChanges | 17493 | 9 | — | 0260-volume.js |
| polar | 17502 | 1 | — | 0260-volume.js |
| regionExpr | 17505 | 6 | — | 0260-volume.js |
| regionNumeric | 17513 | 10 | — | 0260-volume.js |
| regionDigits | 17524 | 1 | — | 0260-volume.js |
| regionExact | 17530 | 1 | — | 0260-volume.js |
| regionIntegral | 17533 | 9 | — | 0260-volume.js |
| aboutValue | 17543 | 1 | — | 0260-volume.js |
| computeVolume | 17546 | 32 | — | 0260-volume.js |
| encOffer | 17581 | 9 | — | 0260-volume.js |
| computeSurface | 17592 | 64 | — | 0260-volume.js |
| encD | 17679 | 1 | — | 0260-volume.js |
| encGrid | 17681 | 5 | — | 0260-volume.js |
| encParts | 17687 | 22 | — | 0260-volume.js |
| encEdge | 17711 | 14 | — | 0260-volume.js |
| nearSimples | 17726 | 12 | — | 0260-volume.js |
| nearSimple | 17738 | 1 | — | 0260-volume.js |
| shiftSq | 17740 | 1 | — | 0260-volume.js |
| encValues | 17742 | 1 | — | 0260-volume.js |
| encRound | 17744 | 39 | — | 0260-volume.js |
| encRect | 17785 | 33 | — | 0260-volume.js |
| encSum | 17820 | 28 | — | 0260-volume.js |
| encNumeric | 17850 | 6 | — | 0260-volume.js |
| encText | 17857 | 12 | — | 0260-volume.js |
| encExpr | 17871 | 13 | — | 0260-volume.js |
| encIntegral | 17886 | 20 | — | 0260-volume.js |
| encRegion | 17909 | 34 | — | 0260-volume.js |
| computeEnclosed | 17944 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18034 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18035 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18048 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18060 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18081 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18083 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18183 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18256 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18275 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18282 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18297 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18305 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18311 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18345 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18355 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18367 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18451 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18457 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18466 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18538 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18540 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18549 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18574 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18605 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18671 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18691 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18704 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18715 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18716 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18722 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18772 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18773 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18779 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18803 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18812 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18843 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18850 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18853 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18860 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18878 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18882 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18906 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18913 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18918 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18919 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19103 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19116 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19166 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19174 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19190 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19224 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19242 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19243 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19250 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19256 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19268 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19273 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19288 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19307 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19328 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19378 | 10 | — | 0290-3d-plot-1.js |
| labText | 19389 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19392 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19393 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19404 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19419 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19424 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19443 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19458 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19487 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19489 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19491 | 1 | — | 0290-3d-plot-1.js |
| digits | 19493 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19503 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19507 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19514 | 29 | — | 0290-3d-plot-1.js |
| digText | 19544 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19553 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19555 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19557 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19561 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19573 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19653 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19662 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19678 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19685 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19858 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19885 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19914 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19935 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19947 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19960 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19973 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20031 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20034 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20063 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20141 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20172 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20213 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20258 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20265 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20271 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20280 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20285 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20291 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20293 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20297 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20298 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20299 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20307 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20359 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20383 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20440 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20470 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20501 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20525 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20532 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20587 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20594 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20805 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20824 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20867 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20870 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20871 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20873 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20877 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20883 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20998 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21047 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21067 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21202 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21215 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21272 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21393 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21558 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21601 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21801 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21822 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21824 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21835 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21854 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21885 | 1 | — | 0310-3d-plot-3.js |
| pp | 21887 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21890 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21897 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21907 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21914 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21952 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21992 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22000 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22007 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22037 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22039 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22046 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22063 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22077 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22152 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22267 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22337 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22366 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22419 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22444 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22503 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22515 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22767 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22771 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23554 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23567 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23588 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23619 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23842 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23858 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23864 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23876 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23922 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23936 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23956 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23979 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24003 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24024 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24039 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24059 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24085 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24095 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24119 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24132 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24158 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24695 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24701 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24703 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24722 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24780 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24784 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24790 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24798 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24810 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25014 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25017 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25022 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25048 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25055 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25067 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25076 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25096 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25119 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25125 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25129 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25148 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25186 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25230 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25264 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25266 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25267 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25275 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25287 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25300 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25312 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25323 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25342 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25355 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25377 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25384 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25396 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25401 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25446 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25474 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25489 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25526 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25594 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25814 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25839 | 14 | — | 0380-user-definitions.js |
| noteNames | 25854 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25873 | 8 | — | 0380-user-definitions.js |
| defineAgain | 25881 | 27 | — | 0380-user-definitions.js |
| renameDef | 25912 | 9 | — | 0380-user-definitions.js |
| defsNow | 25922 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25928 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25944 | 1 | — | 0380-user-definitions.js |
| openDefs | 25945 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26089 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26097 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26116 | 9 | — | 0390-exchange-rates.js |
| openRates | 26125 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26159 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26169 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26170 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26179 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26190 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26200 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26244 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26265 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26277 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26290 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26303 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26304 | 28 | — | 0400-history-search-selection.js |
| selKey | 26337 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26338 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26362 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26387 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26395 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26424 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26432 | 12 | — | 0400-history-search-selection.js |
| selMore | 26444 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26517 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26522 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26534 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26535 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26551 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26560 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26585 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26610 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26624 | 7 | — | 0410-memory-keys.js |
| showMemory | 26631 | 9 | — | 0410-memory-keys.js |
| memOp | 26646 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26663 | 3 | — | 0410-memory-keys.js |
| memAdd | 26666 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26725 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26730 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26747 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26757 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26763 | 5 | — | 0420-what-is-new.js |
| closeNews | 26770 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26771 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26822 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26845 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26849 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26860 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26862 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26891 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26901 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26906 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26915 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26965 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26967 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26983 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26992 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27001 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27019 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27041 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27059 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27068 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27085 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27088 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27094 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27103 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27113 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27124 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27148 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27169 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27170 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27184 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27190 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27196 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27211 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27315 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27322 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27350 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27356 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27365 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27372 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27379 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27381 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27387 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27392 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27397 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27398 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27399 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27408 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27413 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27424 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27431 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27455 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27458 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27475 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27506 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27513 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27516 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27519 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27523 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27534 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27553 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27772 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27790 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27792 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27800 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27803 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27812 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27819 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27826 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27854 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27855 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27859 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27871 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27885 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27947 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27980 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28068 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28081 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28114 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28178 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28180 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28218 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28249 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28271 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28330 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28340 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28350 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28448 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28522 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28571 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28645 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28685 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28691 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28749 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28756 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28758 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28778 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28786 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28832 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28847 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28851 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28857 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28863 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28909 | 1 | — | 0450-conversion.js |
| fuelFrom | 28910 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28913 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28932 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28934 | 5 | — | 0460-statistics-1.js |
| statNum | 28940 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28955 | 5 | — | 0460-statistics-1.js |
| statVal | 28964 | 4 | — | 0460-statistics-1.js |
| statPlain | 28976 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28987 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28999 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29011 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29024 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29031 | 4 | — | 0460-statistics-1.js |
| statMedian | 29041 | 1 | — | 0460-statistics-1.js |
| statSum | 29045 | 5 | — | 0460-statistics-1.js |
| statOne | 29051 | 17 | — | 0460-statistics-1.js |
| allSame | 29071 | 1 | — | 0460-statistics-1.js |
| statLine | 29074 | 17 | — | 0460-statistics-1.js |
| statR2 | 29093 | 10 | — | 0460-statistics-1.js |
| statModels | 29104 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29223 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29236 | 20 | — | 0460-statistics-1.js |
| slipKey | 29284 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29286 | 155 | — | 0460-statistics-1.js |
| importDecode | 29456 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29473 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29494 | 7 | — | 0460-statistics-1.js |
| importParse | 29502 | 33 | — | 0460-statistics-1.js |
| importFailText | 29535 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29546 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29561 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29636 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29660 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29666 | 2 | — | 0460-statistics-1.js |
| noteWord | 29670 | 1 | — | 0460-statistics-1.js |
| noteUses | 29672 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29686 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30360 | 9 | — | 0460-statistics-1.js |
| DISTS | 30370 | 7 | — | 0460-statistics-1.js |
| distCheck | 30379 | 7 | — | 0460-statistics-1.js |
| distPdf | 30387 | 14 | — | 0460-statistics-1.js |
| distMoments | 30422 | 7 | — | 0470-statistics-2.js |
| distRange | 30429 | 8 | — | 0470-statistics-2.js |
| distExpr | 30443 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30460 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30503 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30531 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30547 | 8 | — | 0470-statistics-2.js |
| tickNum | 30555 | 1 | — | 0470-statistics-2.js |
| binStep | 30559 | 10 | — | 0470-statistics-2.js |
| statPoly | 30570 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30591 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30593 | 1 | — | 0470-statistics-2.js |
| statsNow | 30599 | 1 | — | 0470-statistics-2.js |
| statsWith | 30606 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30618 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30641 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30655 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31393 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31780 | 1 | — | 0480-tools-1.js |
| toolMatches | 31781 | 6 | — | 0480-tools-1.js |
| toolTexts | 31792 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31805 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31814 | 4 | — | 0480-tools-1.js |
| toolMoment | 31823 | 1 | — | 0480-tools-1.js |
| toolCopy | 31824 | 1 | — | 0480-tools-1.js |
| toolKeep | 31825 | 1 | — | 0480-tools-1.js |
| toolMemo | 31827 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31828 | 1 | — | 0480-tools-1.js |
| itApi | 31829 | 8 | — | 0480-tools-1.js |
| loadCAD | 31838 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31844 | 4 | — | 0480-tools-1.js |
| cadApi | 31848 | 12 | — | 0480-tools-1.js |
| openCAD | 31860 | 4 | — | 0480-tools-1.js |
| pickCad | 31866 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31891 | 8 | — | 0480-tools-1.js |
| cadArrived | 31899 | 26 | — | 0480-tools-1.js |
| loadAR | 31926 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31929 | 4 | — | 0480-tools-1.js |
| arApi | 31935 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31942 | 3 | — | 0480-tools-1.js |
| loadTech | 31948 | 4 | — | 0480-tools-1.js |
| jsonOf | 31952 | 1 | — | 0480-tools-1.js |
| techApi | 31953 | 23 | — | 0480-tools-1.js |
| openTech | 31976 | 3 | — | 0480-tools-1.js |
| addToolLine | 31981 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31995 | 1 | — | 0480-tools-1.js |
| itKindOf | 32000 | 15 | — | 0480-tools-1.js |
| itWork | 32015 | 4 | — | 0480-tools-1.js |
| itPreview | 32020 | 8 | — | 0480-tools-1.js |
| itCommit | 32029 | 8 | — | 0480-tools-1.js |
| updateItBand | 32040 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32056 | 3 | — | 0480-tools-1.js |
| useTool | 32059 | 11 | — | 0480-tools-1.js |
| toolRow | 32070 | 5 | — | 0480-tools-1.js |
| openTools | 32075 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32141 | 2 | — | 0480-tools-1.js |
| PV | 32144 | 23 | — | 0480-tools-1.js |
| PHYS | 32169 | 144 | — | 0480-tools-1.js |
| sigDigits | 32314 | 8 | — | 0480-tools-1.js |
| sigRound | 32324 | 13 | — | 0480-tools-1.js |
| unitShow | 32338 | 1 | — | 0480-tools-1.js |
| supNum | 32339 | 1 | — | 0480-tools-1.js |
| unitDim | 32342 | 8 | — | 0480-tools-1.js |
| physValue | 32352 | 15 | — | 0480-tools-1.js |
| physParse | 32368 | 6 | — | 0480-tools-1.js |
| physSolve | 32375 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32416 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32617 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32618 | 1 | — | 0480-tools-1.js |
| prRng | 32621 | 5 | — | 0480-tools-1.js |
| prGcd | 32626 | 1 | — | 0480-tools-1.js |
| prQ | 32627 | 1 | — | 0480-tools-1.js |
| prQtext | 32628 | 1 | — | 0480-tools-1.js |
| prPoly | 32631 | 9 | — | 0480-tools-1.js |
| prMake | 32641 | 75 | — | 0480-tools-1.js |
| prSteps | 32717 | 1 | — | 0480-tools-1.js |
| prAsk | 32718 | 6 | — | 0480-tools-1.js |
| prAnswer | 32725 | 8 | — | 0480-tools-1.js |
| prParts | 32734 | 7 | — | 0480-tools-1.js |
| prJudge | 32742 | 23 | — | 0480-tools-1.js |
| prHint | 32766 | 11 | — | 0480-tools-1.js |
| prRedo | 32777 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32778 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32779 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32783 | 2 | — | 0480-tools-1.js |
| prIsIT | 32785 | 1 | — | 0480-tools-1.js |
| prSub | 32786 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32787 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32788 | 76 | — | 0480-tools-1.js |
| prAskIT | 32864 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32890 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32902 | 18 | — | 0480-tools-1.js |
| prHintIT | 32921 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32949 | 32 | — | 0480-tools-1.js |
| itGoName | 33097 | 6 | — | 0490-tools-2.js |
| itGo | 33103 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33108 | 23 | — | 0490-tools-2.js |
| openITIndex | 33131 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33145 | 13 | — | 0490-tools-2.js |
| prPrint | 33158 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33168 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33278 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33362 | 1 | — | 0490-tools-2.js |
| cardOf | 33371 | 1 | — | 0490-tools-2.js |
| levelName | 33372 | 1 | — | 0490-tools-2.js |
| openLearn | 33373 | 30 | — | 0490-tools-2.js |
| cardGraph | 33404 | 34 | — | 0490-tools-2.js |
| cardExample | 33442 | 18 | — | 0490-tools-2.js |
| cardSection | 33460 | 1 | — | 0490-tools-2.js |
| symLearned | 33477 | 1 | — | 0490-tools-2.js |
| symDictInto | 33478 | 26 | — | 0490-tools-2.js |
| symExample | 33508 | 7 | — | 0490-tools-2.js |
| symSlider | 33516 | 25 | — | 0490-tools-2.js |
| openSymCard | 33542 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33569 | 33 | — | 0490-tools-2.js |
| openCard | 33603 | 34 | — | 0490-tools-2.js |
| autoArgs | 33638 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33648 | 27 | — | 0490-tools-2.js |
| keyWhere | 33679 | 8 | — | 0490-tools-2.js |
| howShown | 33687 | 1 | — | 0490-tools-2.js |
| howGo | 33688 | 1 | — | 0490-tools-2.js |
| howRow | 33689 | 9 | — | 0490-tools-2.js |
| cardForLine | 33699 | 24 | — | 0490-tools-2.js |
| cardKeys | 33724 | 1 | — | 0490-tools-2.js |
| cardHow | 33729 | 7 | — | 0490-tools-2.js |
| lsE | 33737 | 1 | — | 0490-tools-2.js |
| lsS | 33738 | 1 | — | 0490-tools-2.js |
| ownText | 33740 | 1 | — | 0490-tools-2.js |
| lessonFill | 33751 | 10 | — | 0490-tools-2.js |
| prHow | 33763 | 1 | — | 0490-tools-2.js |
| unitSheet | 33766 | 10 | — | 0490-tools-2.js |
| newestLine | 33779 | 1 | — | 0490-tools-2.js |
| openToolId | 33780 | 1 | — | 0490-tools-2.js |
| open3dTry | 33781 | 7 | — | 0490-tools-2.js |
| needLine | 33788 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33789 | 36 | — | 0490-tools-2.js |
| openAppCard | 33825 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33844 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33849 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33857 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33869 | 8 | — | 0500-lists.js |
| openLists | 33877 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33887 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33954 | 2 | — | 0510-result-actions.js |
| copyActs | 33956 | 1 | — | 0510-result-actions.js |
| valueSheet | 33957 | 6 | — | 0510-result-actions.js |
| resultSheet | 33971 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33984 | 7 | — | 0510-result-actions.js |
| keepResult | 33998 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34171 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34376 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34413 | 11 | — | 0520-settings.js |
| fitBar | 34430 | 8 | — | 0520-settings.js |
| fitEntry | 34448 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34464 | 10 | — | 0520-settings.js |
| precisionSheet | 34475 | 14 | — | 0520-settings.js |
| cycle | 34489 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34515 | 5 | — | 0530-about.js |
| shareApp | 34521 | 6 | — | 0530-about.js |
| sendFeedback | 34529 | 9 | — | 0530-about.js |
| openAbout | 34538 | 51 | — | 0530-about.js |
| loadLicenses | 34590 | 10 | — | 0530-about.js |
| openLicenses | 34600 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34630 | 1 | — | 0540-pro.js |
| proPrompt | 34636 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34673 | 5 | — | 0540-pro.js |
| openTerms | 34681 | 1 | — | 0540-pro.js |
| cautionLine | 34687 | 4 | — | 0540-pro.js |
| joinSentences | 34692 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34697 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34709 | 1 | — | 0540-pro.js |
| PRO_LINE | 34711 | 24 | — | 0540-pro.js |
| PRO_INFO | 34736 | 32 | — | 0540-pro.js |
| proFeatures | 34772 | 7 | — | 0540-pro.js |
| proIco | 34802 | 6 | — | 0540-pro.js |
| freeFeatures | 34809 | 6 | — | 0540-pro.js |
| openPro | 34815 | 7 | — | 0540-pro.js |
| proStrip | 34826 | 18 | — | 0540-pro.js |
| fillPro | 34844 | 78 | — | 0540-pro.js |
| buyPro | 34922 | 4 | — | 0540-pro.js |
| restorePro | 34926 | 5 | — | 0540-pro.js |
| proChanged | 34932 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34948 | 30 | — | 0550-export.js |
| plainNumber | 34983 | 4 | — | 0550-export.js |
| clearHistImport | 34995 | 4 | histImport | 0550-export.js |
| importHistory | 34999 | 6 | histImport | 0550-export.js |
| csvContext | 35020 | 6 | — | 0550-export.js |
| readContext | 35026 | 13 | — | 0550-export.js |
| mapSnapshot | 35039 | 1 | — | 0550-export.js |
| fitFormOk | 35044 | 1 | — | 0550-export.js |
| histArith | 35045 | 1 | — | 0550-export.js |
| histValueOk | 35046 | 1 | — | 0550-export.js |
| saysExact | 35049 | 1 | — | 0550-export.js |
| keptValueOk | 35050 | 1 | — | 0550-export.js |
| histDec | 35058 | 1 | — | 0550-export.js |
| histKindCell | 35066 | 1 | — | 0550-export.js |
| histValueCell | 35073 | 1 | — | 0550-export.js |
| histSolFits | 35076 | 9 | — | 0550-export.js |
| histValueFits | 35088 | 21 | — | 0550-export.js |
| histToolFromFile | 35113 | 15 | — | 0550-export.js |
| withZeros | 35130 | 1 | — | 0550-export.js |
| histKeyExpr | 35131 | 1 | — | 0550-export.js |
| histFromComma | 35133 | 7 | — | 0550-export.js |
| histFromFile | 35144 | 6 | — | 0550-export.js |
| histExprFromFile | 35153 | 4 | — | 0550-export.js |
| histMinute | 35159 | 1 | — | 0550-export.js |
| histFileSame | 35172 | 23 | — | 0550-export.js |
| histAnswerKey | 35198 | 6 | — | 0550-export.js |
| histSameLine | 35207 | 2 | — | 0550-export.js |
| renumberRead | 35213 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35228 | 6 | — | 0550-export.js |
| parseHistoryFile | 35235 | 91 | — | 0550-export.js |
| histCsvKey | 35351 | 1 | — | 0550-export.js |
| readHistoryFile | 35360 | 85 | histPinned | 0550-export.js |
| historyFileText | 35449 | 1 | — | 0550-export.js |
| exportHistory | 35452 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35483 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35488 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35496 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35506 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35512 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35521 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35539 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35569 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35592 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35599 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35634 | 7 | — | 0570-back-pause.js |
| resetKeys | 35645 | 5 | — | 0570-back-pause.js |
| resetSheet | 35650 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35675 | 12 | — | 0570-back-pause.js |
| undoReady | 35689 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35693 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35695 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35698 | 7 | — | 0570-back-pause.js |
| resetAll | 35705 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35735 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35744 | 23 | — | 0570-back-pause.js |
| defsOf | 35767 | 1 | — | 0570-back-pause.js |
| namesGone | 35769 | 10 | — | 0570-back-pause.js |
| putBackLater | 35782 | 7 | — | 0570-back-pause.js |
| lostSheet | 35791 | 10 | — | 0570-back-pause.js |
| resetUndo | 35801 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35862 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35871 | 4 | — | 0570-back-pause.js |
| plainObj | 35875 | 1 | — | 0570-back-pause.js |
| keptInner | 35877 | 1 | — | 0570-back-pause.js |
| nameOk | 35879 | 1 | — | 0570-back-pause.js |
| textOk | 35880 | 1 | — | 0570-back-pause.js |
| defVarOk | 35881 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35882 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35885 | 2 | — | 0570-back-pause.js |
| backupValue | 35888 | 57 | — | 0570-back-pause.js |
| backupCheck | 35948 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35997 | 4 | — | 0570-back-pause.js |
| utf8Size | 36022 | 10 | — | 0570-back-pause.js |
| megabytes | 36032 | 1 | — | 0570-back-pause.js |
| groupedInt | 36033 | 1 | — | 0570-back-pause.js |
| backupOver | 36035 | 35 | — | 0570-back-pause.js |
| backupData | 36071 | 24 | — | 0570-back-pause.js |
| backupExport | 36095 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36132 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36146 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36164 | 13 | — | 0570-back-pause.js |
| backupArrived | 36178 | 7 | — | 0570-back-pause.js |
| backupSheet | 36186 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36216 | 1 | — | 0570-back-pause.js |
| defineEach | 36218 | 12 | — | 0570-back-pause.js |
| backupApply | 36230 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36281 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36282 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36315 | 3 | — | 0580-boot.js |
| activeSkin | 36318 | 1 | — | 0580-boot.js |
| skinFace | 36320 | 6 | — | 0580-boot.js |
| openSettingAt | 36327 | 8 | — | 0580-boot.js |
| openThemes | 36336 | 5 | — | 0580-boot.js |
| closeSkinTip | 36346 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36347 | 21 | skinTip | 0580-boot.js |
| tellBars | 36371 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36381 | 7 | — | 0580-boot.js |
| addKeyHint | 36389 | 4 | — | 0580-boot.js |
| syncKeyHints | 36393 | 6 | — | 0580-boot.js |
| fitKeyHints | 36401 | 13 | — | 0580-boot.js |
| applyTheme | 36415 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36446 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36470 | 20 | — | 0580-boot.js |
| chooseLanguage | 36493 | 5 | — | 0580-boot.js |
| langAutoLabel | 36499 | 5 | — | 0580-boot.js |
| langAutoNote | 36504 | 1 | — | 0580-boot.js |
| setLanguage | 36505 | 25 | — | 0580-boot.js |
| boot | 36554 | 28 | — | 0580-boot.js |
| startupMark | 36587 | 8 | — | 0580-boot.js |
| startEngine | 36595 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
