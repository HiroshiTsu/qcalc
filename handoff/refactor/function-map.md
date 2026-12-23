# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,604、ページの関数の一番上の関数 1,618、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22740 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30607 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29638 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24127 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5032 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22484 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25563 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27507 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13364 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34123 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16294 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24779 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21570 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32368 | 193 | tools | 0480-tools-1.js |
| openWhole | 8763 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18888 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31345 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20563 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19654 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16517 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21362 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29238 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11105 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32121 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17080 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25903 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16039 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4511 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15792 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14067 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11266 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1722 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2714 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27741 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1589 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10493 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1729 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2219 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2455 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26073 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7892 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2679 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26201 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29511 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1726 | 47 | 2 | keepLine, releaseKept |
| histSel | 1704 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1731 | 7 | 2 | liveCell, liveCellOff |
| page | 2013 | 7 | 2 | setPage, settingsChanged |
| sugData | 12186 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1706 | 5 | 2 | memAdd, memOp |
| backupTip | 36232 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1704 | 4 | 2 | closeNews, showNews |
| fromBand | 1732 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5001 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5001 | 3 | 2 | commit, commitWork |
| skinTip | 36297 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1704 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1731 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1802 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1730 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5001 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11643 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12186 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34944 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 34 | 1 | applyNumFmt |
| engineReady | 3288 | 11 | 1 | startEngine |
| ansNos | 1606 | 9 | 1 | setAnsNos |
| PRO | 1155 | 6 | 1 | proChanged |
| keysFolded | 2263 | 6 | 1 | foldKeys |
| dualKeys | 2219 | 5 | 1 | applyDualKeys |
| histTouching | 1745 | 4 | 1 | histTouchEnd |
| rpnKeys | 2172 | 4 | 1 | buildKeypad |
| digitsSeen | 26945 | 4 | 1 | digitsMark |
| histReveal | 1735 | 3 | 1 | revealHistLine |
| pinch | 1862 | 3 | 1 | bindPinch |
| engineName | 34457 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1730 | 2 | 1 | showPreview |
| progEl | 2391 | 2 | 1 | progBand |
| previewTimer | 3288 | 2 | 1 | exprChanged |
| busyTimer | 5001 | 2 | 1 | commitWork |
| flashTimer | 5314 | 2 | 1 | flashRecorded |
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
| normalizeExpr | 3261 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3272 | 6 | — | 0090-elements-2.js |
| normalizeField | 3278 | 7 | — | 0090-elements-2.js |
| noteField | 3295 | 9 | — | 0090-elements-2.js |
| stepField | 3304 | 13 | — | 0090-elements-2.js |
| syncTyping | 3319 | 1 | — | 0090-elements-2.js |
| exprChanged | 3320 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3341 | 1 | — | 0090-elements-2.js |
| asRead | 3342 | 1 | — | 0090-elements-2.js |
| treeProblem | 3344 | 16 | — | 0090-elements-2.js |
| isOpen | 3361 | 1 | — | 0090-elements-2.js |
| updateMathView | 3365 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3395 | 8 | — | 0090-elements-2.js |
| mathMarks | 3406 | 9 | — | 0090-elements-2.js |
| naturalSource | 3418 | 8 | — | 0090-elements-2.js |
| revealAt | 3426 | 10 | — | 0090-elements-2.js |
| revealIn | 3437 | 5 | — | 0090-elements-2.js |
| inputNotes | 3474 | 74 | — | 0090-elements-2.js |
| withNotes | 3550 | 10 | — | 0090-elements-2.js |
| previewFor | 3562 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3587 | 9 | — | 0090-elements-2.js |
| previewRefs | 3599 | 9 | — | 0090-elements-2.js |
| runPreview | 3608 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3645 | 16 | — | 0090-elements-2.js |
| shownText | 3662 | 6 | — | 0090-elements-2.js |
| displayResult | 3668 | 6 | — | 0090-elements-2.js |
| copyResultText | 3676 | 5 | — | 0090-elements-2.js |
| latexOf | 3684 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3718 | 20 | — | 0090-elements-2.js |
| ungroupText | 3740 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3746 | 4 | — | 0090-elements-2.js |
| resultText | 3750 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3761 | 40 | — | 0090-elements-2.js |
| supText | 3814 | 1 | — | 0090-elements-2.js |
| topApprox | 3816 | 13 | — | 0090-elements-2.js |
| resultLines | 3830 | 7 | — | 0090-elements-2.js |
| hasUnits | 3838 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3844 | 7 | — | 0090-elements-2.js |
| numberNodes | 3854 | 41 | — | 0090-elements-2.js |
| plainInto | 3896 | 14 | — | 0090-elements-2.js |
| groupText | 3916 | 14 | — | 0090-elements-2.js |
| mathWords | 3934 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3998 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4029 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4066 | 7 | — | 0090-elements-2.js |
| showResult | 4073 | 20 | — | 0090-elements-2.js |
| showReply | 4093 | 1 | — | 0090-elements-2.js |
| fitLines | 4096 | 33 | — | 0090-elements-2.js |
| isMathWord | 4132 | 1 | — | 0090-elements-2.js |
| mathResult | 4135 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4275 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4276 | 6 | — | 0090-elements-2.js |
| localMessage | 4282 | 13 | — | 0090-elements-2.js |
| sayable | 4303 | 1 | — | 0090-elements-2.js |
| POLE | 4304 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4305 | 1 | — | 0090-elements-2.js |
| typedCall | 4307 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4311 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4322 | 1 | — | 0100-giac-1.js |
| casKind | 4326 | 4 | — | 0100-giac-1.js |
| lateReply | 4330 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4332 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4343 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4344 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4354 | 7 | — | 0100-giac-1.js |
| casHint | 4362 | 13 | — | 0100-giac-1.js |
| casLoad | 4378 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4382 | 9 | — | 0100-giac-1.js |
| casFailText | 4393 | 1 | — | 0100-giac-1.js |
| casPlain | 4400 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4401 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4406 | 6 | — | 0100-giac-1.js |
| casChecks | 4415 | 1 | — | 0100-giac-1.js |
| casSame | 4416 | 1 | — | 0100-giac-1.js |
| casClose | 4416 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4417 | 1 | — | 0100-giac-1.js |
| casCheck | 4417 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4424 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4454 | 21 | — | 0100-giac-1.js |
| casAngled | 4480 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4486 | 12 | — | 0100-giac-1.js |
| casSigned | 4501 | 9 | — | 0100-giac-1.js |
| casTry | 4511 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4657 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4680 | 64 | — | 0100-giac-1.js |
| whyNone | 4745 | 6 | — | 0100-giac-1.js |
| topArgs | 4752 | 10 | — | 0100-giac-1.js |
| orderNote | 4764 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4767 | 1 | — | 0100-giac-1.js |
| engineForm | 4768 | 1 | — | 0100-giac-1.js |
| exactAgain | 4779 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4790 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4828 | 15 | — | 0100-giac-1.js |
| quantityName | 4843 | 1 | — | 0100-giac-1.js |
| dimText | 4845 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4857 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4862 | 25 | — | 0100-giac-1.js |
| showPreview | 4895 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4907 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4908 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4909 | 36 | — | 0100-giac-1.js |
| inchHint | 4948 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4959 | 1 | — | 0100-giac-1.js |
| symbolNote | 4962 | 20 | — | 0100-giac-1.js |
| inchNote | 4982 | 11 | — | 0100-giac-1.js |
| cutMessage | 4994 | 6 | — | 0100-giac-1.js |
| commit | 5013 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5029 | 3 | — | 0100-giac-1.js |
| commitWork | 5032 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5308 | 1 | — | 0100-giac-1.js |
| keptStale | 5309 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5311 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5315 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5322 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5368 | 19 | — | 0100-giac-1.js |
| releaseKept | 5389 | 31 | kept | 0100-giac-1.js |
| keptCut | 5426 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5477 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5501 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5511 | 16 | — | 0100-giac-1.js |
| definitionMade | 5527 | 24 | — | 0100-giac-1.js |
| setInput | 5551 | 11 | — | 0100-giac-1.js |
| hasAns | 5568 | 1 | — | 0110-giac-2.js |
| ansResolved | 5569 | 14 | — | 0110-giac-2.js |
| ansAgain | 5588 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5612 | 7 | — | 0110-giac-2.js |
| announce | 5644 | 7 | — | 0110-giac-2.js |
| formBoxes | 5677 | 1 | — | 0110-giac-2.js |
| cfRow | 5679 | 1 | — | 0110-giac-2.js |
| cfCol | 5680 | 1 | — | 0110-giac-2.js |
| cfOp | 5681 | 1 | — | 0110-giac-2.js |
| cfBig | 5682 | 1 | — | 0110-giac-2.js |
| cfT | 5683 | 1 | — | 0110-giac-2.js |
| cfLbl | 5684 | 1 | — | 0110-giac-2.js |
| textWidth | 5784 | 1 | — | 0110-giac-2.js |
| cfTeX | 5786 | 1 | — | 0110-giac-2.js |
| renderTeX | 5787 | 4 | — | 0110-giac-2.js |
| scanBox | 5795 | 11 | — | 0110-giac-2.js |
| boxText | 5807 | 5 | — | 0110-giac-2.js |
| isName | 5812 | 1 | — | 0110-giac-2.js |
| asUnknown | 5815 | 5 | — | 0110-giac-2.js |
| formUnknown | 5823 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5825 | 9 | — | 0110-giac-2.js |
| formVar | 5835 | 5 | — | 0110-giac-2.js |
| formValue | 5840 | 10 | — | 0110-giac-2.js |
| eqNames | 5851 | 4 | — | 0110-giac-2.js |
| countEq | 5855 | 1 | — | 0110-giac-2.js |
| formProblems | 5857 | 36 | — | 0110-giac-2.js |
| formMissing | 5894 | 9 | — | 0110-giac-2.js |
| openForm | 5904 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6027 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6089 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6113 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6163 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6167 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6202 | 7 | — | 0110-giac-2.js |
| showCellPos | 6209 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6214 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6242 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6252 | 1 | — | 0110-giac-2.js |
| buildEquations | 6253 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6287 | 2 | — | 0110-giac-2.js |
| removeEquation | 6289 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6300 | 6 | — | 0110-giac-2.js |
| eqSide | 6307 | 5 | — | 0110-giac-2.js |
| solveExpr | 6312 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6326 | 4 | — | 0110-giac-2.js |
| closeForm | 6330 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6342 | 4 | — | 0110-giac-2.js |
| focusBox | 6349 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6358 | 11 | — | 0110-giac-2.js |
| formEnter | 6372 | 17 | — | 0110-giac-2.js |
| formChanged | 6389 | 68 | — | 0110-giac-2.js |
| revealResult | 6461 | 14 | — | 0110-giac-2.js |
| formInsert | 6476 | 17 | — | 0110-giac-2.js |
| formCalculate | 6493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6526 | 8 | — | 0110-giac-2.js |
| formRestore | 6534 | 8 | — | 0110-giac-2.js |
| formRemember | 6543 | 19 | — | 0110-giac-2.js |
| keepDraft | 6565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6570 | 5 | — | 0110-giac-2.js |
| formStep | 6576 | 14 | — | 0110-giac-2.js |
| formClear | 6590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6601 | 23 | — | 0110-giac-2.js |
| matrixCells | 6625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6648 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6665 | 11 | — | 0110-giac-2.js |
| pasteValue | 6678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6686 | 10 | — | 0110-giac-2.js |
| pastedValues | 6697 | 12 | — | 0110-giac-2.js |
| pasteText | 6711 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6717 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6822 | 27 | — | 0110-giac-2.js |
| parseBlock | 6849 | 17 | — | 0110-giac-2.js |
| formPaste | 6866 | 42 | — | 0110-giac-2.js |
| splitTop | 6910 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6921 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6964 | 9 | — | 0110-giac-2.js |
| hasX | 6979 | 1 | — | 0110-giac-2.js |
| r6 | 6980 | 1 | — | 0110-giac-2.js |
| eqVars | 6981 | 4 | — | 0110-giac-2.js |
| formGraphable | 6985 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7005 | 12 | — | 0110-giac-2.js |
| around | 7017 | 1 | — | 0110-giac-2.js |
| pairText | 7018 | 1 | — | 0110-giac-2.js |
| formGraph | 7019 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7103 | 11 | — | 0120-giac-3.js |
| plotSystem | 7115 | 15 | — | 0120-giac-3.js |
| matrixRows | 7141 | 15 | — | 0120-giac-3.js |
| graphRoute | 7156 | 39 | — | 0120-giac-3.js |
| graphOf | 7195 | 23 | — | 0120-giac-3.js |
| graphLabel | 7219 | 2 | — | 0120-giac-3.js |
| plottable | 7226 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7235 | 1 | — | 0120-giac-3.js |
| beforeClose | 7237 | 4 | — | 0120-giac-3.js |
| selectBox | 7243 | 17 | — | 0120-giac-3.js |
| firstPart | 7262 | 1 | — | 0120-giac-3.js |
| referenceParts | 7276 | 1 | — | 0120-giac-3.js |
| referenceText | 7277 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7278 | 1 | — | 0120-giac-3.js |
| lineRefs | 7280 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7281 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7308 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7310 | 20 | — | 0120-giac-3.js |
| putAns | 7333 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7344 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7346 | 1 | — | 0120-giac-3.js |
| rowValue | 7377 | 8 | — | 0120-giac-3.js |
| insertText | 7388 | 1 | — | 0120-giac-3.js |
| wrapValue | 7389 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7392 | 7 | — | 0120-giac-3.js |
| roundHowText | 7400 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7406 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7412 | 1 | — | 0120-giac-3.js |
| sureZeros | 7417 | 5 | — | 0120-giac-3.js |
| farFrom | 7423 | 8 | — | 0120-giac-3.js |
| halfUlp | 7432 | 1 | — | 0120-giac-3.js |
| keptValue | 7440 | 7 | — | 0120-giac-3.js |
| applyUnc | 7449 | 1 | — | 0120-giac-3.js |
| settlePM | 7454 | 1 | — | 0120-giac-3.js |
| settleUnc | 7459 | 22 | — | 0120-giac-3.js |
| pmRight | 7498 | 1 | — | 0120-giac-3.js |
| lossKind | 7499 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7514 | 1 | — | 0120-giac-3.js |
| lossFound | 7517 | 18 | — | 0120-giac-3.js |
| settleLoss | 7537 | 34 | — | 0120-giac-3.js |
| lossPreview | 7573 | 6 | — | 0120-giac-3.js |
| decParts | 7581 | 1 | — | 0120-giac-3.js |
| sigDigits | 7583 | 1 | — | 0120-giac-3.js |
| roundSig | 7585 | 1 | — | 0120-giac-3.js |
| decAgree | 7587 | 1 | — | 0120-giac-3.js |
| curPrecision | 7589 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7593 | 1 | — | 0120-giac-3.js |
| ansBack | 7609 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7627 | 1 | — | 0120-giac-3.js |
| bigGet | 7633 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7636 | 1 | — | 0120-giac-3.js |
| bigTried | 7637 | 1 | — | 0120-giac-3.js |
| hpGet | 7638 | 1 | — | 0120-giac-3.js |
| selUnc | 7642 | 5 | — | 0120-giac-3.js |
| lineUsable | 7648 | 1 | — | 0120-giac-3.js |
| refApprox | 7650 | 6 | — | 0120-giac-3.js |
| refineRefs | 7660 | 36 | — | 0120-giac-3.js |
| askExact | 7702 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7710 | 10 | — | 0120-giac-3.js |
| knowSure | 7722 | 26 | — | 0120-giac-3.js |
| sureRefs | 7749 | 1 | — | 0120-giac-3.js |
| lineAgain | 7755 | 1 | — | 0120-giac-3.js |
| ungrouped | 7756 | 1 | — | 0120-giac-3.js |
| bigExact | 7757 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7798 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7810 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7816 | 4 | — | 0120-giac-3.js |
| insertResult | 7821 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7859 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7868 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7870 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7876 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7877 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7885 | 1 | — | 0120-giac-3.js |
| renderHistory | 7893 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7932 | 4 | — | 0120-giac-3.js |
| drawOlder | 7936 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7951 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7955 | 12 | — | 0120-giac-3.js |
| historyItem | 7968 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8031 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8057 | 16 | — | 0120-giac-3.js |
| oneItems | 8079 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8080 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8081 | 11 | — | 0120-giac-3.js |
| oneLines | 8092 | 14 | — | 0120-giac-3.js |
| edgeFade | 8108 | 6 | — | 0120-giac-3.js |
| fadeSel | 8118 | 1 | — | 0120-giac-3.js |
| fadesIn | 8119 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8132 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8141 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8167 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8218 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8219 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8227 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8261 | 93 | — | 0120-giac-3.js |
| functionOfX | 8357 | 8 | — | 0120-giac-3.js |
| outerParens | 8366 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8385 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8444 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8454 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8464 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8477 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8481 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8493 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8495 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8508 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8511 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8531 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8537 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8538 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8545 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8575 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8576 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8580 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8598 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8716 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8763 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8949 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9011 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9043 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9064 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10178 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10192 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10202 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10224 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10236 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10246 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10308 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10348 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10477 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10519 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10526 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10527 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10539 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10540 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10541 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10542 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10548 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10574 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10582 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10648 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10690 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10699 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10708 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10717 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10727 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10741 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10757 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10762 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10774 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10775 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10777 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10780 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10786 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10799 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10800 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10802 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10809 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10827 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10838 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10843 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10857 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10872 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10886 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10887 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10936 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10938 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10981 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10999 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11007 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11028 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11029 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11041 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11057 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11091 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11105 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11258 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11267 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11285 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11294 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11315 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11321 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11342 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11348 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11358 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11373 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11405 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11410 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11449 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11478 | 17 | — | 0150-a-line-of-the.js |
| panel | 11497 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11542 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11615 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11623 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11644 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11649 | 14 | — | 0160-examples.js |
| runStarter | 11663 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11673 | 1 | — | 0160-examples.js |
| useExample | 11815 | 5 | — | 0160-examples.js |
| openExamples | 11820 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11854 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11889 | 7 | — | 0170-catalogs.js |
| catName | 11933 | 1 | — | 0170-catalogs.js |
| openCatalog | 12052 | 73 | — | 0170-catalogs.js |
| catalogRow | 12125 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12159 | 11 | — | 0170-catalogs.js |
| useItem | 12170 | 5 | — | 0170-catalogs.js |
| unitText | 12212 | 5 | — | 0170-catalogs.js |
| loadSugData | 12217 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12224 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12252 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12268 | 15 | — | 0170-catalogs.js |
| unitsIn | 12285 | 14 | — | 0170-catalogs.js |
| unitNote | 12299 | 1 | — | 0170-catalogs.js |
| conversionChips | 12334 | 13 | — | 0170-catalogs.js |
| nameChips | 12349 | 40 | — | 0170-catalogs.js |
| unitCategory | 12390 | 4 | — | 0170-catalogs.js |
| showSuggest | 12394 | 11 | — | 0170-catalogs.js |
| applySuggest | 12406 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12427 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12469 | 62 | — | 0170-catalogs.js |
| argContext | 12536 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12554 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12590 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12618 | 1 | — | 0180-plot.js |
| topParts | 12620 | 12 | — | 0180-plot.js |
| topEquals | 12633 | 9 | — | 0180-plot.js |
| polarText | 12643 | 1 | — | 0180-plot.js |
| lineItems | 12645 | 28 | — | 0180-plot.js |
| equal2dKey | 12677 | 1 | — | 0180-plot.js |
| equal2dFor | 12678 | 9 | — | 0180-plot.js |
| plotItems | 12687 | 7 | — | 0180-plot.js |
| itemDefines | 12697 | 1 | — | 0180-plot.js |
| boxKind | 12712 | 1 | — | 0180-plot.js |
| tRange | 12714 | 1 | — | 0180-plot.js |
| sampleCurve | 12716 | 27 | — | 0180-plot.js |
| marchCells | 12745 | 48 | — | 0180-plot.js |
| gridAxis | 12793 | 1 | — | 0180-plot.js |
| computeImplicit | 12795 | 50 | — | 0180-plot.js |
| implicitWindow | 12846 | 8 | — | 0180-plot.js |
| shownExpr | 12857 | 1 | — | 0180-plot.js |
| setItems | 12858 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12898 | 1 | — | 0190-sliders.js |
| sliderLetters | 12900 | 10 | — | 0190-sliders.js |
| withSliders | 12911 | 7 | — | 0190-sliders.js |
| sliderOf | 12921 | 9 | — | 0190-sliders.js |
| sliderSet | 12930 | 5 | — | 0190-sliders.js |
| sliderValues | 12935 | 5 | — | 0190-sliders.js |
| sliderShown | 12940 | 1 | — | 0190-sliders.js |
| sliderBox | 12943 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13071 | 22 | — | 0190-sliders.js |
| sliderGif | 13095 | 39 | — | 0190-sliders.js |
| frameWithBand | 13135 | 12 | — | 0190-sliders.js |
| closedCurve | 13149 | 6 | — | 0190-sliders.js |
| selfCrossings | 13161 | 35 | — | 0190-sliders.js |
| crossesItself | 13196 | 38 | — | 0190-sliders.js |
| overlapShare | 13237 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13273 | 1 | — | 0190-sliders.js |
| curveValue | 13274 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13290 | 23 | — | 0190-sliders.js |
| computeCurves | 13313 | 12 | — | 0190-sliders.js |
| curvesBox | 13326 | 8 | — | 0190-sliders.js |
| drawCurves | 13334 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13354 | 10 | — | 0190-sliders.js |
| openPlot | 13364 | 207 | — | 0190-sliders.js |
| openPlotWith | 13579 | 30 | — | 0190-sliders.js |
| askEngine | 13614 | 4 | — | 0190-sliders.js |
| askNumber | 13623 | 4 | — | 0190-sliders.js |
| askText | 13629 | 1 | — | 0190-sliders.js |
| withoutC | 13633 | 8 | — | 0190-sliders.js |
| applyPending | 13642 | 45 | — | 0190-sliders.js |
| compute | 13687 | 98 | — | 0190-sliders.js |
| autoView | 13785 | 50 | — | 0190-sliders.js |
| ctlRoom | 13836 | 4 | — | 0190-sliders.js |
| withoutRoom | 13841 | 5 | — | 0190-sliders.js |
| gifRoom | 13847 | 5 | — | 0190-sliders.js |
| niceStep | 13852 | 6 | — | 0190-sliders.js |
| engineNum | 13860 | 3 | — | 0190-sliders.js |
| fmt | 13864 | 7 | — | 0190-sliders.js |
| gridValues | 13873 | 8 | — | 0190-sliders.js |
| viewOk | 13882 | 4 | — | 0190-sliders.js |
| draw | 13886 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13997 | 27 | — | 0190-sliders.js |
| shortValue | 14026 | 10 | — | 0190-sliders.js |
| zoom | 14036 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14067 | 134 | — | 0190-sliders.js |
| showPoint | 14201 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14227 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14275 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14276 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14281 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14297 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14301 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14302 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14317 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14346 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14356 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14377 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14429 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14436 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14440 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14451 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14462 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14472 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14498 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14514 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14535 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14542 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14549 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14568 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14586 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14588 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14601 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14630 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14635 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14658 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14678 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14701 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14707 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14714 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14733 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14764 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14776 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14789 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14791 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14796 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14802 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14803 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14805 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14806 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14813 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14824 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14852 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14920 | 62 | — | 0230-area.js |
| syncAreaBox | 14983 | 8 | — | 0230-area.js |
| setAreaOpen | 14993 | 11 | — | 0230-area.js |
| revToggled | 15006 | 11 | — | 0230-area.js |
| revFailed | 15025 | 6 | — | 0230-area.js |
| revLit | 15031 | 1 | — | 0230-area.js |
| revTo3d | 15032 | 25 | — | 0230-area.js |
| revHint | 15059 | 13 | — | 0230-area.js |
| revReady | 15074 | 7 | — | 0230-area.js |
| buildShapes | 15085 | 27 | — | 0230-area.js |
| buildShapes2d | 15112 | 1 | — | 0230-area.js |
| drawShape2d | 15115 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15127 | 23 | — | 0230-area.js |
| areaG | 15150 | 1 | — | 0230-area.js |
| areaTyped | 15154 | 1 | — | 0230-area.js |
| areaPairChanged | 15155 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15227 | 16 | — | 0230-area.js |
| findCrossings | 15247 | 35 | — | 0230-area.js |
| crossingsOver | 15285 | 12 | — | 0230-area.js |
| niceNumber | 15299 | 14 | — | 0230-area.js |
| short | 15313 | 1 | — | 0230-area.js |
| numberPart | 15315 | 4 | — | 0230-area.js |
| splitRoots | 15320 | 8 | — | 0230-area.js |
| computeArea | 15331 | 11 | — | 0230-area.js |
| areaNotDrawn | 15343 | 10 | — | 0230-area.js |
| areaKey | 15354 | 4 | — | 0230-area.js |
| showAreaMode | 15358 | 7 | — | 0230-area.js |
| setAreaMode | 15365 | 11 | — | 0230-area.js |
| revealArea | 15377 | 9 | — | 0230-area.js |
| computeAreaOnly | 15387 | 75 | — | 0230-area.js |
| seriesY | 15464 | 11 | — | 0230-area.js |
| drawArea | 15475 | 88 | — | 0230-area.js |
| fmtK | 15564 | 5 | — | 0230-area.js |
| revState | 15570 | 4 | — | 0230-area.js |
| revUndoable | 15574 | 12 | — | 0230-area.js |
| revRestore | 15586 | 7 | — | 0230-area.js |
| revOpen | 15594 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15613 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15614 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15616 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15621 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15633 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15636 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15651 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15685 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15692 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15700 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15721 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15731 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15735 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15790 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15792 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15930 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15957 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16039 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16183 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16215 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16228 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16244 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16245 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16247 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16259 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16272 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16279 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16283 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16294 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16500 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16517 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16682 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16700 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16703 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16727 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16747 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16754 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16779 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16792 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16858 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16971 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17006 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17019 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17049 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17071 | 1 | — | 0260-volume.js |
| shapeTo3d | 17073 | 7 | — | 0260-volume.js |
| buildVolume3d | 17080 | 143 | — | 0260-volume.js |
| volumeAuto | 17225 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17237 | 6 | — | 0260-volume.js |
| drawSphere | 17245 | 26 | — | 0260-volume.js |
| clearVolume | 17272 | 8 | — | 0260-volume.js |
| setVolumeShade | 17282 | 15 | — | 0260-volume.js |
| solidNow | 17305 | 7 | — | 0260-volume.js |
| showSolidValues | 17312 | 17 | — | 0260-volume.js |
| solidRefresh | 17330 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17335 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17342 | 30 | — | 0260-volume.js |
| volumeSetup | 17373 | 10 | — | 0260-volume.js |
| realRegion | 17393 | 10 | — | 0260-volume.js |
| findRealRegion | 17403 | 58 | — | 0260-volume.js |
| signChanges | 17462 | 9 | — | 0260-volume.js |
| polar | 17471 | 1 | — | 0260-volume.js |
| regionExpr | 17474 | 6 | — | 0260-volume.js |
| regionNumeric | 17482 | 10 | — | 0260-volume.js |
| regionDigits | 17493 | 1 | — | 0260-volume.js |
| regionExact | 17499 | 1 | — | 0260-volume.js |
| regionIntegral | 17502 | 9 | — | 0260-volume.js |
| aboutValue | 17512 | 1 | — | 0260-volume.js |
| computeVolume | 17515 | 32 | — | 0260-volume.js |
| encOffer | 17550 | 9 | — | 0260-volume.js |
| computeSurface | 17561 | 64 | — | 0260-volume.js |
| encD | 17648 | 1 | — | 0260-volume.js |
| encGrid | 17650 | 5 | — | 0260-volume.js |
| encParts | 17656 | 22 | — | 0260-volume.js |
| encEdge | 17680 | 14 | — | 0260-volume.js |
| nearSimples | 17695 | 12 | — | 0260-volume.js |
| nearSimple | 17707 | 1 | — | 0260-volume.js |
| shiftSq | 17709 | 1 | — | 0260-volume.js |
| encValues | 17711 | 1 | — | 0260-volume.js |
| encRound | 17713 | 39 | — | 0260-volume.js |
| encRect | 17754 | 33 | — | 0260-volume.js |
| encSum | 17789 | 28 | — | 0260-volume.js |
| encNumeric | 17819 | 6 | — | 0260-volume.js |
| encText | 17826 | 12 | — | 0260-volume.js |
| encExpr | 17840 | 13 | — | 0260-volume.js |
| encIntegral | 17855 | 20 | — | 0260-volume.js |
| encRegion | 17878 | 34 | — | 0260-volume.js |
| computeEnclosed | 17913 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18003 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18004 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18017 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18029 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18050 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18052 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18152 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18225 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18242 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18242 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18244 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18251 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18266 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18274 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18280 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18314 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18324 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18336 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18420 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18426 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18435 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18507 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18509 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18518 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18543 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18574 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18640 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18660 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18673 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18684 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18685 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18691 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18741 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18742 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18748 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18772 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18781 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18812 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18819 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18822 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18829 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18847 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18851 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18875 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18882 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18887 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18888 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19072 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19085 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19135 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19143 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19159 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19193 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19211 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19212 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19219 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19225 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19237 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19242 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19257 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19276 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19297 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19347 | 10 | — | 0290-3d-plot-1.js |
| labText | 19358 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19361 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19362 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19373 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19388 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19393 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19412 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19427 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19456 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19458 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19460 | 1 | — | 0290-3d-plot-1.js |
| digits | 19462 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19472 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19476 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19483 | 29 | — | 0290-3d-plot-1.js |
| digText | 19513 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19522 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19524 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19526 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19530 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19542 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19622 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19631 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19647 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19654 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19827 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19854 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19883 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19904 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19916 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19929 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19942 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20000 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20003 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20032 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20110 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20141 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20182 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20227 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20234 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20240 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20249 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20254 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20260 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20261 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20262 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20266 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20267 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20268 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20276 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20328 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20352 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20409 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20439 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20470 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20494 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20501 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20556 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20563 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20774 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20793 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20836 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20839 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20840 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20842 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20846 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20852 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20967 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21016 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21036 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21171 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21184 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21241 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21362 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21527 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21570 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21770 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21791 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21793 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21804 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21823 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21854 | 1 | — | 0310-3d-plot-3.js |
| pp | 21856 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21859 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21866 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21876 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21883 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21921 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21961 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21969 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21976 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22006 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22008 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22015 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22032 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22046 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22121 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22236 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22306 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22335 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22388 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22413 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22472 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22484 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22736 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22740 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23523 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23536 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23557 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23588 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23809 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23811 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23820 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23821 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23826 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23827 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23833 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23845 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23891 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23905 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23925 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23948 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23972 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23993 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24008 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24028 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24054 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24064 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24088 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24101 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24127 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24664 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24670 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24672 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24691 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24749 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24753 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24759 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24767 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24779 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24983 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24986 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24989 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24990 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24991 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25017 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25024 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25036 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25045 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25065 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25088 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25094 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25098 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25117 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25155 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25199 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25233 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25235 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25236 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25242 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25244 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25256 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25269 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25281 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25292 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25311 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25324 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25346 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25353 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25365 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25370 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25415 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25443 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25458 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25495 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25563 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25783 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25808 | 14 | — | 0380-user-definitions.js |
| noteNames | 25823 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25839 | 27 | — | 0380-user-definitions.js |
| renameDef | 25870 | 9 | — | 0380-user-definitions.js |
| defsNow | 25880 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25886 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25902 | 1 | — | 0380-user-definitions.js |
| openDefs | 25903 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26047 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26055 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26074 | 9 | — | 0390-exchange-rates.js |
| openRates | 26083 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26117 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26127 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26128 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26137 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26148 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26158 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26202 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26223 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26235 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26248 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26261 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26262 | 28 | — | 0400-history-search-selection.js |
| selKey | 26295 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26296 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26320 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26345 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26353 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26382 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26390 | 12 | — | 0400-history-search-selection.js |
| selMore | 26402 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26475 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26480 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26492 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26493 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26509 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26518 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26543 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26568 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26582 | 7 | — | 0410-memory-keys.js |
| showMemory | 26589 | 9 | — | 0410-memory-keys.js |
| memOp | 26604 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26621 | 3 | — | 0410-memory-keys.js |
| memAdd | 26624 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26679 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26684 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26701 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26711 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26717 | 5 | — | 0420-what-is-new.js |
| closeNews | 26724 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26725 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26776 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26799 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26800 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26803 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26814 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26816 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26845 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26855 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26860 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26869 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26919 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26921 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26937 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26946 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26955 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26973 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26995 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27013 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27022 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27039 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27042 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27048 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27057 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27067 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27078 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27102 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27123 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27124 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27138 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27144 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27150 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27165 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27269 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27276 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27304 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27310 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27319 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27326 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27333 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27335 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27341 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27346 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27351 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27352 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27353 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27362 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27367 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27378 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27385 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27409 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27412 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27429 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27460 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27467 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27470 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27473 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27477 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27488 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27507 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27726 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27744 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27746 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27754 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27757 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27766 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27773 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27780 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27808 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27809 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27813 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27825 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27839 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27901 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27934 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28022 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28035 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28068 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28132 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28134 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28172 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28203 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28225 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28284 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28294 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28304 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28402 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28476 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28525 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28599 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28639 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28645 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28703 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28710 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28712 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28732 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28733 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28739 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28740 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28786 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28805 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28811 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28817 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28863 | 1 | — | 0450-conversion.js |
| fuelFrom | 28864 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28867 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28886 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28888 | 5 | — | 0460-statistics-1.js |
| statNum | 28894 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28909 | 5 | — | 0460-statistics-1.js |
| statVal | 28918 | 4 | — | 0460-statistics-1.js |
| statPlain | 28930 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28941 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28953 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28965 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28978 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28985 | 4 | — | 0460-statistics-1.js |
| statMedian | 28995 | 1 | — | 0460-statistics-1.js |
| statSum | 28999 | 5 | — | 0460-statistics-1.js |
| statOne | 29005 | 17 | — | 0460-statistics-1.js |
| allSame | 29025 | 1 | — | 0460-statistics-1.js |
| statLine | 29028 | 17 | — | 0460-statistics-1.js |
| statR2 | 29047 | 10 | — | 0460-statistics-1.js |
| statModels | 29058 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29177 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29190 | 18 | — | 0460-statistics-1.js |
| slipKey | 29236 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29238 | 155 | — | 0460-statistics-1.js |
| importDecode | 29408 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29425 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29446 | 7 | — | 0460-statistics-1.js |
| importParse | 29454 | 33 | — | 0460-statistics-1.js |
| importFailText | 29487 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29498 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29513 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29588 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29612 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29618 | 2 | — | 0460-statistics-1.js |
| noteWord | 29622 | 1 | — | 0460-statistics-1.js |
| noteUses | 29624 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29638 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30312 | 9 | — | 0460-statistics-1.js |
| DISTS | 30322 | 7 | — | 0460-statistics-1.js |
| distCheck | 30331 | 7 | — | 0460-statistics-1.js |
| distPdf | 30339 | 14 | — | 0460-statistics-1.js |
| distMoments | 30374 | 7 | — | 0470-statistics-2.js |
| distRange | 30381 | 8 | — | 0470-statistics-2.js |
| distExpr | 30395 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30412 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30455 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30483 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30499 | 8 | — | 0470-statistics-2.js |
| tickNum | 30507 | 1 | — | 0470-statistics-2.js |
| binStep | 30511 | 10 | — | 0470-statistics-2.js |
| statPoly | 30522 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30543 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30545 | 1 | — | 0470-statistics-2.js |
| statsNow | 30551 | 1 | — | 0470-statistics-2.js |
| statsWith | 30558 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30570 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30593 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30607 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31345 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31732 | 1 | — | 0480-tools-1.js |
| toolMatches | 31733 | 6 | — | 0480-tools-1.js |
| toolTexts | 31744 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31757 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31766 | 4 | — | 0480-tools-1.js |
| toolMoment | 31775 | 1 | — | 0480-tools-1.js |
| toolCopy | 31776 | 1 | — | 0480-tools-1.js |
| toolKeep | 31777 | 1 | — | 0480-tools-1.js |
| toolMemo | 31779 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31780 | 1 | — | 0480-tools-1.js |
| itApi | 31781 | 8 | — | 0480-tools-1.js |
| loadCAD | 31790 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31796 | 4 | — | 0480-tools-1.js |
| cadApi | 31800 | 12 | — | 0480-tools-1.js |
| openCAD | 31812 | 4 | — | 0480-tools-1.js |
| pickCad | 31818 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31843 | 8 | — | 0480-tools-1.js |
| cadArrived | 31851 | 26 | — | 0480-tools-1.js |
| loadAR | 31878 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31881 | 4 | — | 0480-tools-1.js |
| arApi | 31887 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31894 | 3 | — | 0480-tools-1.js |
| loadTech | 31900 | 4 | — | 0480-tools-1.js |
| jsonOf | 31904 | 1 | — | 0480-tools-1.js |
| techApi | 31905 | 23 | — | 0480-tools-1.js |
| openTech | 31928 | 3 | — | 0480-tools-1.js |
| addToolLine | 31933 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31947 | 1 | — | 0480-tools-1.js |
| itKindOf | 31952 | 15 | — | 0480-tools-1.js |
| itWork | 31967 | 4 | — | 0480-tools-1.js |
| itPreview | 31972 | 8 | — | 0480-tools-1.js |
| itCommit | 31981 | 8 | — | 0480-tools-1.js |
| updateItBand | 31992 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32008 | 3 | — | 0480-tools-1.js |
| useTool | 32011 | 11 | — | 0480-tools-1.js |
| toolRow | 32022 | 5 | — | 0480-tools-1.js |
| openTools | 32027 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32093 | 2 | — | 0480-tools-1.js |
| PV | 32096 | 23 | — | 0480-tools-1.js |
| PHYS | 32121 | 144 | — | 0480-tools-1.js |
| sigDigits | 32266 | 8 | — | 0480-tools-1.js |
| sigRound | 32276 | 13 | — | 0480-tools-1.js |
| unitShow | 32290 | 1 | — | 0480-tools-1.js |
| supNum | 32291 | 1 | — | 0480-tools-1.js |
| unitDim | 32294 | 8 | — | 0480-tools-1.js |
| physValue | 32304 | 15 | — | 0480-tools-1.js |
| physParse | 32320 | 6 | — | 0480-tools-1.js |
| physSolve | 32327 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32368 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32569 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32570 | 1 | — | 0480-tools-1.js |
| prRng | 32573 | 5 | — | 0480-tools-1.js |
| prGcd | 32578 | 1 | — | 0480-tools-1.js |
| prQ | 32579 | 1 | — | 0480-tools-1.js |
| prQtext | 32580 | 1 | — | 0480-tools-1.js |
| prPoly | 32583 | 9 | — | 0480-tools-1.js |
| prMake | 32593 | 75 | — | 0480-tools-1.js |
| prSteps | 32669 | 1 | — | 0480-tools-1.js |
| prAsk | 32670 | 6 | — | 0480-tools-1.js |
| prAnswer | 32677 | 8 | — | 0480-tools-1.js |
| prParts | 32686 | 7 | — | 0480-tools-1.js |
| prJudge | 32694 | 23 | — | 0480-tools-1.js |
| prHint | 32718 | 11 | — | 0480-tools-1.js |
| prRedo | 32729 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32730 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32731 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32735 | 2 | — | 0480-tools-1.js |
| prIsIT | 32737 | 1 | — | 0480-tools-1.js |
| prSub | 32738 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32739 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32740 | 76 | — | 0480-tools-1.js |
| prAskIT | 32816 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32842 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32854 | 18 | — | 0480-tools-1.js |
| prHintIT | 32873 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32901 | 32 | — | 0480-tools-1.js |
| itGoName | 33049 | 6 | — | 0490-tools-2.js |
| itGo | 33055 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33060 | 23 | — | 0490-tools-2.js |
| openITIndex | 33083 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33097 | 13 | — | 0490-tools-2.js |
| prPrint | 33110 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33120 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33230 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33314 | 1 | — | 0490-tools-2.js |
| cardOf | 33323 | 1 | — | 0490-tools-2.js |
| levelName | 33324 | 1 | — | 0490-tools-2.js |
| openLearn | 33325 | 30 | — | 0490-tools-2.js |
| cardGraph | 33356 | 34 | — | 0490-tools-2.js |
| cardExample | 33394 | 18 | — | 0490-tools-2.js |
| cardSection | 33412 | 1 | — | 0490-tools-2.js |
| symLearned | 33429 | 1 | — | 0490-tools-2.js |
| symDictInto | 33430 | 26 | — | 0490-tools-2.js |
| symExample | 33460 | 7 | — | 0490-tools-2.js |
| symSlider | 33468 | 25 | — | 0490-tools-2.js |
| openSymCard | 33494 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33521 | 33 | — | 0490-tools-2.js |
| openCard | 33555 | 34 | — | 0490-tools-2.js |
| autoArgs | 33590 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33600 | 27 | — | 0490-tools-2.js |
| keyWhere | 33631 | 8 | — | 0490-tools-2.js |
| howShown | 33639 | 1 | — | 0490-tools-2.js |
| howGo | 33640 | 1 | — | 0490-tools-2.js |
| howRow | 33641 | 9 | — | 0490-tools-2.js |
| cardForLine | 33651 | 24 | — | 0490-tools-2.js |
| cardKeys | 33676 | 1 | — | 0490-tools-2.js |
| cardHow | 33681 | 7 | — | 0490-tools-2.js |
| lsE | 33689 | 1 | — | 0490-tools-2.js |
| lsS | 33690 | 1 | — | 0490-tools-2.js |
| ownText | 33692 | 1 | — | 0490-tools-2.js |
| lessonFill | 33703 | 10 | — | 0490-tools-2.js |
| prHow | 33715 | 1 | — | 0490-tools-2.js |
| unitSheet | 33718 | 10 | — | 0490-tools-2.js |
| newestLine | 33731 | 1 | — | 0490-tools-2.js |
| openToolId | 33732 | 1 | — | 0490-tools-2.js |
| open3dTry | 33733 | 7 | — | 0490-tools-2.js |
| needLine | 33740 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33741 | 36 | — | 0490-tools-2.js |
| openAppCard | 33777 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33796 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33801 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33809 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33821 | 8 | — | 0500-lists.js |
| openLists | 33829 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33839 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33906 | 2 | — | 0510-result-actions.js |
| copyActs | 33908 | 1 | — | 0510-result-actions.js |
| valueSheet | 33909 | 6 | — | 0510-result-actions.js |
| resultSheet | 33923 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33936 | 7 | — | 0510-result-actions.js |
| keepResult | 33950 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34123 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34328 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34365 | 11 | — | 0520-settings.js |
| fitBar | 34382 | 8 | — | 0520-settings.js |
| fitEntry | 34400 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34416 | 10 | — | 0520-settings.js |
| precisionSheet | 34427 | 14 | — | 0520-settings.js |
| cycle | 34441 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34467 | 5 | — | 0530-about.js |
| shareApp | 34473 | 6 | — | 0530-about.js |
| sendFeedback | 34481 | 9 | — | 0530-about.js |
| openAbout | 34490 | 51 | — | 0530-about.js |
| loadLicenses | 34542 | 10 | — | 0530-about.js |
| openLicenses | 34552 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34582 | 1 | — | 0540-pro.js |
| proPrompt | 34588 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34625 | 5 | — | 0540-pro.js |
| openTerms | 34633 | 1 | — | 0540-pro.js |
| cautionLine | 34639 | 4 | — | 0540-pro.js |
| joinSentences | 34644 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34649 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34661 | 1 | — | 0540-pro.js |
| PRO_LINE | 34663 | 24 | — | 0540-pro.js |
| PRO_INFO | 34688 | 32 | — | 0540-pro.js |
| proFeatures | 34724 | 7 | — | 0540-pro.js |
| proIco | 34754 | 6 | — | 0540-pro.js |
| freeFeatures | 34761 | 6 | — | 0540-pro.js |
| openPro | 34767 | 7 | — | 0540-pro.js |
| proStrip | 34778 | 18 | — | 0540-pro.js |
| fillPro | 34796 | 78 | — | 0540-pro.js |
| buyPro | 34874 | 4 | — | 0540-pro.js |
| restorePro | 34878 | 5 | — | 0540-pro.js |
| proChanged | 34884 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34900 | 30 | — | 0550-export.js |
| plainNumber | 34935 | 4 | — | 0550-export.js |
| clearHistImport | 34947 | 4 | histImport | 0550-export.js |
| importHistory | 34951 | 6 | histImport | 0550-export.js |
| csvContext | 34972 | 6 | — | 0550-export.js |
| readContext | 34978 | 13 | — | 0550-export.js |
| mapSnapshot | 34991 | 1 | — | 0550-export.js |
| fitFormOk | 34996 | 1 | — | 0550-export.js |
| histArith | 34997 | 1 | — | 0550-export.js |
| histValueOk | 34998 | 1 | — | 0550-export.js |
| saysExact | 35001 | 1 | — | 0550-export.js |
| keptValueOk | 35002 | 1 | — | 0550-export.js |
| histDec | 35010 | 1 | — | 0550-export.js |
| histKindCell | 35018 | 1 | — | 0550-export.js |
| histValueCell | 35025 | 1 | — | 0550-export.js |
| histSolFits | 35028 | 9 | — | 0550-export.js |
| histValueFits | 35040 | 21 | — | 0550-export.js |
| histToolFromFile | 35065 | 15 | — | 0550-export.js |
| withZeros | 35082 | 1 | — | 0550-export.js |
| histKeyExpr | 35083 | 1 | — | 0550-export.js |
| histFromComma | 35085 | 7 | — | 0550-export.js |
| histFromFile | 35096 | 6 | — | 0550-export.js |
| histExprFromFile | 35105 | 4 | — | 0550-export.js |
| histMinute | 35111 | 1 | — | 0550-export.js |
| histFileSame | 35124 | 23 | — | 0550-export.js |
| histAnswerKey | 35150 | 6 | — | 0550-export.js |
| histSameLine | 35159 | 2 | — | 0550-export.js |
| renumberRead | 35165 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35180 | 6 | — | 0550-export.js |
| parseHistoryFile | 35187 | 91 | — | 0550-export.js |
| histCsvKey | 35303 | 1 | — | 0550-export.js |
| readHistoryFile | 35312 | 85 | histPinned | 0550-export.js |
| historyFileText | 35401 | 1 | — | 0550-export.js |
| exportHistory | 35404 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35435 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35440 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35448 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35458 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35464 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35473 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35491 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35521 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35544 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35551 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35586 | 7 | — | 0570-back-pause.js |
| resetKeys | 35597 | 5 | — | 0570-back-pause.js |
| resetSheet | 35602 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35627 | 12 | — | 0570-back-pause.js |
| undoReady | 35641 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35645 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35647 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35650 | 7 | — | 0570-back-pause.js |
| resetAll | 35657 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35687 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35696 | 23 | — | 0570-back-pause.js |
| defsOf | 35719 | 1 | — | 0570-back-pause.js |
| namesGone | 35721 | 10 | — | 0570-back-pause.js |
| putBackLater | 35734 | 7 | — | 0570-back-pause.js |
| lostSheet | 35743 | 10 | — | 0570-back-pause.js |
| resetUndo | 35753 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35814 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35823 | 4 | — | 0570-back-pause.js |
| plainObj | 35827 | 1 | — | 0570-back-pause.js |
| keptInner | 35829 | 1 | — | 0570-back-pause.js |
| nameOk | 35831 | 1 | — | 0570-back-pause.js |
| textOk | 35832 | 1 | — | 0570-back-pause.js |
| defVarOk | 35833 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35834 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35837 | 2 | — | 0570-back-pause.js |
| backupValue | 35840 | 57 | — | 0570-back-pause.js |
| backupCheck | 35900 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35949 | 4 | — | 0570-back-pause.js |
| utf8Size | 35974 | 10 | — | 0570-back-pause.js |
| megabytes | 35984 | 1 | — | 0570-back-pause.js |
| groupedInt | 35985 | 1 | — | 0570-back-pause.js |
| backupOver | 35987 | 35 | — | 0570-back-pause.js |
| backupData | 36023 | 24 | — | 0570-back-pause.js |
| backupExport | 36047 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36084 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36098 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36116 | 13 | — | 0570-back-pause.js |
| backupArrived | 36130 | 7 | — | 0570-back-pause.js |
| backupSheet | 36138 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36168 | 1 | — | 0570-back-pause.js |
| defineEach | 36170 | 12 | — | 0570-back-pause.js |
| backupApply | 36182 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36233 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36234 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36267 | 3 | — | 0580-boot.js |
| activeSkin | 36270 | 1 | — | 0580-boot.js |
| skinFace | 36272 | 6 | — | 0580-boot.js |
| openSettingAt | 36279 | 8 | — | 0580-boot.js |
| openThemes | 36288 | 5 | — | 0580-boot.js |
| closeSkinTip | 36298 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36299 | 21 | skinTip | 0580-boot.js |
| tellBars | 36323 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36333 | 7 | — | 0580-boot.js |
| addKeyHint | 36341 | 4 | — | 0580-boot.js |
| syncKeyHints | 36345 | 6 | — | 0580-boot.js |
| fitKeyHints | 36353 | 13 | — | 0580-boot.js |
| applyTheme | 36367 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36398 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36422 | 20 | — | 0580-boot.js |
| chooseLanguage | 36445 | 5 | — | 0580-boot.js |
| langAutoLabel | 36451 | 5 | — | 0580-boot.js |
| langAutoNote | 36456 | 1 | — | 0580-boot.js |
| setLanguage | 36457 | 25 | — | 0580-boot.js |
| boot | 36506 | 28 | — | 0580-boot.js |
| startupMark | 36539 | 8 | — | 0580-boot.js |
| startEngine | 36547 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
