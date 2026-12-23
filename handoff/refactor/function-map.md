# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,630、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22778 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30608 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29637 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24165 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5166 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22522 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25601 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27493 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34123 | 205 | settings | 0520-settings.js |
| openPlot | 13417 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16332 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24817 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21608 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32368 | 193 | tools | 0480-tools-1.js |
| openWhole | 8857 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18926 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31346 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20601 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19692 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16555 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21400 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29237 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11162 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25918 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32122 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17118 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16077 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15830 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14116 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21074 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11324 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2682 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27727 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10587 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2423 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26092 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7987 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2647 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26220 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29510 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12240 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36258 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5143 | 3 | 2 | commit, commitWork |
| stopping | 5143 | 3 | 2 | commit, commitWork |
| skinTip | 36323 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5143 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11697 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12240 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34944 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 81 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3242 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 26937 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34457 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3242 | 2 | 1 | exprChanged |
| busyTimer | 5143 | 2 | 1 | commitWork |
| flashTimer | 5441 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 759 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 557 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 737 | 1 | — | 0040-settings.js |
| clampText | 738 | 1 | — | 0040-settings.js |
| textFactor | 739 | 1 | — | 0040-settings.js |
| textScale | 740 | 1 | — | 0040-settings.js |
| histScale | 741 | 1 | — | 0040-settings.js |
| wrapMode | 749 | 1 | — | 0040-settings.js |
| wrapChars | 750 | 1 | — | 0040-settings.js |
| applyWrap | 751 | 5 | — | 0040-settings.js |
| applyTextSize | 760 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 776 | 5 | refitT | 0040-settings.js |
| setTextFactor | 783 | 8 | — | 0040-settings.js |
| saveSettings | 841 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 861 | 4 | — | 0050-number-format.js |
| localeFormat | 868 | 11 | — | 0050-number-format.js |
| groupLike | 886 | 14 | — | 0050-number-format.js |
| applyNumFmt | 901 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 933 | 14 | — | 0050-number-format.js |
| isDigit | 947 | 1 | — | 0050-number-format.js |
| ungroupDots | 953 | 5 | — | 0050-number-format.js |
| toInternal | 958 | 10 | — | 0050-number-format.js |
| basedPoint | 969 | 1 | — | 0050-number-format.js |
| toDisplay | 971 | 8 | — | 0050-number-format.js |
| mathSource | 996 | 13 | — | 0050-number-format.js |
| commaMath | 1010 | 17 | — | 0050-number-format.js |
| decSign | 1028 | 1 | — | 0050-number-format.js |
| digitSpaces | 1040 | 22 | — | 0050-number-format.js |
| groupedRun | 1065 | 11 | — | 0050-number-format.js |
| barsProblem | 1079 | 5 | — | 0050-number-format.js |
| formatProblem | 1085 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1131 | 8 | — | 0060-pro.js |
| proOffered | 1139 | 1 | — | 0060-pro.js |
| hasPro | 1140 | 1 | — | 0060-pro.js |
| proGate | 1211 | 6 | — | 0060-pro.js |
| maxPrecision | 1217 | 1 | — | 0060-pro.js |
| try3dLeft | 1227 | 4 | — | 0060-pro.js |
| can3d | 1231 | 1 | — | 0060-pro.js |
| may3d | 1233 | 1 | — | 0060-pro.js |
| open3dOk | 1235 | 6 | — | 0060-pro.js |
| startTry3d | 1241 | 6 | — | 0060-pro.js |
| endTry3d | 1248 | 7 | — | 0060-pro.js |
| showTry3d | 1255 | 1 | — | 0060-pro.js |
| trycadLeft | 1260 | 1 | — | 0060-pro.js |
| trycadMark | 1264 | 1 | — | 0060-pro.js |
| trycadWasOn | 1265 | 1 | — | 0060-pro.js |
| cadOk | 1266 | 12 | — | 0060-pro.js |
| endTrycad | 1278 | 6 | — | 0060-pro.js |
| left3d | 1286 | 6 | — | 0060-pro.js |
| reviewApi | 1316 | 4 | — | 0060-pro.js |
| reviewRec | 1320 | 1 | — | 0060-pro.js |
| installTime | 1328 | 6 | — | 0060-pro.js |
| reviewWhy | 1335 | 22 | — | 0060-pro.js |
| reviewMoment | 1358 | 6 | — | 0060-pro.js |
| askReview | 1364 | 6 | — | 0060-pro.js |
| reviewNote | 1370 | 1 | — | 0060-pro.js |
| noteUse | 1376 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1381 | 9 | — | 0060-pro.js |
| reviewDone | 1391 | 7 | — | 0060-pro.js |
| decimalsOnly | 1405 | 1 | — | 0060-pro.js |
| optsFor | 1406 | 4 | — | 0060-pro.js |
| addNotes | 1413 | 4 | — | 0060-pro.js |
| exactBeside | 1420 | 4 | — | 0060-pro.js |
| plainerForms | 1424 | 17 | — | 0060-pro.js |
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
| rpnClean | 2386 | 10 | — | 0080-elements-1.js |
| rpnItem | 2397 | 8 | — | 0080-elements-1.js |
| rpnLine | 2406 | 1 | — | 0080-elements-1.js |
| rpnFill | 2408 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2415 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2422 | 1 | — | 0080-elements-1.js |
| rpnSave | 2424 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2425 | 1 | — | 0080-elements-1.js |
| rpnKey | 2429 | 7 | — | 0080-elements-1.js |
| rpnArg | 2439 | 14 | — | 0080-elements-1.js |
| rpnWork | 2456 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2466 | 1 | — | 0080-elements-1.js |
| rpnTake | 2467 | 15 | — | 0080-elements-1.js |
| rpnOp | 2482 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2507 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2518 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2529 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2535 | 7 | — | 0080-elements-1.js |
| rpnShown | 2546 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2559 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2590 | 6 | — | 0080-elements-1.js |
| progRefresh | 2597 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2602 | 37 | — | 0080-elements-1.js |
| offerUndo | 2648 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2653 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2671 | 8 | — | 0080-elements-1.js |
| tgt | 2683 | 1 | — | 0080-elements-1.js |
| targetChanged | 2684 | 1 | — | 0080-elements-1.js |
| boxSelected | 2686 | 1 | — | 0080-elements-1.js |
| insert | 2687 | 32 | — | 0080-elements-1.js |
| naturalKey | 2724 | 17 | — | 0080-elements-1.js |
| naturalMove | 2743 | 11 | — | 0080-elements-1.js |
| mlOn | 2761 | 1 | — | 0080-elements-1.js |
| mlSetup | 2772 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2801 | 1 | — | 0080-elements-1.js |
| mlFromField | 2804 | 12 | — | 0080-elements-1.js |
| mlChanged | 2817 | 12 | — | 0080-elements-1.js |
| mlWords | 2830 | 5 | — | 0080-elements-1.js |
| mlTeX | 2840 | 15 | — | 0080-elements-1.js |
| mlInsert | 2856 | 11 | — | 0080-elements-1.js |
| mlAction | 2868 | 9 | — | 0080-elements-1.js |
| action | 2877 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2967 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3085 | 14 | — | 0080-elements-1.js |
| autosize | 3099 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3121 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3128 | 15 | — | 0080-elements-1.js |
| revealX | 3143 | 15 | — | 0080-elements-1.js |
| focusExpr | 3158 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3176 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3209 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3225 | 7 | — | 0090-elements-2.js |
| normalizeField | 3232 | 7 | — | 0090-elements-2.js |
| noteField | 3249 | 9 | — | 0090-elements-2.js |
| stepField | 3258 | 13 | — | 0090-elements-2.js |
| syncTyping | 3273 | 1 | — | 0090-elements-2.js |
| exprChanged | 3274 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3295 | 1 | — | 0090-elements-2.js |
| asRead | 3296 | 1 | — | 0090-elements-2.js |
| treeProblem | 3298 | 16 | — | 0090-elements-2.js |
| isOpen | 3315 | 1 | — | 0090-elements-2.js |
| updateMathView | 3319 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3349 | 8 | — | 0090-elements-2.js |
| mathMarks | 3360 | 9 | — | 0090-elements-2.js |
| naturalSource | 3372 | 8 | — | 0090-elements-2.js |
| revealAt | 3380 | 10 | — | 0090-elements-2.js |
| revealIn | 3391 | 5 | — | 0090-elements-2.js |
| inputNotes | 3428 | 74 | — | 0090-elements-2.js |
| withNotes | 3504 | 10 | — | 0090-elements-2.js |
| previewFor | 3516 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3541 | 9 | — | 0090-elements-2.js |
| previewRefs | 3553 | 9 | — | 0090-elements-2.js |
| runPreview | 3562 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3599 | 16 | — | 0090-elements-2.js |
| shownText | 3616 | 6 | — | 0090-elements-2.js |
| displayResult | 3622 | 6 | — | 0090-elements-2.js |
| copyResultText | 3630 | 5 | — | 0090-elements-2.js |
| latexOf | 3638 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3672 | 20 | — | 0090-elements-2.js |
| ungroupText | 3694 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3700 | 4 | — | 0090-elements-2.js |
| resultText | 3704 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3715 | 40 | — | 0090-elements-2.js |
| supText | 3768 | 1 | — | 0090-elements-2.js |
| topApprox | 3770 | 13 | — | 0090-elements-2.js |
| resultLines | 3784 | 7 | — | 0090-elements-2.js |
| hasUnits | 3792 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3798 | 7 | — | 0090-elements-2.js |
| numberNodes | 3808 | 41 | — | 0090-elements-2.js |
| plainInto | 3850 | 14 | — | 0090-elements-2.js |
| groupText | 3870 | 14 | — | 0090-elements-2.js |
| mathWords | 3888 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3952 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3983 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4020 | 7 | — | 0090-elements-2.js |
| showResult | 4027 | 20 | — | 0090-elements-2.js |
| showReply | 4047 | 1 | — | 0090-elements-2.js |
| fitLines | 4050 | 27 | — | 0090-elements-2.js |
| isMathWord | 4080 | 1 | — | 0090-elements-2.js |
| mathResult | 4083 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4223 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4224 | 6 | — | 0090-elements-2.js |
| localMessage | 4230 | 13 | — | 0090-elements-2.js |
| sayable | 4251 | 1 | — | 0090-elements-2.js |
| POLE | 4252 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4253 | 1 | — | 0090-elements-2.js |
| typedCall | 4255 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4259 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4270 | 1 | — | 0100-giac-1.js |
| casKind | 4274 | 4 | — | 0100-giac-1.js |
| lateReply | 4278 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4280 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4291 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4292 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4302 | 7 | — | 0100-giac-1.js |
| casHint | 4310 | 13 | — | 0100-giac-1.js |
| casLoad | 4326 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4330 | 9 | — | 0100-giac-1.js |
| casFailText | 4341 | 1 | — | 0100-giac-1.js |
| casPlain | 4348 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4349 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4354 | 6 | — | 0100-giac-1.js |
| casSame | 4362 | 5 | — | 0100-giac-1.js |
| casNum | 4383 | 7 | — | 0100-giac-1.js |
| casClose | 4392 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4396 | 1 | — | 0100-giac-1.js |
| listOf | 4397 | 1 | — | 0100-giac-1.js |
| casCheck | 4398 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4505 | 4 | — | 0100-giac-1.js |
| casDefinite | 4514 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4566 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4596 | 21 | — | 0100-giac-1.js |
| topSplit | 4618 | 9 | — | 0100-giac-1.js |
| casAngled | 4632 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4638 | 12 | — | 0100-giac-1.js |
| casSigned | 4653 | 9 | — | 0100-giac-1.js |
| casTry | 4662 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4799 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4820 | 64 | — | 0100-giac-1.js |
| whyNone | 4885 | 6 | — | 0100-giac-1.js |
| topArgs | 4892 | 10 | — | 0100-giac-1.js |
| orderNote | 4906 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4909 | 1 | — | 0100-giac-1.js |
| engineForm | 4910 | 1 | — | 0100-giac-1.js |
| exactAgain | 4921 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4932 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4970 | 15 | — | 0100-giac-1.js |
| quantityName | 4985 | 1 | — | 0100-giac-1.js |
| dimText | 4987 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4999 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5004 | 25 | — | 0100-giac-1.js |
| showPreview | 5037 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5049 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5050 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5051 | 36 | — | 0100-giac-1.js |
| inchHint | 5090 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5101 | 1 | — | 0100-giac-1.js |
| symbolNote | 5104 | 20 | — | 0100-giac-1.js |
| inchNote | 5124 | 11 | — | 0100-giac-1.js |
| cutMessage | 5136 | 6 | — | 0100-giac-1.js |
| commit | 5154 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5166 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5435 | 1 | — | 0100-giac-1.js |
| keptStale | 5436 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5438 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5442 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5449 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5493 | 19 | — | 0100-giac-1.js |
| releaseKept | 5514 | 31 | kept | 0100-giac-1.js |
| keptCut | 5551 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5599 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5623 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5633 | 16 | — | 0100-giac-1.js |
| definitionMade | 5649 | 30 | — | 0100-giac-1.js |
| setInput | 5679 | 11 | — | 0100-giac-1.js |
| hasAns | 5696 | 1 | — | 0110-giac-2.js |
| ansResolved | 5697 | 14 | — | 0110-giac-2.js |
| ansAgain | 5716 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5740 | 7 | — | 0110-giac-2.js |
| announce | 5772 | 7 | — | 0110-giac-2.js |
| formBoxes | 5805 | 1 | — | 0110-giac-2.js |
| cfRow | 5807 | 1 | — | 0110-giac-2.js |
| cfCol | 5808 | 1 | — | 0110-giac-2.js |
| cfOp | 5809 | 1 | — | 0110-giac-2.js |
| cfBig | 5810 | 1 | — | 0110-giac-2.js |
| cfT | 5811 | 1 | — | 0110-giac-2.js |
| cfLbl | 5812 | 1 | — | 0110-giac-2.js |
| textWidth | 5912 | 1 | — | 0110-giac-2.js |
| cfTeX | 5914 | 1 | — | 0110-giac-2.js |
| renderTeX | 5915 | 4 | — | 0110-giac-2.js |
| scanBox | 5923 | 11 | — | 0110-giac-2.js |
| boxText | 5935 | 5 | — | 0110-giac-2.js |
| isName | 5940 | 1 | — | 0110-giac-2.js |
| asUnknown | 5943 | 5 | — | 0110-giac-2.js |
| formUnknown | 5951 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5953 | 9 | — | 0110-giac-2.js |
| formVar | 5963 | 5 | — | 0110-giac-2.js |
| formValue | 5968 | 10 | — | 0110-giac-2.js |
| eqNames | 5979 | 4 | — | 0110-giac-2.js |
| countEq | 5983 | 1 | — | 0110-giac-2.js |
| formProblems | 5985 | 36 | — | 0110-giac-2.js |
| formMissing | 6022 | 9 | — | 0110-giac-2.js |
| openForm | 6032 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6155 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6217 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6241 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6291 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6295 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6330 | 7 | — | 0110-giac-2.js |
| showCellPos | 6337 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6342 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6370 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6380 | 1 | — | 0110-giac-2.js |
| buildEquations | 6381 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6415 | 2 | — | 0110-giac-2.js |
| removeEquation | 6417 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6428 | 6 | — | 0110-giac-2.js |
| eqSide | 6435 | 5 | — | 0110-giac-2.js |
| solveExpr | 6440 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6454 | 4 | — | 0110-giac-2.js |
| closeForm | 6458 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6470 | 4 | — | 0110-giac-2.js |
| focusBox | 6477 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6486 | 11 | — | 0110-giac-2.js |
| formEnter | 6500 | 17 | — | 0110-giac-2.js |
| formChanged | 6517 | 68 | — | 0110-giac-2.js |
| revealResult | 6589 | 14 | — | 0110-giac-2.js |
| formInsert | 6604 | 17 | — | 0110-giac-2.js |
| formCalculate | 6621 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6654 | 8 | — | 0110-giac-2.js |
| formRestore | 6662 | 8 | — | 0110-giac-2.js |
| formRemember | 6671 | 19 | — | 0110-giac-2.js |
| keepDraft | 6693 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6698 | 5 | — | 0110-giac-2.js |
| formStep | 6704 | 14 | — | 0110-giac-2.js |
| formClear | 6718 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6729 | 23 | — | 0110-giac-2.js |
| matrixCells | 6753 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6763 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6776 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6793 | 11 | — | 0110-giac-2.js |
| pasteValue | 6806 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6814 | 10 | — | 0110-giac-2.js |
| pastedValues | 6825 | 12 | — | 0110-giac-2.js |
| pasteText | 6839 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6845 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6912 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6921 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6950 | 27 | — | 0110-giac-2.js |
| parseBlock | 6977 | 17 | — | 0110-giac-2.js |
| formPaste | 6994 | 42 | — | 0110-giac-2.js |
| splitTop | 7038 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7049 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7092 | 9 | — | 0110-giac-2.js |
| hasX | 7107 | 1 | — | 0110-giac-2.js |
| r6 | 7108 | 1 | — | 0110-giac-2.js |
| eqVars | 7109 | 4 | — | 0110-giac-2.js |
| formGraphable | 7113 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7133 | 12 | — | 0110-giac-2.js |
| around | 7145 | 1 | — | 0110-giac-2.js |
| pairText | 7146 | 1 | — | 0110-giac-2.js |
| formGraph | 7147 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7231 | 11 | — | 0120-giac-3.js |
| plotSystem | 7243 | 15 | — | 0120-giac-3.js |
| matrixRows | 7269 | 15 | — | 0120-giac-3.js |
| graphRoute | 7284 | 32 | — | 0120-giac-3.js |
| graphOf | 7316 | 23 | — | 0120-giac-3.js |
| graphLabel | 7340 | 2 | — | 0120-giac-3.js |
| plottable | 7347 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7356 | 1 | — | 0120-giac-3.js |
| beforeClose | 7358 | 4 | — | 0120-giac-3.js |
| selectBox | 7364 | 17 | — | 0120-giac-3.js |
| firstPart | 7383 | 1 | — | 0120-giac-3.js |
| referenceParts | 7397 | 1 | — | 0120-giac-3.js |
| referenceText | 7398 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7399 | 1 | — | 0120-giac-3.js |
| lineRefs | 7401 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7402 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7424 | 16 | — | 0120-giac-3.js |
| rowValue | 7470 | 8 | — | 0120-giac-3.js |
| insertText | 7481 | 1 | — | 0120-giac-3.js |
| wrapValue | 7482 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7485 | 7 | — | 0120-giac-3.js |
| roundHowText | 7493 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7499 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7505 | 1 | — | 0120-giac-3.js |
| sureZeros | 7510 | 5 | — | 0120-giac-3.js |
| farFrom | 7516 | 8 | — | 0120-giac-3.js |
| halfUlp | 7525 | 1 | — | 0120-giac-3.js |
| unwrapped | 7533 | 1 | — | 0120-giac-3.js |
| keptValue | 7534 | 7 | — | 0120-giac-3.js |
| applyUnc | 7543 | 1 | — | 0120-giac-3.js |
| settlePM | 7548 | 1 | — | 0120-giac-3.js |
| settleUnc | 7553 | 22 | — | 0120-giac-3.js |
| pmRight | 7592 | 1 | — | 0120-giac-3.js |
| lossKind | 7593 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7608 | 1 | — | 0120-giac-3.js |
| lossFound | 7611 | 18 | — | 0120-giac-3.js |
| settleLoss | 7631 | 34 | — | 0120-giac-3.js |
| lossPreview | 7667 | 6 | — | 0120-giac-3.js |
| decParts | 7675 | 1 | — | 0120-giac-3.js |
| sigDigits | 7677 | 1 | — | 0120-giac-3.js |
| roundSig | 7679 | 1 | — | 0120-giac-3.js |
| decAgree | 7681 | 1 | — | 0120-giac-3.js |
| curPrecision | 7683 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7687 | 1 | — | 0120-giac-3.js |
| ansBack | 7703 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7721 | 1 | — | 0120-giac-3.js |
| bigGet | 7727 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7730 | 1 | — | 0120-giac-3.js |
| bigTried | 7731 | 1 | — | 0120-giac-3.js |
| hpGet | 7732 | 1 | — | 0120-giac-3.js |
| selUnc | 7736 | 5 | — | 0120-giac-3.js |
| lineUsable | 7742 | 1 | — | 0120-giac-3.js |
| refApprox | 7744 | 6 | — | 0120-giac-3.js |
| refineRefs | 7754 | 36 | — | 0120-giac-3.js |
| askExact | 7796 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7804 | 10 | — | 0120-giac-3.js |
| knowSure | 7816 | 26 | — | 0120-giac-3.js |
| sureRefs | 7843 | 1 | — | 0120-giac-3.js |
| lineAgain | 7849 | 1 | — | 0120-giac-3.js |
| ungrouped | 7850 | 1 | — | 0120-giac-3.js |
| bigExact | 7851 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7893 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7905 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7911 | 4 | — | 0120-giac-3.js |
| insertResult | 7916 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7954 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7963 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7965 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7971 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7972 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7980 | 1 | — | 0120-giac-3.js |
| renderHistory | 7988 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8027 | 4 | — | 0120-giac-3.js |
| drawOlder | 8031 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8046 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8050 | 12 | — | 0120-giac-3.js |
| historyItem | 8063 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8126 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8152 | 16 | — | 0120-giac-3.js |
| oneItems | 8174 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8175 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8176 | 11 | — | 0120-giac-3.js |
| oneLines | 8187 | 14 | — | 0120-giac-3.js |
| edgeFade | 8203 | 6 | — | 0120-giac-3.js |
| fadeSel | 8213 | 1 | — | 0120-giac-3.js |
| fadesIn | 8214 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8227 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8236 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8262 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8313 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8314 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8322 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8356 | 92 | — | 0120-giac-3.js |
| functionOfX | 8451 | 8 | — | 0120-giac-3.js |
| outerParens | 8460 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8479 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8538 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8548 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8558 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8571 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8575 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8587 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8589 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8602 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8605 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8625 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8631 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8632 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8639 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8669 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8670 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8674 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8692 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8810 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8857 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9043 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9105 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9137 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9158 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10272 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10286 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10289 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10295 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10296 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10313 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10318 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10330 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10340 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10402 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10442 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10571 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10613 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10620 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10621 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10633 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10634 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10635 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10636 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10642 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10668 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10676 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10742 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10784 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10793 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10802 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10811 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10821 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10835 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10851 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10856 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10868 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10869 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10871 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10874 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10880 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10892 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10893 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10895 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10904 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10919 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10930 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10931 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10948 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10964 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10979 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10993 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10994 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10996 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11042 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11060 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11068 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11089 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11090 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11101 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11114 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11148 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11162 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11316 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11325 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11343 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11352 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11373 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11379 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11400 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11406 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11416 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11431 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11463 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11468 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11507 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11536 | 17 | — | 0150-a-line-of-the.js |
| panel | 11555 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11600 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11669 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11677 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11698 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11703 | 14 | — | 0160-examples.js |
| runStarter | 11717 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11727 | 1 | — | 0160-examples.js |
| useExample | 11869 | 5 | — | 0160-examples.js |
| openExamples | 11874 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11908 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11943 | 7 | — | 0170-catalogs.js |
| catName | 11987 | 1 | — | 0170-catalogs.js |
| openCatalog | 12106 | 73 | — | 0170-catalogs.js |
| catalogRow | 12179 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12213 | 11 | — | 0170-catalogs.js |
| useItem | 12224 | 5 | — | 0170-catalogs.js |
| unitText | 12266 | 5 | — | 0170-catalogs.js |
| loadSugData | 12271 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12278 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12306 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12322 | 15 | — | 0170-catalogs.js |
| unitsIn | 12339 | 14 | — | 0170-catalogs.js |
| unitNote | 12353 | 1 | — | 0170-catalogs.js |
| conversionChips | 12388 | 13 | — | 0170-catalogs.js |
| nameChips | 12403 | 40 | — | 0170-catalogs.js |
| unitCategory | 12444 | 4 | — | 0170-catalogs.js |
| showSuggest | 12448 | 11 | — | 0170-catalogs.js |
| applySuggest | 12460 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12481 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12523 | 62 | — | 0170-catalogs.js |
| argContext | 12590 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12608 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12644 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12672 | 1 | — | 0180-plot.js |
| topParts | 12674 | 12 | — | 0180-plot.js |
| topEquals | 12687 | 9 | — | 0180-plot.js |
| lineItems | 12699 | 28 | — | 0180-plot.js |
| equal2dKey | 12731 | 1 | — | 0180-plot.js |
| equal2dFor | 12732 | 9 | — | 0180-plot.js |
| plotItems | 12741 | 7 | — | 0180-plot.js |
| itemDefines | 12751 | 1 | — | 0180-plot.js |
| boxKind | 12765 | 1 | — | 0180-plot.js |
| tRange | 12767 | 1 | — | 0180-plot.js |
| sampleCurve | 12769 | 27 | — | 0180-plot.js |
| marchCells | 12798 | 48 | — | 0180-plot.js |
| gridAxis | 12846 | 1 | — | 0180-plot.js |
| computeImplicit | 12848 | 50 | — | 0180-plot.js |
| implicitWindow | 12899 | 8 | — | 0180-plot.js |
| shownExpr | 12910 | 1 | — | 0180-plot.js |
| setItems | 12911 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12951 | 1 | — | 0190-sliders.js |
| sliderLetters | 12953 | 10 | — | 0190-sliders.js |
| withSliders | 12964 | 7 | — | 0190-sliders.js |
| sliderOf | 12974 | 9 | — | 0190-sliders.js |
| sliderSet | 12983 | 5 | — | 0190-sliders.js |
| sliderValues | 12988 | 5 | — | 0190-sliders.js |
| sliderShown | 12993 | 1 | — | 0190-sliders.js |
| sliderBox | 12996 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13124 | 22 | — | 0190-sliders.js |
| sliderGif | 13148 | 39 | — | 0190-sliders.js |
| frameWithBand | 13188 | 12 | — | 0190-sliders.js |
| closedCurve | 13202 | 6 | — | 0190-sliders.js |
| selfCrossings | 13214 | 35 | — | 0190-sliders.js |
| crossesItself | 13249 | 38 | — | 0190-sliders.js |
| overlapShare | 13290 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13326 | 1 | — | 0190-sliders.js |
| curveValue | 13327 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13343 | 23 | — | 0190-sliders.js |
| computeCurves | 13366 | 12 | — | 0190-sliders.js |
| curvesBox | 13379 | 8 | — | 0190-sliders.js |
| drawCurves | 13387 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13407 | 10 | — | 0190-sliders.js |
| openPlot | 13417 | 204 | — | 0190-sliders.js |
| openPlotWith | 13629 | 30 | — | 0190-sliders.js |
| askEngine | 13664 | 4 | — | 0190-sliders.js |
| askNumber | 13673 | 4 | — | 0190-sliders.js |
| askText | 13679 | 1 | — | 0190-sliders.js |
| withoutC | 13683 | 8 | — | 0190-sliders.js |
| applyPending | 13692 | 45 | — | 0190-sliders.js |
| compute | 13737 | 98 | — | 0190-sliders.js |
| autoView | 13835 | 50 | — | 0190-sliders.js |
| ctlRoom | 13886 | 4 | — | 0190-sliders.js |
| withoutRoom | 13891 | 5 | — | 0190-sliders.js |
| gifRoom | 13897 | 5 | — | 0190-sliders.js |
| niceStep | 13902 | 6 | — | 0190-sliders.js |
| engineNum | 13909 | 3 | — | 0190-sliders.js |
| fmt | 13913 | 7 | — | 0190-sliders.js |
| gridValues | 13922 | 8 | — | 0190-sliders.js |
| viewOk | 13931 | 4 | — | 0190-sliders.js |
| draw | 13935 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14046 | 27 | — | 0190-sliders.js |
| shortValue | 14075 | 10 | — | 0190-sliders.js |
| zoom | 14085 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14116 | 134 | — | 0190-sliders.js |
| showPoint | 14250 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14276 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14324 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14325 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14330 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14346 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14350 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14351 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14366 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14395 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14405 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14426 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14489 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14500 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14511 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14521 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14547 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14563 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14584 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14598 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14617 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14637 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14650 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14679 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14684 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14707 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14727 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14750 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14756 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14763 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14782 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14813 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14825 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14838 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14840 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14845 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14851 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14852 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14854 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14862 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14873 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14901 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14969 | 62 | — | 0230-area.js |
| syncAreaBox | 15032 | 8 | — | 0230-area.js |
| setAreaOpen | 15042 | 11 | — | 0230-area.js |
| revToggled | 15055 | 11 | — | 0230-area.js |
| revFailed | 15074 | 6 | — | 0230-area.js |
| revLit | 15080 | 1 | — | 0230-area.js |
| revTo3d | 15081 | 25 | — | 0230-area.js |
| revHint | 15108 | 13 | — | 0230-area.js |
| revReady | 15123 | 7 | — | 0230-area.js |
| buildShapes | 15134 | 27 | — | 0230-area.js |
| buildShapes2d | 15161 | 1 | — | 0230-area.js |
| drawShape2d | 15164 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15176 | 23 | — | 0230-area.js |
| areaG | 15199 | 1 | — | 0230-area.js |
| areaTyped | 15203 | 1 | — | 0230-area.js |
| areaPairChanged | 15204 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15276 | 16 | — | 0230-area.js |
| findCrossings | 15296 | 35 | — | 0230-area.js |
| crossingsOver | 15334 | 12 | — | 0230-area.js |
| niceNumber | 15348 | 14 | — | 0230-area.js |
| short | 15362 | 1 | — | 0230-area.js |
| numberPart | 15364 | 4 | — | 0230-area.js |
| splitRoots | 15369 | 8 | — | 0230-area.js |
| computeArea | 15380 | 11 | — | 0230-area.js |
| areaKey | 15392 | 4 | — | 0230-area.js |
| showAreaMode | 15396 | 7 | — | 0230-area.js |
| setAreaMode | 15403 | 11 | — | 0230-area.js |
| revealArea | 15415 | 9 | — | 0230-area.js |
| computeAreaOnly | 15425 | 75 | — | 0230-area.js |
| seriesY | 15502 | 11 | — | 0230-area.js |
| drawArea | 15513 | 88 | — | 0230-area.js |
| fmtK | 15602 | 5 | — | 0230-area.js |
| revState | 15608 | 4 | — | 0230-area.js |
| revUndoable | 15612 | 12 | — | 0230-area.js |
| revRestore | 15624 | 7 | — | 0230-area.js |
| revOpen | 15632 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15651 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15652 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15654 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15659 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15671 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15674 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15689 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15723 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15730 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15738 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15759 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15769 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15773 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15828 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15830 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15968 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15995 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16077 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16221 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16253 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16266 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16282 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16283 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16285 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16297 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16310 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16317 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16321 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16332 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16538 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16555 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16720 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16738 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16741 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16765 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16785 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16792 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16817 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16830 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16896 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17009 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17044 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17057 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17087 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17109 | 1 | — | 0260-volume.js |
| shapeTo3d | 17111 | 7 | — | 0260-volume.js |
| buildVolume3d | 17118 | 143 | — | 0260-volume.js |
| volumeAuto | 17263 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17275 | 6 | — | 0260-volume.js |
| drawSphere | 17283 | 26 | — | 0260-volume.js |
| clearVolume | 17310 | 8 | — | 0260-volume.js |
| setVolumeShade | 17320 | 15 | — | 0260-volume.js |
| solidNow | 17343 | 7 | — | 0260-volume.js |
| showSolidValues | 17350 | 17 | — | 0260-volume.js |
| solidRefresh | 17368 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17373 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17380 | 30 | — | 0260-volume.js |
| volumeSetup | 17411 | 10 | — | 0260-volume.js |
| realRegion | 17431 | 10 | — | 0260-volume.js |
| findRealRegion | 17441 | 58 | — | 0260-volume.js |
| signChanges | 17500 | 9 | — | 0260-volume.js |
| polar | 17509 | 1 | — | 0260-volume.js |
| regionExpr | 17512 | 6 | — | 0260-volume.js |
| regionNumeric | 17520 | 10 | — | 0260-volume.js |
| regionDigits | 17531 | 1 | — | 0260-volume.js |
| regionExact | 17537 | 1 | — | 0260-volume.js |
| regionIntegral | 17540 | 9 | — | 0260-volume.js |
| aboutValue | 17550 | 1 | — | 0260-volume.js |
| computeVolume | 17553 | 32 | — | 0260-volume.js |
| encOffer | 17588 | 9 | — | 0260-volume.js |
| computeSurface | 17599 | 64 | — | 0260-volume.js |
| encD | 17686 | 1 | — | 0260-volume.js |
| encGrid | 17688 | 5 | — | 0260-volume.js |
| encParts | 17694 | 22 | — | 0260-volume.js |
| encEdge | 17718 | 14 | — | 0260-volume.js |
| nearSimples | 17733 | 12 | — | 0260-volume.js |
| nearSimple | 17745 | 1 | — | 0260-volume.js |
| shiftSq | 17747 | 1 | — | 0260-volume.js |
| encValues | 17749 | 1 | — | 0260-volume.js |
| encRound | 17751 | 39 | — | 0260-volume.js |
| encRect | 17792 | 33 | — | 0260-volume.js |
| encSum | 17827 | 28 | — | 0260-volume.js |
| encNumeric | 17857 | 6 | — | 0260-volume.js |
| encText | 17864 | 12 | — | 0260-volume.js |
| encExpr | 17878 | 13 | — | 0260-volume.js |
| encIntegral | 17893 | 20 | — | 0260-volume.js |
| encRegion | 17916 | 34 | — | 0260-volume.js |
| computeEnclosed | 17951 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18041 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18042 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18055 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18067 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18088 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18090 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18190 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18263 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18280 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18280 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18282 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18289 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18304 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18312 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18318 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18352 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18362 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18374 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18458 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18464 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18473 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18545 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18547 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18556 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18581 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18612 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18678 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18698 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18711 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18722 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18723 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18729 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18779 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18780 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18786 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18810 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18819 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18850 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18857 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18860 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18867 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18885 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18889 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18913 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18920 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18925 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18926 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19110 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19123 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19173 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19181 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19197 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19231 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19249 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19250 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19257 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19263 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19275 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19280 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19295 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19314 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19335 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19385 | 10 | — | 0290-3d-plot-1.js |
| labText | 19396 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19399 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19400 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19411 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19426 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19431 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19450 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19465 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19494 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19496 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19498 | 1 | — | 0290-3d-plot-1.js |
| digits | 19500 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19510 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19514 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19521 | 29 | — | 0290-3d-plot-1.js |
| digText | 19551 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19560 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19562 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19564 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19568 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19580 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19660 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19669 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19685 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19692 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19865 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19892 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19921 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19942 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19954 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19967 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19980 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20038 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20041 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20070 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20148 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20179 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20220 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20265 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20272 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20278 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20287 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20292 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20298 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20299 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20300 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20304 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20305 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20306 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20314 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20366 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20390 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20447 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20477 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20508 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20532 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20539 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20594 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20601 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20812 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20831 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20874 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20877 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20878 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20880 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20884 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20890 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21005 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21054 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21074 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21209 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21222 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21279 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21400 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21565 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21608 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21808 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21829 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21831 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21842 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21861 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21892 | 1 | — | 0310-3d-plot-3.js |
| pp | 21894 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21897 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21904 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21914 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21921 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21959 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21999 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22007 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22014 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22044 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22046 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22053 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22070 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22084 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22159 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22274 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22344 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22373 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22426 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22451 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22510 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22522 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22774 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22778 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23561 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23574 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23595 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23626 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23846 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23849 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23864 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23865 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23871 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23883 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23896 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23929 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23943 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23963 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23986 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24010 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24031 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24046 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24066 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24092 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24102 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24126 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24139 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24165 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24702 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24708 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24710 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24729 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24787 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24791 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24797 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24805 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24817 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25024 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25027 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25028 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25029 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25055 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25062 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25074 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25083 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25103 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25126 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25132 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25136 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25155 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25193 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25237 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25271 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25274 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25280 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25282 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25294 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25307 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25319 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25330 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25349 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25362 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25384 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25391 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25403 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25408 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25453 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25481 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25496 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25533 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25601 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25821 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25846 | 14 | — | 0380-user-definitions.js |
| noteNames | 25861 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25877 | 27 | — | 0380-user-definitions.js |
| renameDef | 25908 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25917 | 1 | — | 0380-user-definitions.js |
| openDefs | 25918 | 147 | — | 0380-user-definitions.js |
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
| showMemory | 26599 | 6 | — | 0410-memory-keys.js |
| memOp | 26611 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26628 | 3 | — | 0410-memory-keys.js |
| memAdd | 26631 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26682 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26699 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26709 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26715 | 5 | — | 0420-what-is-new.js |
| closeNews | 26722 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26723 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26768 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26791 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26792 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26795 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26806 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26808 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26837 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26847 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26852 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26861 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26911 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26913 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26929 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26938 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26947 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26965 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26987 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27005 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27014 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27031 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27034 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27040 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27049 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27059 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27070 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27094 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27115 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27116 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27130 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27136 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27142 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27157 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27261 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27268 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27296 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27302 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27311 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27318 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27327 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27332 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27337 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27338 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27339 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27348 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27353 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27364 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27371 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27395 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27398 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27415 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27446 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27453 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27456 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27459 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27463 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27474 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27493 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27712 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27730 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27732 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27740 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27743 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27752 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27759 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27766 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27794 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27795 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27799 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27811 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27825 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27887 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27920 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28011 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28024 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28057 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28120 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28122 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28158 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28191 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28204 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28218 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28279 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28289 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28299 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28402 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28477 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28527 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28600 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28640 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28645 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28651 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28709 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28716 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28718 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28738 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28739 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28745 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28746 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28792 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28807 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28811 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28817 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28823 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28869 | 1 | — | 0450-conversion.js |
| fuelFrom | 28870 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28873 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28892 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28894 | 5 | — | 0460-statistics-1.js |
| statNum | 28900 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28915 | 5 | — | 0460-statistics-1.js |
| statVal | 28924 | 4 | — | 0460-statistics-1.js |
| statPlain | 28936 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28947 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28959 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28971 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28984 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28991 | 4 | — | 0460-statistics-1.js |
| statMedian | 29001 | 1 | — | 0460-statistics-1.js |
| statSum | 29005 | 5 | — | 0460-statistics-1.js |
| statOne | 29011 | 17 | — | 0460-statistics-1.js |
| allSame | 29031 | 1 | — | 0460-statistics-1.js |
| statLine | 29034 | 17 | — | 0460-statistics-1.js |
| statR2 | 29053 | 10 | — | 0460-statistics-1.js |
| statModels | 29064 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29183 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29193 | 14 | — | 0460-statistics-1.js |
| slipKey | 29235 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29237 | 155 | — | 0460-statistics-1.js |
| importDecode | 29407 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29424 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29445 | 7 | — | 0460-statistics-1.js |
| importParse | 29453 | 33 | — | 0460-statistics-1.js |
| importFailText | 29486 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29497 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29512 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29587 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29611 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29617 | 2 | — | 0460-statistics-1.js |
| noteWord | 29621 | 1 | — | 0460-statistics-1.js |
| noteUses | 29623 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29637 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30313 | 9 | — | 0460-statistics-1.js |
| DISTS | 30323 | 7 | — | 0460-statistics-1.js |
| distCheck | 30332 | 7 | — | 0460-statistics-1.js |
| distPdf | 30340 | 14 | — | 0460-statistics-1.js |
| distMoments | 30375 | 7 | — | 0470-statistics-2.js |
| distRange | 30382 | 8 | — | 0470-statistics-2.js |
| distExpr | 30396 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30413 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30456 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30484 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30500 | 8 | — | 0470-statistics-2.js |
| tickNum | 30508 | 1 | — | 0470-statistics-2.js |
| binStep | 30512 | 10 | — | 0470-statistics-2.js |
| statPoly | 30523 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30544 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30546 | 1 | — | 0470-statistics-2.js |
| statsNow | 30552 | 1 | — | 0470-statistics-2.js |
| statsWith | 30559 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30571 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30594 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30608 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31346 | 181 | — | 0470-statistics-2.js |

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
| histArith | 35002 | 28 | — | 0550-export.js |
| histValueOk | 35030 | 1 | — | 0550-export.js |
| histDec | 35038 | 1 | — | 0550-export.js |
| histKindCell | 35046 | 1 | — | 0550-export.js |
| histValueCell | 35053 | 1 | — | 0550-export.js |
| histSolFits | 35056 | 9 | — | 0550-export.js |
| histValueFits | 35068 | 21 | — | 0550-export.js |
| histToolFromFile | 35093 | 15 | — | 0550-export.js |
| histKeyExpr | 35109 | 1 | — | 0550-export.js |
| histFromComma | 35111 | 7 | — | 0550-export.js |
| histFromFile | 35122 | 6 | — | 0550-export.js |
| histExprFromFile | 35131 | 4 | — | 0550-export.js |
| histMinute | 35137 | 1 | — | 0550-export.js |
| histFileSame | 35150 | 23 | — | 0550-export.js |
| histAnswerKey | 35176 | 6 | — | 0550-export.js |
| histSameLine | 35185 | 2 | — | 0550-export.js |
| renumberRead | 35191 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35206 | 6 | — | 0550-export.js |
| parseHistoryFile | 35213 | 91 | — | 0550-export.js |
| histCsvKey | 35329 | 1 | — | 0550-export.js |
| readHistoryFile | 35338 | 85 | histPinned | 0550-export.js |
| historyFileText | 35427 | 1 | — | 0550-export.js |
| exportHistory | 35430 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35461 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35466 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35474 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35484 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35490 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35499 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35517 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35547 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35570 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35577 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35612 | 7 | — | 0570-back-pause.js |
| resetKeys | 35623 | 5 | — | 0570-back-pause.js |
| resetSheet | 35628 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35653 | 12 | — | 0570-back-pause.js |
| undoReady | 35667 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35671 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35673 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35676 | 7 | — | 0570-back-pause.js |
| resetAll | 35683 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35713 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35722 | 23 | — | 0570-back-pause.js |
| defsOf | 35745 | 1 | — | 0570-back-pause.js |
| namesGone | 35747 | 10 | — | 0570-back-pause.js |
| putBackLater | 35760 | 7 | — | 0570-back-pause.js |
| lostSheet | 35769 | 10 | — | 0570-back-pause.js |
| resetUndo | 35779 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35840 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35849 | 4 | — | 0570-back-pause.js |
| plainObj | 35853 | 1 | — | 0570-back-pause.js |
| keptInner | 35855 | 1 | — | 0570-back-pause.js |
| nameOk | 35857 | 1 | — | 0570-back-pause.js |
| textOk | 35858 | 1 | — | 0570-back-pause.js |
| defVarOk | 35859 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35860 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35863 | 2 | — | 0570-back-pause.js |
| backupValue | 35866 | 57 | — | 0570-back-pause.js |
| backupCheck | 35926 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35975 | 4 | — | 0570-back-pause.js |
| utf8Size | 36000 | 10 | — | 0570-back-pause.js |
| megabytes | 36010 | 1 | — | 0570-back-pause.js |
| groupedInt | 36011 | 1 | — | 0570-back-pause.js |
| backupOver | 36013 | 35 | — | 0570-back-pause.js |
| backupData | 36049 | 24 | — | 0570-back-pause.js |
| backupExport | 36073 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36110 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36124 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36142 | 13 | — | 0570-back-pause.js |
| backupArrived | 36156 | 7 | — | 0570-back-pause.js |
| backupSheet | 36164 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36194 | 1 | — | 0570-back-pause.js |
| defineEach | 36196 | 12 | — | 0570-back-pause.js |
| backupApply | 36208 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36259 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36260 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36293 | 3 | — | 0580-boot.js |
| activeSkin | 36296 | 1 | — | 0580-boot.js |
| skinFace | 36298 | 6 | — | 0580-boot.js |
| openSettingAt | 36305 | 8 | — | 0580-boot.js |
| openThemes | 36314 | 5 | — | 0580-boot.js |
| closeSkinTip | 36324 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36325 | 21 | skinTip | 0580-boot.js |
| tellBars | 36349 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36359 | 7 | — | 0580-boot.js |
| addKeyHint | 36367 | 4 | — | 0580-boot.js |
| syncKeyHints | 36371 | 6 | — | 0580-boot.js |
| fitKeyHints | 36379 | 13 | — | 0580-boot.js |
| applyTheme | 36393 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36424 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36448 | 20 | — | 0580-boot.js |
| chooseLanguage | 36471 | 5 | — | 0580-boot.js |
| langAutoLabel | 36477 | 5 | — | 0580-boot.js |
| langAutoNote | 36482 | 1 | — | 0580-boot.js |
| setLanguage | 36483 | 25 | — | 0580-boot.js |
| boot | 36532 | 28 | — | 0580-boot.js |
| startupMark | 36565 | 8 | — | 0580-boot.js |
| startEngine | 36573 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
