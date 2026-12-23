# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,729、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22904 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30713 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29742 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24290 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5202 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22648 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27600 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25718 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34222 | 205 | settings | 0520-settings.js |
| openPlot | 13536 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16454 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24935 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21734 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32471 | 193 | tools | 0480-tools-1.js |
| openWhole | 8971 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19048 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31451 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20727 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19814 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16677 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21526 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29342 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11285 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26027 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32225 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17242 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16199 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15953 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14238 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21200 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11447 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1689 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2680 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27834 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1563 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10707 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1696 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2186 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2421 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26200 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8105 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2645 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26328 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29615 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1693 | 46 | 2 | keepLine, releaseKept |
| histSel | 1671 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1698 | 7 | 2 | liveCell, liveCellOff |
| page | 1980 | 7 | 2 | setPage, settingsChanged |
| sugData | 12361 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36357 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1671 | 4 | 2 | closeNews, showNews |
| memory | 1673 | 4 | 2 | memAdd, memOp |
| fromBand | 1699 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5179 | 3 | 2 | commit, commitWork |
| stopping | 5179 | 3 | 2 | commit, commitWork |
| skinTip | 36422 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1671 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1698 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1769 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1697 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5179 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11820 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12361 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35043 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 80 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3245 | 11 | 1 | startEngine |
| ansNos | 1580 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2230 | 6 | 1 | foldKeys |
| dualKeys | 2186 | 5 | 1 | applyDualKeys |
| histTouching | 1712 | 4 | 1 | histTouchEnd |
| rpnKeys | 2139 | 4 | 1 | buildKeypad |
| digitsSeen | 27044 | 4 | 1 | digitsMark |
| histReveal | 1702 | 3 | 1 | revealHistLine |
| pinch | 1829 | 3 | 1 | bindPinch |
| engineName | 34556 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 553 | 2 | 1 | setAnsFromPage |
| liveRes | 1697 | 2 | 1 | showPreview |
| progEl | 2358 | 2 | 1 | progBand |
| previewTimer | 3245 | 2 | 1 | exprChanged |
| busyTimer | 5179 | 2 | 1 | commitWork |
| flashTimer | 5476 | 2 | 1 | flashRecorded |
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
| setAnsFromPage | 559 | 1 | ansFromPage | 0030-bridge.js |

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
| plainerForms | 1424 | 16 | — | 0060-pro.js |
| engineOpts | 1440 | 7 | — | 0060-pro.js |
| timeLimit | 1470 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1488 | 14 | — | 0070-history.js |
| histLineCheck | 1528 | 16 | — | 0070-history.js |
| validAnsNo | 1544 | 1 | — | 0070-history.js |
| histNoOf | 1562 | 1 | — | 0070-history.js |
| numberLines | 1565 | 6 | histNo | 0070-history.js |
| ansSkip | 1579 | 1 | — | 0070-history.js |
| setAnsNos | 1588 | 4 | ansNos | 0070-history.js |
| ansOf | 1594 | 13 | — | 0070-history.js |
| ansFollowHistory | 1609 | 12 | — | 0070-history.js |
| ansNowIndex | 1622 | 6 | — | 0070-history.js |
| toAsk | 1643 | 1 | — | 0070-history.js |
| askUses | 1644 | 16 | — | 0070-history.js |
| saveHistoryNow | 1661 | 1 | — | 0070-history.js |
| trimHistory | 1664 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1723 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1729 | 1 | — | 0080-elements-1.js |
| histUser | 1730 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1731 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1757 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1772 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1783 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1805 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1811 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1830 | 1 | — | 0080-elements-1.js |
| pinchApply | 1833 | 9 | — | 0080-elements-1.js |
| freezeLong | 1846 | 9 | — | 0080-elements-1.js |
| thawLong | 1855 | 1 | — | 0080-elements-1.js |
| bindPinch | 1856 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1966 | 1 | — | 0080-elements-1.js |
| makeKey | 2005 | 44 | — | 0080-elements-1.js |
| bindPress | 2052 | 26 | — | 0080-elements-1.js |
| openVarPop | 2081 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2095 | 1 | — | 0080-elements-1.js |
| symPage | 2099 | 23 | — | 0080-elements-1.js |
| symFields | 2123 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2140 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2188 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2211 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2212 | 12 | — | 0080-elements-1.js |
| foldKeys | 2231 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2247 | 35 | — | 0080-elements-1.js |
| setPage | 2282 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2295 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2308 | 9 | — | 0080-elements-1.js |
| progOn | 2328 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2329 | 4 | — | 0080-elements-1.js |
| progType | 2334 | 7 | — | 0080-elements-1.js |
| progInt | 2342 | 5 | — | 0080-elements-1.js |
| progParts | 2347 | 11 | — | 0080-elements-1.js |
| progBand | 2359 | 10 | progEl | 0080-elements-1.js |
| progSave | 2369 | 1 | — | 0080-elements-1.js |
| rpnClean | 2385 | 9 | — | 0080-elements-1.js |
| rpnItem | 2395 | 8 | — | 0080-elements-1.js |
| rpnLine | 2404 | 1 | — | 0080-elements-1.js |
| rpnFill | 2406 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2413 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2420 | 1 | — | 0080-elements-1.js |
| rpnSave | 2422 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2423 | 1 | — | 0080-elements-1.js |
| rpnKey | 2427 | 7 | — | 0080-elements-1.js |
| rpnArg | 2437 | 14 | — | 0080-elements-1.js |
| rpnWork | 2454 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2464 | 1 | — | 0080-elements-1.js |
| rpnTake | 2465 | 15 | — | 0080-elements-1.js |
| rpnOp | 2480 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2505 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2516 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2527 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2533 | 7 | — | 0080-elements-1.js |
| rpnShown | 2544 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2557 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2588 | 6 | — | 0080-elements-1.js |
| progRefresh | 2595 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2600 | 37 | — | 0080-elements-1.js |
| offerUndo | 2646 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2651 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2669 | 8 | — | 0080-elements-1.js |
| tgt | 2681 | 1 | — | 0080-elements-1.js |
| targetChanged | 2682 | 1 | — | 0080-elements-1.js |
| boxSelected | 2684 | 1 | — | 0080-elements-1.js |
| insert | 2685 | 32 | — | 0080-elements-1.js |
| naturalKey | 2722 | 17 | — | 0080-elements-1.js |
| naturalMove | 2741 | 11 | — | 0080-elements-1.js |
| mlOn | 2759 | 1 | — | 0080-elements-1.js |
| mlSetup | 2770 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2799 | 1 | — | 0080-elements-1.js |
| mlFromField | 2802 | 12 | — | 0080-elements-1.js |
| mlChanged | 2815 | 12 | — | 0080-elements-1.js |
| mlWords | 2828 | 5 | — | 0080-elements-1.js |
| mlTeX | 2838 | 15 | — | 0080-elements-1.js |
| mlInsert | 2854 | 11 | — | 0080-elements-1.js |
| mlAction | 2866 | 9 | — | 0080-elements-1.js |
| action | 2875 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2965 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3083 | 14 | — | 0080-elements-1.js |
| autosize | 3097 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3119 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3126 | 15 | — | 0080-elements-1.js |
| revealX | 3141 | 15 | — | 0080-elements-1.js |
| focusExpr | 3156 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3174 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3207 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3223 | 12 | — | 0090-elements-2.js |
| normalizeField | 3235 | 7 | — | 0090-elements-2.js |
| noteField | 3252 | 9 | — | 0090-elements-2.js |
| stepField | 3261 | 13 | — | 0090-elements-2.js |
| syncTyping | 3276 | 1 | — | 0090-elements-2.js |
| exprChanged | 3277 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3298 | 1 | — | 0090-elements-2.js |
| asRead | 3299 | 1 | — | 0090-elements-2.js |
| treeProblem | 3301 | 16 | — | 0090-elements-2.js |
| isOpen | 3318 | 1 | — | 0090-elements-2.js |
| updateMathView | 3322 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3352 | 8 | — | 0090-elements-2.js |
| mathMarks | 3363 | 9 | — | 0090-elements-2.js |
| naturalSource | 3375 | 8 | — | 0090-elements-2.js |
| revealAt | 3383 | 10 | — | 0090-elements-2.js |
| revealIn | 3394 | 5 | — | 0090-elements-2.js |
| inputNotes | 3431 | 74 | — | 0090-elements-2.js |
| withNotes | 3507 | 10 | — | 0090-elements-2.js |
| previewFor | 3519 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3546 | 9 | — | 0090-elements-2.js |
| previewRefs | 3558 | 9 | — | 0090-elements-2.js |
| runPreview | 3567 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3604 | 16 | — | 0090-elements-2.js |
| shownText | 3621 | 6 | — | 0090-elements-2.js |
| displayResult | 3627 | 6 | — | 0090-elements-2.js |
| copyResultText | 3635 | 5 | — | 0090-elements-2.js |
| latexOf | 3643 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3677 | 20 | — | 0090-elements-2.js |
| ungroupText | 3699 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3705 | 4 | — | 0090-elements-2.js |
| resultText | 3709 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3720 | 40 | — | 0090-elements-2.js |
| supText | 3773 | 1 | — | 0090-elements-2.js |
| topApprox | 3775 | 13 | — | 0090-elements-2.js |
| resultLines | 3789 | 7 | — | 0090-elements-2.js |
| hasUnits | 3797 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3803 | 7 | — | 0090-elements-2.js |
| numberNodes | 3813 | 41 | — | 0090-elements-2.js |
| plainInto | 3855 | 14 | — | 0090-elements-2.js |
| groupText | 3875 | 14 | — | 0090-elements-2.js |
| mathWords | 3893 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3957 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3988 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4025 | 7 | — | 0090-elements-2.js |
| showResult | 4032 | 20 | — | 0090-elements-2.js |
| showReply | 4052 | 1 | — | 0090-elements-2.js |
| fitLines | 4055 | 27 | — | 0090-elements-2.js |
| isMathWord | 4085 | 1 | — | 0090-elements-2.js |
| mathResult | 4088 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4229 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4230 | 6 | — | 0090-elements-2.js |
| endsOpen | 4237 | 1 | — | 0090-elements-2.js |
| localMessage | 4238 | 13 | — | 0090-elements-2.js |
| sayable | 4259 | 1 | — | 0090-elements-2.js |
| POLE | 4260 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4261 | 1 | — | 0090-elements-2.js |
| typedCall | 4263 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4267 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4278 | 1 | — | 0100-giac-1.js |
| casKind | 4282 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4287 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4297 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4298 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4307 | 7 | — | 0100-giac-1.js |
| casHint | 4315 | 13 | — | 0100-giac-1.js |
| casLoad | 4331 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4335 | 9 | — | 0100-giac-1.js |
| casFailText | 4346 | 1 | — | 0100-giac-1.js |
| casPlain | 4353 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4354 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4359 | 6 | — | 0100-giac-1.js |
| casSame | 4367 | 5 | — | 0100-giac-1.js |
| casNum | 4388 | 6 | — | 0100-giac-1.js |
| casClose | 4396 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4401 | 1 | — | 0100-giac-1.js |
| listOf | 4402 | 1 | — | 0100-giac-1.js |
| casCheck | 4403 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4510 | 5 | — | 0100-giac-1.js |
| casDefinite | 4520 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4572 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4602 | 21 | — | 0100-giac-1.js |
| topSplit | 4624 | 9 | — | 0100-giac-1.js |
| casAngled | 4639 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4645 | 12 | — | 0100-giac-1.js |
| casSigned | 4660 | 9 | — | 0100-giac-1.js |
| casTry | 4669 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4804 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4825 | 57 | — | 0100-giac-1.js |
| topArgs | 4883 | 10 | — | 0100-giac-1.js |
| orderNote | 4897 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4900 | 1 | — | 0100-giac-1.js |
| engineForm | 4901 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4902 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4903 | 44 | — | 0100-giac-1.js |
| exactAgain | 4958 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4969 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5006 | 15 | — | 0100-giac-1.js |
| quantityName | 5021 | 1 | — | 0100-giac-1.js |
| dimText | 5023 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5035 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5040 | 25 | — | 0100-giac-1.js |
| showPreview | 5073 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5085 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5086 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5087 | 36 | — | 0100-giac-1.js |
| inchHint | 5126 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5137 | 1 | — | 0100-giac-1.js |
| symbolNote | 5140 | 20 | — | 0100-giac-1.js |
| inchNote | 5160 | 11 | — | 0100-giac-1.js |
| cutMessage | 5172 | 6 | — | 0100-giac-1.js |
| commit | 5190 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5202 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5470 | 1 | — | 0100-giac-1.js |
| keptStale | 5471 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5473 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5477 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5484 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5528 | 19 | — | 0100-giac-1.js |
| releaseKept | 5549 | 31 | kept | 0100-giac-1.js |
| keptCut | 5586 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5634 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5658 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5668 | 16 | — | 0100-giac-1.js |
| definitionMade | 5684 | 30 | — | 0100-giac-1.js |
| setInput | 5714 | 9 | — | 0100-giac-1.js |
| hasAns | 5729 | 1 | — | 0110-giac-2.js |
| ansResolved | 5730 | 13 | — | 0110-giac-2.js |
| ansAgain | 5748 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5772 | 7 | — | 0110-giac-2.js |
| announce | 5804 | 7 | — | 0110-giac-2.js |
| formBoxes | 5837 | 1 | — | 0110-giac-2.js |
| cfRow | 5839 | 1 | — | 0110-giac-2.js |
| cfCol | 5840 | 1 | — | 0110-giac-2.js |
| cfOp | 5841 | 1 | — | 0110-giac-2.js |
| cfBig | 5842 | 1 | — | 0110-giac-2.js |
| cfT | 5843 | 1 | — | 0110-giac-2.js |
| cfLbl | 5844 | 1 | — | 0110-giac-2.js |
| textWidth | 5944 | 1 | — | 0110-giac-2.js |
| cfTeX | 5946 | 1 | — | 0110-giac-2.js |
| renderTeX | 5947 | 4 | — | 0110-giac-2.js |
| scanBox | 5955 | 11 | — | 0110-giac-2.js |
| boxText | 5967 | 5 | — | 0110-giac-2.js |
| isName | 5972 | 1 | — | 0110-giac-2.js |
| asUnknown | 5975 | 5 | — | 0110-giac-2.js |
| formUnknown | 5983 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5985 | 9 | — | 0110-giac-2.js |
| formVar | 5995 | 5 | — | 0110-giac-2.js |
| formValue | 6000 | 10 | — | 0110-giac-2.js |
| eqNames | 6011 | 4 | — | 0110-giac-2.js |
| countEq | 6015 | 1 | — | 0110-giac-2.js |
| formProblems | 6017 | 36 | — | 0110-giac-2.js |
| formMissing | 6054 | 9 | — | 0110-giac-2.js |
| openForm | 6064 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6187 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6249 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6273 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6323 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6327 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6362 | 7 | — | 0110-giac-2.js |
| showCellPos | 6369 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6374 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6402 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6412 | 1 | — | 0110-giac-2.js |
| buildEquations | 6413 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6447 | 2 | — | 0110-giac-2.js |
| removeEquation | 6449 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6460 | 6 | — | 0110-giac-2.js |
| eqSide | 6467 | 5 | — | 0110-giac-2.js |
| solveExpr | 6472 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6486 | 4 | — | 0110-giac-2.js |
| closeForm | 6490 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6502 | 4 | — | 0110-giac-2.js |
| focusBox | 6509 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6518 | 11 | — | 0110-giac-2.js |
| formEnter | 6532 | 17 | — | 0110-giac-2.js |
| formChanged | 6549 | 67 | — | 0110-giac-2.js |
| revealResult | 6620 | 14 | — | 0110-giac-2.js |
| formInsert | 6635 | 17 | — | 0110-giac-2.js |
| formCalculate | 6652 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6685 | 8 | — | 0110-giac-2.js |
| formRestore | 6693 | 8 | — | 0110-giac-2.js |
| formRemember | 6702 | 19 | — | 0110-giac-2.js |
| keepDraft | 6724 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6729 | 5 | — | 0110-giac-2.js |
| formStep | 6735 | 14 | — | 0110-giac-2.js |
| formClear | 6749 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6760 | 23 | — | 0110-giac-2.js |
| matrixCells | 6784 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6794 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6807 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6824 | 11 | — | 0110-giac-2.js |
| pasteValue | 6837 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6845 | 10 | — | 0110-giac-2.js |
| pastedValues | 6856 | 12 | — | 0110-giac-2.js |
| pasteText | 6870 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6876 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6943 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6952 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6981 | 27 | — | 0110-giac-2.js |
| parseBlock | 7008 | 17 | — | 0110-giac-2.js |
| formPaste | 7025 | 42 | — | 0110-giac-2.js |
| splitTop | 7069 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7080 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7123 | 8 | — | 0110-giac-2.js |
| hasX | 7137 | 1 | — | 0110-giac-2.js |
| r6 | 7138 | 1 | — | 0110-giac-2.js |
| eqVars | 7139 | 4 | — | 0110-giac-2.js |
| formGraphable | 7143 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7163 | 11 | — | 0110-giac-2.js |
| around | 7174 | 1 | — | 0110-giac-2.js |
| pairText | 7175 | 1 | — | 0110-giac-2.js |
| formGraph | 7176 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7260 | 11 | — | 0120-giac-3.js |
| plotSystem | 7272 | 15 | — | 0120-giac-3.js |
| matrixRows | 7298 | 15 | — | 0120-giac-3.js |
| graphRoute | 7313 | 32 | — | 0120-giac-3.js |
| graphOf | 7345 | 23 | — | 0120-giac-3.js |
| graphLabel | 7369 | 2 | — | 0120-giac-3.js |
| plottable | 7376 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7385 | 1 | — | 0120-giac-3.js |
| beforeClose | 7387 | 4 | — | 0120-giac-3.js |
| selectBox | 7393 | 17 | — | 0120-giac-3.js |
| firstPart | 7412 | 5 | — | 0120-giac-3.js |
| referenceParts | 7430 | 1 | — | 0120-giac-3.js |
| referenceText | 7431 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7432 | 1 | — | 0120-giac-3.js |
| lineRefs | 7434 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7435 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7457 | 16 | — | 0120-giac-3.js |
| rowValue | 7503 | 7 | — | 0120-giac-3.js |
| insertText | 7513 | 8 | — | 0120-giac-3.js |
| wrapValue | 7521 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7535 | 7 | — | 0120-giac-3.js |
| roundHowText | 7543 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7549 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7574 | 4 | — | 0120-giac-3.js |
| wideDec | 7581 | 1 | — | 0120-giac-3.js |
| withZeros | 7583 | 5 | — | 0120-giac-3.js |
| sureZeros | 7589 | 9 | — | 0120-giac-3.js |
| halfUlp | 7599 | 6 | — | 0120-giac-3.js |
| keptValue | 7612 | 7 | — | 0120-giac-3.js |
| applyUnc | 7621 | 12 | — | 0120-giac-3.js |
| settlePM | 7637 | 1 | — | 0120-giac-3.js |
| settleUnc | 7642 | 22 | — | 0120-giac-3.js |
| pmRight | 7681 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7682 | 1 | — | 0120-giac-3.js |
| lossKind | 7683 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7698 | 1 | — | 0120-giac-3.js |
| lossFound | 7701 | 17 | — | 0120-giac-3.js |
| settleLoss | 7720 | 31 | — | 0120-giac-3.js |
| lossPreview | 7753 | 6 | — | 0120-giac-3.js |
| decParts | 7761 | 6 | — | 0120-giac-3.js |
| sigDigits | 7768 | 1 | — | 0120-giac-3.js |
| roundSig | 7770 | 12 | — | 0120-giac-3.js |
| decAgree | 7783 | 7 | — | 0120-giac-3.js |
| curPrecision | 7791 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7795 | 1 | — | 0120-giac-3.js |
| ansBack | 7811 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7829 | 1 | — | 0120-giac-3.js |
| bigGet | 7835 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7838 | 1 | — | 0120-giac-3.js |
| bigTried | 7839 | 1 | — | 0120-giac-3.js |
| hpGet | 7840 | 1 | — | 0120-giac-3.js |
| selUnc | 7844 | 5 | — | 0120-giac-3.js |
| lineUsable | 7850 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7852 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7856 | 5 | — | 0120-giac-3.js |
| refApprox | 7862 | 12 | — | 0120-giac-3.js |
| refineRefs | 7878 | 31 | — | 0120-giac-3.js |
| askExact | 7915 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7923 | 10 | — | 0120-giac-3.js |
| knowSure | 7935 | 26 | — | 0120-giac-3.js |
| sureRefs | 7962 | 1 | — | 0120-giac-3.js |
| lineAgain | 7968 | 1 | — | 0120-giac-3.js |
| bigExact | 7969 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8011 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8023 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8029 | 4 | — | 0120-giac-3.js |
| insertResult | 8034 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8072 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8081 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8083 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8089 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8090 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8098 | 1 | — | 0120-giac-3.js |
| renderHistory | 8106 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8145 | 4 | — | 0120-giac-3.js |
| drawOlder | 8149 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8164 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8168 | 12 | — | 0120-giac-3.js |
| historyItem | 8181 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8244 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8270 | 16 | — | 0120-giac-3.js |
| oneItems | 8292 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8293 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8294 | 11 | — | 0120-giac-3.js |
| oneLines | 8305 | 14 | — | 0120-giac-3.js |
| edgeFade | 8321 | 6 | — | 0120-giac-3.js |
| fadeSel | 8331 | 1 | — | 0120-giac-3.js |
| fadesIn | 8332 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8345 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8354 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8380 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8431 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8432 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8440 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8474 | 92 | — | 0120-giac-3.js |
| functionOfX | 8569 | 8 | — | 0120-giac-3.js |
| outerParens | 8578 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8597 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8656 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8666 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8676 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8689 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8693 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8705 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8718 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8721 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8741 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8747 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8748 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8755 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8784 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8785 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8789 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8809 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8924 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8971 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9160 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9225 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9257 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9278 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10392 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10406 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10409 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10415 | 1 | — | 0140-next-steps-and-details-2.js |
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
| angleIn | 10753 | 1 | — | 0150-a-line-of-the.js |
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
| recalcLine | 11117 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11165 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11183 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11191 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11212 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11213 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11224 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11237 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11271 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11285 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11439 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11448 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11466 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11475 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11496 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11502 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11523 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11529 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11539 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11554 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11586 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11591 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11630 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11659 | 17 | — | 0150-a-line-of-the.js |
| panel | 11678 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11723 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11792 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11800 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11821 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11826 | 14 | — | 0160-examples.js |
| runStarter | 11840 | 6 | nextOpts | 0160-examples.js |
| useExample | 11990 | 5 | — | 0160-examples.js |
| openExamples | 11995 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12029 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12064 | 7 | — | 0170-catalogs.js |
| catName | 12108 | 1 | — | 0170-catalogs.js |
| openCatalog | 12227 | 73 | — | 0170-catalogs.js |
| catalogRow | 12300 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12334 | 11 | — | 0170-catalogs.js |
| useItem | 12345 | 5 | — | 0170-catalogs.js |
| unitText | 12387 | 5 | — | 0170-catalogs.js |
| loadSugData | 12392 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12399 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12427 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12443 | 15 | — | 0170-catalogs.js |
| unitsIn | 12460 | 14 | — | 0170-catalogs.js |
| unitNote | 12474 | 1 | — | 0170-catalogs.js |
| conversionChips | 12509 | 13 | — | 0170-catalogs.js |
| nameChips | 12524 | 40 | — | 0170-catalogs.js |
| unitCategory | 12565 | 4 | — | 0170-catalogs.js |
| showSuggest | 12569 | 11 | — | 0170-catalogs.js |
| applySuggest | 12581 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12602 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12644 | 62 | — | 0170-catalogs.js |
| argContext | 12711 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12729 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12765 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12793 | 1 | — | 0180-plot.js |
| topParts | 12795 | 12 | — | 0180-plot.js |
| topEquals | 12808 | 9 | — | 0180-plot.js |
| lineItems | 12820 | 28 | — | 0180-plot.js |
| equal2dKey | 12852 | 1 | — | 0180-plot.js |
| equal2dFor | 12853 | 9 | — | 0180-plot.js |
| plotItems | 12862 | 7 | — | 0180-plot.js |
| itemDefines | 12872 | 1 | — | 0180-plot.js |
| boxKind | 12886 | 1 | — | 0180-plot.js |
| tRange | 12888 | 1 | — | 0180-plot.js |
| sampleCurve | 12890 | 27 | — | 0180-plot.js |
| marchCells | 12919 | 48 | — | 0180-plot.js |
| gridAxis | 12967 | 1 | — | 0180-plot.js |
| computeImplicit | 12969 | 50 | — | 0180-plot.js |
| implicitWindow | 13020 | 8 | — | 0180-plot.js |
| shownExpr | 13031 | 1 | — | 0180-plot.js |
| setItems | 13032 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13072 | 1 | — | 0190-sliders.js |
| sliderLetters | 13074 | 10 | — | 0190-sliders.js |
| withSliders | 13085 | 7 | — | 0190-sliders.js |
| sliderOf | 13095 | 9 | — | 0190-sliders.js |
| sliderSet | 13104 | 5 | — | 0190-sliders.js |
| sliderValues | 13109 | 5 | — | 0190-sliders.js |
| sliderShown | 13114 | 1 | — | 0190-sliders.js |
| sliderBox | 13117 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13243 | 22 | — | 0190-sliders.js |
| sliderGif | 13267 | 39 | — | 0190-sliders.js |
| frameWithBand | 13307 | 12 | — | 0190-sliders.js |
| closedCurve | 13321 | 6 | — | 0190-sliders.js |
| selfCrossings | 13333 | 35 | — | 0190-sliders.js |
| crossesItself | 13368 | 38 | — | 0190-sliders.js |
| overlapShare | 13409 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13445 | 1 | — | 0190-sliders.js |
| curveValue | 13446 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13462 | 23 | — | 0190-sliders.js |
| computeCurves | 13485 | 12 | — | 0190-sliders.js |
| curvesBox | 13498 | 8 | — | 0190-sliders.js |
| drawCurves | 13506 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13526 | 10 | — | 0190-sliders.js |
| openPlot | 13536 | 204 | — | 0190-sliders.js |
| openPlotWith | 13748 | 30 | — | 0190-sliders.js |
| askEngine | 13784 | 4 | — | 0190-sliders.js |
| numValue | 13792 | 5 | — | 0190-sliders.js |
| exactText | 13798 | 4 | — | 0190-sliders.js |
| withoutC | 13805 | 8 | — | 0190-sliders.js |
| applyPending | 13814 | 45 | — | 0190-sliders.js |
| compute | 13859 | 98 | — | 0190-sliders.js |
| autoView | 13957 | 50 | — | 0190-sliders.js |
| ctlRoom | 14008 | 4 | — | 0190-sliders.js |
| withoutRoom | 14013 | 5 | — | 0190-sliders.js |
| gifRoom | 14019 | 5 | — | 0190-sliders.js |
| niceStep | 14024 | 6 | — | 0190-sliders.js |
| engineNum | 14031 | 3 | — | 0190-sliders.js |
| fmt | 14035 | 7 | — | 0190-sliders.js |
| gridValues | 14044 | 8 | — | 0190-sliders.js |
| viewOk | 14053 | 4 | — | 0190-sliders.js |
| draw | 14057 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14168 | 27 | — | 0190-sliders.js |
| shortValue | 14197 | 10 | — | 0190-sliders.js |
| zoom | 14207 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14238 | 134 | — | 0190-sliders.js |
| showPoint | 14372 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14398 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14446 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14447 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14452 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14468 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14472 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14473 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14488 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14517 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14527 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14548 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14604 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14611 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14622 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14633 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14644 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14669 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14684 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14705 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14712 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14719 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14738 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14758 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14771 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14798 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14800 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14805 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14818 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14826 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14828 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14847 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14870 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14876 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14884 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14903 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14934 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14946 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14959 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14961 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14966 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14972 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14973 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14975 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14976 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14983 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15001 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15028 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15096 | 62 | — | 0230-area.js |
| syncAreaBox | 15159 | 8 | — | 0230-area.js |
| setAreaOpen | 15169 | 11 | — | 0230-area.js |
| revToggled | 15182 | 11 | — | 0230-area.js |
| revFailed | 15201 | 6 | — | 0230-area.js |
| revLit | 15207 | 1 | — | 0230-area.js |
| revTo3d | 15208 | 25 | — | 0230-area.js |
| revHint | 15235 | 13 | — | 0230-area.js |
| revReady | 15250 | 7 | — | 0230-area.js |
| buildShapes | 15261 | 27 | — | 0230-area.js |
| buildShapes2d | 15288 | 1 | — | 0230-area.js |
| drawShape2d | 15291 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15302 | 23 | — | 0230-area.js |
| areaG | 15325 | 1 | — | 0230-area.js |
| areaTyped | 15329 | 1 | — | 0230-area.js |
| areaPairChanged | 15330 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15402 | 16 | — | 0230-area.js |
| findCrossings | 15422 | 34 | — | 0230-area.js |
| crossingsOver | 15459 | 12 | — | 0230-area.js |
| niceNumber | 15473 | 14 | — | 0230-area.js |
| short | 15487 | 1 | — | 0230-area.js |
| numberPart | 15489 | 4 | — | 0230-area.js |
| splitRoots | 15494 | 8 | — | 0230-area.js |
| computeArea | 15505 | 11 | — | 0230-area.js |
| areaKey | 15517 | 4 | — | 0230-area.js |
| showAreaMode | 15521 | 7 | — | 0230-area.js |
| setAreaMode | 15528 | 11 | — | 0230-area.js |
| revealArea | 15540 | 9 | — | 0230-area.js |
| computeAreaOnly | 15550 | 75 | — | 0230-area.js |
| seriesY | 15627 | 11 | — | 0230-area.js |
| drawArea | 15638 | 88 | — | 0230-area.js |
| fmtK | 15727 | 5 | — | 0230-area.js |
| revState | 15733 | 4 | — | 0230-area.js |
| revUndoable | 15737 | 12 | — | 0230-area.js |
| revRestore | 15749 | 7 | — | 0230-area.js |
| revOpen | 15757 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15776 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15777 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15779 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15784 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15796 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15799 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15813 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15847 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15854 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15862 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15882 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15892 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15896 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15951 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15953 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16091 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16118 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16199 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16343 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16375 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16388 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16404 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16405 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16407 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16419 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16432 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16439 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16443 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16454 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16660 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16677 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16843 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16861 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16864 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16888 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16908 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16915 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16940 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16953 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17019 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17133 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17168 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17181 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17211 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17233 | 1 | — | 0260-volume.js |
| shapeTo3d | 17235 | 7 | — | 0260-volume.js |
| buildVolume3d | 17242 | 143 | — | 0260-volume.js |
| volumeAuto | 17387 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17399 | 6 | — | 0260-volume.js |
| drawSphere | 17407 | 25 | — | 0260-volume.js |
| clearVolume | 17433 | 8 | — | 0260-volume.js |
| setVolumeShade | 17443 | 15 | — | 0260-volume.js |
| solidNow | 17466 | 7 | — | 0260-volume.js |
| showSolidValues | 17473 | 17 | — | 0260-volume.js |
| solidRefresh | 17491 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17496 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17503 | 30 | — | 0260-volume.js |
| volumeSetup | 17534 | 10 | — | 0260-volume.js |
| realRegion | 17554 | 10 | — | 0260-volume.js |
| findRealRegion | 17564 | 58 | — | 0260-volume.js |
| signChanges | 17623 | 9 | — | 0260-volume.js |
| polar | 17632 | 1 | — | 0260-volume.js |
| regionExpr | 17635 | 6 | — | 0260-volume.js |
| regionNumeric | 17643 | 10 | — | 0260-volume.js |
| regionDigits | 17654 | 1 | — | 0260-volume.js |
| regionExact | 17660 | 1 | — | 0260-volume.js |
| regionIntegral | 17663 | 9 | — | 0260-volume.js |
| aboutValue | 17673 | 1 | — | 0260-volume.js |
| computeVolume | 17676 | 32 | — | 0260-volume.js |
| encOffer | 17711 | 9 | — | 0260-volume.js |
| computeSurface | 17722 | 64 | — | 0260-volume.js |
| encD | 17809 | 1 | — | 0260-volume.js |
| encGrid | 17811 | 5 | — | 0260-volume.js |
| encParts | 17817 | 22 | — | 0260-volume.js |
| encEdge | 17841 | 14 | — | 0260-volume.js |
| nearSimples | 17856 | 12 | — | 0260-volume.js |
| nearSimple | 17868 | 1 | — | 0260-volume.js |
| shiftSq | 17870 | 1 | — | 0260-volume.js |
| encValues | 17872 | 1 | — | 0260-volume.js |
| encRound | 17874 | 39 | — | 0260-volume.js |
| encRect | 17915 | 33 | — | 0260-volume.js |
| encSum | 17950 | 28 | — | 0260-volume.js |
| encNumeric | 17980 | 6 | — | 0260-volume.js |
| encText | 17987 | 12 | — | 0260-volume.js |
| encExpr | 18001 | 13 | — | 0260-volume.js |
| encIntegral | 18016 | 20 | — | 0260-volume.js |
| encRegion | 18039 | 34 | — | 0260-volume.js |
| computeEnclosed | 18074 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18164 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18165 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18178 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18190 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18211 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18213 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18312 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18384 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18401 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18403 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18410 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18425 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18433 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18439 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18473 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18483 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18495 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18579 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18585 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18594 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18667 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18669 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18678 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18703 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18734 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18800 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18820 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18833 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18844 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18845 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18851 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18901 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18902 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18908 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18932 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18941 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18972 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18979 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18982 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18989 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19007 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19011 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19035 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19042 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19047 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19048 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19232 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19245 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19295 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19303 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19319 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19353 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19371 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19372 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19379 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19385 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19397 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19402 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19417 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19436 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19457 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19507 | 10 | — | 0290-3d-plot-1.js |
| labText | 19518 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19521 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19522 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19533 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19548 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19553 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19572 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19587 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19616 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19618 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19620 | 1 | — | 0290-3d-plot-1.js |
| digits | 19622 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19632 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19636 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19643 | 29 | — | 0290-3d-plot-1.js |
| digText | 19673 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19682 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19684 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19686 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19690 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19702 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19782 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19791 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19807 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19814 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19987 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20014 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20043 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20064 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20076 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20089 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20102 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20162 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20165 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20194 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20272 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20303 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20345 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20391 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20398 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20404 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20413 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20418 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20424 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20425 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20426 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20430 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20431 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20432 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20440 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20492 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20516 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20573 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20603 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20634 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20658 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20665 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20720 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20727 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20938 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20957 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21000 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21003 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21004 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21006 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21010 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21016 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21131 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21180 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21200 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21335 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21348 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21405 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21526 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21691 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21734 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21934 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21955 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21957 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21968 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21987 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22018 | 1 | — | 0310-3d-plot-3.js |
| pp | 22020 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22023 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22030 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22040 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22047 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22085 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22125 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22133 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22140 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22170 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22172 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22179 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22196 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22210 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22285 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22400 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22470 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22499 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22552 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22577 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22636 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22648 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22900 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22904 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23687 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23700 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23721 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23752 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23972 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23973 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23975 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23984 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23985 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23987 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23990 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23991 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23997 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24008 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24009 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24022 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24055 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24069 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24089 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24112 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24136 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24157 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24172 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24192 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24218 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24228 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24251 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24264 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24290 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24820 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24826 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24828 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24847 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24905 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24909 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24915 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24923 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24935 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25138 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25141 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25144 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25145 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25146 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25172 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25179 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25191 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25200 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25220 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25243 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25249 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25253 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25272 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25310 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25354 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25388 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25390 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25391 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25397 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25399 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25411 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25424 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25436 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25447 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25466 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25479 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25501 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25508 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25520 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25525 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25570 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25598 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25613 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25650 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25718 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25931 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25956 | 14 | — | 0380-user-definitions.js |
| noteNames | 25971 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25987 | 26 | — | 0380-user-definitions.js |
| renameDef | 26017 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26026 | 1 | — | 0380-user-definitions.js |
| openDefs | 26027 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26174 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26182 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26201 | 9 | — | 0390-exchange-rates.js |
| openRates | 26210 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26244 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26254 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26255 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26264 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26275 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26285 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26329 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26350 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26362 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26375 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26388 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26389 | 28 | — | 0400-history-search-selection.js |
| selKey | 26422 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26423 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26447 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26472 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26480 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26508 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26516 | 12 | — | 0400-history-search-selection.js |
| selMore | 26528 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26601 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26606 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26618 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26619 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26635 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26644 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26669 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26694 | 12 | — | 0410-memory-keys.js |
| showMemory | 26706 | 6 | — | 0410-memory-keys.js |
| memOp | 26718 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26735 | 3 | — | 0410-memory-keys.js |
| memAdd | 26738 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26789 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26806 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26816 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26822 | 5 | — | 0420-what-is-new.js |
| closeNews | 26829 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26830 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26875 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26898 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26899 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26902 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26913 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26915 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26944 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26954 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26959 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26968 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27018 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27020 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27036 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27045 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27054 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27072 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27094 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27112 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27121 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27138 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27147 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27156 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27166 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27177 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27201 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27222 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27223 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27237 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27243 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27249 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27264 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27368 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27375 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27403 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27409 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27418 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27425 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27434 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27439 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27444 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27445 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27446 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27455 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27460 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27471 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27478 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27502 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27505 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27522 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27553 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27560 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27563 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27566 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27570 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27581 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27600 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27819 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27837 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27839 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27847 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27850 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27859 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27866 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27873 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27901 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27902 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27906 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27918 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27932 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27994 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28027 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28116 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28129 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28162 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28225 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28227 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28263 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28296 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28309 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28315 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28323 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28384 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28394 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28404 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28507 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28582 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28632 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28705 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28745 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28750 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28756 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28814 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28823 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28843 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28844 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28845 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28847 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28850 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28851 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28897 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28912 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28916 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28922 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28928 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28974 | 1 | — | 0450-conversion.js |
| fuelFrom | 28975 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28978 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28997 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28999 | 5 | — | 0460-statistics-1.js |
| statNum | 29005 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29020 | 5 | — | 0460-statistics-1.js |
| statVal | 29029 | 4 | — | 0460-statistics-1.js |
| statPlain | 29041 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29052 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29064 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29076 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29089 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29096 | 4 | — | 0460-statistics-1.js |
| statMedian | 29106 | 1 | — | 0460-statistics-1.js |
| statSum | 29110 | 5 | — | 0460-statistics-1.js |
| statOne | 29116 | 17 | — | 0460-statistics-1.js |
| allSame | 29136 | 1 | — | 0460-statistics-1.js |
| statLine | 29139 | 17 | — | 0460-statistics-1.js |
| statR2 | 29158 | 10 | — | 0460-statistics-1.js |
| statModels | 29169 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29288 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29298 | 14 | — | 0460-statistics-1.js |
| slipKey | 29340 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29342 | 155 | — | 0460-statistics-1.js |
| importDecode | 29512 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29529 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29550 | 7 | — | 0460-statistics-1.js |
| importParse | 29558 | 33 | — | 0460-statistics-1.js |
| importFailText | 29591 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29602 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29617 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29692 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29716 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29722 | 2 | — | 0460-statistics-1.js |
| noteWord | 29726 | 1 | — | 0460-statistics-1.js |
| noteUses | 29728 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29742 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30418 | 9 | — | 0460-statistics-1.js |
| DISTS | 30428 | 7 | — | 0460-statistics-1.js |
| distCheck | 30437 | 7 | — | 0460-statistics-1.js |
| distPdf | 30445 | 14 | — | 0460-statistics-1.js |
| distMoments | 30480 | 7 | — | 0470-statistics-2.js |
| distRange | 30487 | 8 | — | 0470-statistics-2.js |
| distExpr | 30501 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30518 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30561 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30589 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30605 | 8 | — | 0470-statistics-2.js |
| tickNum | 30613 | 1 | — | 0470-statistics-2.js |
| binStep | 30617 | 10 | — | 0470-statistics-2.js |
| statPoly | 30628 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30649 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30651 | 1 | — | 0470-statistics-2.js |
| statsNow | 30657 | 1 | — | 0470-statistics-2.js |
| statsWith | 30664 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30676 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30699 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30713 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31451 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31836 | 1 | — | 0480-tools-1.js |
| toolMatches | 31837 | 6 | — | 0480-tools-1.js |
| toolTexts | 31848 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31861 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31870 | 4 | — | 0480-tools-1.js |
| toolMoment | 31879 | 1 | — | 0480-tools-1.js |
| toolCopy | 31880 | 1 | — | 0480-tools-1.js |
| toolKeep | 31881 | 1 | — | 0480-tools-1.js |
| toolMemo | 31883 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31884 | 1 | — | 0480-tools-1.js |
| itApi | 31885 | 8 | — | 0480-tools-1.js |
| loadCAD | 31894 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31900 | 4 | — | 0480-tools-1.js |
| cadApi | 31904 | 12 | — | 0480-tools-1.js |
| openCAD | 31916 | 4 | — | 0480-tools-1.js |
| pickCad | 31922 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31947 | 8 | — | 0480-tools-1.js |
| cadArrived | 31955 | 26 | — | 0480-tools-1.js |
| loadAR | 31982 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31985 | 4 | — | 0480-tools-1.js |
| arApi | 31991 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31998 | 3 | — | 0480-tools-1.js |
| loadTech | 32004 | 4 | — | 0480-tools-1.js |
| jsonOf | 32008 | 1 | — | 0480-tools-1.js |
| techApi | 32009 | 23 | — | 0480-tools-1.js |
| openTech | 32032 | 3 | — | 0480-tools-1.js |
| addToolLine | 32037 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32051 | 1 | — | 0480-tools-1.js |
| itKindOf | 32056 | 15 | — | 0480-tools-1.js |
| itWork | 32071 | 4 | — | 0480-tools-1.js |
| itPreview | 32076 | 8 | — | 0480-tools-1.js |
| itCommit | 32085 | 8 | — | 0480-tools-1.js |
| updateItBand | 32096 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32112 | 3 | — | 0480-tools-1.js |
| useTool | 32115 | 11 | — | 0480-tools-1.js |
| toolRow | 32126 | 5 | — | 0480-tools-1.js |
| openTools | 32131 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32197 | 2 | — | 0480-tools-1.js |
| PV | 32200 | 23 | — | 0480-tools-1.js |
| PHYS | 32225 | 144 | — | 0480-tools-1.js |
| sigDigits | 32370 | 8 | — | 0480-tools-1.js |
| sigRound | 32380 | 13 | — | 0480-tools-1.js |
| unitShow | 32394 | 1 | — | 0480-tools-1.js |
| supNum | 32395 | 1 | — | 0480-tools-1.js |
| unitDim | 32398 | 8 | — | 0480-tools-1.js |
| physValue | 32408 | 14 | — | 0480-tools-1.js |
| physParse | 32423 | 6 | — | 0480-tools-1.js |
| physSolve | 32430 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32471 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32672 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32673 | 1 | — | 0480-tools-1.js |
| prRng | 32676 | 5 | — | 0480-tools-1.js |
| prGcd | 32681 | 1 | — | 0480-tools-1.js |
| prQ | 32682 | 1 | — | 0480-tools-1.js |
| prQtext | 32683 | 1 | — | 0480-tools-1.js |
| prPoly | 32686 | 9 | — | 0480-tools-1.js |
| prMake | 32696 | 75 | — | 0480-tools-1.js |
| prSteps | 32772 | 1 | — | 0480-tools-1.js |
| prAsk | 32773 | 6 | — | 0480-tools-1.js |
| prAnswer | 32780 | 8 | — | 0480-tools-1.js |
| prParts | 32789 | 7 | — | 0480-tools-1.js |
| prJudge | 32797 | 23 | — | 0480-tools-1.js |
| prHint | 32821 | 11 | — | 0480-tools-1.js |
| prRedo | 32832 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32833 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32834 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32838 | 2 | — | 0480-tools-1.js |
| prIsIT | 32840 | 1 | — | 0480-tools-1.js |
| prSub | 32841 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32842 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32843 | 76 | — | 0480-tools-1.js |
| prAskIT | 32919 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32945 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32957 | 18 | — | 0480-tools-1.js |
| prHintIT | 32976 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33004 | 32 | — | 0480-tools-1.js |
| itGoName | 33152 | 6 | — | 0490-tools-2.js |
| itGo | 33158 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33163 | 23 | — | 0490-tools-2.js |
| openITIndex | 33186 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33200 | 13 | — | 0490-tools-2.js |
| prPrint | 33213 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33223 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33333 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33417 | 1 | — | 0490-tools-2.js |
| cardOf | 33426 | 1 | — | 0490-tools-2.js |
| levelName | 33427 | 1 | — | 0490-tools-2.js |
| openLearn | 33428 | 30 | — | 0490-tools-2.js |
| cardGraph | 33459 | 34 | — | 0490-tools-2.js |
| cardExample | 33497 | 18 | — | 0490-tools-2.js |
| cardSection | 33515 | 1 | — | 0490-tools-2.js |
| symLearned | 33532 | 1 | — | 0490-tools-2.js |
| symDictInto | 33533 | 26 | — | 0490-tools-2.js |
| symExample | 33563 | 7 | — | 0490-tools-2.js |
| symSlider | 33571 | 25 | — | 0490-tools-2.js |
| openSymCard | 33597 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33624 | 33 | — | 0490-tools-2.js |
| openCard | 33658 | 34 | — | 0490-tools-2.js |
| autoArgs | 33693 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33703 | 27 | — | 0490-tools-2.js |
| keyWhere | 33734 | 8 | — | 0490-tools-2.js |
| howShown | 33742 | 1 | — | 0490-tools-2.js |
| howGo | 33743 | 1 | — | 0490-tools-2.js |
| howRow | 33744 | 9 | — | 0490-tools-2.js |
| cardForLine | 33754 | 24 | — | 0490-tools-2.js |
| cardKeys | 33779 | 1 | — | 0490-tools-2.js |
| cardHow | 33784 | 7 | — | 0490-tools-2.js |
| lsE | 33792 | 1 | — | 0490-tools-2.js |
| lsS | 33793 | 1 | — | 0490-tools-2.js |
| lessonFill | 33804 | 10 | — | 0490-tools-2.js |
| prHow | 33815 | 1 | — | 0490-tools-2.js |
| unitSheet | 33818 | 10 | — | 0490-tools-2.js |
| newestLine | 33831 | 1 | — | 0490-tools-2.js |
| openToolId | 33832 | 1 | — | 0490-tools-2.js |
| open3dTry | 33833 | 7 | — | 0490-tools-2.js |
| needLine | 33840 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33841 | 36 | — | 0490-tools-2.js |
| openAppCard | 33877 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33896 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33901 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33909 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33921 | 8 | — | 0500-lists.js |
| openLists | 33929 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33939 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34005 | 2 | — | 0510-result-actions.js |
| copyActs | 34007 | 1 | — | 0510-result-actions.js |
| valueSheet | 34008 | 6 | — | 0510-result-actions.js |
| resultSheet | 34022 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34035 | 7 | — | 0510-result-actions.js |
| keepResult | 34049 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34222 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34427 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34464 | 11 | — | 0520-settings.js |
| fitBar | 34481 | 8 | — | 0520-settings.js |
| fitEntry | 34499 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34515 | 10 | — | 0520-settings.js |
| precisionSheet | 34526 | 14 | — | 0520-settings.js |
| cycle | 34540 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34566 | 5 | — | 0530-about.js |
| shareApp | 34572 | 6 | — | 0530-about.js |
| sendFeedback | 34580 | 9 | — | 0530-about.js |
| openAbout | 34589 | 51 | — | 0530-about.js |
| loadLicenses | 34641 | 10 | — | 0530-about.js |
| openLicenses | 34651 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34681 | 1 | — | 0540-pro.js |
| proPrompt | 34687 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34724 | 5 | — | 0540-pro.js |
| openTerms | 34732 | 1 | — | 0540-pro.js |
| cautionLine | 34738 | 4 | — | 0540-pro.js |
| joinSentences | 34743 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34748 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34760 | 1 | — | 0540-pro.js |
| PRO_LINE | 34762 | 24 | — | 0540-pro.js |
| PRO_INFO | 34787 | 32 | — | 0540-pro.js |
| proFeatures | 34823 | 7 | — | 0540-pro.js |
| proIco | 34853 | 6 | — | 0540-pro.js |
| freeFeatures | 34860 | 6 | — | 0540-pro.js |
| openPro | 34866 | 7 | — | 0540-pro.js |
| proStrip | 34877 | 18 | — | 0540-pro.js |
| fillPro | 34895 | 78 | — | 0540-pro.js |
| buyPro | 34973 | 4 | — | 0540-pro.js |
| restorePro | 34977 | 5 | — | 0540-pro.js |
| proChanged | 34983 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34999 | 30 | — | 0550-export.js |
| plainNumber | 35034 | 4 | — | 0550-export.js |
| clearHistImport | 35046 | 4 | histImport | 0550-export.js |
| importHistory | 35050 | 6 | histImport | 0550-export.js |
| csvContext | 35071 | 6 | — | 0550-export.js |
| readContext | 35077 | 13 | — | 0550-export.js |
| mapSnapshot | 35090 | 1 | — | 0550-export.js |
| fitFormOk | 35095 | 1 | — | 0550-export.js |
| histArith | 35101 | 28 | — | 0550-export.js |
| histValueOk | 35129 | 1 | — | 0550-export.js |
| histDec | 35137 | 1 | — | 0550-export.js |
| histKindCell | 35145 | 1 | — | 0550-export.js |
| histValueCell | 35152 | 1 | — | 0550-export.js |
| histSolFits | 35155 | 9 | — | 0550-export.js |
| histValueFits | 35167 | 21 | — | 0550-export.js |
| histToolFromFile | 35192 | 15 | — | 0550-export.js |
| histKeyExpr | 35208 | 1 | — | 0550-export.js |
| histFromComma | 35210 | 7 | — | 0550-export.js |
| histFromFile | 35221 | 6 | — | 0550-export.js |
| histExprFromFile | 35230 | 4 | — | 0550-export.js |
| histMinute | 35236 | 1 | — | 0550-export.js |
| histFileSame | 35249 | 23 | — | 0550-export.js |
| histAnswerKey | 35275 | 6 | — | 0550-export.js |
| histSameLine | 35284 | 2 | — | 0550-export.js |
| renumberRead | 35290 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35305 | 6 | — | 0550-export.js |
| parseHistoryFile | 35312 | 91 | — | 0550-export.js |
| histCsvKey | 35428 | 1 | — | 0550-export.js |
| readHistoryFile | 35437 | 85 | histPinned | 0550-export.js |
| historyFileText | 35526 | 1 | — | 0550-export.js |
| exportHistory | 35529 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35560 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35565 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35573 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35583 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35589 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35598 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35616 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35646 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35669 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35676 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35711 | 7 | — | 0570-back-pause.js |
| resetKeys | 35722 | 5 | — | 0570-back-pause.js |
| resetSheet | 35727 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35752 | 12 | — | 0570-back-pause.js |
| undoReady | 35766 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35770 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35772 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35775 | 7 | — | 0570-back-pause.js |
| resetAll | 35782 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35812 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35821 | 23 | — | 0570-back-pause.js |
| defsOf | 35844 | 1 | — | 0570-back-pause.js |
| namesGone | 35846 | 10 | — | 0570-back-pause.js |
| putBackLater | 35859 | 7 | — | 0570-back-pause.js |
| lostSheet | 35868 | 10 | — | 0570-back-pause.js |
| resetUndo | 35878 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35939 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35948 | 4 | — | 0570-back-pause.js |
| plainObj | 35952 | 1 | — | 0570-back-pause.js |
| keptInner | 35954 | 1 | — | 0570-back-pause.js |
| nameOk | 35956 | 1 | — | 0570-back-pause.js |
| textOk | 35957 | 1 | — | 0570-back-pause.js |
| defVarOk | 35958 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35959 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35962 | 2 | — | 0570-back-pause.js |
| backupValue | 35965 | 57 | — | 0570-back-pause.js |
| backupCheck | 36025 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36074 | 4 | — | 0570-back-pause.js |
| utf8Size | 36099 | 10 | — | 0570-back-pause.js |
| megabytes | 36109 | 1 | — | 0570-back-pause.js |
| groupedInt | 36110 | 1 | — | 0570-back-pause.js |
| backupOver | 36112 | 35 | — | 0570-back-pause.js |
| backupData | 36148 | 24 | — | 0570-back-pause.js |
| backupExport | 36172 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36209 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36223 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36241 | 13 | — | 0570-back-pause.js |
| backupArrived | 36255 | 7 | — | 0570-back-pause.js |
| backupSheet | 36263 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36293 | 1 | — | 0570-back-pause.js |
| defineEach | 36295 | 12 | — | 0570-back-pause.js |
| backupApply | 36307 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36358 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36359 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36392 | 3 | — | 0580-boot.js |
| activeSkin | 36395 | 1 | — | 0580-boot.js |
| skinFace | 36397 | 6 | — | 0580-boot.js |
| openSettingAt | 36404 | 8 | — | 0580-boot.js |
| openThemes | 36413 | 5 | — | 0580-boot.js |
| closeSkinTip | 36423 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36424 | 21 | skinTip | 0580-boot.js |
| tellBars | 36448 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36458 | 7 | — | 0580-boot.js |
| addKeyHint | 36466 | 4 | — | 0580-boot.js |
| syncKeyHints | 36470 | 6 | — | 0580-boot.js |
| fitKeyHints | 36478 | 13 | — | 0580-boot.js |
| applyTheme | 36492 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36523 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36547 | 20 | — | 0580-boot.js |
| chooseLanguage | 36570 | 5 | — | 0580-boot.js |
| langAutoLabel | 36576 | 5 | — | 0580-boot.js |
| langAutoNote | 36581 | 1 | — | 0580-boot.js |
| setLanguage | 36582 | 25 | — | 0580-boot.js |
| boot | 36631 | 28 | — | 0580-boot.js |
| startupMark | 36664 | 8 | — | 0580-boot.js |
| startEngine | 36672 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
