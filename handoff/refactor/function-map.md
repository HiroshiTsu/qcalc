# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,624、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22802 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30610 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29639 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24188 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22546 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5172 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27497 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25616 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34119 | 205 | settings | 0520-settings.js |
| openPlot | 13448 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16356 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24833 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21632 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32368 | 193 | tools | 0480-tools-1.js |
| openWhole | 8898 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18950 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31348 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20625 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19716 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16579 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21424 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29239 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11229 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25925 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32122 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17144 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16101 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15855 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14134 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21098 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11391 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1605 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2596 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27731 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1479 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10650 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1612 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2102 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2337 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26098 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8034 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2561 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26226 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29512 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1609 | 46 | 2 | keepLine, releaseKept |
| histSel | 1587 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1614 | 7 | 2 | liveCell, liveCellOff |
| page | 1896 | 7 | 2 | setPage, settingsChanged |
| sugData | 12305 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36252 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1587 | 4 | 2 | closeNews, showNews |
| memory | 1589 | 4 | 2 | memAdd, memOp |
| fromBand | 1615 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5149 | 3 | 2 | commit, commitWork |
| stopping | 5149 | 3 | 2 | commit, commitWork |
| skinTip | 36317 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1587 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1614 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1685 | 2 | 2 | autoFold, foldKeys |
| refitT | 683 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 764 | 1 | 2 | openSettings, saveSettings |
| livePending | 1613 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5149 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11764 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12305 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34939 | 1 | 2 | clearHistImport, importHistory |
| S | 732 | 79 | 1 | openSettings |
| NF | 803 | 45 | 1 | applyNumFmt |
| commaMode | 803 | 35 | 1 | applyNumFmt |
| engineReady | 3156 | 11 | 1 | startEngine |
| ansNos | 1496 | 8 | 1 | setAnsNos |
| PRO | 1046 | 6 | 1 | proChanged |
| keysFolded | 2146 | 6 | 1 | foldKeys |
| dualKeys | 2102 | 5 | 1 | applyDualKeys |
| histTouching | 1628 | 4 | 1 | histTouchEnd |
| rpnKeys | 2055 | 4 | 1 | buildKeypad |
| digitsSeen | 26941 | 4 | 1 | digitsMark |
| histReveal | 1618 | 3 | 1 | revealHistLine |
| pinch | 1745 | 3 | 1 | bindPinch |
| engineName | 34452 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1613 | 2 | 1 | showPreview |
| progEl | 2274 | 2 | 1 | progBand |
| previewTimer | 3156 | 2 | 1 | exprChanged |
| busyTimer | 5149 | 2 | 1 | commitWork |
| flashTimer | 5443 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 683 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 524 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 661 | 1 | — | 0040-settings.js |
| clampText | 662 | 1 | — | 0040-settings.js |
| textFactor | 663 | 1 | — | 0040-settings.js |
| textScale | 664 | 1 | — | 0040-settings.js |
| histScale | 665 | 1 | — | 0040-settings.js |
| wrapMode | 673 | 1 | — | 0040-settings.js |
| wrapChars | 674 | 1 | — | 0040-settings.js |
| applyWrap | 675 | 5 | — | 0040-settings.js |
| applyTextSize | 684 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 700 | 5 | refitT | 0040-settings.js |
| setTextFactor | 707 | 8 | — | 0040-settings.js |
| saveSettings | 765 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 785 | 4 | — | 0050-number-format.js |
| localeFormat | 792 | 11 | — | 0050-number-format.js |
| groupLike | 810 | 14 | — | 0050-number-format.js |
| applyNumFmt | 825 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 855 | 13 | — | 0050-number-format.js |
| isDigit | 868 | 1 | — | 0050-number-format.js |
| ungroupDots | 874 | 4 | — | 0050-number-format.js |
| toInternal | 878 | 10 | — | 0050-number-format.js |
| toDisplay | 889 | 8 | — | 0050-number-format.js |
| mathSource | 913 | 13 | — | 0050-number-format.js |
| commaMath | 927 | 17 | — | 0050-number-format.js |
| decSign | 945 | 1 | — | 0050-number-format.js |
| digitSpaces | 957 | 22 | — | 0050-number-format.js |
| groupedRun | 982 | 11 | — | 0050-number-format.js |
| inverseProblem | 996 | 5 | — | 0050-number-format.js |
| formatProblem | 1002 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1047 | 8 | — | 0060-pro.js |
| proOffered | 1055 | 1 | — | 0060-pro.js |
| hasPro | 1056 | 1 | — | 0060-pro.js |
| proGate | 1127 | 6 | — | 0060-pro.js |
| maxPrecision | 1133 | 1 | — | 0060-pro.js |
| try3dLeft | 1143 | 4 | — | 0060-pro.js |
| can3d | 1147 | 1 | — | 0060-pro.js |
| may3d | 1149 | 1 | — | 0060-pro.js |
| open3dOk | 1151 | 6 | — | 0060-pro.js |
| startTry3d | 1157 | 6 | — | 0060-pro.js |
| endTry3d | 1164 | 7 | — | 0060-pro.js |
| showTry3d | 1171 | 1 | — | 0060-pro.js |
| trycadLeft | 1176 | 1 | — | 0060-pro.js |
| trycadMark | 1180 | 1 | — | 0060-pro.js |
| trycadWasOn | 1181 | 1 | — | 0060-pro.js |
| cadOk | 1182 | 12 | — | 0060-pro.js |
| endTrycad | 1194 | 6 | — | 0060-pro.js |
| left3d | 1202 | 6 | — | 0060-pro.js |
| reviewApi | 1232 | 4 | — | 0060-pro.js |
| reviewRec | 1236 | 1 | — | 0060-pro.js |
| installTime | 1244 | 6 | — | 0060-pro.js |
| reviewWhy | 1251 | 22 | — | 0060-pro.js |
| reviewMoment | 1274 | 6 | — | 0060-pro.js |
| askReview | 1280 | 6 | — | 0060-pro.js |
| reviewNote | 1286 | 1 | — | 0060-pro.js |
| noteUse | 1292 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1297 | 9 | — | 0060-pro.js |
| reviewDone | 1307 | 7 | — | 0060-pro.js |
| decimalsOnly | 1321 | 1 | — | 0060-pro.js |
| optsFor | 1322 | 4 | — | 0060-pro.js |
| addNotes | 1329 | 4 | — | 0060-pro.js |
| exactBeside | 1336 | 4 | — | 0060-pro.js |
| plainerForms | 1340 | 16 | — | 0060-pro.js |
| engineOpts | 1356 | 7 | — | 0060-pro.js |
| timeLimit | 1386 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1404 | 14 | — | 0070-history.js |
| histLineCheck | 1444 | 16 | — | 0070-history.js |
| validAnsNo | 1460 | 1 | — | 0070-history.js |
| histNoOf | 1478 | 1 | — | 0070-history.js |
| numberLines | 1481 | 6 | histNo | 0070-history.js |
| ansSkip | 1495 | 1 | — | 0070-history.js |
| setAnsNos | 1504 | 4 | ansNos | 0070-history.js |
| ansOf | 1510 | 13 | — | 0070-history.js |
| ansFollowHistory | 1525 | 12 | — | 0070-history.js |
| ansNowIndex | 1538 | 6 | — | 0070-history.js |
| toAsk | 1559 | 1 | — | 0070-history.js |
| askUses | 1560 | 16 | — | 0070-history.js |
| saveHistoryNow | 1577 | 1 | — | 0070-history.js |
| trimHistory | 1580 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1639 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1645 | 1 | — | 0080-elements-1.js |
| histUser | 1646 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1647 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1673 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1688 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1699 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1721 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1727 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1746 | 1 | — | 0080-elements-1.js |
| pinchApply | 1749 | 9 | — | 0080-elements-1.js |
| freezeLong | 1762 | 9 | — | 0080-elements-1.js |
| thawLong | 1771 | 1 | — | 0080-elements-1.js |
| bindPinch | 1772 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1882 | 1 | — | 0080-elements-1.js |
| makeKey | 1921 | 44 | — | 0080-elements-1.js |
| bindPress | 1968 | 26 | — | 0080-elements-1.js |
| openVarPop | 1997 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2011 | 1 | — | 0080-elements-1.js |
| symPage | 2015 | 23 | — | 0080-elements-1.js |
| symFields | 2039 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2056 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2104 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2127 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2128 | 12 | — | 0080-elements-1.js |
| foldKeys | 2147 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2163 | 35 | — | 0080-elements-1.js |
| setPage | 2198 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2211 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2224 | 9 | — | 0080-elements-1.js |
| progOn | 2244 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2245 | 4 | — | 0080-elements-1.js |
| progType | 2250 | 7 | — | 0080-elements-1.js |
| progInt | 2258 | 5 | — | 0080-elements-1.js |
| progParts | 2263 | 11 | — | 0080-elements-1.js |
| progBand | 2275 | 10 | progEl | 0080-elements-1.js |
| progSave | 2285 | 1 | — | 0080-elements-1.js |
| rpnClean | 2301 | 9 | — | 0080-elements-1.js |
| rpnItem | 2311 | 8 | — | 0080-elements-1.js |
| rpnLine | 2320 | 1 | — | 0080-elements-1.js |
| rpnFill | 2322 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2329 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2336 | 1 | — | 0080-elements-1.js |
| rpnSave | 2338 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2339 | 1 | — | 0080-elements-1.js |
| rpnKey | 2343 | 7 | — | 0080-elements-1.js |
| rpnArg | 2353 | 14 | — | 0080-elements-1.js |
| rpnWork | 2370 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2380 | 1 | — | 0080-elements-1.js |
| rpnTake | 2381 | 15 | — | 0080-elements-1.js |
| rpnOp | 2396 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2421 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2432 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2443 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2449 | 7 | — | 0080-elements-1.js |
| rpnShown | 2460 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2473 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2504 | 6 | — | 0080-elements-1.js |
| progRefresh | 2511 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2516 | 37 | — | 0080-elements-1.js |
| offerUndo | 2562 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2567 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2585 | 8 | — | 0080-elements-1.js |
| tgt | 2597 | 1 | — | 0080-elements-1.js |
| targetChanged | 2598 | 1 | — | 0080-elements-1.js |
| boxSelected | 2600 | 1 | — | 0080-elements-1.js |
| insert | 2601 | 32 | — | 0080-elements-1.js |
| naturalKey | 2638 | 17 | — | 0080-elements-1.js |
| naturalMove | 2657 | 11 | — | 0080-elements-1.js |
| mlOn | 2675 | 1 | — | 0080-elements-1.js |
| mlSetup | 2686 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2715 | 1 | — | 0080-elements-1.js |
| mlFromField | 2718 | 12 | — | 0080-elements-1.js |
| mlChanged | 2731 | 12 | — | 0080-elements-1.js |
| mlWords | 2744 | 5 | — | 0080-elements-1.js |
| mlTeX | 2754 | 15 | — | 0080-elements-1.js |
| mlInsert | 2770 | 11 | — | 0080-elements-1.js |
| mlAction | 2782 | 9 | — | 0080-elements-1.js |
| action | 2791 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2881 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2999 | 14 | — | 0080-elements-1.js |
| autosize | 3013 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3035 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3042 | 15 | — | 0080-elements-1.js |
| revealX | 3057 | 15 | — | 0080-elements-1.js |
| focusExpr | 3072 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3090 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3123 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3139 | 7 | — | 0090-elements-2.js |
| normalizeField | 3146 | 7 | — | 0090-elements-2.js |
| noteField | 3163 | 9 | — | 0090-elements-2.js |
| stepField | 3172 | 13 | — | 0090-elements-2.js |
| syncTyping | 3187 | 1 | — | 0090-elements-2.js |
| exprChanged | 3188 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3209 | 1 | — | 0090-elements-2.js |
| updateMathView | 3213 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3243 | 8 | — | 0090-elements-2.js |
| mathMarks | 3254 | 9 | — | 0090-elements-2.js |
| naturalSource | 3266 | 8 | — | 0090-elements-2.js |
| revealAt | 3274 | 10 | — | 0090-elements-2.js |
| revealIn | 3285 | 5 | — | 0090-elements-2.js |
| inputNotes | 3325 | 92 | — | 0090-elements-2.js |
| withNotes | 3418 | 10 | — | 0090-elements-2.js |
| previewFor | 3430 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3457 | 9 | — | 0090-elements-2.js |
| previewRefs | 3469 | 9 | — | 0090-elements-2.js |
| runPreview | 3478 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3514 | 16 | — | 0090-elements-2.js |
| shownText | 3531 | 6 | — | 0090-elements-2.js |
| displayResult | 3537 | 6 | — | 0090-elements-2.js |
| copyResultText | 3545 | 5 | — | 0090-elements-2.js |
| latexOf | 3553 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3587 | 20 | — | 0090-elements-2.js |
| ungroupText | 3609 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3615 | 4 | — | 0090-elements-2.js |
| resultText | 3619 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3630 | 40 | — | 0090-elements-2.js |
| supText | 3683 | 1 | — | 0090-elements-2.js |
| topApprox | 3685 | 13 | — | 0090-elements-2.js |
| resultLines | 3699 | 7 | — | 0090-elements-2.js |
| hasUnits | 3707 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3713 | 7 | — | 0090-elements-2.js |
| numberNodes | 3723 | 41 | — | 0090-elements-2.js |
| plainInto | 3765 | 14 | — | 0090-elements-2.js |
| groupText | 3785 | 14 | — | 0090-elements-2.js |
| mathWords | 3803 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3867 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3898 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3935 | 7 | — | 0090-elements-2.js |
| showResult | 3942 | 20 | — | 0090-elements-2.js |
| showReply | 3962 | 1 | — | 0090-elements-2.js |
| fitLines | 3965 | 27 | — | 0090-elements-2.js |
| isMathWord | 3995 | 1 | — | 0090-elements-2.js |
| mathResult | 3998 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4139 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4140 | 6 | — | 0090-elements-2.js |
| endsOpen | 4147 | 1 | — | 0090-elements-2.js |
| localMessage | 4148 | 13 | — | 0090-elements-2.js |
| sayable | 4169 | 1 | — | 0090-elements-2.js |
| POLE | 4170 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4171 | 1 | — | 0090-elements-2.js |
| typedCall | 4173 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4184 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4197 | 1 | — | 0100-giac-1.js |
| casKind | 4198 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4217 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4229 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4239 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4249 | 10 | — | 0100-giac-1.js |
| casHint | 4260 | 13 | — | 0100-giac-1.js |
| casLoad | 4276 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4280 | 9 | — | 0100-giac-1.js |
| casFailText | 4291 | 1 | — | 0100-giac-1.js |
| casPlain | 4298 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4299 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4304 | 6 | — | 0100-giac-1.js |
| casSame | 4312 | 5 | — | 0100-giac-1.js |
| casNum | 4333 | 6 | — | 0100-giac-1.js |
| casClose | 4341 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4346 | 1 | — | 0100-giac-1.js |
| listOf | 4347 | 1 | — | 0100-giac-1.js |
| casCheck | 4348 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4456 | 5 | — | 0100-giac-1.js |
| casDefinite | 4466 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4518 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4550 | 23 | — | 0100-giac-1.js |
| topSplit | 4574 | 9 | — | 0100-giac-1.js |
| casAngled | 4589 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4595 | 12 | — | 0100-giac-1.js |
| casTry | 4607 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4742 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4761 | 65 | — | 0100-giac-1.js |
| topArgs | 4827 | 10 | — | 0100-giac-1.js |
| engineForm | 4841 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4842 | 75 | — | 0100-giac-1.js |
| exactAgain | 4928 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4939 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4976 | 15 | — | 0100-giac-1.js |
| quantityName | 4991 | 1 | — | 0100-giac-1.js |
| dimText | 4993 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5005 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5010 | 25 | — | 0100-giac-1.js |
| showPreview | 5043 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5055 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5056 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5057 | 36 | — | 0100-giac-1.js |
| inchHint | 5096 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5107 | 1 | — | 0100-giac-1.js |
| symbolNote | 5110 | 20 | — | 0100-giac-1.js |
| inchNote | 5130 | 11 | — | 0100-giac-1.js |
| cutMessage | 5142 | 6 | — | 0100-giac-1.js |
| commit | 5160 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5172 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5437 | 1 | — | 0100-giac-1.js |
| keptStale | 5438 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5440 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5444 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5451 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5495 | 19 | — | 0100-giac-1.js |
| releaseKept | 5516 | 31 | kept | 0100-giac-1.js |
| keptCut | 5553 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5601 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5625 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5635 | 16 | — | 0100-giac-1.js |
| definitionMade | 5651 | 27 | — | 0100-giac-1.js |
| setInput | 5678 | 8 | — | 0100-giac-1.js |
| hasAns | 5692 | 1 | — | 0110-giac-2.js |
| ansResolved | 5693 | 13 | — | 0110-giac-2.js |
| ansAgain | 5711 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5735 | 7 | — | 0110-giac-2.js |
| announce | 5766 | 7 | — | 0110-giac-2.js |
| formBoxes | 5799 | 1 | — | 0110-giac-2.js |
| cfRow | 5801 | 1 | — | 0110-giac-2.js |
| cfCol | 5802 | 1 | — | 0110-giac-2.js |
| cfOp | 5803 | 1 | — | 0110-giac-2.js |
| cfBig | 5804 | 1 | — | 0110-giac-2.js |
| cfT | 5805 | 1 | — | 0110-giac-2.js |
| cfLbl | 5806 | 1 | — | 0110-giac-2.js |
| textWidth | 5906 | 1 | — | 0110-giac-2.js |
| cfTeX | 5908 | 1 | — | 0110-giac-2.js |
| renderTeX | 5909 | 4 | — | 0110-giac-2.js |
| scanBox | 5917 | 11 | — | 0110-giac-2.js |
| boxText | 5929 | 5 | — | 0110-giac-2.js |
| isName | 5934 | 1 | — | 0110-giac-2.js |
| asUnknown | 5937 | 5 | — | 0110-giac-2.js |
| formUnknown | 5945 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5947 | 9 | — | 0110-giac-2.js |
| formVar | 5957 | 5 | — | 0110-giac-2.js |
| formValue | 5962 | 10 | — | 0110-giac-2.js |
| eqNames | 5973 | 4 | — | 0110-giac-2.js |
| countEq | 5977 | 1 | — | 0110-giac-2.js |
| formProblems | 5979 | 36 | — | 0110-giac-2.js |
| formMissing | 6016 | 9 | — | 0110-giac-2.js |
| openForm | 6026 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6149 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6211 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6235 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6285 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6289 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6324 | 7 | — | 0110-giac-2.js |
| showCellPos | 6331 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6336 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6364 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6374 | 1 | — | 0110-giac-2.js |
| buildEquations | 6375 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6409 | 2 | — | 0110-giac-2.js |
| removeEquation | 6411 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6422 | 6 | — | 0110-giac-2.js |
| eqSide | 6429 | 5 | — | 0110-giac-2.js |
| solveExpr | 6434 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6448 | 4 | — | 0110-giac-2.js |
| closeForm | 6452 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6464 | 4 | — | 0110-giac-2.js |
| focusBox | 6471 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6480 | 11 | — | 0110-giac-2.js |
| formEnter | 6494 | 17 | — | 0110-giac-2.js |
| formChanged | 6511 | 67 | — | 0110-giac-2.js |
| revealResult | 6582 | 14 | — | 0110-giac-2.js |
| formInsert | 6597 | 17 | — | 0110-giac-2.js |
| formCalculate | 6614 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6647 | 8 | — | 0110-giac-2.js |
| formRestore | 6655 | 8 | — | 0110-giac-2.js |
| formRemember | 6664 | 19 | — | 0110-giac-2.js |
| keepDraft | 6686 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6691 | 5 | — | 0110-giac-2.js |
| formStep | 6697 | 14 | — | 0110-giac-2.js |
| formClear | 6711 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6722 | 23 | — | 0110-giac-2.js |
| matrixCells | 6746 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6756 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6769 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6786 | 11 | — | 0110-giac-2.js |
| pasteValue | 6799 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6807 | 10 | — | 0110-giac-2.js |
| pastedValues | 6818 | 12 | — | 0110-giac-2.js |
| pasteText | 6832 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6838 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6905 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6914 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6943 | 27 | — | 0110-giac-2.js |
| parseBlock | 6970 | 17 | — | 0110-giac-2.js |
| formPaste | 6987 | 42 | — | 0110-giac-2.js |
| splitTop | 7031 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7042 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7085 | 8 | — | 0110-giac-2.js |
| hasX | 7099 | 1 | — | 0110-giac-2.js |
| hasVar | 7100 | 1 | — | 0110-giac-2.js |
| r6 | 7101 | 1 | — | 0110-giac-2.js |
| eqVars | 7102 | 4 | — | 0110-giac-2.js |
| formGraphable | 7106 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7126 | 11 | — | 0110-giac-2.js |
| around | 7137 | 1 | — | 0110-giac-2.js |
| pairText | 7138 | 1 | — | 0110-giac-2.js |
| formGraph | 7139 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7223 | 11 | — | 0120-giac-3.js |
| plotSystem | 7235 | 15 | — | 0120-giac-3.js |
| matrixRows | 7261 | 15 | — | 0120-giac-3.js |
| graphRoute | 7276 | 32 | — | 0120-giac-3.js |
| graphOf | 7308 | 23 | — | 0120-giac-3.js |
| graphLabel | 7332 | 2 | — | 0120-giac-3.js |
| plottable | 7339 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7348 | 1 | — | 0120-giac-3.js |
| beforeClose | 7350 | 4 | — | 0120-giac-3.js |
| selectBox | 7356 | 17 | — | 0120-giac-3.js |
| firstPart | 7375 | 5 | — | 0120-giac-3.js |
| referenceParts | 7393 | 1 | — | 0120-giac-3.js |
| referenceText | 7394 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7395 | 1 | — | 0120-giac-3.js |
| lineRefs | 7397 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7398 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7420 | 16 | — | 0120-giac-3.js |
| rowValue | 7466 | 7 | — | 0120-giac-3.js |
| insertText | 7476 | 7 | — | 0120-giac-3.js |
| wrapValue | 7483 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7497 | 7 | — | 0120-giac-3.js |
| roundHowText | 7505 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7511 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7536 | 4 | — | 0120-giac-3.js |
| halfUlp | 7541 | 5 | — | 0120-giac-3.js |
| keptValue | 7553 | 7 | — | 0120-giac-3.js |
| applyUnc | 7562 | 10 | — | 0120-giac-3.js |
| settlePM | 7576 | 1 | — | 0120-giac-3.js |
| settleUnc | 7581 | 21 | — | 0120-giac-3.js |
| pmRight | 7620 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7621 | 1 | — | 0120-giac-3.js |
| lossKind | 7622 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7637 | 1 | — | 0120-giac-3.js |
| lossFound | 7640 | 17 | — | 0120-giac-3.js |
| settleLoss | 7659 | 31 | — | 0120-giac-3.js |
| lossPreview | 7692 | 6 | — | 0120-giac-3.js |
| decParts | 7700 | 6 | — | 0120-giac-3.js |
| sigDigits | 7707 | 1 | — | 0120-giac-3.js |
| roundSig | 7709 | 12 | — | 0120-giac-3.js |
| decAgree | 7722 | 7 | — | 0120-giac-3.js |
| curPrecision | 7730 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7734 | 1 | — | 0120-giac-3.js |
| ansBack | 7750 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7768 | 1 | — | 0120-giac-3.js |
| bigGet | 7774 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7777 | 1 | — | 0120-giac-3.js |
| bigTried | 7778 | 1 | — | 0120-giac-3.js |
| hpGet | 7779 | 1 | — | 0120-giac-3.js |
| selUnc | 7783 | 5 | — | 0120-giac-3.js |
| lineUsable | 7789 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7791 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7795 | 5 | — | 0120-giac-3.js |
| refApprox | 7801 | 12 | — | 0120-giac-3.js |
| refineRefs | 7817 | 31 | — | 0120-giac-3.js |
| askExact | 7854 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7861 | 10 | — | 0120-giac-3.js |
| knowSure | 7873 | 17 | — | 0120-giac-3.js |
| sureRefs | 7891 | 1 | — | 0120-giac-3.js |
| lineAgain | 7897 | 1 | — | 0120-giac-3.js |
| bigExact | 7898 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7940 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7952 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7958 | 4 | — | 0120-giac-3.js |
| insertResult | 7963 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8001 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8010 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8012 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8018 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8019 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8027 | 1 | — | 0120-giac-3.js |
| renderHistory | 8035 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8074 | 4 | — | 0120-giac-3.js |
| drawOlder | 8078 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8093 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8097 | 12 | — | 0120-giac-3.js |
| historyItem | 8110 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8173 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8199 | 16 | — | 0120-giac-3.js |
| oneItems | 8221 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8222 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8223 | 11 | — | 0120-giac-3.js |
| oneLines | 8234 | 14 | — | 0120-giac-3.js |
| edgeFade | 8250 | 6 | — | 0120-giac-3.js |
| fadeSel | 8260 | 1 | — | 0120-giac-3.js |
| fadesIn | 8261 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8274 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8283 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8309 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8360 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8361 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8369 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8403 | 92 | — | 0120-giac-3.js |
| functionOfX | 8498 | 8 | — | 0120-giac-3.js |
| outerParens | 8507 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8526 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8585 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8595 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8605 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8618 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8622 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8634 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8647 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8650 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8670 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8676 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8677 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8684 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8713 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8714 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8718 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8738 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8851 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8898 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9087 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9152 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9184 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9205 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10317 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10329 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10352 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10355 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10359 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10380 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10381 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10393 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10404 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10466 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10505 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10634 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10676 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10683 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10684 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10697 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10698 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10699 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10705 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10731 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10739 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10805 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10847 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10856 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10865 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10874 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10884 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10898 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10914 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10919 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10931 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10932 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10934 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10936 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10939 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10946 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10958 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10959 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10961 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10970 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10985 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10996 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10997 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11014 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11030 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11045 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11059 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11060 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11062 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11109 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11127 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11135 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11156 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11157 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11168 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11181 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11215 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11229 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11383 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11392 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11410 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11419 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11440 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11446 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11467 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11473 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11483 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11498 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11530 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11535 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11574 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11603 | 17 | — | 0150-a-line-of-the.js |
| panel | 11622 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11667 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11736 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11744 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11765 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11770 | 14 | — | 0160-examples.js |
| runStarter | 11784 | 6 | nextOpts | 0160-examples.js |
| useExample | 11934 | 5 | — | 0160-examples.js |
| openExamples | 11939 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11973 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12008 | 7 | — | 0170-catalogs.js |
| catName | 12052 | 1 | — | 0170-catalogs.js |
| openCatalog | 12171 | 73 | — | 0170-catalogs.js |
| catalogRow | 12244 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12278 | 11 | — | 0170-catalogs.js |
| useItem | 12289 | 5 | — | 0170-catalogs.js |
| unitText | 12331 | 5 | — | 0170-catalogs.js |
| loadSugData | 12336 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12343 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12371 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12387 | 15 | — | 0170-catalogs.js |
| unitsIn | 12404 | 14 | — | 0170-catalogs.js |
| unitNote | 12418 | 1 | — | 0170-catalogs.js |
| conversionChips | 12420 | 13 | — | 0170-catalogs.js |
| nameChips | 12435 | 40 | — | 0170-catalogs.js |
| unitCategory | 12476 | 4 | — | 0170-catalogs.js |
| showSuggest | 12480 | 11 | — | 0170-catalogs.js |
| applySuggest | 12492 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12513 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12555 | 62 | — | 0170-catalogs.js |
| argContext | 12622 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12640 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12676 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12704 | 1 | — | 0180-plot.js |
| topParts | 12706 | 12 | — | 0180-plot.js |
| topEquals | 12719 | 9 | — | 0180-plot.js |
| lineItems | 12731 | 28 | — | 0180-plot.js |
| equal2dKey | 12763 | 1 | — | 0180-plot.js |
| equal2dFor | 12764 | 9 | — | 0180-plot.js |
| plotItems | 12773 | 7 | — | 0180-plot.js |
| itemDefines | 12783 | 1 | — | 0180-plot.js |
| boxKind | 12797 | 1 | — | 0180-plot.js |
| tRange | 12799 | 1 | — | 0180-plot.js |
| sampleCurve | 12801 | 27 | — | 0180-plot.js |
| marchCells | 12830 | 48 | — | 0180-plot.js |
| gridAxis | 12878 | 1 | — | 0180-plot.js |
| computeImplicit | 12880 | 50 | — | 0180-plot.js |
| implicitWindow | 12931 | 8 | — | 0180-plot.js |
| shownExpr | 12942 | 1 | — | 0180-plot.js |
| setItems | 12943 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12984 | 1 | — | 0190-sliders.js |
| sliderLetters | 12986 | 13 | — | 0190-sliders.js |
| withSliders | 13000 | 4 | — | 0190-sliders.js |
| sliderOf | 13007 | 9 | — | 0190-sliders.js |
| sliderSet | 13016 | 5 | — | 0190-sliders.js |
| sliderValues | 13021 | 5 | — | 0190-sliders.js |
| sliderShown | 13026 | 1 | — | 0190-sliders.js |
| sliderBox | 13029 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13155 | 22 | — | 0190-sliders.js |
| sliderGif | 13179 | 39 | — | 0190-sliders.js |
| frameWithBand | 13219 | 12 | — | 0190-sliders.js |
| closedCurve | 13233 | 6 | — | 0190-sliders.js |
| selfCrossings | 13245 | 35 | — | 0190-sliders.js |
| crossesItself | 13280 | 38 | — | 0190-sliders.js |
| overlapShare | 13321 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13357 | 1 | — | 0190-sliders.js |
| curveValue | 13358 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13374 | 23 | — | 0190-sliders.js |
| computeCurves | 13397 | 12 | — | 0190-sliders.js |
| curvesBox | 13410 | 8 | — | 0190-sliders.js |
| drawCurves | 13418 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13438 | 10 | — | 0190-sliders.js |
| openPlot | 13448 | 204 | — | 0190-sliders.js |
| openPlotWith | 13660 | 30 | — | 0190-sliders.js |
| askEngine | 13696 | 4 | — | 0190-sliders.js |
| numValue | 13704 | 5 | — | 0190-sliders.js |
| exactText | 13710 | 4 | — | 0190-sliders.js |
| applyPending | 13715 | 45 | — | 0190-sliders.js |
| compute | 13760 | 93 | — | 0190-sliders.js |
| autoView | 13853 | 50 | — | 0190-sliders.js |
| ctlRoom | 13904 | 4 | — | 0190-sliders.js |
| withoutRoom | 13909 | 5 | — | 0190-sliders.js |
| gifRoom | 13915 | 5 | — | 0190-sliders.js |
| niceStep | 13920 | 6 | — | 0190-sliders.js |
| engineNum | 13927 | 3 | — | 0190-sliders.js |
| fmt | 13931 | 7 | — | 0190-sliders.js |
| gridValues | 13940 | 8 | — | 0190-sliders.js |
| viewOk | 13949 | 4 | — | 0190-sliders.js |
| draw | 13953 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14064 | 27 | — | 0190-sliders.js |
| shortValue | 14093 | 10 | — | 0190-sliders.js |
| zoom | 14103 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14134 | 134 | — | 0190-sliders.js |
| showPoint | 14268 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14294 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14343 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14344 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14349 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14365 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14369 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14370 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14385 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14414 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14424 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14445 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14504 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14513 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14524 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14535 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14546 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14571 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14586 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14607 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14621 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14640 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14660 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14673 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14702 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14707 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14720 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14728 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14730 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14749 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14772 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14778 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14786 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14805 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14836 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14848 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14861 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14863 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14868 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14874 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14875 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14877 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14878 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14885 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14903 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14930 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14998 | 62 | — | 0230-area.js |
| syncAreaBox | 15061 | 8 | — | 0230-area.js |
| setAreaOpen | 15071 | 11 | — | 0230-area.js |
| revToggled | 15084 | 11 | — | 0230-area.js |
| revFailed | 15103 | 6 | — | 0230-area.js |
| revLit | 15109 | 1 | — | 0230-area.js |
| revTo3d | 15110 | 25 | — | 0230-area.js |
| revHint | 15137 | 13 | — | 0230-area.js |
| revReady | 15152 | 7 | — | 0230-area.js |
| buildShapes | 15163 | 27 | — | 0230-area.js |
| buildShapes2d | 15190 | 1 | — | 0230-area.js |
| drawShape2d | 15193 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15204 | 23 | — | 0230-area.js |
| areaG | 15227 | 1 | — | 0230-area.js |
| areaTyped | 15231 | 1 | — | 0230-area.js |
| areaPairChanged | 15232 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15304 | 16 | — | 0230-area.js |
| findCrossings | 15324 | 34 | — | 0230-area.js |
| crossingsOver | 15361 | 12 | — | 0230-area.js |
| niceNumber | 15375 | 14 | — | 0230-area.js |
| short | 15389 | 1 | — | 0230-area.js |
| numberPart | 15391 | 4 | — | 0230-area.js |
| splitRoots | 15396 | 8 | — | 0230-area.js |
| computeArea | 15407 | 11 | — | 0230-area.js |
| areaKey | 15419 | 4 | — | 0230-area.js |
| showAreaMode | 15423 | 7 | — | 0230-area.js |
| setAreaMode | 15430 | 11 | — | 0230-area.js |
| revealArea | 15442 | 9 | — | 0230-area.js |
| computeAreaOnly | 15452 | 75 | — | 0230-area.js |
| seriesY | 15529 | 11 | — | 0230-area.js |
| drawArea | 15540 | 88 | — | 0230-area.js |
| fmtK | 15629 | 5 | — | 0230-area.js |
| revState | 15635 | 4 | — | 0230-area.js |
| revUndoable | 15639 | 12 | — | 0230-area.js |
| revRestore | 15651 | 7 | — | 0230-area.js |
| revOpen | 15659 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15678 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15679 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15681 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15686 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15698 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15701 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15715 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15749 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15756 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15764 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15784 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15794 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15798 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15853 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15855 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15993 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16020 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16101 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16245 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16277 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16290 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16306 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16307 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16309 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16321 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16334 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16341 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16345 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16356 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16562 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16579 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16745 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16763 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16766 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16790 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16810 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16817 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16842 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16855 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16921 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17035 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17070 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17083 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17113 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17135 | 1 | — | 0260-volume.js |
| shapeTo3d | 17137 | 7 | — | 0260-volume.js |
| buildVolume3d | 17144 | 143 | — | 0260-volume.js |
| volumeAuto | 17289 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17301 | 6 | — | 0260-volume.js |
| drawSphere | 17309 | 25 | — | 0260-volume.js |
| clearVolume | 17335 | 8 | — | 0260-volume.js |
| setVolumeShade | 17345 | 15 | — | 0260-volume.js |
| solidNow | 17368 | 7 | — | 0260-volume.js |
| showSolidValues | 17375 | 17 | — | 0260-volume.js |
| solidRefresh | 17393 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17398 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17405 | 30 | — | 0260-volume.js |
| volumeSetup | 17436 | 10 | — | 0260-volume.js |
| realRegion | 17456 | 10 | — | 0260-volume.js |
| findRealRegion | 17466 | 58 | — | 0260-volume.js |
| signChanges | 17525 | 9 | — | 0260-volume.js |
| polar | 17534 | 1 | — | 0260-volume.js |
| regionExpr | 17537 | 6 | — | 0260-volume.js |
| regionNumeric | 17545 | 10 | — | 0260-volume.js |
| regionDigits | 17556 | 1 | — | 0260-volume.js |
| regionExact | 17562 | 1 | — | 0260-volume.js |
| regionIntegral | 17565 | 9 | — | 0260-volume.js |
| aboutValue | 17575 | 1 | — | 0260-volume.js |
| computeVolume | 17578 | 32 | — | 0260-volume.js |
| encOffer | 17613 | 9 | — | 0260-volume.js |
| computeSurface | 17624 | 64 | — | 0260-volume.js |
| encD | 17711 | 1 | — | 0260-volume.js |
| encGrid | 17713 | 5 | — | 0260-volume.js |
| encParts | 17719 | 22 | — | 0260-volume.js |
| encEdge | 17743 | 14 | — | 0260-volume.js |
| nearSimples | 17758 | 12 | — | 0260-volume.js |
| nearSimple | 17770 | 1 | — | 0260-volume.js |
| shiftSq | 17772 | 1 | — | 0260-volume.js |
| encValues | 17774 | 1 | — | 0260-volume.js |
| encRound | 17776 | 39 | — | 0260-volume.js |
| encRect | 17817 | 33 | — | 0260-volume.js |
| encSum | 17852 | 28 | — | 0260-volume.js |
| encNumeric | 17882 | 6 | — | 0260-volume.js |
| encText | 17889 | 12 | — | 0260-volume.js |
| encExpr | 17903 | 13 | — | 0260-volume.js |
| encIntegral | 17918 | 20 | — | 0260-volume.js |
| encRegion | 17941 | 34 | — | 0260-volume.js |
| computeEnclosed | 17976 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18066 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18067 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18080 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18092 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18113 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18115 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18214 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18286 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18303 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18303 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18305 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18312 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18327 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18335 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18341 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18375 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18385 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18397 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18481 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18487 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18496 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18569 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18571 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18580 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18605 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18636 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18702 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18722 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18735 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18746 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18747 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18753 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18803 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18804 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18810 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18834 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18843 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18874 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18881 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18884 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18891 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18909 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18913 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18937 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18944 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18949 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18950 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19134 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19147 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19197 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19205 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19221 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19255 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19273 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19274 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19281 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19287 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19299 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19304 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19319 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19338 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19359 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19409 | 10 | — | 0290-3d-plot-1.js |
| labText | 19420 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19423 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19424 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19435 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19450 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19455 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19474 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19489 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19518 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19520 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19522 | 1 | — | 0290-3d-plot-1.js |
| digits | 19524 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19534 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19538 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19545 | 29 | — | 0290-3d-plot-1.js |
| digText | 19575 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19584 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19586 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19588 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19592 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19604 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19684 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19693 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19709 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19716 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19885 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19912 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19941 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19962 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19974 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19987 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20000 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20060 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20063 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20092 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20170 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20201 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20243 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20289 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20296 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20302 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20311 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20316 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20322 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20323 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20324 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20328 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20329 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20330 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20338 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20390 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20414 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20471 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20501 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20532 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20556 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20563 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20618 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20625 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20836 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20855 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20898 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20901 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20902 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20904 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20908 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20914 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21029 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21078 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21098 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21233 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21246 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21303 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21424 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21589 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21632 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21832 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21853 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21855 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21866 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21885 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21916 | 1 | — | 0310-3d-plot-3.js |
| pp | 21918 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21921 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21928 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21938 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21945 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21983 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22023 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22031 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22038 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22068 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22070 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22077 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22094 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22108 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22183 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22298 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22368 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22397 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22450 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22475 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22534 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22546 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22798 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22802 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23585 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23598 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23619 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23650 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23870 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23871 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23873 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23885 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23888 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23889 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23895 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23907 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23920 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23953 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23967 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23987 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24010 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24034 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24055 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24070 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24090 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24116 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24126 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24149 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24162 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24188 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24718 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24724 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24726 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24745 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24803 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24807 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24813 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24821 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24833 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25036 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25039 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25042 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25043 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25044 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25070 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25077 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25089 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25098 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25118 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25141 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25147 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25151 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25170 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25208 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25252 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25286 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25289 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25295 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25297 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25309 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25322 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25334 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25345 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25364 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25377 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25399 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25406 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25418 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25423 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25468 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25496 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25511 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25548 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25616 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25829 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25854 | 14 | — | 0380-user-definitions.js |
| noteNames | 25869 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25885 | 26 | — | 0380-user-definitions.js |
| renameDef | 25915 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25924 | 1 | — | 0380-user-definitions.js |
| openDefs | 25925 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26072 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26080 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26099 | 9 | — | 0390-exchange-rates.js |
| openRates | 26108 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26142 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26152 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26153 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26162 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26173 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26183 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26227 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26248 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26260 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26273 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26286 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26287 | 28 | — | 0400-history-search-selection.js |
| selKey | 26320 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26321 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26345 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26370 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26378 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26406 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26414 | 12 | — | 0400-history-search-selection.js |
| selMore | 26426 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26499 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26504 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26516 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26517 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26533 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26542 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26567 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26592 | 12 | — | 0410-memory-keys.js |
| showMemory | 26604 | 6 | — | 0410-memory-keys.js |
| memOp | 26616 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26633 | 3 | — | 0410-memory-keys.js |
| memAdd | 26636 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26686 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26703 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26713 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26719 | 5 | — | 0420-what-is-new.js |
| closeNews | 26726 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26727 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26772 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26795 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26796 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26799 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26810 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26812 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26841 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26851 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26856 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26865 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26915 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26917 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26933 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26942 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26951 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26969 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26991 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27009 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27018 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27035 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27038 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27044 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27053 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27063 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27074 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27098 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27119 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27120 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27134 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27140 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27146 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27161 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27265 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27272 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27300 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27306 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27315 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27322 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27331 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27336 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27341 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27342 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27343 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27352 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27357 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27368 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27375 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27399 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27402 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27419 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27450 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27457 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27460 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27463 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27467 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27478 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27497 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27716 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27734 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27736 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27744 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27747 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27756 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27763 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27770 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27798 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27799 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27803 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27815 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27829 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27891 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27924 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28013 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28026 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28059 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28122 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28124 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28160 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28193 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28206 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28220 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28281 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28291 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28301 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28404 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28479 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28529 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28602 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28642 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28647 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28653 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28711 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28718 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28720 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28741 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28744 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28747 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28748 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28794 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28813 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28819 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28825 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28871 | 1 | — | 0450-conversion.js |
| fuelFrom | 28872 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28875 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28894 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28896 | 5 | — | 0460-statistics-1.js |
| statNum | 28902 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28917 | 5 | — | 0460-statistics-1.js |
| statVal | 28926 | 4 | — | 0460-statistics-1.js |
| statPlain | 28938 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28949 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28961 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28973 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28986 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28993 | 4 | — | 0460-statistics-1.js |
| statMedian | 29003 | 1 | — | 0460-statistics-1.js |
| statSum | 29007 | 5 | — | 0460-statistics-1.js |
| statOne | 29013 | 17 | — | 0460-statistics-1.js |
| allSame | 29033 | 1 | — | 0460-statistics-1.js |
| statLine | 29036 | 17 | — | 0460-statistics-1.js |
| statR2 | 29055 | 10 | — | 0460-statistics-1.js |
| statModels | 29066 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29185 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29195 | 14 | — | 0460-statistics-1.js |
| slipKey | 29237 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29239 | 155 | — | 0460-statistics-1.js |
| importDecode | 29409 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29426 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29447 | 7 | — | 0460-statistics-1.js |
| importParse | 29455 | 33 | — | 0460-statistics-1.js |
| importFailText | 29488 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29499 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29514 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29589 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29613 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29619 | 2 | — | 0460-statistics-1.js |
| noteWord | 29623 | 1 | — | 0460-statistics-1.js |
| noteUses | 29625 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29639 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30315 | 9 | — | 0460-statistics-1.js |
| DISTS | 30325 | 7 | — | 0460-statistics-1.js |
| distCheck | 30334 | 7 | — | 0460-statistics-1.js |
| distPdf | 30342 | 14 | — | 0460-statistics-1.js |
| distMoments | 30377 | 7 | — | 0470-statistics-2.js |
| distRange | 30384 | 8 | — | 0470-statistics-2.js |
| distExpr | 30398 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30415 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30458 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30486 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30502 | 8 | — | 0470-statistics-2.js |
| tickNum | 30510 | 1 | — | 0470-statistics-2.js |
| binStep | 30514 | 10 | — | 0470-statistics-2.js |
| statPoly | 30525 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30546 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30548 | 1 | — | 0470-statistics-2.js |
| statsNow | 30554 | 1 | — | 0470-statistics-2.js |
| statsWith | 30561 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30573 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30596 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30610 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31348 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31733 | 1 | — | 0480-tools-1.js |
| toolMatches | 31734 | 6 | — | 0480-tools-1.js |
| toolTexts | 31745 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31758 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31767 | 4 | — | 0480-tools-1.js |
| toolMoment | 31776 | 1 | — | 0480-tools-1.js |
| toolCopy | 31777 | 1 | — | 0480-tools-1.js |
| toolKeep | 31778 | 1 | — | 0480-tools-1.js |
| toolMemo | 31780 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31781 | 1 | — | 0480-tools-1.js |
| itApi | 31782 | 8 | — | 0480-tools-1.js |
| loadCAD | 31791 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31797 | 4 | — | 0480-tools-1.js |
| cadApi | 31801 | 12 | — | 0480-tools-1.js |
| openCAD | 31813 | 4 | — | 0480-tools-1.js |
| pickCad | 31819 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31844 | 8 | — | 0480-tools-1.js |
| cadArrived | 31852 | 26 | — | 0480-tools-1.js |
| loadAR | 31879 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31882 | 4 | — | 0480-tools-1.js |
| arApi | 31888 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31895 | 3 | — | 0480-tools-1.js |
| loadTech | 31901 | 4 | — | 0480-tools-1.js |
| jsonOf | 31905 | 1 | — | 0480-tools-1.js |
| techApi | 31906 | 23 | — | 0480-tools-1.js |
| openTech | 31929 | 3 | — | 0480-tools-1.js |
| addToolLine | 31934 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31948 | 1 | — | 0480-tools-1.js |
| itKindOf | 31953 | 15 | — | 0480-tools-1.js |
| itWork | 31968 | 4 | — | 0480-tools-1.js |
| itPreview | 31973 | 8 | — | 0480-tools-1.js |
| itCommit | 31982 | 8 | — | 0480-tools-1.js |
| updateItBand | 31993 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32009 | 3 | — | 0480-tools-1.js |
| useTool | 32012 | 11 | — | 0480-tools-1.js |
| toolRow | 32023 | 5 | — | 0480-tools-1.js |
| openTools | 32028 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32094 | 2 | — | 0480-tools-1.js |
| PV | 32097 | 23 | — | 0480-tools-1.js |
| PHYS | 32122 | 144 | — | 0480-tools-1.js |
| sigDigits | 32267 | 8 | — | 0480-tools-1.js |
| sigRound | 32277 | 13 | — | 0480-tools-1.js |
| unitShow | 32291 | 1 | — | 0480-tools-1.js |
| supNum | 32292 | 1 | — | 0480-tools-1.js |
| unitDim | 32295 | 8 | — | 0480-tools-1.js |
| physValue | 32305 | 14 | — | 0480-tools-1.js |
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
| lessonFill | 33701 | 10 | — | 0490-tools-2.js |
| prHow | 33712 | 1 | — | 0490-tools-2.js |
| unitSheet | 33715 | 10 | — | 0490-tools-2.js |
| newestLine | 33728 | 1 | — | 0490-tools-2.js |
| openToolId | 33729 | 1 | — | 0490-tools-2.js |
| open3dTry | 33730 | 7 | — | 0490-tools-2.js |
| needLine | 33737 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33738 | 36 | — | 0490-tools-2.js |
| openAppCard | 33774 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33793 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33798 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33806 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33818 | 8 | — | 0500-lists.js |
| openLists | 33826 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33836 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33902 | 2 | — | 0510-result-actions.js |
| copyActs | 33904 | 1 | — | 0510-result-actions.js |
| valueSheet | 33905 | 6 | — | 0510-result-actions.js |
| resultSheet | 33919 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33932 | 7 | — | 0510-result-actions.js |
| keepResult | 33946 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34119 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34324 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34361 | 10 | — | 0520-settings.js |
| fitBar | 34377 | 8 | — | 0520-settings.js |
| fitEntry | 34395 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34411 | 10 | — | 0520-settings.js |
| precisionSheet | 34422 | 14 | — | 0520-settings.js |
| cycle | 34436 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34462 | 5 | — | 0530-about.js |
| shareApp | 34468 | 6 | — | 0530-about.js |
| sendFeedback | 34476 | 9 | — | 0530-about.js |
| openAbout | 34485 | 51 | — | 0530-about.js |
| loadLicenses | 34537 | 10 | — | 0530-about.js |
| openLicenses | 34547 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34577 | 1 | — | 0540-pro.js |
| proPrompt | 34583 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34620 | 5 | — | 0540-pro.js |
| openTerms | 34628 | 1 | — | 0540-pro.js |
| cautionLine | 34634 | 4 | — | 0540-pro.js |
| joinSentences | 34639 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34644 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34656 | 1 | — | 0540-pro.js |
| PRO_LINE | 34658 | 24 | — | 0540-pro.js |
| PRO_INFO | 34683 | 32 | — | 0540-pro.js |
| proFeatures | 34719 | 7 | — | 0540-pro.js |
| proIco | 34749 | 6 | — | 0540-pro.js |
| freeFeatures | 34756 | 6 | — | 0540-pro.js |
| openPro | 34762 | 7 | — | 0540-pro.js |
| proStrip | 34773 | 18 | — | 0540-pro.js |
| fillPro | 34791 | 78 | — | 0540-pro.js |
| buyPro | 34869 | 4 | — | 0540-pro.js |
| restorePro | 34873 | 5 | — | 0540-pro.js |
| proChanged | 34879 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34895 | 30 | — | 0550-export.js |
| plainNumber | 34930 | 4 | — | 0550-export.js |
| clearHistImport | 34942 | 4 | histImport | 0550-export.js |
| importHistory | 34946 | 6 | histImport | 0550-export.js |
| csvContext | 34967 | 6 | — | 0550-export.js |
| readContext | 34973 | 13 | — | 0550-export.js |
| mapSnapshot | 34986 | 1 | — | 0550-export.js |
| fitFormOk | 34991 | 1 | — | 0550-export.js |
| histArith | 34997 | 28 | — | 0550-export.js |
| histValueOk | 35025 | 1 | — | 0550-export.js |
| histDec | 35033 | 1 | — | 0550-export.js |
| histKindCell | 35041 | 1 | — | 0550-export.js |
| histValueCell | 35048 | 1 | — | 0550-export.js |
| histSolFits | 35051 | 9 | — | 0550-export.js |
| histValueFits | 35063 | 21 | — | 0550-export.js |
| histToolFromFile | 35088 | 15 | — | 0550-export.js |
| histKeyExpr | 35104 | 1 | — | 0550-export.js |
| histFromComma | 35106 | 7 | — | 0550-export.js |
| histFromFile | 35117 | 6 | — | 0550-export.js |
| histExprFromFile | 35126 | 4 | — | 0550-export.js |
| histMinute | 35132 | 1 | — | 0550-export.js |
| histFileSame | 35145 | 23 | — | 0550-export.js |
| histAnswerKey | 35171 | 6 | — | 0550-export.js |
| histSameLine | 35180 | 2 | — | 0550-export.js |
| renumberRead | 35186 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35201 | 6 | — | 0550-export.js |
| parseHistoryFile | 35208 | 91 | — | 0550-export.js |
| histCsvKey | 35324 | 1 | — | 0550-export.js |
| readHistoryFile | 35333 | 85 | histPinned | 0550-export.js |
| historyFileText | 35422 | 1 | — | 0550-export.js |
| exportHistory | 35425 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35456 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35461 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35469 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35479 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35485 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35494 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35512 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35542 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35565 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35572 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35607 | 7 | — | 0570-back-pause.js |
| resetKeys | 35618 | 5 | — | 0570-back-pause.js |
| resetSheet | 35623 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35648 | 12 | — | 0570-back-pause.js |
| undoReady | 35662 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35666 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35668 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35671 | 7 | — | 0570-back-pause.js |
| resetAll | 35678 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35708 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35717 | 23 | — | 0570-back-pause.js |
| defsOf | 35740 | 1 | — | 0570-back-pause.js |
| namesGone | 35742 | 10 | — | 0570-back-pause.js |
| putBackLater | 35755 | 7 | — | 0570-back-pause.js |
| lostSheet | 35764 | 10 | — | 0570-back-pause.js |
| resetUndo | 35774 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35835 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35844 | 4 | — | 0570-back-pause.js |
| plainObj | 35848 | 1 | — | 0570-back-pause.js |
| keptInner | 35850 | 1 | — | 0570-back-pause.js |
| nameOk | 35852 | 1 | — | 0570-back-pause.js |
| textOk | 35853 | 1 | — | 0570-back-pause.js |
| defVarOk | 35854 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35855 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35858 | 2 | — | 0570-back-pause.js |
| backupValue | 35861 | 56 | — | 0570-back-pause.js |
| backupCheck | 35920 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35969 | 4 | — | 0570-back-pause.js |
| utf8Size | 35994 | 10 | — | 0570-back-pause.js |
| megabytes | 36004 | 1 | — | 0570-back-pause.js |
| groupedInt | 36005 | 1 | — | 0570-back-pause.js |
| backupOver | 36007 | 35 | — | 0570-back-pause.js |
| backupData | 36043 | 24 | — | 0570-back-pause.js |
| backupExport | 36067 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36104 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36118 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36136 | 13 | — | 0570-back-pause.js |
| backupArrived | 36150 | 7 | — | 0570-back-pause.js |
| backupSheet | 36158 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36188 | 1 | — | 0570-back-pause.js |
| defineEach | 36190 | 12 | — | 0570-back-pause.js |
| backupApply | 36202 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36253 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36254 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36287 | 3 | — | 0580-boot.js |
| activeSkin | 36290 | 1 | — | 0580-boot.js |
| skinFace | 36292 | 6 | — | 0580-boot.js |
| openSettingAt | 36299 | 8 | — | 0580-boot.js |
| openThemes | 36308 | 5 | — | 0580-boot.js |
| closeSkinTip | 36318 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36319 | 21 | skinTip | 0580-boot.js |
| tellBars | 36343 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36353 | 7 | — | 0580-boot.js |
| addKeyHint | 36361 | 4 | — | 0580-boot.js |
| syncKeyHints | 36365 | 6 | — | 0580-boot.js |
| fitKeyHints | 36373 | 13 | — | 0580-boot.js |
| applyTheme | 36387 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36418 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36442 | 20 | — | 0580-boot.js |
| chooseLanguage | 36465 | 5 | — | 0580-boot.js |
| langAutoLabel | 36471 | 5 | — | 0580-boot.js |
| langAutoNote | 36476 | 1 | — | 0580-boot.js |
| setLanguage | 36477 | 25 | — | 0580-boot.js |
| boot | 36526 | 28 | — | 0580-boot.js |
| startupMark | 36559 | 8 | — | 0580-boot.js |
| startEngine | 36567 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
