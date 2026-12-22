# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,696、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22874 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30682 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29711 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24260 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5210 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22618 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27569 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25688 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34191 | 205 | settings | 0520-settings.js |
| openPlot | 13506 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16424 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24905 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21704 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32440 | 193 | tools | 0480-tools-1.js |
| openWhole | 8944 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19018 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31420 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20697 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19784 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16647 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21496 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29311 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11273 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25997 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32194 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17212 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16169 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15923 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14208 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21170 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11435 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1673 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2664 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27803 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1547 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10696 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1680 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2170 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2405 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26170 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8078 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2629 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26298 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29584 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1677 | 46 | 2 | keepLine, releaseKept |
| histSel | 1655 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1682 | 7 | 2 | liveCell, liveCellOff |
| page | 1964 | 7 | 2 | setPage, settingsChanged |
| sugData | 12349 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36324 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1655 | 4 | 2 | closeNews, showNews |
| memory | 1657 | 4 | 2 | memAdd, memOp |
| fromBand | 1683 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 536 | 3 | 2 | ansAgain, ansBack |
| committing | 5187 | 3 | 2 | commit, commitWork |
| stopping | 5187 | 3 | 2 | commit, commitWork |
| skinTip | 36389 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1655 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1682 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1753 | 2 | 2 | autoFold, foldKeys |
| refitT | 737 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 818 | 1 | 2 | openSettings, saveSettings |
| livePending | 1681 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5187 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11808 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12349 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35011 | 1 | 2 | clearHistImport, importHistory |
| S | 786 | 79 | 1 | openSettings |
| NF | 857 | 45 | 1 | applyNumFmt |
| commaMode | 857 | 35 | 1 | applyNumFmt |
| engineReady | 3227 | 11 | 1 | startEngine |
| ansNos | 1564 | 8 | 1 | setAnsNos |
| PRO | 1114 | 6 | 1 | proChanged |
| keysFolded | 2214 | 6 | 1 | foldKeys |
| dualKeys | 2170 | 5 | 1 | applyDualKeys |
| histTouching | 1696 | 4 | 1 | histTouchEnd |
| rpnKeys | 2123 | 4 | 1 | buildKeypad |
| digitsSeen | 27013 | 4 | 1 | digitsMark |
| histReveal | 1686 | 3 | 1 | revealHistLine |
| pinch | 1813 | 3 | 1 | bindPinch |
| engineName | 34524 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 546 | 2 | 1 | setAnsFromPage |
| liveRes | 1681 | 2 | 1 | showPreview |
| progEl | 2342 | 2 | 1 | progBand |
| previewTimer | 3227 | 2 | 1 | exprChanged |
| busyTimer | 5187 | 2 | 1 | commitWork |
| flashTimer | 5484 | 2 | 1 | flashRecorded |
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
| normalizeExpr | 3207 | 10 | — | 0090-elements-2.js |
| normalizeField | 3217 | 7 | — | 0090-elements-2.js |
| noteField | 3234 | 9 | — | 0090-elements-2.js |
| stepField | 3243 | 13 | — | 0090-elements-2.js |
| syncTyping | 3258 | 1 | — | 0090-elements-2.js |
| exprChanged | 3259 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3280 | 1 | — | 0090-elements-2.js |
| updateMathView | 3284 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3314 | 8 | — | 0090-elements-2.js |
| mathMarks | 3325 | 9 | — | 0090-elements-2.js |
| naturalSource | 3337 | 8 | — | 0090-elements-2.js |
| revealAt | 3345 | 10 | — | 0090-elements-2.js |
| revealIn | 3356 | 5 | — | 0090-elements-2.js |
| inputNotes | 3396 | 82 | — | 0090-elements-2.js |
| withNotes | 3479 | 10 | — | 0090-elements-2.js |
| previewFor | 3491 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3518 | 9 | — | 0090-elements-2.js |
| previewRefs | 3530 | 9 | — | 0090-elements-2.js |
| runPreview | 3539 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3575 | 16 | — | 0090-elements-2.js |
| shownText | 3592 | 6 | — | 0090-elements-2.js |
| displayResult | 3598 | 6 | — | 0090-elements-2.js |
| copyResultText | 3606 | 5 | — | 0090-elements-2.js |
| latexOf | 3614 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3648 | 20 | — | 0090-elements-2.js |
| ungroupText | 3670 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3676 | 4 | — | 0090-elements-2.js |
| resultText | 3680 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3691 | 40 | — | 0090-elements-2.js |
| supText | 3744 | 1 | — | 0090-elements-2.js |
| topApprox | 3746 | 13 | — | 0090-elements-2.js |
| resultLines | 3760 | 7 | — | 0090-elements-2.js |
| hasUnits | 3768 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3774 | 7 | — | 0090-elements-2.js |
| numberNodes | 3784 | 41 | — | 0090-elements-2.js |
| plainInto | 3826 | 14 | — | 0090-elements-2.js |
| groupText | 3846 | 14 | — | 0090-elements-2.js |
| mathWords | 3864 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3928 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3959 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3996 | 7 | — | 0090-elements-2.js |
| showResult | 4003 | 20 | — | 0090-elements-2.js |
| showReply | 4023 | 1 | — | 0090-elements-2.js |
| fitLines | 4026 | 27 | — | 0090-elements-2.js |
| isMathWord | 4056 | 1 | — | 0090-elements-2.js |
| mathResult | 4059 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4200 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4201 | 6 | — | 0090-elements-2.js |
| endsOpen | 4208 | 1 | — | 0090-elements-2.js |
| localMessage | 4209 | 13 | — | 0090-elements-2.js |
| sayable | 4230 | 1 | — | 0090-elements-2.js |
| POLE | 4231 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4232 | 1 | — | 0090-elements-2.js |
| typedCall | 4234 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4245 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4258 | 1 | — | 0100-giac-1.js |
| casKind | 4259 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4278 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4290 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4300 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4310 | 10 | — | 0100-giac-1.js |
| casHint | 4321 | 13 | — | 0100-giac-1.js |
| casLoad | 4337 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4341 | 9 | — | 0100-giac-1.js |
| casFailText | 4352 | 1 | — | 0100-giac-1.js |
| casPlain | 4359 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4360 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4365 | 6 | — | 0100-giac-1.js |
| casSame | 4373 | 5 | — | 0100-giac-1.js |
| casNum | 4394 | 6 | — | 0100-giac-1.js |
| casClose | 4402 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4407 | 1 | — | 0100-giac-1.js |
| listOf | 4408 | 1 | — | 0100-giac-1.js |
| casCheck | 4409 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4517 | 5 | — | 0100-giac-1.js |
| casDefinite | 4527 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4579 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4611 | 23 | — | 0100-giac-1.js |
| topSplit | 4635 | 9 | — | 0100-giac-1.js |
| casAngled | 4650 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4656 | 12 | — | 0100-giac-1.js |
| casTry | 4668 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4803 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4822 | 68 | — | 0100-giac-1.js |
| topArgs | 4891 | 10 | — | 0100-giac-1.js |
| orderNote | 4905 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4908 | 1 | — | 0100-giac-1.js |
| engineForm | 4909 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4910 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4911 | 44 | — | 0100-giac-1.js |
| exactAgain | 4966 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4977 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5014 | 15 | — | 0100-giac-1.js |
| quantityName | 5029 | 1 | — | 0100-giac-1.js |
| dimText | 5031 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5043 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5048 | 25 | — | 0100-giac-1.js |
| showPreview | 5081 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5093 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5094 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5095 | 36 | — | 0100-giac-1.js |
| inchHint | 5134 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5145 | 1 | — | 0100-giac-1.js |
| symbolNote | 5148 | 20 | — | 0100-giac-1.js |
| inchNote | 5168 | 11 | — | 0100-giac-1.js |
| cutMessage | 5180 | 6 | — | 0100-giac-1.js |
| commit | 5198 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5210 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5478 | 1 | — | 0100-giac-1.js |
| keptStale | 5479 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5481 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5485 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5492 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5536 | 19 | — | 0100-giac-1.js |
| releaseKept | 5557 | 31 | kept | 0100-giac-1.js |
| keptCut | 5594 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5642 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5666 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5676 | 16 | — | 0100-giac-1.js |
| definitionMade | 5692 | 30 | — | 0100-giac-1.js |
| setInput | 5722 | 8 | — | 0100-giac-1.js |
| hasAns | 5736 | 1 | — | 0110-giac-2.js |
| ansResolved | 5737 | 13 | — | 0110-giac-2.js |
| ansAgain | 5755 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5779 | 7 | — | 0110-giac-2.js |
| announce | 5810 | 7 | — | 0110-giac-2.js |
| formBoxes | 5843 | 1 | — | 0110-giac-2.js |
| cfRow | 5845 | 1 | — | 0110-giac-2.js |
| cfCol | 5846 | 1 | — | 0110-giac-2.js |
| cfOp | 5847 | 1 | — | 0110-giac-2.js |
| cfBig | 5848 | 1 | — | 0110-giac-2.js |
| cfT | 5849 | 1 | — | 0110-giac-2.js |
| cfLbl | 5850 | 1 | — | 0110-giac-2.js |
| textWidth | 5950 | 1 | — | 0110-giac-2.js |
| cfTeX | 5952 | 1 | — | 0110-giac-2.js |
| renderTeX | 5953 | 4 | — | 0110-giac-2.js |
| scanBox | 5961 | 11 | — | 0110-giac-2.js |
| boxText | 5973 | 5 | — | 0110-giac-2.js |
| isName | 5978 | 1 | — | 0110-giac-2.js |
| asUnknown | 5981 | 5 | — | 0110-giac-2.js |
| formUnknown | 5989 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5991 | 9 | — | 0110-giac-2.js |
| formVar | 6001 | 5 | — | 0110-giac-2.js |
| formValue | 6006 | 10 | — | 0110-giac-2.js |
| eqNames | 6017 | 4 | — | 0110-giac-2.js |
| countEq | 6021 | 1 | — | 0110-giac-2.js |
| formProblems | 6023 | 36 | — | 0110-giac-2.js |
| formMissing | 6060 | 9 | — | 0110-giac-2.js |
| openForm | 6070 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6193 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6255 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6279 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6329 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6333 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6368 | 7 | — | 0110-giac-2.js |
| showCellPos | 6375 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6380 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6408 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6418 | 1 | — | 0110-giac-2.js |
| buildEquations | 6419 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6453 | 2 | — | 0110-giac-2.js |
| removeEquation | 6455 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6466 | 6 | — | 0110-giac-2.js |
| eqSide | 6473 | 5 | — | 0110-giac-2.js |
| solveExpr | 6478 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6492 | 4 | — | 0110-giac-2.js |
| closeForm | 6496 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6508 | 4 | — | 0110-giac-2.js |
| focusBox | 6515 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6524 | 11 | — | 0110-giac-2.js |
| formEnter | 6538 | 17 | — | 0110-giac-2.js |
| formChanged | 6555 | 67 | — | 0110-giac-2.js |
| revealResult | 6626 | 14 | — | 0110-giac-2.js |
| formInsert | 6641 | 17 | — | 0110-giac-2.js |
| formCalculate | 6658 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6691 | 8 | — | 0110-giac-2.js |
| formRestore | 6699 | 8 | — | 0110-giac-2.js |
| formRemember | 6708 | 19 | — | 0110-giac-2.js |
| keepDraft | 6730 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6735 | 5 | — | 0110-giac-2.js |
| formStep | 6741 | 14 | — | 0110-giac-2.js |
| formClear | 6755 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6766 | 23 | — | 0110-giac-2.js |
| matrixCells | 6790 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6800 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6813 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6830 | 11 | — | 0110-giac-2.js |
| pasteValue | 6843 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6851 | 10 | — | 0110-giac-2.js |
| pastedValues | 6862 | 12 | — | 0110-giac-2.js |
| pasteText | 6876 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6882 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6949 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6958 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6987 | 27 | — | 0110-giac-2.js |
| parseBlock | 7014 | 17 | — | 0110-giac-2.js |
| formPaste | 7031 | 42 | — | 0110-giac-2.js |
| splitTop | 7075 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7086 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7129 | 8 | — | 0110-giac-2.js |
| hasX | 7143 | 1 | — | 0110-giac-2.js |
| r6 | 7144 | 1 | — | 0110-giac-2.js |
| eqVars | 7145 | 4 | — | 0110-giac-2.js |
| formGraphable | 7149 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7169 | 11 | — | 0110-giac-2.js |
| around | 7180 | 1 | — | 0110-giac-2.js |
| pairText | 7181 | 1 | — | 0110-giac-2.js |
| formGraph | 7182 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7266 | 11 | — | 0120-giac-3.js |
| plotSystem | 7278 | 15 | — | 0120-giac-3.js |
| matrixRows | 7304 | 15 | — | 0120-giac-3.js |
| graphRoute | 7319 | 32 | — | 0120-giac-3.js |
| graphOf | 7351 | 23 | — | 0120-giac-3.js |
| graphLabel | 7375 | 2 | — | 0120-giac-3.js |
| plottable | 7382 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7391 | 1 | — | 0120-giac-3.js |
| beforeClose | 7393 | 4 | — | 0120-giac-3.js |
| selectBox | 7399 | 17 | — | 0120-giac-3.js |
| firstPart | 7418 | 5 | — | 0120-giac-3.js |
| referenceParts | 7436 | 1 | — | 0120-giac-3.js |
| referenceText | 7437 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7438 | 1 | — | 0120-giac-3.js |
| lineRefs | 7440 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7441 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7463 | 16 | — | 0120-giac-3.js |
| rowValue | 7509 | 7 | — | 0120-giac-3.js |
| insertText | 7519 | 7 | — | 0120-giac-3.js |
| wrapValue | 7526 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7540 | 7 | — | 0120-giac-3.js |
| roundHowText | 7548 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7554 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7579 | 4 | — | 0120-giac-3.js |
| halfUlp | 7584 | 6 | — | 0120-giac-3.js |
| keptValue | 7597 | 7 | — | 0120-giac-3.js |
| applyUnc | 7606 | 10 | — | 0120-giac-3.js |
| settlePM | 7620 | 1 | — | 0120-giac-3.js |
| settleUnc | 7625 | 21 | — | 0120-giac-3.js |
| pmRight | 7664 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7665 | 1 | — | 0120-giac-3.js |
| lossKind | 7666 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7681 | 1 | — | 0120-giac-3.js |
| lossFound | 7684 | 17 | — | 0120-giac-3.js |
| settleLoss | 7703 | 31 | — | 0120-giac-3.js |
| lossPreview | 7736 | 6 | — | 0120-giac-3.js |
| decParts | 7744 | 6 | — | 0120-giac-3.js |
| sigDigits | 7751 | 1 | — | 0120-giac-3.js |
| roundSig | 7753 | 12 | — | 0120-giac-3.js |
| decAgree | 7766 | 7 | — | 0120-giac-3.js |
| curPrecision | 7774 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7778 | 1 | — | 0120-giac-3.js |
| ansBack | 7794 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7812 | 1 | — | 0120-giac-3.js |
| bigGet | 7818 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7821 | 1 | — | 0120-giac-3.js |
| bigTried | 7822 | 1 | — | 0120-giac-3.js |
| hpGet | 7823 | 1 | — | 0120-giac-3.js |
| selUnc | 7827 | 5 | — | 0120-giac-3.js |
| lineUsable | 7833 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7835 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7839 | 5 | — | 0120-giac-3.js |
| refApprox | 7845 | 12 | — | 0120-giac-3.js |
| refineRefs | 7861 | 31 | — | 0120-giac-3.js |
| askExact | 7898 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7905 | 10 | — | 0120-giac-3.js |
| knowSure | 7917 | 17 | — | 0120-giac-3.js |
| sureRefs | 7935 | 1 | — | 0120-giac-3.js |
| lineAgain | 7941 | 1 | — | 0120-giac-3.js |
| bigExact | 7942 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7984 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7996 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8002 | 4 | — | 0120-giac-3.js |
| insertResult | 8007 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8045 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8054 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8056 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8062 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8063 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8071 | 1 | — | 0120-giac-3.js |
| renderHistory | 8079 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8118 | 4 | — | 0120-giac-3.js |
| drawOlder | 8122 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8137 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8141 | 12 | — | 0120-giac-3.js |
| historyItem | 8154 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8217 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8243 | 16 | — | 0120-giac-3.js |
| oneItems | 8265 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8266 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8267 | 11 | — | 0120-giac-3.js |
| oneLines | 8278 | 14 | — | 0120-giac-3.js |
| edgeFade | 8294 | 6 | — | 0120-giac-3.js |
| fadeSel | 8304 | 1 | — | 0120-giac-3.js |
| fadesIn | 8305 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8318 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8327 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8353 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8404 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8405 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8413 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8447 | 92 | — | 0120-giac-3.js |
| functionOfX | 8542 | 8 | — | 0120-giac-3.js |
| outerParens | 8551 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8570 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8629 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8639 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8649 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8662 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8666 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8678 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8691 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8694 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8714 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8720 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8721 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8728 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8757 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8758 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8762 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8782 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8897 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8944 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9133 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9198 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9230 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9251 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10363 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10375 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10398 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10401 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10405 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10422 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10426 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10427 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10439 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10450 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10512 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10551 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10680 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10722 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10729 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10730 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10743 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10744 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10745 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10751 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10777 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10785 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10851 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10893 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10902 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10911 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10920 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10930 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10944 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10960 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10965 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10977 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10978 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10980 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10983 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10990 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11002 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11003 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11005 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11014 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11029 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11040 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11041 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11058 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11074 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11089 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11103 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11104 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11106 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11153 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11171 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11179 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11200 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11201 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11212 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11225 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11259 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11273 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11427 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11436 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11454 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11463 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11484 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11490 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11511 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11517 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11527 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11542 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11574 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11579 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11618 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11647 | 17 | — | 0150-a-line-of-the.js |
| panel | 11666 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11711 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11780 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11788 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11809 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11814 | 14 | — | 0160-examples.js |
| runStarter | 11828 | 6 | nextOpts | 0160-examples.js |
| useExample | 11978 | 5 | — | 0160-examples.js |
| openExamples | 11983 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12017 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12052 | 7 | — | 0170-catalogs.js |
| catName | 12096 | 1 | — | 0170-catalogs.js |
| openCatalog | 12215 | 73 | — | 0170-catalogs.js |
| catalogRow | 12288 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12322 | 11 | — | 0170-catalogs.js |
| useItem | 12333 | 5 | — | 0170-catalogs.js |
| unitText | 12375 | 5 | — | 0170-catalogs.js |
| loadSugData | 12380 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12387 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12415 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12431 | 15 | — | 0170-catalogs.js |
| unitsIn | 12448 | 14 | — | 0170-catalogs.js |
| unitNote | 12462 | 1 | — | 0170-catalogs.js |
| conversionChips | 12478 | 13 | — | 0170-catalogs.js |
| nameChips | 12493 | 40 | — | 0170-catalogs.js |
| unitCategory | 12534 | 4 | — | 0170-catalogs.js |
| showSuggest | 12538 | 11 | — | 0170-catalogs.js |
| applySuggest | 12550 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12571 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12613 | 62 | — | 0170-catalogs.js |
| argContext | 12680 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12698 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12734 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12762 | 1 | — | 0180-plot.js |
| topParts | 12764 | 12 | — | 0180-plot.js |
| topEquals | 12777 | 9 | — | 0180-plot.js |
| lineItems | 12789 | 28 | — | 0180-plot.js |
| equal2dKey | 12821 | 1 | — | 0180-plot.js |
| equal2dFor | 12822 | 9 | — | 0180-plot.js |
| plotItems | 12831 | 7 | — | 0180-plot.js |
| itemDefines | 12841 | 1 | — | 0180-plot.js |
| boxKind | 12855 | 1 | — | 0180-plot.js |
| tRange | 12857 | 1 | — | 0180-plot.js |
| sampleCurve | 12859 | 27 | — | 0180-plot.js |
| marchCells | 12888 | 48 | — | 0180-plot.js |
| gridAxis | 12936 | 1 | — | 0180-plot.js |
| computeImplicit | 12938 | 50 | — | 0180-plot.js |
| implicitWindow | 12989 | 8 | — | 0180-plot.js |
| shownExpr | 13000 | 1 | — | 0180-plot.js |
| setItems | 13001 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13042 | 1 | — | 0190-sliders.js |
| sliderLetters | 13044 | 13 | — | 0190-sliders.js |
| withSliders | 13058 | 4 | — | 0190-sliders.js |
| sliderOf | 13065 | 9 | — | 0190-sliders.js |
| sliderSet | 13074 | 5 | — | 0190-sliders.js |
| sliderValues | 13079 | 5 | — | 0190-sliders.js |
| sliderShown | 13084 | 1 | — | 0190-sliders.js |
| sliderBox | 13087 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13213 | 22 | — | 0190-sliders.js |
| sliderGif | 13237 | 39 | — | 0190-sliders.js |
| frameWithBand | 13277 | 12 | — | 0190-sliders.js |
| closedCurve | 13291 | 6 | — | 0190-sliders.js |
| selfCrossings | 13303 | 35 | — | 0190-sliders.js |
| crossesItself | 13338 | 38 | — | 0190-sliders.js |
| overlapShare | 13379 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13415 | 1 | — | 0190-sliders.js |
| curveValue | 13416 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13432 | 23 | — | 0190-sliders.js |
| computeCurves | 13455 | 12 | — | 0190-sliders.js |
| curvesBox | 13468 | 8 | — | 0190-sliders.js |
| drawCurves | 13476 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13496 | 10 | — | 0190-sliders.js |
| openPlot | 13506 | 204 | — | 0190-sliders.js |
| openPlotWith | 13718 | 30 | — | 0190-sliders.js |
| askEngine | 13754 | 4 | — | 0190-sliders.js |
| numValue | 13762 | 5 | — | 0190-sliders.js |
| exactText | 13768 | 4 | — | 0190-sliders.js |
| withoutC | 13775 | 8 | — | 0190-sliders.js |
| applyPending | 13784 | 45 | — | 0190-sliders.js |
| compute | 13829 | 98 | — | 0190-sliders.js |
| autoView | 13927 | 50 | — | 0190-sliders.js |
| ctlRoom | 13978 | 4 | — | 0190-sliders.js |
| withoutRoom | 13983 | 5 | — | 0190-sliders.js |
| gifRoom | 13989 | 5 | — | 0190-sliders.js |
| niceStep | 13994 | 6 | — | 0190-sliders.js |
| engineNum | 14001 | 3 | — | 0190-sliders.js |
| fmt | 14005 | 7 | — | 0190-sliders.js |
| gridValues | 14014 | 8 | — | 0190-sliders.js |
| viewOk | 14023 | 4 | — | 0190-sliders.js |
| draw | 14027 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14138 | 27 | — | 0190-sliders.js |
| shortValue | 14167 | 10 | — | 0190-sliders.js |
| zoom | 14177 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14208 | 134 | — | 0190-sliders.js |
| showPoint | 14342 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14368 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14416 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14417 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14422 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14438 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14442 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14443 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14458 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14487 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14497 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14518 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14575 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14577 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14581 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14592 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14603 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14614 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14639 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14654 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14675 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14689 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14708 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14728 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14741 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14770 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14775 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14788 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14796 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14798 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14817 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14840 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14846 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14854 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14873 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14904 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14916 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14929 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14931 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14936 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14942 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14943 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14945 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14946 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14953 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14971 | 24 | — | 0220-only-where-the-functions.js |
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
| drawShape2d | 15261 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15272 | 23 | — | 0230-area.js |
| areaG | 15295 | 1 | — | 0230-area.js |
| areaTyped | 15299 | 1 | — | 0230-area.js |
| areaPairChanged | 15300 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15372 | 16 | — | 0230-area.js |
| findCrossings | 15392 | 34 | — | 0230-area.js |
| crossingsOver | 15429 | 12 | — | 0230-area.js |
| niceNumber | 15443 | 14 | — | 0230-area.js |
| short | 15457 | 1 | — | 0230-area.js |
| numberPart | 15459 | 4 | — | 0230-area.js |
| splitRoots | 15464 | 8 | — | 0230-area.js |
| computeArea | 15475 | 11 | — | 0230-area.js |
| areaKey | 15487 | 4 | — | 0230-area.js |
| showAreaMode | 15491 | 7 | — | 0230-area.js |
| setAreaMode | 15498 | 11 | — | 0230-area.js |
| revealArea | 15510 | 9 | — | 0230-area.js |
| computeAreaOnly | 15520 | 75 | — | 0230-area.js |
| seriesY | 15597 | 11 | — | 0230-area.js |
| drawArea | 15608 | 88 | — | 0230-area.js |
| fmtK | 15697 | 5 | — | 0230-area.js |
| revState | 15703 | 4 | — | 0230-area.js |
| revUndoable | 15707 | 12 | — | 0230-area.js |
| revRestore | 15719 | 7 | — | 0230-area.js |
| revOpen | 15727 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15746 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15747 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15749 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15754 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15766 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15769 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15783 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15817 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15824 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15832 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15852 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15862 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15866 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15921 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15923 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16061 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16088 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16169 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16313 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16345 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16358 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16374 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16375 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16377 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16389 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16402 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16409 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16413 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16424 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16630 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16647 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16813 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16831 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16834 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16858 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16878 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16885 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16910 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16923 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16989 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17103 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17138 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17151 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17181 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17203 | 1 | — | 0260-volume.js |
| shapeTo3d | 17205 | 7 | — | 0260-volume.js |
| buildVolume3d | 17212 | 143 | — | 0260-volume.js |
| volumeAuto | 17357 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17369 | 6 | — | 0260-volume.js |
| drawSphere | 17377 | 25 | — | 0260-volume.js |
| clearVolume | 17403 | 8 | — | 0260-volume.js |
| setVolumeShade | 17413 | 15 | — | 0260-volume.js |
| solidNow | 17436 | 7 | — | 0260-volume.js |
| showSolidValues | 17443 | 17 | — | 0260-volume.js |
| solidRefresh | 17461 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17466 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17473 | 30 | — | 0260-volume.js |
| volumeSetup | 17504 | 10 | — | 0260-volume.js |
| realRegion | 17524 | 10 | — | 0260-volume.js |
| findRealRegion | 17534 | 58 | — | 0260-volume.js |
| signChanges | 17593 | 9 | — | 0260-volume.js |
| polar | 17602 | 1 | — | 0260-volume.js |
| regionExpr | 17605 | 6 | — | 0260-volume.js |
| regionNumeric | 17613 | 10 | — | 0260-volume.js |
| regionDigits | 17624 | 1 | — | 0260-volume.js |
| regionExact | 17630 | 1 | — | 0260-volume.js |
| regionIntegral | 17633 | 9 | — | 0260-volume.js |
| aboutValue | 17643 | 1 | — | 0260-volume.js |
| computeVolume | 17646 | 32 | — | 0260-volume.js |
| encOffer | 17681 | 9 | — | 0260-volume.js |
| computeSurface | 17692 | 64 | — | 0260-volume.js |
| encD | 17779 | 1 | — | 0260-volume.js |
| encGrid | 17781 | 5 | — | 0260-volume.js |
| encParts | 17787 | 22 | — | 0260-volume.js |
| encEdge | 17811 | 14 | — | 0260-volume.js |
| nearSimples | 17826 | 12 | — | 0260-volume.js |
| nearSimple | 17838 | 1 | — | 0260-volume.js |
| shiftSq | 17840 | 1 | — | 0260-volume.js |
| encValues | 17842 | 1 | — | 0260-volume.js |
| encRound | 17844 | 39 | — | 0260-volume.js |
| encRect | 17885 | 33 | — | 0260-volume.js |
| encSum | 17920 | 28 | — | 0260-volume.js |
| encNumeric | 17950 | 6 | — | 0260-volume.js |
| encText | 17957 | 12 | — | 0260-volume.js |
| encExpr | 17971 | 13 | — | 0260-volume.js |
| encIntegral | 17986 | 20 | — | 0260-volume.js |
| encRegion | 18009 | 34 | — | 0260-volume.js |
| computeEnclosed | 18044 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18134 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18135 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18148 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18160 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18181 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18183 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18282 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18354 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18371 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18371 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18373 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18380 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18395 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18403 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18409 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18443 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18453 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18465 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18549 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18555 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18564 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18637 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18639 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18648 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18673 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18704 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18770 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18790 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18803 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18814 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18815 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18821 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18871 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18872 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18878 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18902 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18911 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18942 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18949 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18952 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18959 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18977 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18981 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19005 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19012 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19017 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19018 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19202 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19215 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19265 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19273 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19289 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19323 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19341 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19342 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19349 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19355 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19367 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19372 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19387 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19406 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19427 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19477 | 10 | — | 0290-3d-plot-1.js |
| labText | 19488 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19491 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19492 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19503 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19518 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19523 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19542 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19557 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19586 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19588 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19590 | 1 | — | 0290-3d-plot-1.js |
| digits | 19592 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19602 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19606 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19613 | 29 | — | 0290-3d-plot-1.js |
| digText | 19643 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19652 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19654 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19656 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19660 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19672 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19752 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19761 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19777 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19784 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19957 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19984 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20013 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20034 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20046 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20059 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20072 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20132 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20135 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20164 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20242 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20273 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20315 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20361 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20368 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20374 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20383 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20388 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20394 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20395 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20396 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20400 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20401 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20402 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20410 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20462 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20486 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20543 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20573 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20604 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20628 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20635 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20690 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20697 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20908 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20927 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20970 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20973 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20974 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20976 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20980 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20986 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21101 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21150 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21170 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21305 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21318 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21375 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21496 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21661 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21704 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21904 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21925 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21927 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21938 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21957 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21988 | 1 | — | 0310-3d-plot-3.js |
| pp | 21990 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21993 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22000 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22010 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22017 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22055 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22095 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22103 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22110 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22140 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22142 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22149 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22166 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22180 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22255 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22370 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22440 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22469 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22522 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22547 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22606 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22618 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22870 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22874 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23657 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23670 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23691 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23722 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23942 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23943 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23945 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23957 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23960 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23961 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23967 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23978 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23979 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23992 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24025 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24039 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24059 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24082 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24106 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24127 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24142 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24162 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24188 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24198 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24221 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24234 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24260 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24790 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24796 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24798 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24817 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24875 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24879 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24885 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24893 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24905 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25108 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25111 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25114 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25115 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25116 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25142 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25149 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25161 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25170 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25190 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25213 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25219 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25223 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25242 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25280 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25324 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25358 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25360 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25361 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25367 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25369 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25381 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25394 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25406 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25417 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25436 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25449 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25471 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25478 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25490 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25495 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25540 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25568 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25583 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25620 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25688 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25901 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25926 | 14 | — | 0380-user-definitions.js |
| noteNames | 25941 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25957 | 26 | — | 0380-user-definitions.js |
| renameDef | 25987 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25996 | 1 | — | 0380-user-definitions.js |
| openDefs | 25997 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26144 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26152 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26171 | 9 | — | 0390-exchange-rates.js |
| openRates | 26180 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26214 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26224 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26225 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26234 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26245 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26255 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26299 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26320 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26332 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26345 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26358 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26359 | 28 | — | 0400-history-search-selection.js |
| selKey | 26392 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26393 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26417 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26442 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26450 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26478 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26486 | 12 | — | 0400-history-search-selection.js |
| selMore | 26498 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26571 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26576 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26588 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26589 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26605 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26614 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26639 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26664 | 12 | — | 0410-memory-keys.js |
| showMemory | 26676 | 6 | — | 0410-memory-keys.js |
| memOp | 26688 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26705 | 3 | — | 0410-memory-keys.js |
| memAdd | 26708 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26758 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26775 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26785 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26791 | 5 | — | 0420-what-is-new.js |
| closeNews | 26798 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26799 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26844 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26867 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26868 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26871 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26882 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26884 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26913 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26923 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26928 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26937 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26987 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26989 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27005 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27014 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27023 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27041 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27063 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27081 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27090 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27107 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27110 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27116 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27125 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27135 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27146 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27170 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27191 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27192 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27206 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27212 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27218 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27233 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27337 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27344 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27372 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27378 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27387 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27394 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27403 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27408 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27413 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27414 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27415 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27424 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27429 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27440 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27447 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27471 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27474 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27491 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27522 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27529 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27532 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27535 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27539 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27550 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27569 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27788 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27806 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27808 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27816 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27819 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27828 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27835 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27842 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27870 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27871 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27875 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27887 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27901 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27963 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27996 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28085 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28098 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28131 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28194 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28196 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28232 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28265 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28278 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28292 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28353 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28363 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28373 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28476 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28551 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28601 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28674 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28714 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28719 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28725 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28783 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28792 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28812 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28814 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28820 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28866 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28881 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28885 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28891 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28897 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28943 | 1 | — | 0450-conversion.js |
| fuelFrom | 28944 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28947 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28966 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28968 | 5 | — | 0460-statistics-1.js |
| statNum | 28974 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28989 | 5 | — | 0460-statistics-1.js |
| statVal | 28998 | 4 | — | 0460-statistics-1.js |
| statPlain | 29010 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29021 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29033 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29045 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29058 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29065 | 4 | — | 0460-statistics-1.js |
| statMedian | 29075 | 1 | — | 0460-statistics-1.js |
| statSum | 29079 | 5 | — | 0460-statistics-1.js |
| statOne | 29085 | 17 | — | 0460-statistics-1.js |
| allSame | 29105 | 1 | — | 0460-statistics-1.js |
| statLine | 29108 | 17 | — | 0460-statistics-1.js |
| statR2 | 29127 | 10 | — | 0460-statistics-1.js |
| statModels | 29138 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29257 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29267 | 14 | — | 0460-statistics-1.js |
| slipKey | 29309 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29311 | 155 | — | 0460-statistics-1.js |
| importDecode | 29481 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29498 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29519 | 7 | — | 0460-statistics-1.js |
| importParse | 29527 | 33 | — | 0460-statistics-1.js |
| importFailText | 29560 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29571 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29586 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29661 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29685 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29691 | 2 | — | 0460-statistics-1.js |
| noteWord | 29695 | 1 | — | 0460-statistics-1.js |
| noteUses | 29697 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29711 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30387 | 9 | — | 0460-statistics-1.js |
| DISTS | 30397 | 7 | — | 0460-statistics-1.js |
| distCheck | 30406 | 7 | — | 0460-statistics-1.js |
| distPdf | 30414 | 14 | — | 0460-statistics-1.js |
| distMoments | 30449 | 7 | — | 0470-statistics-2.js |
| distRange | 30456 | 8 | — | 0470-statistics-2.js |
| distExpr | 30470 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30487 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30530 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30558 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30574 | 8 | — | 0470-statistics-2.js |
| tickNum | 30582 | 1 | — | 0470-statistics-2.js |
| binStep | 30586 | 10 | — | 0470-statistics-2.js |
| statPoly | 30597 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30618 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30620 | 1 | — | 0470-statistics-2.js |
| statsNow | 30626 | 1 | — | 0470-statistics-2.js |
| statsWith | 30633 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30645 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30668 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30682 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31420 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31805 | 1 | — | 0480-tools-1.js |
| toolMatches | 31806 | 6 | — | 0480-tools-1.js |
| toolTexts | 31817 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31830 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31839 | 4 | — | 0480-tools-1.js |
| toolMoment | 31848 | 1 | — | 0480-tools-1.js |
| toolCopy | 31849 | 1 | — | 0480-tools-1.js |
| toolKeep | 31850 | 1 | — | 0480-tools-1.js |
| toolMemo | 31852 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31853 | 1 | — | 0480-tools-1.js |
| itApi | 31854 | 8 | — | 0480-tools-1.js |
| loadCAD | 31863 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31869 | 4 | — | 0480-tools-1.js |
| cadApi | 31873 | 12 | — | 0480-tools-1.js |
| openCAD | 31885 | 4 | — | 0480-tools-1.js |
| pickCad | 31891 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31916 | 8 | — | 0480-tools-1.js |
| cadArrived | 31924 | 26 | — | 0480-tools-1.js |
| loadAR | 31951 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31954 | 4 | — | 0480-tools-1.js |
| arApi | 31960 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31967 | 3 | — | 0480-tools-1.js |
| loadTech | 31973 | 4 | — | 0480-tools-1.js |
| jsonOf | 31977 | 1 | — | 0480-tools-1.js |
| techApi | 31978 | 23 | — | 0480-tools-1.js |
| openTech | 32001 | 3 | — | 0480-tools-1.js |
| addToolLine | 32006 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32020 | 1 | — | 0480-tools-1.js |
| itKindOf | 32025 | 15 | — | 0480-tools-1.js |
| itWork | 32040 | 4 | — | 0480-tools-1.js |
| itPreview | 32045 | 8 | — | 0480-tools-1.js |
| itCommit | 32054 | 8 | — | 0480-tools-1.js |
| updateItBand | 32065 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32081 | 3 | — | 0480-tools-1.js |
| useTool | 32084 | 11 | — | 0480-tools-1.js |
| toolRow | 32095 | 5 | — | 0480-tools-1.js |
| openTools | 32100 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32166 | 2 | — | 0480-tools-1.js |
| PV | 32169 | 23 | — | 0480-tools-1.js |
| PHYS | 32194 | 144 | — | 0480-tools-1.js |
| sigDigits | 32339 | 8 | — | 0480-tools-1.js |
| sigRound | 32349 | 13 | — | 0480-tools-1.js |
| unitShow | 32363 | 1 | — | 0480-tools-1.js |
| supNum | 32364 | 1 | — | 0480-tools-1.js |
| unitDim | 32367 | 8 | — | 0480-tools-1.js |
| physValue | 32377 | 14 | — | 0480-tools-1.js |
| physParse | 32392 | 6 | — | 0480-tools-1.js |
| physSolve | 32399 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32440 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32641 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32642 | 1 | — | 0480-tools-1.js |
| prRng | 32645 | 5 | — | 0480-tools-1.js |
| prGcd | 32650 | 1 | — | 0480-tools-1.js |
| prQ | 32651 | 1 | — | 0480-tools-1.js |
| prQtext | 32652 | 1 | — | 0480-tools-1.js |
| prPoly | 32655 | 9 | — | 0480-tools-1.js |
| prMake | 32665 | 75 | — | 0480-tools-1.js |
| prSteps | 32741 | 1 | — | 0480-tools-1.js |
| prAsk | 32742 | 6 | — | 0480-tools-1.js |
| prAnswer | 32749 | 8 | — | 0480-tools-1.js |
| prParts | 32758 | 7 | — | 0480-tools-1.js |
| prJudge | 32766 | 23 | — | 0480-tools-1.js |
| prHint | 32790 | 11 | — | 0480-tools-1.js |
| prRedo | 32801 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32802 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32803 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32807 | 2 | — | 0480-tools-1.js |
| prIsIT | 32809 | 1 | — | 0480-tools-1.js |
| prSub | 32810 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32811 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32812 | 76 | — | 0480-tools-1.js |
| prAskIT | 32888 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32914 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32926 | 18 | — | 0480-tools-1.js |
| prHintIT | 32945 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32973 | 32 | — | 0480-tools-1.js |
| itGoName | 33121 | 6 | — | 0490-tools-2.js |
| itGo | 33127 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33132 | 23 | — | 0490-tools-2.js |
| openITIndex | 33155 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33169 | 13 | — | 0490-tools-2.js |
| prPrint | 33182 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33192 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33302 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33386 | 1 | — | 0490-tools-2.js |
| cardOf | 33395 | 1 | — | 0490-tools-2.js |
| levelName | 33396 | 1 | — | 0490-tools-2.js |
| openLearn | 33397 | 30 | — | 0490-tools-2.js |
| cardGraph | 33428 | 34 | — | 0490-tools-2.js |
| cardExample | 33466 | 18 | — | 0490-tools-2.js |
| cardSection | 33484 | 1 | — | 0490-tools-2.js |
| symLearned | 33501 | 1 | — | 0490-tools-2.js |
| symDictInto | 33502 | 26 | — | 0490-tools-2.js |
| symExample | 33532 | 7 | — | 0490-tools-2.js |
| symSlider | 33540 | 25 | — | 0490-tools-2.js |
| openSymCard | 33566 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33593 | 33 | — | 0490-tools-2.js |
| openCard | 33627 | 34 | — | 0490-tools-2.js |
| autoArgs | 33662 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33672 | 27 | — | 0490-tools-2.js |
| keyWhere | 33703 | 8 | — | 0490-tools-2.js |
| howShown | 33711 | 1 | — | 0490-tools-2.js |
| howGo | 33712 | 1 | — | 0490-tools-2.js |
| howRow | 33713 | 9 | — | 0490-tools-2.js |
| cardForLine | 33723 | 24 | — | 0490-tools-2.js |
| cardKeys | 33748 | 1 | — | 0490-tools-2.js |
| cardHow | 33753 | 7 | — | 0490-tools-2.js |
| lsE | 33761 | 1 | — | 0490-tools-2.js |
| lsS | 33762 | 1 | — | 0490-tools-2.js |
| lessonFill | 33773 | 10 | — | 0490-tools-2.js |
| prHow | 33784 | 1 | — | 0490-tools-2.js |
| unitSheet | 33787 | 10 | — | 0490-tools-2.js |
| newestLine | 33800 | 1 | — | 0490-tools-2.js |
| openToolId | 33801 | 1 | — | 0490-tools-2.js |
| open3dTry | 33802 | 7 | — | 0490-tools-2.js |
| needLine | 33809 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33810 | 36 | — | 0490-tools-2.js |
| openAppCard | 33846 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33865 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33870 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33878 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33890 | 8 | — | 0500-lists.js |
| openLists | 33898 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33908 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33974 | 2 | — | 0510-result-actions.js |
| copyActs | 33976 | 1 | — | 0510-result-actions.js |
| valueSheet | 33977 | 6 | — | 0510-result-actions.js |
| resultSheet | 33991 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34004 | 7 | — | 0510-result-actions.js |
| keepResult | 34018 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34191 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34396 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34433 | 10 | — | 0520-settings.js |
| fitBar | 34449 | 8 | — | 0520-settings.js |
| fitEntry | 34467 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34483 | 10 | — | 0520-settings.js |
| precisionSheet | 34494 | 14 | — | 0520-settings.js |
| cycle | 34508 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34534 | 5 | — | 0530-about.js |
| shareApp | 34540 | 6 | — | 0530-about.js |
| sendFeedback | 34548 | 9 | — | 0530-about.js |
| openAbout | 34557 | 51 | — | 0530-about.js |
| loadLicenses | 34609 | 10 | — | 0530-about.js |
| openLicenses | 34619 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34649 | 1 | — | 0540-pro.js |
| proPrompt | 34655 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34692 | 5 | — | 0540-pro.js |
| openTerms | 34700 | 1 | — | 0540-pro.js |
| cautionLine | 34706 | 4 | — | 0540-pro.js |
| joinSentences | 34711 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34716 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34728 | 1 | — | 0540-pro.js |
| PRO_LINE | 34730 | 24 | — | 0540-pro.js |
| PRO_INFO | 34755 | 32 | — | 0540-pro.js |
| proFeatures | 34791 | 7 | — | 0540-pro.js |
| proIco | 34821 | 6 | — | 0540-pro.js |
| freeFeatures | 34828 | 6 | — | 0540-pro.js |
| openPro | 34834 | 7 | — | 0540-pro.js |
| proStrip | 34845 | 18 | — | 0540-pro.js |
| fillPro | 34863 | 78 | — | 0540-pro.js |
| buyPro | 34941 | 4 | — | 0540-pro.js |
| restorePro | 34945 | 5 | — | 0540-pro.js |
| proChanged | 34951 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34967 | 30 | — | 0550-export.js |
| plainNumber | 35002 | 4 | — | 0550-export.js |
| clearHistImport | 35014 | 4 | histImport | 0550-export.js |
| importHistory | 35018 | 6 | histImport | 0550-export.js |
| csvContext | 35039 | 6 | — | 0550-export.js |
| readContext | 35045 | 13 | — | 0550-export.js |
| mapSnapshot | 35058 | 1 | — | 0550-export.js |
| fitFormOk | 35063 | 1 | — | 0550-export.js |
| histArith | 35069 | 28 | — | 0550-export.js |
| histValueOk | 35097 | 1 | — | 0550-export.js |
| histDec | 35105 | 1 | — | 0550-export.js |
| histKindCell | 35113 | 1 | — | 0550-export.js |
| histValueCell | 35120 | 1 | — | 0550-export.js |
| histSolFits | 35123 | 9 | — | 0550-export.js |
| histValueFits | 35135 | 21 | — | 0550-export.js |
| histToolFromFile | 35160 | 15 | — | 0550-export.js |
| histKeyExpr | 35176 | 1 | — | 0550-export.js |
| histFromComma | 35178 | 7 | — | 0550-export.js |
| histFromFile | 35189 | 6 | — | 0550-export.js |
| histExprFromFile | 35198 | 4 | — | 0550-export.js |
| histMinute | 35204 | 1 | — | 0550-export.js |
| histFileSame | 35217 | 23 | — | 0550-export.js |
| histAnswerKey | 35243 | 6 | — | 0550-export.js |
| histSameLine | 35252 | 2 | — | 0550-export.js |
| renumberRead | 35258 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35273 | 6 | — | 0550-export.js |
| parseHistoryFile | 35280 | 91 | — | 0550-export.js |
| histCsvKey | 35396 | 1 | — | 0550-export.js |
| readHistoryFile | 35405 | 85 | histPinned | 0550-export.js |
| historyFileText | 35494 | 1 | — | 0550-export.js |
| exportHistory | 35497 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35528 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35533 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35541 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35551 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35557 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35566 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35584 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35614 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35637 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35644 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35679 | 7 | — | 0570-back-pause.js |
| resetKeys | 35690 | 5 | — | 0570-back-pause.js |
| resetSheet | 35695 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35720 | 12 | — | 0570-back-pause.js |
| undoReady | 35734 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35738 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35740 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35743 | 7 | — | 0570-back-pause.js |
| resetAll | 35750 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35780 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35789 | 23 | — | 0570-back-pause.js |
| defsOf | 35812 | 1 | — | 0570-back-pause.js |
| namesGone | 35814 | 10 | — | 0570-back-pause.js |
| putBackLater | 35827 | 7 | — | 0570-back-pause.js |
| lostSheet | 35836 | 10 | — | 0570-back-pause.js |
| resetUndo | 35846 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35907 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35916 | 4 | — | 0570-back-pause.js |
| plainObj | 35920 | 1 | — | 0570-back-pause.js |
| keptInner | 35922 | 1 | — | 0570-back-pause.js |
| nameOk | 35924 | 1 | — | 0570-back-pause.js |
| textOk | 35925 | 1 | — | 0570-back-pause.js |
| defVarOk | 35926 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35927 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35930 | 2 | — | 0570-back-pause.js |
| backupValue | 35933 | 56 | — | 0570-back-pause.js |
| backupCheck | 35992 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36041 | 4 | — | 0570-back-pause.js |
| utf8Size | 36066 | 10 | — | 0570-back-pause.js |
| megabytes | 36076 | 1 | — | 0570-back-pause.js |
| groupedInt | 36077 | 1 | — | 0570-back-pause.js |
| backupOver | 36079 | 35 | — | 0570-back-pause.js |
| backupData | 36115 | 24 | — | 0570-back-pause.js |
| backupExport | 36139 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36176 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36190 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36208 | 13 | — | 0570-back-pause.js |
| backupArrived | 36222 | 7 | — | 0570-back-pause.js |
| backupSheet | 36230 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36260 | 1 | — | 0570-back-pause.js |
| defineEach | 36262 | 12 | — | 0570-back-pause.js |
| backupApply | 36274 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36325 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36326 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36359 | 3 | — | 0580-boot.js |
| activeSkin | 36362 | 1 | — | 0580-boot.js |
| skinFace | 36364 | 6 | — | 0580-boot.js |
| openSettingAt | 36371 | 8 | — | 0580-boot.js |
| openThemes | 36380 | 5 | — | 0580-boot.js |
| closeSkinTip | 36390 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36391 | 21 | skinTip | 0580-boot.js |
| tellBars | 36415 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36425 | 7 | — | 0580-boot.js |
| addKeyHint | 36433 | 4 | — | 0580-boot.js |
| syncKeyHints | 36437 | 6 | — | 0580-boot.js |
| fitKeyHints | 36445 | 13 | — | 0580-boot.js |
| applyTheme | 36459 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36490 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36514 | 20 | — | 0580-boot.js |
| chooseLanguage | 36537 | 5 | — | 0580-boot.js |
| langAutoLabel | 36543 | 5 | — | 0580-boot.js |
| langAutoNote | 36548 | 1 | — | 0580-boot.js |
| setLanguage | 36549 | 25 | — | 0580-boot.js |
| boot | 36598 | 28 | — | 0580-boot.js |
| startupMark | 36631 | 8 | — | 0580-boot.js |
| startEngine | 36639 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
