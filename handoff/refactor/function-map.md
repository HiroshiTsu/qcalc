# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,692、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22868 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30676 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29705 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24254 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5202 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22612 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27563 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25682 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34185 | 205 | settings | 0520-settings.js |
| openPlot | 13500 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16418 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24899 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21698 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32434 | 193 | tools | 0480-tools-1.js |
| openWhole | 8936 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19012 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31414 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20691 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19778 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16641 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21490 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29305 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11249 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25991 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32188 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17206 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16163 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15917 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14202 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21164 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11411 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1689 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2680 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27797 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1563 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10672 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1696 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2186 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2421 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26164 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8070 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2645 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26292 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29578 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1693 | 46 | 2 | keepLine, releaseKept |
| histSel | 1671 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1698 | 7 | 2 | liveCell, liveCellOff |
| page | 1980 | 7 | 2 | setPage, settingsChanged |
| sugData | 12325 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36320 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1671 | 4 | 2 | closeNews, showNews |
| memory | 1673 | 4 | 2 | memAdd, memOp |
| fromBand | 1699 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5179 | 3 | 2 | commit, commitWork |
| stopping | 5179 | 3 | 2 | commit, commitWork |
| skinTip | 36385 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1671 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1698 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1769 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1697 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5179 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11784 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12325 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35006 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27007 | 4 | 1 | digitsMark |
| histReveal | 1702 | 3 | 1 | revealHistLine |
| pinch | 1829 | 3 | 1 | bindPinch |
| engineName | 34519 | 3 | 1 | startEngine |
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
| setInput | 5714 | 8 | — | 0100-giac-1.js |
| hasAns | 5728 | 1 | — | 0110-giac-2.js |
| ansResolved | 5729 | 13 | — | 0110-giac-2.js |
| ansAgain | 5747 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5771 | 7 | — | 0110-giac-2.js |
| announce | 5803 | 7 | — | 0110-giac-2.js |
| formBoxes | 5836 | 1 | — | 0110-giac-2.js |
| cfRow | 5838 | 1 | — | 0110-giac-2.js |
| cfCol | 5839 | 1 | — | 0110-giac-2.js |
| cfOp | 5840 | 1 | — | 0110-giac-2.js |
| cfBig | 5841 | 1 | — | 0110-giac-2.js |
| cfT | 5842 | 1 | — | 0110-giac-2.js |
| cfLbl | 5843 | 1 | — | 0110-giac-2.js |
| textWidth | 5943 | 1 | — | 0110-giac-2.js |
| cfTeX | 5945 | 1 | — | 0110-giac-2.js |
| renderTeX | 5946 | 4 | — | 0110-giac-2.js |
| scanBox | 5954 | 11 | — | 0110-giac-2.js |
| boxText | 5966 | 5 | — | 0110-giac-2.js |
| isName | 5971 | 1 | — | 0110-giac-2.js |
| asUnknown | 5974 | 5 | — | 0110-giac-2.js |
| formUnknown | 5982 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5984 | 9 | — | 0110-giac-2.js |
| formVar | 5994 | 5 | — | 0110-giac-2.js |
| formValue | 5999 | 10 | — | 0110-giac-2.js |
| eqNames | 6010 | 4 | — | 0110-giac-2.js |
| countEq | 6014 | 1 | — | 0110-giac-2.js |
| formProblems | 6016 | 36 | — | 0110-giac-2.js |
| formMissing | 6053 | 9 | — | 0110-giac-2.js |
| openForm | 6063 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6186 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6248 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6272 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6322 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6326 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6361 | 7 | — | 0110-giac-2.js |
| showCellPos | 6368 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6373 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6401 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6411 | 1 | — | 0110-giac-2.js |
| buildEquations | 6412 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6446 | 2 | — | 0110-giac-2.js |
| removeEquation | 6448 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6459 | 6 | — | 0110-giac-2.js |
| eqSide | 6466 | 5 | — | 0110-giac-2.js |
| solveExpr | 6471 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6485 | 4 | — | 0110-giac-2.js |
| closeForm | 6489 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6501 | 4 | — | 0110-giac-2.js |
| focusBox | 6508 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6517 | 11 | — | 0110-giac-2.js |
| formEnter | 6531 | 17 | — | 0110-giac-2.js |
| formChanged | 6548 | 67 | — | 0110-giac-2.js |
| revealResult | 6619 | 14 | — | 0110-giac-2.js |
| formInsert | 6634 | 17 | — | 0110-giac-2.js |
| formCalculate | 6651 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6684 | 8 | — | 0110-giac-2.js |
| formRestore | 6692 | 8 | — | 0110-giac-2.js |
| formRemember | 6701 | 19 | — | 0110-giac-2.js |
| keepDraft | 6723 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6728 | 5 | — | 0110-giac-2.js |
| formStep | 6734 | 14 | — | 0110-giac-2.js |
| formClear | 6748 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6759 | 23 | — | 0110-giac-2.js |
| matrixCells | 6783 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6793 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6806 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6823 | 11 | — | 0110-giac-2.js |
| pasteValue | 6836 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6844 | 10 | — | 0110-giac-2.js |
| pastedValues | 6855 | 12 | — | 0110-giac-2.js |
| pasteText | 6869 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6875 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6942 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6951 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6980 | 27 | — | 0110-giac-2.js |
| parseBlock | 7007 | 17 | — | 0110-giac-2.js |
| formPaste | 7024 | 42 | — | 0110-giac-2.js |
| splitTop | 7068 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7079 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7122 | 8 | — | 0110-giac-2.js |
| hasX | 7136 | 1 | — | 0110-giac-2.js |
| r6 | 7137 | 1 | — | 0110-giac-2.js |
| eqVars | 7138 | 4 | — | 0110-giac-2.js |
| formGraphable | 7142 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7162 | 11 | — | 0110-giac-2.js |
| around | 7173 | 1 | — | 0110-giac-2.js |
| pairText | 7174 | 1 | — | 0110-giac-2.js |
| formGraph | 7175 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7259 | 11 | — | 0120-giac-3.js |
| plotSystem | 7271 | 15 | — | 0120-giac-3.js |
| matrixRows | 7297 | 15 | — | 0120-giac-3.js |
| graphRoute | 7312 | 32 | — | 0120-giac-3.js |
| graphOf | 7344 | 23 | — | 0120-giac-3.js |
| graphLabel | 7368 | 2 | — | 0120-giac-3.js |
| plottable | 7375 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7384 | 1 | — | 0120-giac-3.js |
| beforeClose | 7386 | 4 | — | 0120-giac-3.js |
| selectBox | 7392 | 17 | — | 0120-giac-3.js |
| firstPart | 7411 | 5 | — | 0120-giac-3.js |
| referenceParts | 7429 | 1 | — | 0120-giac-3.js |
| referenceText | 7430 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7431 | 1 | — | 0120-giac-3.js |
| lineRefs | 7433 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7434 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7456 | 16 | — | 0120-giac-3.js |
| rowValue | 7502 | 7 | — | 0120-giac-3.js |
| insertText | 7512 | 7 | — | 0120-giac-3.js |
| wrapValue | 7519 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7533 | 7 | — | 0120-giac-3.js |
| roundHowText | 7541 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7547 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7572 | 4 | — | 0120-giac-3.js |
| halfUlp | 7577 | 6 | — | 0120-giac-3.js |
| keptValue | 7590 | 7 | — | 0120-giac-3.js |
| applyUnc | 7599 | 10 | — | 0120-giac-3.js |
| settlePM | 7613 | 1 | — | 0120-giac-3.js |
| settleUnc | 7618 | 21 | — | 0120-giac-3.js |
| pmRight | 7656 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7657 | 1 | — | 0120-giac-3.js |
| lossKind | 7658 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7673 | 1 | — | 0120-giac-3.js |
| lossFound | 7676 | 17 | — | 0120-giac-3.js |
| settleLoss | 7695 | 31 | — | 0120-giac-3.js |
| lossPreview | 7728 | 6 | — | 0120-giac-3.js |
| decParts | 7736 | 6 | — | 0120-giac-3.js |
| sigDigits | 7743 | 1 | — | 0120-giac-3.js |
| roundSig | 7745 | 12 | — | 0120-giac-3.js |
| decAgree | 7758 | 7 | — | 0120-giac-3.js |
| curPrecision | 7766 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7770 | 1 | — | 0120-giac-3.js |
| ansBack | 7786 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7804 | 1 | — | 0120-giac-3.js |
| bigGet | 7810 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7813 | 1 | — | 0120-giac-3.js |
| bigTried | 7814 | 1 | — | 0120-giac-3.js |
| hpGet | 7815 | 1 | — | 0120-giac-3.js |
| selUnc | 7819 | 5 | — | 0120-giac-3.js |
| lineUsable | 7825 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7827 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7831 | 5 | — | 0120-giac-3.js |
| refApprox | 7837 | 12 | — | 0120-giac-3.js |
| refineRefs | 7853 | 31 | — | 0120-giac-3.js |
| askExact | 7890 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7897 | 10 | — | 0120-giac-3.js |
| knowSure | 7909 | 17 | — | 0120-giac-3.js |
| sureRefs | 7927 | 1 | — | 0120-giac-3.js |
| lineAgain | 7933 | 1 | — | 0120-giac-3.js |
| bigExact | 7934 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7976 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7988 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7994 | 4 | — | 0120-giac-3.js |
| insertResult | 7999 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8037 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8046 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8048 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8054 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8055 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8063 | 1 | — | 0120-giac-3.js |
| renderHistory | 8071 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8110 | 4 | — | 0120-giac-3.js |
| drawOlder | 8114 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8129 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8133 | 12 | — | 0120-giac-3.js |
| historyItem | 8146 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8209 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8235 | 16 | — | 0120-giac-3.js |
| oneItems | 8257 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8258 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8259 | 11 | — | 0120-giac-3.js |
| oneLines | 8270 | 14 | — | 0120-giac-3.js |
| edgeFade | 8286 | 6 | — | 0120-giac-3.js |
| fadeSel | 8296 | 1 | — | 0120-giac-3.js |
| fadesIn | 8297 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8310 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8319 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8345 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8396 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8397 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8405 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8439 | 92 | — | 0120-giac-3.js |
| functionOfX | 8534 | 8 | — | 0120-giac-3.js |
| outerParens | 8543 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8562 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8621 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8631 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8641 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8654 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8658 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8670 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8683 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8686 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8706 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8712 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8713 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8720 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8749 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8750 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8754 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8774 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8889 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8936 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9125 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9190 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9222 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9243 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10357 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10371 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10374 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10380 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10381 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10402 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10403 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10415 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10426 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10488 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10527 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10656 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10698 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10705 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10706 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10718 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10719 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10720 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10721 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10727 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10753 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10761 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10827 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10869 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10878 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10887 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10896 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10906 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10920 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10936 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10941 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10953 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10954 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10956 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10959 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10966 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10978 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10979 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10981 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10990 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11005 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11016 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11017 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11034 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11050 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11065 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11079 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11080 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11082 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11129 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11147 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11155 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11176 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11177 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11188 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11201 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11235 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11249 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11403 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11412 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11430 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11439 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11460 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11466 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11487 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11493 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11503 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11518 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11550 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11555 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11594 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11623 | 17 | — | 0150-a-line-of-the.js |
| panel | 11642 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11687 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11756 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11764 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11785 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11790 | 14 | — | 0160-examples.js |
| runStarter | 11804 | 6 | nextOpts | 0160-examples.js |
| useExample | 11954 | 5 | — | 0160-examples.js |
| openExamples | 11959 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11993 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12028 | 7 | — | 0170-catalogs.js |
| catName | 12072 | 1 | — | 0170-catalogs.js |
| openCatalog | 12191 | 73 | — | 0170-catalogs.js |
| catalogRow | 12264 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12298 | 11 | — | 0170-catalogs.js |
| useItem | 12309 | 5 | — | 0170-catalogs.js |
| unitText | 12351 | 5 | — | 0170-catalogs.js |
| loadSugData | 12356 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12363 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12391 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12407 | 15 | — | 0170-catalogs.js |
| unitsIn | 12424 | 14 | — | 0170-catalogs.js |
| unitNote | 12438 | 1 | — | 0170-catalogs.js |
| conversionChips | 12473 | 13 | — | 0170-catalogs.js |
| nameChips | 12488 | 40 | — | 0170-catalogs.js |
| unitCategory | 12529 | 4 | — | 0170-catalogs.js |
| showSuggest | 12533 | 11 | — | 0170-catalogs.js |
| applySuggest | 12545 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12566 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12608 | 62 | — | 0170-catalogs.js |
| argContext | 12675 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12693 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12729 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12757 | 1 | — | 0180-plot.js |
| topParts | 12759 | 12 | — | 0180-plot.js |
| topEquals | 12772 | 9 | — | 0180-plot.js |
| lineItems | 12784 | 28 | — | 0180-plot.js |
| equal2dKey | 12816 | 1 | — | 0180-plot.js |
| equal2dFor | 12817 | 9 | — | 0180-plot.js |
| plotItems | 12826 | 7 | — | 0180-plot.js |
| itemDefines | 12836 | 1 | — | 0180-plot.js |
| boxKind | 12850 | 1 | — | 0180-plot.js |
| tRange | 12852 | 1 | — | 0180-plot.js |
| sampleCurve | 12854 | 27 | — | 0180-plot.js |
| marchCells | 12883 | 48 | — | 0180-plot.js |
| gridAxis | 12931 | 1 | — | 0180-plot.js |
| computeImplicit | 12933 | 50 | — | 0180-plot.js |
| implicitWindow | 12984 | 8 | — | 0180-plot.js |
| shownExpr | 12995 | 1 | — | 0180-plot.js |
| setItems | 12996 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13036 | 1 | — | 0190-sliders.js |
| sliderLetters | 13038 | 10 | — | 0190-sliders.js |
| withSliders | 13049 | 7 | — | 0190-sliders.js |
| sliderOf | 13059 | 9 | — | 0190-sliders.js |
| sliderSet | 13068 | 5 | — | 0190-sliders.js |
| sliderValues | 13073 | 5 | — | 0190-sliders.js |
| sliderShown | 13078 | 1 | — | 0190-sliders.js |
| sliderBox | 13081 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13207 | 22 | — | 0190-sliders.js |
| sliderGif | 13231 | 39 | — | 0190-sliders.js |
| frameWithBand | 13271 | 12 | — | 0190-sliders.js |
| closedCurve | 13285 | 6 | — | 0190-sliders.js |
| selfCrossings | 13297 | 35 | — | 0190-sliders.js |
| crossesItself | 13332 | 38 | — | 0190-sliders.js |
| overlapShare | 13373 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13409 | 1 | — | 0190-sliders.js |
| curveValue | 13410 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13426 | 23 | — | 0190-sliders.js |
| computeCurves | 13449 | 12 | — | 0190-sliders.js |
| curvesBox | 13462 | 8 | — | 0190-sliders.js |
| drawCurves | 13470 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13490 | 10 | — | 0190-sliders.js |
| openPlot | 13500 | 204 | — | 0190-sliders.js |
| openPlotWith | 13712 | 30 | — | 0190-sliders.js |
| askEngine | 13748 | 4 | — | 0190-sliders.js |
| numValue | 13756 | 5 | — | 0190-sliders.js |
| exactText | 13762 | 4 | — | 0190-sliders.js |
| withoutC | 13769 | 8 | — | 0190-sliders.js |
| applyPending | 13778 | 45 | — | 0190-sliders.js |
| compute | 13823 | 98 | — | 0190-sliders.js |
| autoView | 13921 | 50 | — | 0190-sliders.js |
| ctlRoom | 13972 | 4 | — | 0190-sliders.js |
| withoutRoom | 13977 | 5 | — | 0190-sliders.js |
| gifRoom | 13983 | 5 | — | 0190-sliders.js |
| niceStep | 13988 | 6 | — | 0190-sliders.js |
| engineNum | 13995 | 3 | — | 0190-sliders.js |
| fmt | 13999 | 7 | — | 0190-sliders.js |
| gridValues | 14008 | 8 | — | 0190-sliders.js |
| viewOk | 14017 | 4 | — | 0190-sliders.js |
| draw | 14021 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14132 | 27 | — | 0190-sliders.js |
| shortValue | 14161 | 10 | — | 0190-sliders.js |
| zoom | 14171 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14202 | 134 | — | 0190-sliders.js |
| showPoint | 14336 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14362 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14410 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14411 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14416 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14432 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14436 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14437 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14452 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14481 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14491 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14512 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14575 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14586 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14597 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14608 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14633 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14648 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14669 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14683 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14702 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14720 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14722 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14735 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14764 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14769 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14790 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14792 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14811 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14834 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14840 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14848 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14867 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14898 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14910 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14923 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14925 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14930 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14936 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14937 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14939 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14940 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14947 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14965 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14992 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15060 | 62 | — | 0230-area.js |
| syncAreaBox | 15123 | 8 | — | 0230-area.js |
| setAreaOpen | 15133 | 11 | — | 0230-area.js |
| revToggled | 15146 | 11 | — | 0230-area.js |
| revFailed | 15165 | 6 | — | 0230-area.js |
| revLit | 15171 | 1 | — | 0230-area.js |
| revTo3d | 15172 | 25 | — | 0230-area.js |
| revHint | 15199 | 13 | — | 0230-area.js |
| revReady | 15214 | 7 | — | 0230-area.js |
| buildShapes | 15225 | 27 | — | 0230-area.js |
| buildShapes2d | 15252 | 1 | — | 0230-area.js |
| drawShape2d | 15255 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15266 | 23 | — | 0230-area.js |
| areaG | 15289 | 1 | — | 0230-area.js |
| areaTyped | 15293 | 1 | — | 0230-area.js |
| areaPairChanged | 15294 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15366 | 16 | — | 0230-area.js |
| findCrossings | 15386 | 34 | — | 0230-area.js |
| crossingsOver | 15423 | 12 | — | 0230-area.js |
| niceNumber | 15437 | 14 | — | 0230-area.js |
| short | 15451 | 1 | — | 0230-area.js |
| numberPart | 15453 | 4 | — | 0230-area.js |
| splitRoots | 15458 | 8 | — | 0230-area.js |
| computeArea | 15469 | 11 | — | 0230-area.js |
| areaKey | 15481 | 4 | — | 0230-area.js |
| showAreaMode | 15485 | 7 | — | 0230-area.js |
| setAreaMode | 15492 | 11 | — | 0230-area.js |
| revealArea | 15504 | 9 | — | 0230-area.js |
| computeAreaOnly | 15514 | 75 | — | 0230-area.js |
| seriesY | 15591 | 11 | — | 0230-area.js |
| drawArea | 15602 | 88 | — | 0230-area.js |
| fmtK | 15691 | 5 | — | 0230-area.js |
| revState | 15697 | 4 | — | 0230-area.js |
| revUndoable | 15701 | 12 | — | 0230-area.js |
| revRestore | 15713 | 7 | — | 0230-area.js |
| revOpen | 15721 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15740 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15741 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15743 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15748 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15760 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15763 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15777 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15811 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15818 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15826 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15846 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15856 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15860 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15915 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15917 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16055 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16082 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16163 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16307 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16339 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16352 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16368 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16369 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16371 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16383 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16396 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16403 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16407 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16418 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16624 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16641 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16807 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16825 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16828 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16852 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16872 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16879 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16904 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16917 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16983 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17097 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17132 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17145 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17175 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17197 | 1 | — | 0260-volume.js |
| shapeTo3d | 17199 | 7 | — | 0260-volume.js |
| buildVolume3d | 17206 | 143 | — | 0260-volume.js |
| volumeAuto | 17351 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17363 | 6 | — | 0260-volume.js |
| drawSphere | 17371 | 25 | — | 0260-volume.js |
| clearVolume | 17397 | 8 | — | 0260-volume.js |
| setVolumeShade | 17407 | 15 | — | 0260-volume.js |
| solidNow | 17430 | 7 | — | 0260-volume.js |
| showSolidValues | 17437 | 17 | — | 0260-volume.js |
| solidRefresh | 17455 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17460 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17467 | 30 | — | 0260-volume.js |
| volumeSetup | 17498 | 10 | — | 0260-volume.js |
| realRegion | 17518 | 10 | — | 0260-volume.js |
| findRealRegion | 17528 | 58 | — | 0260-volume.js |
| signChanges | 17587 | 9 | — | 0260-volume.js |
| polar | 17596 | 1 | — | 0260-volume.js |
| regionExpr | 17599 | 6 | — | 0260-volume.js |
| regionNumeric | 17607 | 10 | — | 0260-volume.js |
| regionDigits | 17618 | 1 | — | 0260-volume.js |
| regionExact | 17624 | 1 | — | 0260-volume.js |
| regionIntegral | 17627 | 9 | — | 0260-volume.js |
| aboutValue | 17637 | 1 | — | 0260-volume.js |
| computeVolume | 17640 | 32 | — | 0260-volume.js |
| encOffer | 17675 | 9 | — | 0260-volume.js |
| computeSurface | 17686 | 64 | — | 0260-volume.js |
| encD | 17773 | 1 | — | 0260-volume.js |
| encGrid | 17775 | 5 | — | 0260-volume.js |
| encParts | 17781 | 22 | — | 0260-volume.js |
| encEdge | 17805 | 14 | — | 0260-volume.js |
| nearSimples | 17820 | 12 | — | 0260-volume.js |
| nearSimple | 17832 | 1 | — | 0260-volume.js |
| shiftSq | 17834 | 1 | — | 0260-volume.js |
| encValues | 17836 | 1 | — | 0260-volume.js |
| encRound | 17838 | 39 | — | 0260-volume.js |
| encRect | 17879 | 33 | — | 0260-volume.js |
| encSum | 17914 | 28 | — | 0260-volume.js |
| encNumeric | 17944 | 6 | — | 0260-volume.js |
| encText | 17951 | 12 | — | 0260-volume.js |
| encExpr | 17965 | 13 | — | 0260-volume.js |
| encIntegral | 17980 | 20 | — | 0260-volume.js |
| encRegion | 18003 | 34 | — | 0260-volume.js |
| computeEnclosed | 18038 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18128 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18129 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18142 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18154 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18175 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18177 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18276 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18348 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18365 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18365 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18367 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18374 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18389 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18397 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18403 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18437 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18447 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18459 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18543 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18549 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18558 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18631 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18633 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18642 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18667 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18698 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18764 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18784 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18797 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18808 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18809 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18815 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18865 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18866 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18872 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18896 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18905 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18936 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18943 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18946 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18953 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18971 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18975 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18999 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19006 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19011 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19012 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19196 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19209 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19259 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19267 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19283 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19317 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19335 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19336 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19343 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19349 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19361 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19366 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19381 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19400 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19421 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19471 | 10 | — | 0290-3d-plot-1.js |
| labText | 19482 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19485 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19486 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19497 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19512 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19517 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19536 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19551 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19580 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19582 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19584 | 1 | — | 0290-3d-plot-1.js |
| digits | 19586 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19596 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19600 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19607 | 29 | — | 0290-3d-plot-1.js |
| digText | 19637 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19646 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19648 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19650 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19654 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19666 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19746 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19755 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19771 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19778 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19951 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19978 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20007 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20028 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20040 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20053 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20066 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20126 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20129 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20158 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20236 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20267 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20309 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20355 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20362 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20368 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20377 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20382 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20388 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20389 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20390 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20394 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20395 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20396 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20404 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20456 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20480 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20537 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20567 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20598 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20622 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20629 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20684 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20691 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20902 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20921 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20964 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20967 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20968 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20970 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20974 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20980 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21095 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21144 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21164 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21299 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21312 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21369 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21490 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21655 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21698 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21898 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21919 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21921 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21932 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21951 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21982 | 1 | — | 0310-3d-plot-3.js |
| pp | 21984 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21987 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21994 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22004 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22011 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22049 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22089 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22097 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22104 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22134 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22136 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22143 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22160 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22174 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22249 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22364 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22434 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22463 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22516 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22541 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22600 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22612 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22864 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22868 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23651 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23664 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23685 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23716 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23936 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23939 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23948 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23949 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23951 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23955 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23961 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23972 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23973 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23986 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24019 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24033 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24053 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24076 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24100 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24121 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24136 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24156 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24182 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24192 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24215 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24228 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24254 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24784 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24790 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24792 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24811 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24869 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24873 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24879 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24887 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24899 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25102 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25105 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25108 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25109 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25110 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25136 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25143 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25155 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25164 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25184 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25207 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25213 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25217 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25236 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25274 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25318 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25352 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25355 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25361 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25363 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25375 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25388 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25400 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25411 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25430 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25443 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25465 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25472 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25484 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25489 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25534 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25562 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25577 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25614 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25682 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25895 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25920 | 14 | — | 0380-user-definitions.js |
| noteNames | 25935 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25951 | 26 | — | 0380-user-definitions.js |
| renameDef | 25981 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25990 | 1 | — | 0380-user-definitions.js |
| openDefs | 25991 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26138 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26146 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26165 | 9 | — | 0390-exchange-rates.js |
| openRates | 26174 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26208 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26218 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26219 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26228 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26239 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26249 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26293 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26314 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26326 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26339 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26352 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26353 | 28 | — | 0400-history-search-selection.js |
| selKey | 26386 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26387 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26411 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26436 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26444 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26472 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26480 | 12 | — | 0400-history-search-selection.js |
| selMore | 26492 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26565 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26570 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26582 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26583 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26599 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26608 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26633 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26658 | 12 | — | 0410-memory-keys.js |
| showMemory | 26670 | 6 | — | 0410-memory-keys.js |
| memOp | 26682 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26699 | 3 | — | 0410-memory-keys.js |
| memAdd | 26702 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26752 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26769 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26779 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26785 | 5 | — | 0420-what-is-new.js |
| closeNews | 26792 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26793 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26838 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26861 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26862 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26865 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26876 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26878 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26907 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26917 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26922 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26931 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26981 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26983 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26999 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27008 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27017 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27035 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27057 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27075 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27084 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27101 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27104 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27110 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27119 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27129 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27140 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27164 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27185 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27186 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27200 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27206 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27212 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27227 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27331 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27338 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27366 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27372 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27381 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27388 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27397 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27402 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27407 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27408 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27409 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27418 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27423 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27434 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27441 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27465 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27468 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27485 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27516 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27523 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27526 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27529 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27533 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27544 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27563 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27782 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27800 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27802 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27810 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27813 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27822 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27829 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27836 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27864 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27865 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27869 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27881 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27895 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27957 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27990 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28079 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28092 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28125 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28188 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28190 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28226 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28259 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28272 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28286 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28347 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28357 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28367 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28470 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28545 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28595 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28668 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28708 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28713 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28719 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28777 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28786 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28807 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28814 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28860 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28879 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28885 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28891 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28937 | 1 | — | 0450-conversion.js |
| fuelFrom | 28938 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28941 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28960 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28962 | 5 | — | 0460-statistics-1.js |
| statNum | 28968 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28983 | 5 | — | 0460-statistics-1.js |
| statVal | 28992 | 4 | — | 0460-statistics-1.js |
| statPlain | 29004 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29015 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29027 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29039 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29052 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29059 | 4 | — | 0460-statistics-1.js |
| statMedian | 29069 | 1 | — | 0460-statistics-1.js |
| statSum | 29073 | 5 | — | 0460-statistics-1.js |
| statOne | 29079 | 17 | — | 0460-statistics-1.js |
| allSame | 29099 | 1 | — | 0460-statistics-1.js |
| statLine | 29102 | 17 | — | 0460-statistics-1.js |
| statR2 | 29121 | 10 | — | 0460-statistics-1.js |
| statModels | 29132 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29251 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29261 | 14 | — | 0460-statistics-1.js |
| slipKey | 29303 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29305 | 155 | — | 0460-statistics-1.js |
| importDecode | 29475 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29492 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29513 | 7 | — | 0460-statistics-1.js |
| importParse | 29521 | 33 | — | 0460-statistics-1.js |
| importFailText | 29554 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29565 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29580 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29655 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29679 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29685 | 2 | — | 0460-statistics-1.js |
| noteWord | 29689 | 1 | — | 0460-statistics-1.js |
| noteUses | 29691 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29705 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30381 | 9 | — | 0460-statistics-1.js |
| DISTS | 30391 | 7 | — | 0460-statistics-1.js |
| distCheck | 30400 | 7 | — | 0460-statistics-1.js |
| distPdf | 30408 | 14 | — | 0460-statistics-1.js |
| distMoments | 30443 | 7 | — | 0470-statistics-2.js |
| distRange | 30450 | 8 | — | 0470-statistics-2.js |
| distExpr | 30464 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30481 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30524 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30552 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30568 | 8 | — | 0470-statistics-2.js |
| tickNum | 30576 | 1 | — | 0470-statistics-2.js |
| binStep | 30580 | 10 | — | 0470-statistics-2.js |
| statPoly | 30591 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30612 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30614 | 1 | — | 0470-statistics-2.js |
| statsNow | 30620 | 1 | — | 0470-statistics-2.js |
| statsWith | 30627 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30639 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30662 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30676 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31414 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31799 | 1 | — | 0480-tools-1.js |
| toolMatches | 31800 | 6 | — | 0480-tools-1.js |
| toolTexts | 31811 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31824 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31833 | 4 | — | 0480-tools-1.js |
| toolMoment | 31842 | 1 | — | 0480-tools-1.js |
| toolCopy | 31843 | 1 | — | 0480-tools-1.js |
| toolKeep | 31844 | 1 | — | 0480-tools-1.js |
| toolMemo | 31846 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31847 | 1 | — | 0480-tools-1.js |
| itApi | 31848 | 8 | — | 0480-tools-1.js |
| loadCAD | 31857 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31863 | 4 | — | 0480-tools-1.js |
| cadApi | 31867 | 12 | — | 0480-tools-1.js |
| openCAD | 31879 | 4 | — | 0480-tools-1.js |
| pickCad | 31885 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31910 | 8 | — | 0480-tools-1.js |
| cadArrived | 31918 | 26 | — | 0480-tools-1.js |
| loadAR | 31945 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31948 | 4 | — | 0480-tools-1.js |
| arApi | 31954 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31961 | 3 | — | 0480-tools-1.js |
| loadTech | 31967 | 4 | — | 0480-tools-1.js |
| jsonOf | 31971 | 1 | — | 0480-tools-1.js |
| techApi | 31972 | 23 | — | 0480-tools-1.js |
| openTech | 31995 | 3 | — | 0480-tools-1.js |
| addToolLine | 32000 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32014 | 1 | — | 0480-tools-1.js |
| itKindOf | 32019 | 15 | — | 0480-tools-1.js |
| itWork | 32034 | 4 | — | 0480-tools-1.js |
| itPreview | 32039 | 8 | — | 0480-tools-1.js |
| itCommit | 32048 | 8 | — | 0480-tools-1.js |
| updateItBand | 32059 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32075 | 3 | — | 0480-tools-1.js |
| useTool | 32078 | 11 | — | 0480-tools-1.js |
| toolRow | 32089 | 5 | — | 0480-tools-1.js |
| openTools | 32094 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32160 | 2 | — | 0480-tools-1.js |
| PV | 32163 | 23 | — | 0480-tools-1.js |
| PHYS | 32188 | 144 | — | 0480-tools-1.js |
| sigDigits | 32333 | 8 | — | 0480-tools-1.js |
| sigRound | 32343 | 13 | — | 0480-tools-1.js |
| unitShow | 32357 | 1 | — | 0480-tools-1.js |
| supNum | 32358 | 1 | — | 0480-tools-1.js |
| unitDim | 32361 | 8 | — | 0480-tools-1.js |
| physValue | 32371 | 14 | — | 0480-tools-1.js |
| physParse | 32386 | 6 | — | 0480-tools-1.js |
| physSolve | 32393 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32434 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32635 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32636 | 1 | — | 0480-tools-1.js |
| prRng | 32639 | 5 | — | 0480-tools-1.js |
| prGcd | 32644 | 1 | — | 0480-tools-1.js |
| prQ | 32645 | 1 | — | 0480-tools-1.js |
| prQtext | 32646 | 1 | — | 0480-tools-1.js |
| prPoly | 32649 | 9 | — | 0480-tools-1.js |
| prMake | 32659 | 75 | — | 0480-tools-1.js |
| prSteps | 32735 | 1 | — | 0480-tools-1.js |
| prAsk | 32736 | 6 | — | 0480-tools-1.js |
| prAnswer | 32743 | 8 | — | 0480-tools-1.js |
| prParts | 32752 | 7 | — | 0480-tools-1.js |
| prJudge | 32760 | 23 | — | 0480-tools-1.js |
| prHint | 32784 | 11 | — | 0480-tools-1.js |
| prRedo | 32795 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32796 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32797 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32801 | 2 | — | 0480-tools-1.js |
| prIsIT | 32803 | 1 | — | 0480-tools-1.js |
| prSub | 32804 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32805 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32806 | 76 | — | 0480-tools-1.js |
| prAskIT | 32882 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32908 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32920 | 18 | — | 0480-tools-1.js |
| prHintIT | 32939 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32967 | 32 | — | 0480-tools-1.js |
| itGoName | 33115 | 6 | — | 0490-tools-2.js |
| itGo | 33121 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33126 | 23 | — | 0490-tools-2.js |
| openITIndex | 33149 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33163 | 13 | — | 0490-tools-2.js |
| prPrint | 33176 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33186 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33296 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33380 | 1 | — | 0490-tools-2.js |
| cardOf | 33389 | 1 | — | 0490-tools-2.js |
| levelName | 33390 | 1 | — | 0490-tools-2.js |
| openLearn | 33391 | 30 | — | 0490-tools-2.js |
| cardGraph | 33422 | 34 | — | 0490-tools-2.js |
| cardExample | 33460 | 18 | — | 0490-tools-2.js |
| cardSection | 33478 | 1 | — | 0490-tools-2.js |
| symLearned | 33495 | 1 | — | 0490-tools-2.js |
| symDictInto | 33496 | 26 | — | 0490-tools-2.js |
| symExample | 33526 | 7 | — | 0490-tools-2.js |
| symSlider | 33534 | 25 | — | 0490-tools-2.js |
| openSymCard | 33560 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33587 | 33 | — | 0490-tools-2.js |
| openCard | 33621 | 34 | — | 0490-tools-2.js |
| autoArgs | 33656 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33666 | 27 | — | 0490-tools-2.js |
| keyWhere | 33697 | 8 | — | 0490-tools-2.js |
| howShown | 33705 | 1 | — | 0490-tools-2.js |
| howGo | 33706 | 1 | — | 0490-tools-2.js |
| howRow | 33707 | 9 | — | 0490-tools-2.js |
| cardForLine | 33717 | 24 | — | 0490-tools-2.js |
| cardKeys | 33742 | 1 | — | 0490-tools-2.js |
| cardHow | 33747 | 7 | — | 0490-tools-2.js |
| lsE | 33755 | 1 | — | 0490-tools-2.js |
| lsS | 33756 | 1 | — | 0490-tools-2.js |
| lessonFill | 33767 | 10 | — | 0490-tools-2.js |
| prHow | 33778 | 1 | — | 0490-tools-2.js |
| unitSheet | 33781 | 10 | — | 0490-tools-2.js |
| newestLine | 33794 | 1 | — | 0490-tools-2.js |
| openToolId | 33795 | 1 | — | 0490-tools-2.js |
| open3dTry | 33796 | 7 | — | 0490-tools-2.js |
| needLine | 33803 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33804 | 36 | — | 0490-tools-2.js |
| openAppCard | 33840 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33859 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33864 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33872 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33884 | 8 | — | 0500-lists.js |
| openLists | 33892 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33902 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33968 | 2 | — | 0510-result-actions.js |
| copyActs | 33970 | 1 | — | 0510-result-actions.js |
| valueSheet | 33971 | 6 | — | 0510-result-actions.js |
| resultSheet | 33985 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33998 | 7 | — | 0510-result-actions.js |
| keepResult | 34012 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34185 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34390 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34427 | 11 | — | 0520-settings.js |
| fitBar | 34444 | 8 | — | 0520-settings.js |
| fitEntry | 34462 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34478 | 10 | — | 0520-settings.js |
| precisionSheet | 34489 | 14 | — | 0520-settings.js |
| cycle | 34503 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34529 | 5 | — | 0530-about.js |
| shareApp | 34535 | 6 | — | 0530-about.js |
| sendFeedback | 34543 | 9 | — | 0530-about.js |
| openAbout | 34552 | 51 | — | 0530-about.js |
| loadLicenses | 34604 | 10 | — | 0530-about.js |
| openLicenses | 34614 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34644 | 1 | — | 0540-pro.js |
| proPrompt | 34650 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34687 | 5 | — | 0540-pro.js |
| openTerms | 34695 | 1 | — | 0540-pro.js |
| cautionLine | 34701 | 4 | — | 0540-pro.js |
| joinSentences | 34706 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34711 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34723 | 1 | — | 0540-pro.js |
| PRO_LINE | 34725 | 24 | — | 0540-pro.js |
| PRO_INFO | 34750 | 32 | — | 0540-pro.js |
| proFeatures | 34786 | 7 | — | 0540-pro.js |
| proIco | 34816 | 6 | — | 0540-pro.js |
| freeFeatures | 34823 | 6 | — | 0540-pro.js |
| openPro | 34829 | 7 | — | 0540-pro.js |
| proStrip | 34840 | 18 | — | 0540-pro.js |
| fillPro | 34858 | 78 | — | 0540-pro.js |
| buyPro | 34936 | 4 | — | 0540-pro.js |
| restorePro | 34940 | 5 | — | 0540-pro.js |
| proChanged | 34946 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34962 | 30 | — | 0550-export.js |
| plainNumber | 34997 | 4 | — | 0550-export.js |
| clearHistImport | 35009 | 4 | histImport | 0550-export.js |
| importHistory | 35013 | 6 | histImport | 0550-export.js |
| csvContext | 35034 | 6 | — | 0550-export.js |
| readContext | 35040 | 13 | — | 0550-export.js |
| mapSnapshot | 35053 | 1 | — | 0550-export.js |
| fitFormOk | 35058 | 1 | — | 0550-export.js |
| histArith | 35064 | 28 | — | 0550-export.js |
| histValueOk | 35092 | 1 | — | 0550-export.js |
| histDec | 35100 | 1 | — | 0550-export.js |
| histKindCell | 35108 | 1 | — | 0550-export.js |
| histValueCell | 35115 | 1 | — | 0550-export.js |
| histSolFits | 35118 | 9 | — | 0550-export.js |
| histValueFits | 35130 | 21 | — | 0550-export.js |
| histToolFromFile | 35155 | 15 | — | 0550-export.js |
| histKeyExpr | 35171 | 1 | — | 0550-export.js |
| histFromComma | 35173 | 7 | — | 0550-export.js |
| histFromFile | 35184 | 6 | — | 0550-export.js |
| histExprFromFile | 35193 | 4 | — | 0550-export.js |
| histMinute | 35199 | 1 | — | 0550-export.js |
| histFileSame | 35212 | 23 | — | 0550-export.js |
| histAnswerKey | 35238 | 6 | — | 0550-export.js |
| histSameLine | 35247 | 2 | — | 0550-export.js |
| renumberRead | 35253 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35268 | 6 | — | 0550-export.js |
| parseHistoryFile | 35275 | 91 | — | 0550-export.js |
| histCsvKey | 35391 | 1 | — | 0550-export.js |
| readHistoryFile | 35400 | 85 | histPinned | 0550-export.js |
| historyFileText | 35489 | 1 | — | 0550-export.js |
| exportHistory | 35492 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35523 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35528 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35536 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35546 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35552 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35561 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35579 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35609 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35632 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35639 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35674 | 7 | — | 0570-back-pause.js |
| resetKeys | 35685 | 5 | — | 0570-back-pause.js |
| resetSheet | 35690 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35715 | 12 | — | 0570-back-pause.js |
| undoReady | 35729 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35733 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35735 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35738 | 7 | — | 0570-back-pause.js |
| resetAll | 35745 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35775 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35784 | 23 | — | 0570-back-pause.js |
| defsOf | 35807 | 1 | — | 0570-back-pause.js |
| namesGone | 35809 | 10 | — | 0570-back-pause.js |
| putBackLater | 35822 | 7 | — | 0570-back-pause.js |
| lostSheet | 35831 | 10 | — | 0570-back-pause.js |
| resetUndo | 35841 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35902 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35911 | 4 | — | 0570-back-pause.js |
| plainObj | 35915 | 1 | — | 0570-back-pause.js |
| keptInner | 35917 | 1 | — | 0570-back-pause.js |
| nameOk | 35919 | 1 | — | 0570-back-pause.js |
| textOk | 35920 | 1 | — | 0570-back-pause.js |
| defVarOk | 35921 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35922 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35925 | 2 | — | 0570-back-pause.js |
| backupValue | 35928 | 57 | — | 0570-back-pause.js |
| backupCheck | 35988 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36037 | 4 | — | 0570-back-pause.js |
| utf8Size | 36062 | 10 | — | 0570-back-pause.js |
| megabytes | 36072 | 1 | — | 0570-back-pause.js |
| groupedInt | 36073 | 1 | — | 0570-back-pause.js |
| backupOver | 36075 | 35 | — | 0570-back-pause.js |
| backupData | 36111 | 24 | — | 0570-back-pause.js |
| backupExport | 36135 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36172 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36186 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36204 | 13 | — | 0570-back-pause.js |
| backupArrived | 36218 | 7 | — | 0570-back-pause.js |
| backupSheet | 36226 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36256 | 1 | — | 0570-back-pause.js |
| defineEach | 36258 | 12 | — | 0570-back-pause.js |
| backupApply | 36270 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36321 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36322 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36355 | 3 | — | 0580-boot.js |
| activeSkin | 36358 | 1 | — | 0580-boot.js |
| skinFace | 36360 | 6 | — | 0580-boot.js |
| openSettingAt | 36367 | 8 | — | 0580-boot.js |
| openThemes | 36376 | 5 | — | 0580-boot.js |
| closeSkinTip | 36386 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36387 | 21 | skinTip | 0580-boot.js |
| tellBars | 36411 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36421 | 7 | — | 0580-boot.js |
| addKeyHint | 36429 | 4 | — | 0580-boot.js |
| syncKeyHints | 36433 | 6 | — | 0580-boot.js |
| fitKeyHints | 36441 | 13 | — | 0580-boot.js |
| applyTheme | 36455 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36486 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36510 | 20 | — | 0580-boot.js |
| chooseLanguage | 36533 | 5 | — | 0580-boot.js |
| langAutoLabel | 36539 | 5 | — | 0580-boot.js |
| langAutoNote | 36544 | 1 | — | 0580-boot.js |
| setLanguage | 36545 | 25 | — | 0580-boot.js |
| boot | 36594 | 28 | — | 0580-boot.js |
| startupMark | 36627 | 8 | — | 0580-boot.js |
| startEngine | 36635 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
