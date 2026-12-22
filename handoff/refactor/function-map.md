# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,698、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22876 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30684 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29713 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24262 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5212 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22620 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27571 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25690 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34193 | 205 | settings | 0520-settings.js |
| openPlot | 13508 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16426 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24907 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21706 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32442 | 193 | tools | 0480-tools-1.js |
| openWhole | 8946 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19020 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31422 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20699 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19786 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16649 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21498 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29313 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11275 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25999 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32196 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17214 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16171 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15925 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14210 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21172 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11437 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1673 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2664 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27805 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1547 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10698 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1680 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2170 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2405 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26172 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8080 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2629 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26300 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29586 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1677 | 46 | 2 | keepLine, releaseKept |
| histSel | 1655 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1682 | 7 | 2 | liveCell, liveCellOff |
| page | 1964 | 7 | 2 | setPage, settingsChanged |
| sugData | 12351 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36326 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1655 | 4 | 2 | closeNews, showNews |
| memory | 1657 | 4 | 2 | memAdd, memOp |
| fromBand | 1683 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 536 | 3 | 2 | ansAgain, ansBack |
| committing | 5189 | 3 | 2 | commit, commitWork |
| stopping | 5189 | 3 | 2 | commit, commitWork |
| skinTip | 36391 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1655 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1682 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1753 | 2 | 2 | autoFold, foldKeys |
| refitT | 737 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 818 | 1 | 2 | openSettings, saveSettings |
| livePending | 1681 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5189 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11810 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12351 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35013 | 1 | 2 | clearHistImport, importHistory |
| S | 786 | 79 | 1 | openSettings |
| NF | 857 | 45 | 1 | applyNumFmt |
| commaMode | 857 | 35 | 1 | applyNumFmt |
| engineReady | 3229 | 11 | 1 | startEngine |
| ansNos | 1564 | 8 | 1 | setAnsNos |
| PRO | 1114 | 6 | 1 | proChanged |
| keysFolded | 2214 | 6 | 1 | foldKeys |
| dualKeys | 2170 | 5 | 1 | applyDualKeys |
| histTouching | 1696 | 4 | 1 | histTouchEnd |
| rpnKeys | 2123 | 4 | 1 | buildKeypad |
| digitsSeen | 27015 | 4 | 1 | digitsMark |
| histReveal | 1686 | 3 | 1 | revealHistLine |
| pinch | 1813 | 3 | 1 | bindPinch |
| engineName | 34526 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 546 | 2 | 1 | setAnsFromPage |
| liveRes | 1681 | 2 | 1 | showPreview |
| progEl | 2342 | 2 | 1 | progBand |
| previewTimer | 3229 | 2 | 1 | exprChanged |
| busyTimer | 5189 | 2 | 1 | commitWork |
| flashTimer | 5486 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 737 | 1 | 1 | applyTextSize |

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
| textMax | 715 | 1 | — | 0040-settings.js |
| clampText | 716 | 1 | — | 0040-settings.js |
| textFactor | 717 | 1 | — | 0040-settings.js |
| textScale | 718 | 1 | — | 0040-settings.js |
| histScale | 719 | 1 | — | 0040-settings.js |
| wrapMode | 727 | 1 | — | 0040-settings.js |
| wrapChars | 728 | 1 | — | 0040-settings.js |
| applyWrap | 729 | 5 | — | 0040-settings.js |
| applyTextSize | 738 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 754 | 5 | refitT | 0040-settings.js |
| setTextFactor | 761 | 8 | — | 0040-settings.js |
| saveSettings | 819 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 839 | 4 | — | 0050-number-format.js |
| localeFormat | 846 | 11 | — | 0050-number-format.js |
| groupLike | 864 | 14 | — | 0050-number-format.js |
| applyNumFmt | 879 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 909 | 13 | — | 0050-number-format.js |
| isDigit | 922 | 1 | — | 0050-number-format.js |
| ungroupDots | 928 | 4 | — | 0050-number-format.js |
| toInternal | 932 | 10 | — | 0050-number-format.js |
| toDisplay | 943 | 8 | — | 0050-number-format.js |
| mathSource | 967 | 13 | — | 0050-number-format.js |
| commaMath | 981 | 17 | — | 0050-number-format.js |
| decSign | 999 | 1 | — | 0050-number-format.js |
| digitSpaces | 1011 | 22 | — | 0050-number-format.js |
| groupedRun | 1036 | 11 | — | 0050-number-format.js |
| inverseProblem | 1050 | 7 | — | 0050-number-format.js |
| treeProblem | 1059 | 10 | — | 0050-number-format.js |
| formatProblem | 1069 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1115 | 8 | — | 0060-pro.js |
| proOffered | 1123 | 1 | — | 0060-pro.js |
| hasPro | 1124 | 1 | — | 0060-pro.js |
| proGate | 1195 | 6 | — | 0060-pro.js |
| maxPrecision | 1201 | 1 | — | 0060-pro.js |
| try3dLeft | 1211 | 4 | — | 0060-pro.js |
| can3d | 1215 | 1 | — | 0060-pro.js |
| may3d | 1217 | 1 | — | 0060-pro.js |
| open3dOk | 1219 | 6 | — | 0060-pro.js |
| startTry3d | 1225 | 6 | — | 0060-pro.js |
| endTry3d | 1232 | 7 | — | 0060-pro.js |
| showTry3d | 1239 | 1 | — | 0060-pro.js |
| trycadLeft | 1244 | 1 | — | 0060-pro.js |
| trycadMark | 1248 | 1 | — | 0060-pro.js |
| trycadWasOn | 1249 | 1 | — | 0060-pro.js |
| cadOk | 1250 | 12 | — | 0060-pro.js |
| endTrycad | 1262 | 6 | — | 0060-pro.js |
| left3d | 1270 | 6 | — | 0060-pro.js |
| reviewApi | 1300 | 4 | — | 0060-pro.js |
| reviewRec | 1304 | 1 | — | 0060-pro.js |
| installTime | 1312 | 6 | — | 0060-pro.js |
| reviewWhy | 1319 | 22 | — | 0060-pro.js |
| reviewMoment | 1342 | 6 | — | 0060-pro.js |
| askReview | 1348 | 6 | — | 0060-pro.js |
| reviewNote | 1354 | 1 | — | 0060-pro.js |
| noteUse | 1360 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1365 | 9 | — | 0060-pro.js |
| reviewDone | 1375 | 7 | — | 0060-pro.js |
| decimalsOnly | 1389 | 1 | — | 0060-pro.js |
| optsFor | 1390 | 4 | — | 0060-pro.js |
| addNotes | 1397 | 4 | — | 0060-pro.js |
| exactBeside | 1404 | 4 | — | 0060-pro.js |
| plainerForms | 1408 | 16 | — | 0060-pro.js |
| engineOpts | 1424 | 7 | — | 0060-pro.js |
| timeLimit | 1454 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1472 | 14 | — | 0070-history.js |
| histLineCheck | 1512 | 16 | — | 0070-history.js |
| validAnsNo | 1528 | 1 | — | 0070-history.js |
| histNoOf | 1546 | 1 | — | 0070-history.js |
| numberLines | 1549 | 6 | histNo | 0070-history.js |
| ansSkip | 1563 | 1 | — | 0070-history.js |
| setAnsNos | 1572 | 4 | ansNos | 0070-history.js |
| ansOf | 1578 | 13 | — | 0070-history.js |
| ansFollowHistory | 1593 | 12 | — | 0070-history.js |
| ansNowIndex | 1606 | 6 | — | 0070-history.js |
| toAsk | 1627 | 1 | — | 0070-history.js |
| askUses | 1628 | 16 | — | 0070-history.js |
| saveHistoryNow | 1645 | 1 | — | 0070-history.js |
| trimHistory | 1648 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1707 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1713 | 1 | — | 0080-elements-1.js |
| histUser | 1714 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1715 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1741 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1756 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1767 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1789 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1795 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1814 | 1 | — | 0080-elements-1.js |
| pinchApply | 1817 | 9 | — | 0080-elements-1.js |
| freezeLong | 1830 | 9 | — | 0080-elements-1.js |
| thawLong | 1839 | 1 | — | 0080-elements-1.js |
| bindPinch | 1840 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1950 | 1 | — | 0080-elements-1.js |
| makeKey | 1989 | 44 | — | 0080-elements-1.js |
| bindPress | 2036 | 26 | — | 0080-elements-1.js |
| openVarPop | 2065 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2079 | 1 | — | 0080-elements-1.js |
| symPage | 2083 | 23 | — | 0080-elements-1.js |
| symFields | 2107 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2124 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2172 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2195 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2196 | 12 | — | 0080-elements-1.js |
| foldKeys | 2215 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2231 | 35 | — | 0080-elements-1.js |
| setPage | 2266 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2279 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2292 | 9 | — | 0080-elements-1.js |
| progOn | 2312 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2313 | 4 | — | 0080-elements-1.js |
| progType | 2318 | 7 | — | 0080-elements-1.js |
| progInt | 2326 | 5 | — | 0080-elements-1.js |
| progParts | 2331 | 11 | — | 0080-elements-1.js |
| progBand | 2343 | 10 | progEl | 0080-elements-1.js |
| progSave | 2353 | 1 | — | 0080-elements-1.js |
| rpnClean | 2369 | 9 | — | 0080-elements-1.js |
| rpnItem | 2379 | 8 | — | 0080-elements-1.js |
| rpnLine | 2388 | 1 | — | 0080-elements-1.js |
| rpnFill | 2390 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2397 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2404 | 1 | — | 0080-elements-1.js |
| rpnSave | 2406 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2407 | 1 | — | 0080-elements-1.js |
| rpnKey | 2411 | 7 | — | 0080-elements-1.js |
| rpnArg | 2421 | 14 | — | 0080-elements-1.js |
| rpnWork | 2438 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2448 | 1 | — | 0080-elements-1.js |
| rpnTake | 2449 | 15 | — | 0080-elements-1.js |
| rpnOp | 2464 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2489 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2500 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2511 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2517 | 7 | — | 0080-elements-1.js |
| rpnShown | 2528 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2541 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2572 | 6 | — | 0080-elements-1.js |
| progRefresh | 2579 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2584 | 37 | — | 0080-elements-1.js |
| offerUndo | 2630 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2635 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2653 | 8 | — | 0080-elements-1.js |
| tgt | 2665 | 1 | — | 0080-elements-1.js |
| targetChanged | 2666 | 1 | — | 0080-elements-1.js |
| boxSelected | 2668 | 1 | — | 0080-elements-1.js |
| insert | 2669 | 32 | — | 0080-elements-1.js |
| naturalKey | 2706 | 17 | — | 0080-elements-1.js |
| naturalMove | 2725 | 11 | — | 0080-elements-1.js |
| mlOn | 2743 | 1 | — | 0080-elements-1.js |
| mlSetup | 2754 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2783 | 1 | — | 0080-elements-1.js |
| mlFromField | 2786 | 12 | — | 0080-elements-1.js |
| mlChanged | 2799 | 12 | — | 0080-elements-1.js |
| mlWords | 2812 | 5 | — | 0080-elements-1.js |
| mlTeX | 2822 | 15 | — | 0080-elements-1.js |
| mlInsert | 2838 | 11 | — | 0080-elements-1.js |
| mlAction | 2850 | 9 | — | 0080-elements-1.js |
| action | 2859 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2949 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3067 | 14 | — | 0080-elements-1.js |
| autosize | 3081 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3103 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3110 | 15 | — | 0080-elements-1.js |
| revealX | 3125 | 15 | — | 0080-elements-1.js |
| focusExpr | 3140 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3158 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3191 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3207 | 12 | — | 0090-elements-2.js |
| normalizeField | 3219 | 7 | — | 0090-elements-2.js |
| noteField | 3236 | 9 | — | 0090-elements-2.js |
| stepField | 3245 | 13 | — | 0090-elements-2.js |
| syncTyping | 3260 | 1 | — | 0090-elements-2.js |
| exprChanged | 3261 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3282 | 1 | — | 0090-elements-2.js |
| updateMathView | 3286 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3316 | 8 | — | 0090-elements-2.js |
| mathMarks | 3327 | 9 | — | 0090-elements-2.js |
| naturalSource | 3339 | 8 | — | 0090-elements-2.js |
| revealAt | 3347 | 10 | — | 0090-elements-2.js |
| revealIn | 3358 | 5 | — | 0090-elements-2.js |
| inputNotes | 3398 | 82 | — | 0090-elements-2.js |
| withNotes | 3481 | 10 | — | 0090-elements-2.js |
| previewFor | 3493 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3520 | 9 | — | 0090-elements-2.js |
| previewRefs | 3532 | 9 | — | 0090-elements-2.js |
| runPreview | 3541 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3577 | 16 | — | 0090-elements-2.js |
| shownText | 3594 | 6 | — | 0090-elements-2.js |
| displayResult | 3600 | 6 | — | 0090-elements-2.js |
| copyResultText | 3608 | 5 | — | 0090-elements-2.js |
| latexOf | 3616 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3650 | 20 | — | 0090-elements-2.js |
| ungroupText | 3672 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3678 | 4 | — | 0090-elements-2.js |
| resultText | 3682 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3693 | 40 | — | 0090-elements-2.js |
| supText | 3746 | 1 | — | 0090-elements-2.js |
| topApprox | 3748 | 13 | — | 0090-elements-2.js |
| resultLines | 3762 | 7 | — | 0090-elements-2.js |
| hasUnits | 3770 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3776 | 7 | — | 0090-elements-2.js |
| numberNodes | 3786 | 41 | — | 0090-elements-2.js |
| plainInto | 3828 | 14 | — | 0090-elements-2.js |
| groupText | 3848 | 14 | — | 0090-elements-2.js |
| mathWords | 3866 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3930 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3961 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3998 | 7 | — | 0090-elements-2.js |
| showResult | 4005 | 20 | — | 0090-elements-2.js |
| showReply | 4025 | 1 | — | 0090-elements-2.js |
| fitLines | 4028 | 27 | — | 0090-elements-2.js |
| isMathWord | 4058 | 1 | — | 0090-elements-2.js |
| mathResult | 4061 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4202 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4203 | 6 | — | 0090-elements-2.js |
| endsOpen | 4210 | 1 | — | 0090-elements-2.js |
| localMessage | 4211 | 13 | — | 0090-elements-2.js |
| sayable | 4232 | 1 | — | 0090-elements-2.js |
| POLE | 4233 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4234 | 1 | — | 0090-elements-2.js |
| typedCall | 4236 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4247 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4260 | 1 | — | 0100-giac-1.js |
| casKind | 4261 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4280 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4292 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4302 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4312 | 10 | — | 0100-giac-1.js |
| casHint | 4323 | 13 | — | 0100-giac-1.js |
| casLoad | 4339 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4343 | 9 | — | 0100-giac-1.js |
| casFailText | 4354 | 1 | — | 0100-giac-1.js |
| casPlain | 4361 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4362 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4367 | 6 | — | 0100-giac-1.js |
| casSame | 4375 | 5 | — | 0100-giac-1.js |
| casNum | 4396 | 6 | — | 0100-giac-1.js |
| casClose | 4404 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4409 | 1 | — | 0100-giac-1.js |
| listOf | 4410 | 1 | — | 0100-giac-1.js |
| casCheck | 4411 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4519 | 5 | — | 0100-giac-1.js |
| casDefinite | 4529 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4581 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4613 | 23 | — | 0100-giac-1.js |
| topSplit | 4637 | 9 | — | 0100-giac-1.js |
| casAngled | 4652 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4658 | 12 | — | 0100-giac-1.js |
| casTry | 4670 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4805 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4824 | 68 | — | 0100-giac-1.js |
| topArgs | 4893 | 10 | — | 0100-giac-1.js |
| orderNote | 4907 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4910 | 1 | — | 0100-giac-1.js |
| engineForm | 4911 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4912 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4913 | 44 | — | 0100-giac-1.js |
| exactAgain | 4968 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4979 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5016 | 15 | — | 0100-giac-1.js |
| quantityName | 5031 | 1 | — | 0100-giac-1.js |
| dimText | 5033 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5045 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5050 | 25 | — | 0100-giac-1.js |
| showPreview | 5083 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5095 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5096 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5097 | 36 | — | 0100-giac-1.js |
| inchHint | 5136 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5147 | 1 | — | 0100-giac-1.js |
| symbolNote | 5150 | 20 | — | 0100-giac-1.js |
| inchNote | 5170 | 11 | — | 0100-giac-1.js |
| cutMessage | 5182 | 6 | — | 0100-giac-1.js |
| commit | 5200 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5212 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5480 | 1 | — | 0100-giac-1.js |
| keptStale | 5481 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5483 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5487 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5494 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5538 | 19 | — | 0100-giac-1.js |
| releaseKept | 5559 | 31 | kept | 0100-giac-1.js |
| keptCut | 5596 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5644 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5668 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5678 | 16 | — | 0100-giac-1.js |
| definitionMade | 5694 | 30 | — | 0100-giac-1.js |
| setInput | 5724 | 8 | — | 0100-giac-1.js |
| hasAns | 5738 | 1 | — | 0110-giac-2.js |
| ansResolved | 5739 | 13 | — | 0110-giac-2.js |
| ansAgain | 5757 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5781 | 7 | — | 0110-giac-2.js |
| announce | 5812 | 7 | — | 0110-giac-2.js |
| formBoxes | 5845 | 1 | — | 0110-giac-2.js |
| cfRow | 5847 | 1 | — | 0110-giac-2.js |
| cfCol | 5848 | 1 | — | 0110-giac-2.js |
| cfOp | 5849 | 1 | — | 0110-giac-2.js |
| cfBig | 5850 | 1 | — | 0110-giac-2.js |
| cfT | 5851 | 1 | — | 0110-giac-2.js |
| cfLbl | 5852 | 1 | — | 0110-giac-2.js |
| textWidth | 5952 | 1 | — | 0110-giac-2.js |
| cfTeX | 5954 | 1 | — | 0110-giac-2.js |
| renderTeX | 5955 | 4 | — | 0110-giac-2.js |
| scanBox | 5963 | 11 | — | 0110-giac-2.js |
| boxText | 5975 | 5 | — | 0110-giac-2.js |
| isName | 5980 | 1 | — | 0110-giac-2.js |
| asUnknown | 5983 | 5 | — | 0110-giac-2.js |
| formUnknown | 5991 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5993 | 9 | — | 0110-giac-2.js |
| formVar | 6003 | 5 | — | 0110-giac-2.js |
| formValue | 6008 | 10 | — | 0110-giac-2.js |
| eqNames | 6019 | 4 | — | 0110-giac-2.js |
| countEq | 6023 | 1 | — | 0110-giac-2.js |
| formProblems | 6025 | 36 | — | 0110-giac-2.js |
| formMissing | 6062 | 9 | — | 0110-giac-2.js |
| openForm | 6072 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6195 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6257 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6281 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6331 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6335 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6370 | 7 | — | 0110-giac-2.js |
| showCellPos | 6377 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6382 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6410 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6420 | 1 | — | 0110-giac-2.js |
| buildEquations | 6421 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6455 | 2 | — | 0110-giac-2.js |
| removeEquation | 6457 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6468 | 6 | — | 0110-giac-2.js |
| eqSide | 6475 | 5 | — | 0110-giac-2.js |
| solveExpr | 6480 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6494 | 4 | — | 0110-giac-2.js |
| closeForm | 6498 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6510 | 4 | — | 0110-giac-2.js |
| focusBox | 6517 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6526 | 11 | — | 0110-giac-2.js |
| formEnter | 6540 | 17 | — | 0110-giac-2.js |
| formChanged | 6557 | 67 | — | 0110-giac-2.js |
| revealResult | 6628 | 14 | — | 0110-giac-2.js |
| formInsert | 6643 | 17 | — | 0110-giac-2.js |
| formCalculate | 6660 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6693 | 8 | — | 0110-giac-2.js |
| formRestore | 6701 | 8 | — | 0110-giac-2.js |
| formRemember | 6710 | 19 | — | 0110-giac-2.js |
| keepDraft | 6732 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6737 | 5 | — | 0110-giac-2.js |
| formStep | 6743 | 14 | — | 0110-giac-2.js |
| formClear | 6757 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6768 | 23 | — | 0110-giac-2.js |
| matrixCells | 6792 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6802 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6815 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6832 | 11 | — | 0110-giac-2.js |
| pasteValue | 6845 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6853 | 10 | — | 0110-giac-2.js |
| pastedValues | 6864 | 12 | — | 0110-giac-2.js |
| pasteText | 6878 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6884 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6951 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6960 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6989 | 27 | — | 0110-giac-2.js |
| parseBlock | 7016 | 17 | — | 0110-giac-2.js |
| formPaste | 7033 | 42 | — | 0110-giac-2.js |
| splitTop | 7077 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7088 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7131 | 8 | — | 0110-giac-2.js |
| hasX | 7145 | 1 | — | 0110-giac-2.js |
| r6 | 7146 | 1 | — | 0110-giac-2.js |
| eqVars | 7147 | 4 | — | 0110-giac-2.js |
| formGraphable | 7151 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7171 | 11 | — | 0110-giac-2.js |
| around | 7182 | 1 | — | 0110-giac-2.js |
| pairText | 7183 | 1 | — | 0110-giac-2.js |
| formGraph | 7184 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7268 | 11 | — | 0120-giac-3.js |
| plotSystem | 7280 | 15 | — | 0120-giac-3.js |
| matrixRows | 7306 | 15 | — | 0120-giac-3.js |
| graphRoute | 7321 | 32 | — | 0120-giac-3.js |
| graphOf | 7353 | 23 | — | 0120-giac-3.js |
| graphLabel | 7377 | 2 | — | 0120-giac-3.js |
| plottable | 7384 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7393 | 1 | — | 0120-giac-3.js |
| beforeClose | 7395 | 4 | — | 0120-giac-3.js |
| selectBox | 7401 | 17 | — | 0120-giac-3.js |
| firstPart | 7420 | 5 | — | 0120-giac-3.js |
| referenceParts | 7438 | 1 | — | 0120-giac-3.js |
| referenceText | 7439 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7440 | 1 | — | 0120-giac-3.js |
| lineRefs | 7442 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7443 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7465 | 16 | — | 0120-giac-3.js |
| rowValue | 7511 | 7 | — | 0120-giac-3.js |
| insertText | 7521 | 7 | — | 0120-giac-3.js |
| wrapValue | 7528 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7542 | 7 | — | 0120-giac-3.js |
| roundHowText | 7550 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7556 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7581 | 4 | — | 0120-giac-3.js |
| halfUlp | 7586 | 6 | — | 0120-giac-3.js |
| keptValue | 7599 | 7 | — | 0120-giac-3.js |
| applyUnc | 7608 | 10 | — | 0120-giac-3.js |
| settlePM | 7622 | 1 | — | 0120-giac-3.js |
| settleUnc | 7627 | 21 | — | 0120-giac-3.js |
| pmRight | 7666 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7667 | 1 | — | 0120-giac-3.js |
| lossKind | 7668 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7683 | 1 | — | 0120-giac-3.js |
| lossFound | 7686 | 17 | — | 0120-giac-3.js |
| settleLoss | 7705 | 31 | — | 0120-giac-3.js |
| lossPreview | 7738 | 6 | — | 0120-giac-3.js |
| decParts | 7746 | 6 | — | 0120-giac-3.js |
| sigDigits | 7753 | 1 | — | 0120-giac-3.js |
| roundSig | 7755 | 12 | — | 0120-giac-3.js |
| decAgree | 7768 | 7 | — | 0120-giac-3.js |
| curPrecision | 7776 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7780 | 1 | — | 0120-giac-3.js |
| ansBack | 7796 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7814 | 1 | — | 0120-giac-3.js |
| bigGet | 7820 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7823 | 1 | — | 0120-giac-3.js |
| bigTried | 7824 | 1 | — | 0120-giac-3.js |
| hpGet | 7825 | 1 | — | 0120-giac-3.js |
| selUnc | 7829 | 5 | — | 0120-giac-3.js |
| lineUsable | 7835 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7837 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7841 | 5 | — | 0120-giac-3.js |
| refApprox | 7847 | 12 | — | 0120-giac-3.js |
| refineRefs | 7863 | 31 | — | 0120-giac-3.js |
| askExact | 7900 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7907 | 10 | — | 0120-giac-3.js |
| knowSure | 7919 | 17 | — | 0120-giac-3.js |
| sureRefs | 7937 | 1 | — | 0120-giac-3.js |
| lineAgain | 7943 | 1 | — | 0120-giac-3.js |
| bigExact | 7944 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7986 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7998 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8004 | 4 | — | 0120-giac-3.js |
| insertResult | 8009 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8047 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8056 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8058 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8064 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8065 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8073 | 1 | — | 0120-giac-3.js |
| renderHistory | 8081 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8120 | 4 | — | 0120-giac-3.js |
| drawOlder | 8124 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8139 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8143 | 12 | — | 0120-giac-3.js |
| historyItem | 8156 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8219 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8245 | 16 | — | 0120-giac-3.js |
| oneItems | 8267 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8268 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8269 | 11 | — | 0120-giac-3.js |
| oneLines | 8280 | 14 | — | 0120-giac-3.js |
| edgeFade | 8296 | 6 | — | 0120-giac-3.js |
| fadeSel | 8306 | 1 | — | 0120-giac-3.js |
| fadesIn | 8307 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8320 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8329 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8355 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8406 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8407 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8415 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8449 | 92 | — | 0120-giac-3.js |
| functionOfX | 8544 | 8 | — | 0120-giac-3.js |
| outerParens | 8553 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8572 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8631 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8641 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8651 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8664 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8668 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8680 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8693 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8696 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8716 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8722 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8723 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8730 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8759 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8760 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8764 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8784 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8899 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8946 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9135 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9200 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9232 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9253 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10365 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10377 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10400 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10403 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10407 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10424 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10428 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10429 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10441 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10452 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10514 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10553 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10682 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10724 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10731 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10732 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10745 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10746 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10747 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10753 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10779 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10787 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10853 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10895 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10904 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10913 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10922 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10932 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10946 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10962 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10967 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10979 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10980 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10982 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10985 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10992 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11004 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11005 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11007 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11016 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11031 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11042 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11043 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11060 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11076 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11091 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11105 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11106 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11108 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11155 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11173 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11181 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11202 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11203 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11214 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11227 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11261 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11275 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11429 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11438 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11456 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11465 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11486 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11492 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11513 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11519 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11529 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11544 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11576 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11581 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11620 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11649 | 17 | — | 0150-a-line-of-the.js |
| panel | 11668 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11713 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11782 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11790 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11811 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11816 | 14 | — | 0160-examples.js |
| runStarter | 11830 | 6 | nextOpts | 0160-examples.js |
| useExample | 11980 | 5 | — | 0160-examples.js |
| openExamples | 11985 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12019 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12054 | 7 | — | 0170-catalogs.js |
| catName | 12098 | 1 | — | 0170-catalogs.js |
| openCatalog | 12217 | 73 | — | 0170-catalogs.js |
| catalogRow | 12290 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12324 | 11 | — | 0170-catalogs.js |
| useItem | 12335 | 5 | — | 0170-catalogs.js |
| unitText | 12377 | 5 | — | 0170-catalogs.js |
| loadSugData | 12382 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12389 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12417 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12433 | 15 | — | 0170-catalogs.js |
| unitsIn | 12450 | 14 | — | 0170-catalogs.js |
| unitNote | 12464 | 1 | — | 0170-catalogs.js |
| conversionChips | 12480 | 13 | — | 0170-catalogs.js |
| nameChips | 12495 | 40 | — | 0170-catalogs.js |
| unitCategory | 12536 | 4 | — | 0170-catalogs.js |
| showSuggest | 12540 | 11 | — | 0170-catalogs.js |
| applySuggest | 12552 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12573 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12615 | 62 | — | 0170-catalogs.js |
| argContext | 12682 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12700 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12736 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12764 | 1 | — | 0180-plot.js |
| topParts | 12766 | 12 | — | 0180-plot.js |
| topEquals | 12779 | 9 | — | 0180-plot.js |
| lineItems | 12791 | 28 | — | 0180-plot.js |
| equal2dKey | 12823 | 1 | — | 0180-plot.js |
| equal2dFor | 12824 | 9 | — | 0180-plot.js |
| plotItems | 12833 | 7 | — | 0180-plot.js |
| itemDefines | 12843 | 1 | — | 0180-plot.js |
| boxKind | 12857 | 1 | — | 0180-plot.js |
| tRange | 12859 | 1 | — | 0180-plot.js |
| sampleCurve | 12861 | 27 | — | 0180-plot.js |
| marchCells | 12890 | 48 | — | 0180-plot.js |
| gridAxis | 12938 | 1 | — | 0180-plot.js |
| computeImplicit | 12940 | 50 | — | 0180-plot.js |
| implicitWindow | 12991 | 8 | — | 0180-plot.js |
| shownExpr | 13002 | 1 | — | 0180-plot.js |
| setItems | 13003 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13044 | 1 | — | 0190-sliders.js |
| sliderLetters | 13046 | 13 | — | 0190-sliders.js |
| withSliders | 13060 | 4 | — | 0190-sliders.js |
| sliderOf | 13067 | 9 | — | 0190-sliders.js |
| sliderSet | 13076 | 5 | — | 0190-sliders.js |
| sliderValues | 13081 | 5 | — | 0190-sliders.js |
| sliderShown | 13086 | 1 | — | 0190-sliders.js |
| sliderBox | 13089 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13215 | 22 | — | 0190-sliders.js |
| sliderGif | 13239 | 39 | — | 0190-sliders.js |
| frameWithBand | 13279 | 12 | — | 0190-sliders.js |
| closedCurve | 13293 | 6 | — | 0190-sliders.js |
| selfCrossings | 13305 | 35 | — | 0190-sliders.js |
| crossesItself | 13340 | 38 | — | 0190-sliders.js |
| overlapShare | 13381 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13417 | 1 | — | 0190-sliders.js |
| curveValue | 13418 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13434 | 23 | — | 0190-sliders.js |
| computeCurves | 13457 | 12 | — | 0190-sliders.js |
| curvesBox | 13470 | 8 | — | 0190-sliders.js |
| drawCurves | 13478 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13498 | 10 | — | 0190-sliders.js |
| openPlot | 13508 | 204 | — | 0190-sliders.js |
| openPlotWith | 13720 | 30 | — | 0190-sliders.js |
| askEngine | 13756 | 4 | — | 0190-sliders.js |
| numValue | 13764 | 5 | — | 0190-sliders.js |
| exactText | 13770 | 4 | — | 0190-sliders.js |
| withoutC | 13777 | 8 | — | 0190-sliders.js |
| applyPending | 13786 | 45 | — | 0190-sliders.js |
| compute | 13831 | 98 | — | 0190-sliders.js |
| autoView | 13929 | 50 | — | 0190-sliders.js |
| ctlRoom | 13980 | 4 | — | 0190-sliders.js |
| withoutRoom | 13985 | 5 | — | 0190-sliders.js |
| gifRoom | 13991 | 5 | — | 0190-sliders.js |
| niceStep | 13996 | 6 | — | 0190-sliders.js |
| engineNum | 14003 | 3 | — | 0190-sliders.js |
| fmt | 14007 | 7 | — | 0190-sliders.js |
| gridValues | 14016 | 8 | — | 0190-sliders.js |
| viewOk | 14025 | 4 | — | 0190-sliders.js |
| draw | 14029 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14140 | 27 | — | 0190-sliders.js |
| shortValue | 14169 | 10 | — | 0190-sliders.js |
| zoom | 14179 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14210 | 134 | — | 0190-sliders.js |
| showPoint | 14344 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14370 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14418 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14419 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14424 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14440 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14444 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14445 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14460 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14489 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14499 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14520 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14576 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14577 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14579 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14583 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14594 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14605 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14616 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14641 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14656 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14677 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14691 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14710 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14728 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14730 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14743 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14772 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14777 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14790 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14798 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14800 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14819 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14842 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14848 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14856 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14875 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14906 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14918 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14931 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14933 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14938 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14944 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14945 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14947 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14948 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14955 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14973 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15000 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15068 | 62 | — | 0230-area.js |
| syncAreaBox | 15131 | 8 | — | 0230-area.js |
| setAreaOpen | 15141 | 11 | — | 0230-area.js |
| revToggled | 15154 | 11 | — | 0230-area.js |
| revFailed | 15173 | 6 | — | 0230-area.js |
| revLit | 15179 | 1 | — | 0230-area.js |
| revTo3d | 15180 | 25 | — | 0230-area.js |
| revHint | 15207 | 13 | — | 0230-area.js |
| revReady | 15222 | 7 | — | 0230-area.js |
| buildShapes | 15233 | 27 | — | 0230-area.js |
| buildShapes2d | 15260 | 1 | — | 0230-area.js |
| drawShape2d | 15263 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15274 | 23 | — | 0230-area.js |
| areaG | 15297 | 1 | — | 0230-area.js |
| areaTyped | 15301 | 1 | — | 0230-area.js |
| areaPairChanged | 15302 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15374 | 16 | — | 0230-area.js |
| findCrossings | 15394 | 34 | — | 0230-area.js |
| crossingsOver | 15431 | 12 | — | 0230-area.js |
| niceNumber | 15445 | 14 | — | 0230-area.js |
| short | 15459 | 1 | — | 0230-area.js |
| numberPart | 15461 | 4 | — | 0230-area.js |
| splitRoots | 15466 | 8 | — | 0230-area.js |
| computeArea | 15477 | 11 | — | 0230-area.js |
| areaKey | 15489 | 4 | — | 0230-area.js |
| showAreaMode | 15493 | 7 | — | 0230-area.js |
| setAreaMode | 15500 | 11 | — | 0230-area.js |
| revealArea | 15512 | 9 | — | 0230-area.js |
| computeAreaOnly | 15522 | 75 | — | 0230-area.js |
| seriesY | 15599 | 11 | — | 0230-area.js |
| drawArea | 15610 | 88 | — | 0230-area.js |
| fmtK | 15699 | 5 | — | 0230-area.js |
| revState | 15705 | 4 | — | 0230-area.js |
| revUndoable | 15709 | 12 | — | 0230-area.js |
| revRestore | 15721 | 7 | — | 0230-area.js |
| revOpen | 15729 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15748 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15749 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15751 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15756 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15768 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15771 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15785 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15819 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15826 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15834 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15854 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15864 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15868 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15923 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15925 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16063 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16090 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16171 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16315 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16347 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16360 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16376 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16377 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16379 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16391 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16404 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16411 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16415 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16426 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16632 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16649 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16815 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16833 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16836 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16860 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16880 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16887 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16912 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16925 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16991 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17105 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17140 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17153 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17183 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17205 | 1 | — | 0260-volume.js |
| shapeTo3d | 17207 | 7 | — | 0260-volume.js |
| buildVolume3d | 17214 | 143 | — | 0260-volume.js |
| volumeAuto | 17359 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17371 | 6 | — | 0260-volume.js |
| drawSphere | 17379 | 25 | — | 0260-volume.js |
| clearVolume | 17405 | 8 | — | 0260-volume.js |
| setVolumeShade | 17415 | 15 | — | 0260-volume.js |
| solidNow | 17438 | 7 | — | 0260-volume.js |
| showSolidValues | 17445 | 17 | — | 0260-volume.js |
| solidRefresh | 17463 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17468 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17475 | 30 | — | 0260-volume.js |
| volumeSetup | 17506 | 10 | — | 0260-volume.js |
| realRegion | 17526 | 10 | — | 0260-volume.js |
| findRealRegion | 17536 | 58 | — | 0260-volume.js |
| signChanges | 17595 | 9 | — | 0260-volume.js |
| polar | 17604 | 1 | — | 0260-volume.js |
| regionExpr | 17607 | 6 | — | 0260-volume.js |
| regionNumeric | 17615 | 10 | — | 0260-volume.js |
| regionDigits | 17626 | 1 | — | 0260-volume.js |
| regionExact | 17632 | 1 | — | 0260-volume.js |
| regionIntegral | 17635 | 9 | — | 0260-volume.js |
| aboutValue | 17645 | 1 | — | 0260-volume.js |
| computeVolume | 17648 | 32 | — | 0260-volume.js |
| encOffer | 17683 | 9 | — | 0260-volume.js |
| computeSurface | 17694 | 64 | — | 0260-volume.js |
| encD | 17781 | 1 | — | 0260-volume.js |
| encGrid | 17783 | 5 | — | 0260-volume.js |
| encParts | 17789 | 22 | — | 0260-volume.js |
| encEdge | 17813 | 14 | — | 0260-volume.js |
| nearSimples | 17828 | 12 | — | 0260-volume.js |
| nearSimple | 17840 | 1 | — | 0260-volume.js |
| shiftSq | 17842 | 1 | — | 0260-volume.js |
| encValues | 17844 | 1 | — | 0260-volume.js |
| encRound | 17846 | 39 | — | 0260-volume.js |
| encRect | 17887 | 33 | — | 0260-volume.js |
| encSum | 17922 | 28 | — | 0260-volume.js |
| encNumeric | 17952 | 6 | — | 0260-volume.js |
| encText | 17959 | 12 | — | 0260-volume.js |
| encExpr | 17973 | 13 | — | 0260-volume.js |
| encIntegral | 17988 | 20 | — | 0260-volume.js |
| encRegion | 18011 | 34 | — | 0260-volume.js |
| computeEnclosed | 18046 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18136 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18137 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18150 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18162 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18183 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18185 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18284 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18356 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18373 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18373 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18375 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18382 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18397 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18405 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18411 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18445 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18455 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18467 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18551 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18557 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18566 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18639 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18641 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18650 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18675 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18706 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18772 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18792 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18805 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18816 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18817 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18823 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18873 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18874 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18880 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18904 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18913 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18944 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18951 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18954 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18961 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18979 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18983 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19007 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19014 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19019 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19020 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19204 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19217 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19267 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19275 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19291 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19325 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19343 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19344 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19351 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19357 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19369 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19374 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19389 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19408 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19429 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19479 | 10 | — | 0290-3d-plot-1.js |
| labText | 19490 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19493 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19494 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19505 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19520 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19525 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19544 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19559 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19588 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19590 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19592 | 1 | — | 0290-3d-plot-1.js |
| digits | 19594 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19604 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19608 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19615 | 29 | — | 0290-3d-plot-1.js |
| digText | 19645 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19654 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19656 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19658 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19662 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19674 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19754 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19763 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19779 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19786 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19959 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19986 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20015 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20036 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20048 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20061 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20074 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20134 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20137 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20166 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20244 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20275 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20317 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20363 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20370 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20376 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20385 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20390 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20396 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20397 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20398 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20402 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20403 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20404 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20412 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20464 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20488 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20545 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20575 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20606 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20630 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20637 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20692 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20699 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20910 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20929 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20972 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20975 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20976 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20978 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20982 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20988 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21103 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21152 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21172 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21307 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21320 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21377 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21498 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21663 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21706 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21906 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21927 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21929 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21940 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21959 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21990 | 1 | — | 0310-3d-plot-3.js |
| pp | 21992 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21995 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22002 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22012 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22019 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22057 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22097 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22105 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22112 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22142 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22144 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22151 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22168 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22182 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22257 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22372 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22442 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22471 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22524 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22549 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22608 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22620 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22872 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22876 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23659 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23672 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23693 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23724 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23944 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23945 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23947 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23956 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23957 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23959 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23963 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23969 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23980 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23981 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23994 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24027 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24041 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24061 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24084 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24108 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24129 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24144 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24164 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24190 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24200 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24223 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24236 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24262 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24792 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24798 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24800 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24819 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24877 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24881 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24887 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24895 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24907 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25110 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25113 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25116 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25117 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25118 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25144 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25151 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25163 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25172 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25192 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25215 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25221 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25225 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25244 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25282 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25326 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25360 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25363 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25369 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25371 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25383 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25396 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25408 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25419 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25438 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25451 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25473 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25480 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25492 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25497 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25542 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25570 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25585 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25622 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25690 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25903 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25928 | 14 | — | 0380-user-definitions.js |
| noteNames | 25943 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25959 | 26 | — | 0380-user-definitions.js |
| renameDef | 25989 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25998 | 1 | — | 0380-user-definitions.js |
| openDefs | 25999 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26146 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26154 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26173 | 9 | — | 0390-exchange-rates.js |
| openRates | 26182 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26216 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26226 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26227 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26236 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26247 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26257 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26301 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26322 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26334 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26347 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26360 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26361 | 28 | — | 0400-history-search-selection.js |
| selKey | 26394 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26395 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26419 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26444 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26452 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26480 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26488 | 12 | — | 0400-history-search-selection.js |
| selMore | 26500 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26573 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26578 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26590 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26591 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26607 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26616 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26641 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26666 | 12 | — | 0410-memory-keys.js |
| showMemory | 26678 | 6 | — | 0410-memory-keys.js |
| memOp | 26690 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26707 | 3 | — | 0410-memory-keys.js |
| memAdd | 26710 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26760 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26777 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26787 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26793 | 5 | — | 0420-what-is-new.js |
| closeNews | 26800 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26801 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26846 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26869 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26870 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26873 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26884 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26886 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26915 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26925 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26930 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26939 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26989 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26991 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27007 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27016 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27025 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27043 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27065 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27083 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27092 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27109 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27118 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27127 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27137 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27148 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27172 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27193 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27194 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27208 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27214 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27220 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27235 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27339 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27346 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27374 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27380 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27389 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27396 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27405 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27410 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27415 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27416 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27417 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27426 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27431 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27442 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27449 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27473 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27476 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27493 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27524 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27531 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27534 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27537 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27541 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27552 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27571 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27790 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27808 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27810 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27818 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27821 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27830 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27837 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27844 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27872 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27873 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27877 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27889 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27903 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27965 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27998 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28087 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28100 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28133 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28196 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28198 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28234 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28267 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28280 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28294 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28355 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28365 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28375 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28478 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28553 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28603 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28676 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28716 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28721 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28727 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28785 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28794 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28814 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28815 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28822 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28868 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28887 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28893 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28899 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28945 | 1 | — | 0450-conversion.js |
| fuelFrom | 28946 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28949 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28968 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28970 | 5 | — | 0460-statistics-1.js |
| statNum | 28976 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28991 | 5 | — | 0460-statistics-1.js |
| statVal | 29000 | 4 | — | 0460-statistics-1.js |
| statPlain | 29012 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29023 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29035 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29047 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29060 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29067 | 4 | — | 0460-statistics-1.js |
| statMedian | 29077 | 1 | — | 0460-statistics-1.js |
| statSum | 29081 | 5 | — | 0460-statistics-1.js |
| statOne | 29087 | 17 | — | 0460-statistics-1.js |
| allSame | 29107 | 1 | — | 0460-statistics-1.js |
| statLine | 29110 | 17 | — | 0460-statistics-1.js |
| statR2 | 29129 | 10 | — | 0460-statistics-1.js |
| statModels | 29140 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29259 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29269 | 14 | — | 0460-statistics-1.js |
| slipKey | 29311 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29313 | 155 | — | 0460-statistics-1.js |
| importDecode | 29483 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29500 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29521 | 7 | — | 0460-statistics-1.js |
| importParse | 29529 | 33 | — | 0460-statistics-1.js |
| importFailText | 29562 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29573 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29588 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29663 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29687 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29693 | 2 | — | 0460-statistics-1.js |
| noteWord | 29697 | 1 | — | 0460-statistics-1.js |
| noteUses | 29699 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29713 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30389 | 9 | — | 0460-statistics-1.js |
| DISTS | 30399 | 7 | — | 0460-statistics-1.js |
| distCheck | 30408 | 7 | — | 0460-statistics-1.js |
| distPdf | 30416 | 14 | — | 0460-statistics-1.js |
| distMoments | 30451 | 7 | — | 0470-statistics-2.js |
| distRange | 30458 | 8 | — | 0470-statistics-2.js |
| distExpr | 30472 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30489 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30532 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30560 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30576 | 8 | — | 0470-statistics-2.js |
| tickNum | 30584 | 1 | — | 0470-statistics-2.js |
| binStep | 30588 | 10 | — | 0470-statistics-2.js |
| statPoly | 30599 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30620 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30622 | 1 | — | 0470-statistics-2.js |
| statsNow | 30628 | 1 | — | 0470-statistics-2.js |
| statsWith | 30635 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30647 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30670 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30684 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31422 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31807 | 1 | — | 0480-tools-1.js |
| toolMatches | 31808 | 6 | — | 0480-tools-1.js |
| toolTexts | 31819 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31832 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31841 | 4 | — | 0480-tools-1.js |
| toolMoment | 31850 | 1 | — | 0480-tools-1.js |
| toolCopy | 31851 | 1 | — | 0480-tools-1.js |
| toolKeep | 31852 | 1 | — | 0480-tools-1.js |
| toolMemo | 31854 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31855 | 1 | — | 0480-tools-1.js |
| itApi | 31856 | 8 | — | 0480-tools-1.js |
| loadCAD | 31865 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31871 | 4 | — | 0480-tools-1.js |
| cadApi | 31875 | 12 | — | 0480-tools-1.js |
| openCAD | 31887 | 4 | — | 0480-tools-1.js |
| pickCad | 31893 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31918 | 8 | — | 0480-tools-1.js |
| cadArrived | 31926 | 26 | — | 0480-tools-1.js |
| loadAR | 31953 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31956 | 4 | — | 0480-tools-1.js |
| arApi | 31962 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31969 | 3 | — | 0480-tools-1.js |
| loadTech | 31975 | 4 | — | 0480-tools-1.js |
| jsonOf | 31979 | 1 | — | 0480-tools-1.js |
| techApi | 31980 | 23 | — | 0480-tools-1.js |
| openTech | 32003 | 3 | — | 0480-tools-1.js |
| addToolLine | 32008 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32022 | 1 | — | 0480-tools-1.js |
| itKindOf | 32027 | 15 | — | 0480-tools-1.js |
| itWork | 32042 | 4 | — | 0480-tools-1.js |
| itPreview | 32047 | 8 | — | 0480-tools-1.js |
| itCommit | 32056 | 8 | — | 0480-tools-1.js |
| updateItBand | 32067 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32083 | 3 | — | 0480-tools-1.js |
| useTool | 32086 | 11 | — | 0480-tools-1.js |
| toolRow | 32097 | 5 | — | 0480-tools-1.js |
| openTools | 32102 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32168 | 2 | — | 0480-tools-1.js |
| PV | 32171 | 23 | — | 0480-tools-1.js |
| PHYS | 32196 | 144 | — | 0480-tools-1.js |
| sigDigits | 32341 | 8 | — | 0480-tools-1.js |
| sigRound | 32351 | 13 | — | 0480-tools-1.js |
| unitShow | 32365 | 1 | — | 0480-tools-1.js |
| supNum | 32366 | 1 | — | 0480-tools-1.js |
| unitDim | 32369 | 8 | — | 0480-tools-1.js |
| physValue | 32379 | 14 | — | 0480-tools-1.js |
| physParse | 32394 | 6 | — | 0480-tools-1.js |
| physSolve | 32401 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32442 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32643 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32644 | 1 | — | 0480-tools-1.js |
| prRng | 32647 | 5 | — | 0480-tools-1.js |
| prGcd | 32652 | 1 | — | 0480-tools-1.js |
| prQ | 32653 | 1 | — | 0480-tools-1.js |
| prQtext | 32654 | 1 | — | 0480-tools-1.js |
| prPoly | 32657 | 9 | — | 0480-tools-1.js |
| prMake | 32667 | 75 | — | 0480-tools-1.js |
| prSteps | 32743 | 1 | — | 0480-tools-1.js |
| prAsk | 32744 | 6 | — | 0480-tools-1.js |
| prAnswer | 32751 | 8 | — | 0480-tools-1.js |
| prParts | 32760 | 7 | — | 0480-tools-1.js |
| prJudge | 32768 | 23 | — | 0480-tools-1.js |
| prHint | 32792 | 11 | — | 0480-tools-1.js |
| prRedo | 32803 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32804 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32805 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32809 | 2 | — | 0480-tools-1.js |
| prIsIT | 32811 | 1 | — | 0480-tools-1.js |
| prSub | 32812 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32813 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32814 | 76 | — | 0480-tools-1.js |
| prAskIT | 32890 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32916 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32928 | 18 | — | 0480-tools-1.js |
| prHintIT | 32947 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32975 | 32 | — | 0480-tools-1.js |
| itGoName | 33123 | 6 | — | 0490-tools-2.js |
| itGo | 33129 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33134 | 23 | — | 0490-tools-2.js |
| openITIndex | 33157 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33171 | 13 | — | 0490-tools-2.js |
| prPrint | 33184 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33194 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33304 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33388 | 1 | — | 0490-tools-2.js |
| cardOf | 33397 | 1 | — | 0490-tools-2.js |
| levelName | 33398 | 1 | — | 0490-tools-2.js |
| openLearn | 33399 | 30 | — | 0490-tools-2.js |
| cardGraph | 33430 | 34 | — | 0490-tools-2.js |
| cardExample | 33468 | 18 | — | 0490-tools-2.js |
| cardSection | 33486 | 1 | — | 0490-tools-2.js |
| symLearned | 33503 | 1 | — | 0490-tools-2.js |
| symDictInto | 33504 | 26 | — | 0490-tools-2.js |
| symExample | 33534 | 7 | — | 0490-tools-2.js |
| symSlider | 33542 | 25 | — | 0490-tools-2.js |
| openSymCard | 33568 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33595 | 33 | — | 0490-tools-2.js |
| openCard | 33629 | 34 | — | 0490-tools-2.js |
| autoArgs | 33664 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33674 | 27 | — | 0490-tools-2.js |
| keyWhere | 33705 | 8 | — | 0490-tools-2.js |
| howShown | 33713 | 1 | — | 0490-tools-2.js |
| howGo | 33714 | 1 | — | 0490-tools-2.js |
| howRow | 33715 | 9 | — | 0490-tools-2.js |
| cardForLine | 33725 | 24 | — | 0490-tools-2.js |
| cardKeys | 33750 | 1 | — | 0490-tools-2.js |
| cardHow | 33755 | 7 | — | 0490-tools-2.js |
| lsE | 33763 | 1 | — | 0490-tools-2.js |
| lsS | 33764 | 1 | — | 0490-tools-2.js |
| lessonFill | 33775 | 10 | — | 0490-tools-2.js |
| prHow | 33786 | 1 | — | 0490-tools-2.js |
| unitSheet | 33789 | 10 | — | 0490-tools-2.js |
| newestLine | 33802 | 1 | — | 0490-tools-2.js |
| openToolId | 33803 | 1 | — | 0490-tools-2.js |
| open3dTry | 33804 | 7 | — | 0490-tools-2.js |
| needLine | 33811 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33812 | 36 | — | 0490-tools-2.js |
| openAppCard | 33848 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33867 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33872 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33880 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33892 | 8 | — | 0500-lists.js |
| openLists | 33900 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33910 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33976 | 2 | — | 0510-result-actions.js |
| copyActs | 33978 | 1 | — | 0510-result-actions.js |
| valueSheet | 33979 | 6 | — | 0510-result-actions.js |
| resultSheet | 33993 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34006 | 7 | — | 0510-result-actions.js |
| keepResult | 34020 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34193 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34398 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34435 | 10 | — | 0520-settings.js |
| fitBar | 34451 | 8 | — | 0520-settings.js |
| fitEntry | 34469 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34485 | 10 | — | 0520-settings.js |
| precisionSheet | 34496 | 14 | — | 0520-settings.js |
| cycle | 34510 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34536 | 5 | — | 0530-about.js |
| shareApp | 34542 | 6 | — | 0530-about.js |
| sendFeedback | 34550 | 9 | — | 0530-about.js |
| openAbout | 34559 | 51 | — | 0530-about.js |
| loadLicenses | 34611 | 10 | — | 0530-about.js |
| openLicenses | 34621 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34651 | 1 | — | 0540-pro.js |
| proPrompt | 34657 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34694 | 5 | — | 0540-pro.js |
| openTerms | 34702 | 1 | — | 0540-pro.js |
| cautionLine | 34708 | 4 | — | 0540-pro.js |
| joinSentences | 34713 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34718 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34730 | 1 | — | 0540-pro.js |
| PRO_LINE | 34732 | 24 | — | 0540-pro.js |
| PRO_INFO | 34757 | 32 | — | 0540-pro.js |
| proFeatures | 34793 | 7 | — | 0540-pro.js |
| proIco | 34823 | 6 | — | 0540-pro.js |
| freeFeatures | 34830 | 6 | — | 0540-pro.js |
| openPro | 34836 | 7 | — | 0540-pro.js |
| proStrip | 34847 | 18 | — | 0540-pro.js |
| fillPro | 34865 | 78 | — | 0540-pro.js |
| buyPro | 34943 | 4 | — | 0540-pro.js |
| restorePro | 34947 | 5 | — | 0540-pro.js |
| proChanged | 34953 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34969 | 30 | — | 0550-export.js |
| plainNumber | 35004 | 4 | — | 0550-export.js |
| clearHistImport | 35016 | 4 | histImport | 0550-export.js |
| importHistory | 35020 | 6 | histImport | 0550-export.js |
| csvContext | 35041 | 6 | — | 0550-export.js |
| readContext | 35047 | 13 | — | 0550-export.js |
| mapSnapshot | 35060 | 1 | — | 0550-export.js |
| fitFormOk | 35065 | 1 | — | 0550-export.js |
| histArith | 35071 | 28 | — | 0550-export.js |
| histValueOk | 35099 | 1 | — | 0550-export.js |
| histDec | 35107 | 1 | — | 0550-export.js |
| histKindCell | 35115 | 1 | — | 0550-export.js |
| histValueCell | 35122 | 1 | — | 0550-export.js |
| histSolFits | 35125 | 9 | — | 0550-export.js |
| histValueFits | 35137 | 21 | — | 0550-export.js |
| histToolFromFile | 35162 | 15 | — | 0550-export.js |
| histKeyExpr | 35178 | 1 | — | 0550-export.js |
| histFromComma | 35180 | 7 | — | 0550-export.js |
| histFromFile | 35191 | 6 | — | 0550-export.js |
| histExprFromFile | 35200 | 4 | — | 0550-export.js |
| histMinute | 35206 | 1 | — | 0550-export.js |
| histFileSame | 35219 | 23 | — | 0550-export.js |
| histAnswerKey | 35245 | 6 | — | 0550-export.js |
| histSameLine | 35254 | 2 | — | 0550-export.js |
| renumberRead | 35260 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35275 | 6 | — | 0550-export.js |
| parseHistoryFile | 35282 | 91 | — | 0550-export.js |
| histCsvKey | 35398 | 1 | — | 0550-export.js |
| readHistoryFile | 35407 | 85 | histPinned | 0550-export.js |
| historyFileText | 35496 | 1 | — | 0550-export.js |
| exportHistory | 35499 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35530 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35535 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35543 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35553 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35559 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35568 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35586 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35616 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35639 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35646 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35681 | 7 | — | 0570-back-pause.js |
| resetKeys | 35692 | 5 | — | 0570-back-pause.js |
| resetSheet | 35697 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35722 | 12 | — | 0570-back-pause.js |
| undoReady | 35736 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35740 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35742 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35745 | 7 | — | 0570-back-pause.js |
| resetAll | 35752 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35782 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35791 | 23 | — | 0570-back-pause.js |
| defsOf | 35814 | 1 | — | 0570-back-pause.js |
| namesGone | 35816 | 10 | — | 0570-back-pause.js |
| putBackLater | 35829 | 7 | — | 0570-back-pause.js |
| lostSheet | 35838 | 10 | — | 0570-back-pause.js |
| resetUndo | 35848 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35909 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35918 | 4 | — | 0570-back-pause.js |
| plainObj | 35922 | 1 | — | 0570-back-pause.js |
| keptInner | 35924 | 1 | — | 0570-back-pause.js |
| nameOk | 35926 | 1 | — | 0570-back-pause.js |
| textOk | 35927 | 1 | — | 0570-back-pause.js |
| defVarOk | 35928 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35929 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35932 | 2 | — | 0570-back-pause.js |
| backupValue | 35935 | 56 | — | 0570-back-pause.js |
| backupCheck | 35994 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36043 | 4 | — | 0570-back-pause.js |
| utf8Size | 36068 | 10 | — | 0570-back-pause.js |
| megabytes | 36078 | 1 | — | 0570-back-pause.js |
| groupedInt | 36079 | 1 | — | 0570-back-pause.js |
| backupOver | 36081 | 35 | — | 0570-back-pause.js |
| backupData | 36117 | 24 | — | 0570-back-pause.js |
| backupExport | 36141 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36178 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36192 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36210 | 13 | — | 0570-back-pause.js |
| backupArrived | 36224 | 7 | — | 0570-back-pause.js |
| backupSheet | 36232 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36262 | 1 | — | 0570-back-pause.js |
| defineEach | 36264 | 12 | — | 0570-back-pause.js |
| backupApply | 36276 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36327 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36328 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36361 | 3 | — | 0580-boot.js |
| activeSkin | 36364 | 1 | — | 0580-boot.js |
| skinFace | 36366 | 6 | — | 0580-boot.js |
| openSettingAt | 36373 | 8 | — | 0580-boot.js |
| openThemes | 36382 | 5 | — | 0580-boot.js |
| closeSkinTip | 36392 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36393 | 21 | skinTip | 0580-boot.js |
| tellBars | 36417 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36427 | 7 | — | 0580-boot.js |
| addKeyHint | 36435 | 4 | — | 0580-boot.js |
| syncKeyHints | 36439 | 6 | — | 0580-boot.js |
| fitKeyHints | 36447 | 13 | — | 0580-boot.js |
| applyTheme | 36461 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36492 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36516 | 20 | — | 0580-boot.js |
| chooseLanguage | 36539 | 5 | — | 0580-boot.js |
| langAutoLabel | 36545 | 5 | — | 0580-boot.js |
| langAutoNote | 36550 | 1 | — | 0580-boot.js |
| setLanguage | 36551 | 25 | — | 0580-boot.js |
| boot | 36600 | 28 | — | 0580-boot.js |
| startupMark | 36633 | 8 | — | 0580-boot.js |
| startEngine | 36641 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
