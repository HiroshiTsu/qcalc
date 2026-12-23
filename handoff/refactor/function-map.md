# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,672、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22848 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30656 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29685 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24234 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5201 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22592 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27543 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25662 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34165 | 205 | settings | 0520-settings.js |
| openPlot | 13480 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16398 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24879 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21678 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32414 | 193 | tools | 0480-tools-1.js |
| openWhole | 8935 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18992 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31394 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20671 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19758 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16621 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21470 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29285 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11248 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25971 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32168 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17186 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16143 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15897 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14182 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21144 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11410 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1689 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2680 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27777 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1563 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10671 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1696 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2186 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2421 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26144 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8069 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2645 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26272 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29558 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1693 | 46 | 2 | keepLine, releaseKept |
| histSel | 1671 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1698 | 7 | 2 | liveCell, liveCellOff |
| page | 1980 | 7 | 2 | setPage, settingsChanged |
| sugData | 12324 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36300 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1671 | 4 | 2 | closeNews, showNews |
| memory | 1673 | 4 | 2 | memAdd, memOp |
| fromBand | 1699 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5178 | 3 | 2 | commit, commitWork |
| stopping | 5178 | 3 | 2 | commit, commitWork |
| skinTip | 36365 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1671 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1698 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1769 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1697 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5178 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11783 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12324 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34986 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26987 | 4 | 1 | digitsMark |
| histReveal | 1702 | 3 | 1 | revealHistLine |
| pinch | 1829 | 3 | 1 | bindPinch |
| engineName | 34499 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 553 | 2 | 1 | setAnsFromPage |
| liveRes | 1697 | 2 | 1 | showPreview |
| progEl | 2358 | 2 | 1 | progBand |
| previewTimer | 3245 | 2 | 1 | exprChanged |
| busyTimer | 5178 | 2 | 1 | commitWork |
| flashTimer | 5475 | 2 | 1 | flashRecorded |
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
| withNotes | 3506 | 10 | — | 0090-elements-2.js |
| previewFor | 3518 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3545 | 9 | — | 0090-elements-2.js |
| previewRefs | 3557 | 9 | — | 0090-elements-2.js |
| runPreview | 3566 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3603 | 16 | — | 0090-elements-2.js |
| shownText | 3620 | 6 | — | 0090-elements-2.js |
| displayResult | 3626 | 6 | — | 0090-elements-2.js |
| copyResultText | 3634 | 5 | — | 0090-elements-2.js |
| latexOf | 3642 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3676 | 20 | — | 0090-elements-2.js |
| ungroupText | 3698 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3704 | 4 | — | 0090-elements-2.js |
| resultText | 3708 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3719 | 40 | — | 0090-elements-2.js |
| supText | 3772 | 1 | — | 0090-elements-2.js |
| topApprox | 3774 | 13 | — | 0090-elements-2.js |
| resultLines | 3788 | 7 | — | 0090-elements-2.js |
| hasUnits | 3796 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3802 | 7 | — | 0090-elements-2.js |
| numberNodes | 3812 | 41 | — | 0090-elements-2.js |
| plainInto | 3854 | 14 | — | 0090-elements-2.js |
| groupText | 3874 | 14 | — | 0090-elements-2.js |
| mathWords | 3892 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3956 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3987 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4024 | 7 | — | 0090-elements-2.js |
| showResult | 4031 | 20 | — | 0090-elements-2.js |
| showReply | 4051 | 1 | — | 0090-elements-2.js |
| fitLines | 4054 | 27 | — | 0090-elements-2.js |
| isMathWord | 4084 | 1 | — | 0090-elements-2.js |
| mathResult | 4087 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4228 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4229 | 6 | — | 0090-elements-2.js |
| endsOpen | 4236 | 1 | — | 0090-elements-2.js |
| localMessage | 4237 | 13 | — | 0090-elements-2.js |
| sayable | 4258 | 1 | — | 0090-elements-2.js |
| POLE | 4259 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4260 | 1 | — | 0090-elements-2.js |
| typedCall | 4262 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4266 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4277 | 1 | — | 0100-giac-1.js |
| casKind | 4281 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4286 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4296 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4297 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4306 | 7 | — | 0100-giac-1.js |
| casHint | 4314 | 13 | — | 0100-giac-1.js |
| casLoad | 4330 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4334 | 9 | — | 0100-giac-1.js |
| casFailText | 4345 | 1 | — | 0100-giac-1.js |
| casPlain | 4352 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4353 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4358 | 6 | — | 0100-giac-1.js |
| casSame | 4366 | 5 | — | 0100-giac-1.js |
| casNum | 4387 | 6 | — | 0100-giac-1.js |
| casClose | 4395 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4400 | 1 | — | 0100-giac-1.js |
| listOf | 4401 | 1 | — | 0100-giac-1.js |
| casCheck | 4402 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4509 | 5 | — | 0100-giac-1.js |
| casDefinite | 4519 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4571 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4601 | 21 | — | 0100-giac-1.js |
| topSplit | 4623 | 9 | — | 0100-giac-1.js |
| casAngled | 4638 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4644 | 12 | — | 0100-giac-1.js |
| casSigned | 4659 | 9 | — | 0100-giac-1.js |
| casTry | 4668 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4803 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4824 | 57 | — | 0100-giac-1.js |
| topArgs | 4882 | 10 | — | 0100-giac-1.js |
| orderNote | 4896 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4899 | 1 | — | 0100-giac-1.js |
| engineForm | 4900 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4901 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4902 | 44 | — | 0100-giac-1.js |
| exactAgain | 4957 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4968 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5005 | 15 | — | 0100-giac-1.js |
| quantityName | 5020 | 1 | — | 0100-giac-1.js |
| dimText | 5022 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5034 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5039 | 25 | — | 0100-giac-1.js |
| showPreview | 5072 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5084 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5085 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5086 | 36 | — | 0100-giac-1.js |
| inchHint | 5125 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5136 | 1 | — | 0100-giac-1.js |
| symbolNote | 5139 | 20 | — | 0100-giac-1.js |
| inchNote | 5159 | 11 | — | 0100-giac-1.js |
| cutMessage | 5171 | 6 | — | 0100-giac-1.js |
| commit | 5189 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5201 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5469 | 1 | — | 0100-giac-1.js |
| keptStale | 5470 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5472 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5476 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5483 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5527 | 19 | — | 0100-giac-1.js |
| releaseKept | 5548 | 31 | kept | 0100-giac-1.js |
| keptCut | 5585 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5633 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5657 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5667 | 16 | — | 0100-giac-1.js |
| definitionMade | 5683 | 30 | — | 0100-giac-1.js |
| setInput | 5713 | 8 | — | 0100-giac-1.js |
| hasAns | 5727 | 1 | — | 0110-giac-2.js |
| ansResolved | 5728 | 13 | — | 0110-giac-2.js |
| ansAgain | 5746 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5770 | 7 | — | 0110-giac-2.js |
| announce | 5802 | 7 | — | 0110-giac-2.js |
| formBoxes | 5835 | 1 | — | 0110-giac-2.js |
| cfRow | 5837 | 1 | — | 0110-giac-2.js |
| cfCol | 5838 | 1 | — | 0110-giac-2.js |
| cfOp | 5839 | 1 | — | 0110-giac-2.js |
| cfBig | 5840 | 1 | — | 0110-giac-2.js |
| cfT | 5841 | 1 | — | 0110-giac-2.js |
| cfLbl | 5842 | 1 | — | 0110-giac-2.js |
| textWidth | 5942 | 1 | — | 0110-giac-2.js |
| cfTeX | 5944 | 1 | — | 0110-giac-2.js |
| renderTeX | 5945 | 4 | — | 0110-giac-2.js |
| scanBox | 5953 | 11 | — | 0110-giac-2.js |
| boxText | 5965 | 5 | — | 0110-giac-2.js |
| isName | 5970 | 1 | — | 0110-giac-2.js |
| asUnknown | 5973 | 5 | — | 0110-giac-2.js |
| formUnknown | 5981 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5983 | 9 | — | 0110-giac-2.js |
| formVar | 5993 | 5 | — | 0110-giac-2.js |
| formValue | 5998 | 10 | — | 0110-giac-2.js |
| eqNames | 6009 | 4 | — | 0110-giac-2.js |
| countEq | 6013 | 1 | — | 0110-giac-2.js |
| formProblems | 6015 | 36 | — | 0110-giac-2.js |
| formMissing | 6052 | 9 | — | 0110-giac-2.js |
| openForm | 6062 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6185 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6247 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6271 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6321 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6325 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6360 | 7 | — | 0110-giac-2.js |
| showCellPos | 6367 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6372 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6400 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6410 | 1 | — | 0110-giac-2.js |
| buildEquations | 6411 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6445 | 2 | — | 0110-giac-2.js |
| removeEquation | 6447 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6458 | 6 | — | 0110-giac-2.js |
| eqSide | 6465 | 5 | — | 0110-giac-2.js |
| solveExpr | 6470 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6484 | 4 | — | 0110-giac-2.js |
| closeForm | 6488 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6500 | 4 | — | 0110-giac-2.js |
| focusBox | 6507 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6516 | 11 | — | 0110-giac-2.js |
| formEnter | 6530 | 17 | — | 0110-giac-2.js |
| formChanged | 6547 | 67 | — | 0110-giac-2.js |
| revealResult | 6618 | 14 | — | 0110-giac-2.js |
| formInsert | 6633 | 17 | — | 0110-giac-2.js |
| formCalculate | 6650 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6683 | 8 | — | 0110-giac-2.js |
| formRestore | 6691 | 8 | — | 0110-giac-2.js |
| formRemember | 6700 | 19 | — | 0110-giac-2.js |
| keepDraft | 6722 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6727 | 5 | — | 0110-giac-2.js |
| formStep | 6733 | 14 | — | 0110-giac-2.js |
| formClear | 6747 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6758 | 23 | — | 0110-giac-2.js |
| matrixCells | 6782 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6792 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6805 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6822 | 11 | — | 0110-giac-2.js |
| pasteValue | 6835 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6843 | 10 | — | 0110-giac-2.js |
| pastedValues | 6854 | 12 | — | 0110-giac-2.js |
| pasteText | 6868 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6874 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6941 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6950 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6979 | 27 | — | 0110-giac-2.js |
| parseBlock | 7006 | 17 | — | 0110-giac-2.js |
| formPaste | 7023 | 42 | — | 0110-giac-2.js |
| splitTop | 7067 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7078 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7121 | 8 | — | 0110-giac-2.js |
| hasX | 7135 | 1 | — | 0110-giac-2.js |
| r6 | 7136 | 1 | — | 0110-giac-2.js |
| eqVars | 7137 | 4 | — | 0110-giac-2.js |
| formGraphable | 7141 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7161 | 11 | — | 0110-giac-2.js |
| around | 7172 | 1 | — | 0110-giac-2.js |
| pairText | 7173 | 1 | — | 0110-giac-2.js |
| formGraph | 7174 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7258 | 11 | — | 0120-giac-3.js |
| plotSystem | 7270 | 15 | — | 0120-giac-3.js |
| matrixRows | 7296 | 15 | — | 0120-giac-3.js |
| graphRoute | 7311 | 32 | — | 0120-giac-3.js |
| graphOf | 7343 | 23 | — | 0120-giac-3.js |
| graphLabel | 7367 | 2 | — | 0120-giac-3.js |
| plottable | 7374 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7383 | 1 | — | 0120-giac-3.js |
| beforeClose | 7385 | 4 | — | 0120-giac-3.js |
| selectBox | 7391 | 17 | — | 0120-giac-3.js |
| firstPart | 7410 | 5 | — | 0120-giac-3.js |
| referenceParts | 7428 | 1 | — | 0120-giac-3.js |
| referenceText | 7429 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7430 | 1 | — | 0120-giac-3.js |
| lineRefs | 7432 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7433 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7455 | 16 | — | 0120-giac-3.js |
| rowValue | 7501 | 7 | — | 0120-giac-3.js |
| insertText | 7511 | 7 | — | 0120-giac-3.js |
| wrapValue | 7518 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7532 | 7 | — | 0120-giac-3.js |
| roundHowText | 7540 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7546 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7571 | 4 | — | 0120-giac-3.js |
| halfUlp | 7576 | 6 | — | 0120-giac-3.js |
| keptValue | 7589 | 7 | — | 0120-giac-3.js |
| applyUnc | 7598 | 10 | — | 0120-giac-3.js |
| settlePM | 7612 | 1 | — | 0120-giac-3.js |
| settleUnc | 7617 | 21 | — | 0120-giac-3.js |
| pmRight | 7655 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7656 | 1 | — | 0120-giac-3.js |
| lossKind | 7657 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7672 | 1 | — | 0120-giac-3.js |
| lossFound | 7675 | 17 | — | 0120-giac-3.js |
| settleLoss | 7694 | 31 | — | 0120-giac-3.js |
| lossPreview | 7727 | 6 | — | 0120-giac-3.js |
| decParts | 7735 | 6 | — | 0120-giac-3.js |
| sigDigits | 7742 | 1 | — | 0120-giac-3.js |
| roundSig | 7744 | 12 | — | 0120-giac-3.js |
| decAgree | 7757 | 7 | — | 0120-giac-3.js |
| curPrecision | 7765 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7769 | 1 | — | 0120-giac-3.js |
| ansBack | 7785 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7803 | 1 | — | 0120-giac-3.js |
| bigGet | 7809 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7812 | 1 | — | 0120-giac-3.js |
| bigTried | 7813 | 1 | — | 0120-giac-3.js |
| hpGet | 7814 | 1 | — | 0120-giac-3.js |
| selUnc | 7818 | 5 | — | 0120-giac-3.js |
| lineUsable | 7824 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7826 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7830 | 5 | — | 0120-giac-3.js |
| refApprox | 7836 | 12 | — | 0120-giac-3.js |
| refineRefs | 7852 | 31 | — | 0120-giac-3.js |
| askExact | 7889 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7896 | 10 | — | 0120-giac-3.js |
| knowSure | 7908 | 17 | — | 0120-giac-3.js |
| sureRefs | 7926 | 1 | — | 0120-giac-3.js |
| lineAgain | 7932 | 1 | — | 0120-giac-3.js |
| bigExact | 7933 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7975 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7987 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7993 | 4 | — | 0120-giac-3.js |
| insertResult | 7998 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8036 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8045 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8047 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8053 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8054 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8062 | 1 | — | 0120-giac-3.js |
| renderHistory | 8070 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8109 | 4 | — | 0120-giac-3.js |
| drawOlder | 8113 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8128 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8132 | 12 | — | 0120-giac-3.js |
| historyItem | 8145 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8208 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8234 | 16 | — | 0120-giac-3.js |
| oneItems | 8256 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8257 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8258 | 11 | — | 0120-giac-3.js |
| oneLines | 8269 | 14 | — | 0120-giac-3.js |
| edgeFade | 8285 | 6 | — | 0120-giac-3.js |
| fadeSel | 8295 | 1 | — | 0120-giac-3.js |
| fadesIn | 8296 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8309 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8318 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8344 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8395 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8396 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8404 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8438 | 92 | — | 0120-giac-3.js |
| functionOfX | 8533 | 8 | — | 0120-giac-3.js |
| outerParens | 8542 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8561 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8620 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8630 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8640 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8653 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8657 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8669 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8682 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8685 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8705 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8711 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8712 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8719 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8748 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8749 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8753 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8773 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8888 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8935 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9124 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9189 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9221 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9242 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10356 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10370 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10373 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10379 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10380 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10397 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10401 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10402 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10414 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10425 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10487 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10526 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10655 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10697 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10704 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10705 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10717 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10718 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10719 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10720 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10726 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10752 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10760 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10826 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10868 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10877 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10886 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10895 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10905 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10919 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10935 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10940 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10952 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10953 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10955 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10958 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10965 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10977 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10978 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10980 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10989 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11004 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11015 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11016 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11033 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11049 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11064 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11078 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11079 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11081 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11128 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11146 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11154 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11175 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11176 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11187 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11200 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11234 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11248 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11402 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11411 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11429 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11438 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11459 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11465 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11486 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11492 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11502 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11517 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11549 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11554 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11593 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11622 | 17 | — | 0150-a-line-of-the.js |
| panel | 11641 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11686 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11755 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11763 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11784 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11789 | 14 | — | 0160-examples.js |
| runStarter | 11803 | 6 | nextOpts | 0160-examples.js |
| useExample | 11953 | 5 | — | 0160-examples.js |
| openExamples | 11958 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11992 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12027 | 7 | — | 0170-catalogs.js |
| catName | 12071 | 1 | — | 0170-catalogs.js |
| openCatalog | 12190 | 73 | — | 0170-catalogs.js |
| catalogRow | 12263 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12297 | 11 | — | 0170-catalogs.js |
| useItem | 12308 | 5 | — | 0170-catalogs.js |
| unitText | 12350 | 5 | — | 0170-catalogs.js |
| loadSugData | 12355 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12362 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12390 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12406 | 15 | — | 0170-catalogs.js |
| unitsIn | 12423 | 14 | — | 0170-catalogs.js |
| unitNote | 12437 | 1 | — | 0170-catalogs.js |
| conversionChips | 12453 | 13 | — | 0170-catalogs.js |
| nameChips | 12468 | 40 | — | 0170-catalogs.js |
| unitCategory | 12509 | 4 | — | 0170-catalogs.js |
| showSuggest | 12513 | 11 | — | 0170-catalogs.js |
| applySuggest | 12525 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12546 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12588 | 62 | — | 0170-catalogs.js |
| argContext | 12655 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12673 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12709 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12737 | 1 | — | 0180-plot.js |
| topParts | 12739 | 12 | — | 0180-plot.js |
| topEquals | 12752 | 9 | — | 0180-plot.js |
| lineItems | 12764 | 28 | — | 0180-plot.js |
| equal2dKey | 12796 | 1 | — | 0180-plot.js |
| equal2dFor | 12797 | 9 | — | 0180-plot.js |
| plotItems | 12806 | 7 | — | 0180-plot.js |
| itemDefines | 12816 | 1 | — | 0180-plot.js |
| boxKind | 12830 | 1 | — | 0180-plot.js |
| tRange | 12832 | 1 | — | 0180-plot.js |
| sampleCurve | 12834 | 27 | — | 0180-plot.js |
| marchCells | 12863 | 48 | — | 0180-plot.js |
| gridAxis | 12911 | 1 | — | 0180-plot.js |
| computeImplicit | 12913 | 50 | — | 0180-plot.js |
| implicitWindow | 12964 | 8 | — | 0180-plot.js |
| shownExpr | 12975 | 1 | — | 0180-plot.js |
| setItems | 12976 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13016 | 1 | — | 0190-sliders.js |
| sliderLetters | 13018 | 10 | — | 0190-sliders.js |
| withSliders | 13029 | 7 | — | 0190-sliders.js |
| sliderOf | 13039 | 9 | — | 0190-sliders.js |
| sliderSet | 13048 | 5 | — | 0190-sliders.js |
| sliderValues | 13053 | 5 | — | 0190-sliders.js |
| sliderShown | 13058 | 1 | — | 0190-sliders.js |
| sliderBox | 13061 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13187 | 22 | — | 0190-sliders.js |
| sliderGif | 13211 | 39 | — | 0190-sliders.js |
| frameWithBand | 13251 | 12 | — | 0190-sliders.js |
| closedCurve | 13265 | 6 | — | 0190-sliders.js |
| selfCrossings | 13277 | 35 | — | 0190-sliders.js |
| crossesItself | 13312 | 38 | — | 0190-sliders.js |
| overlapShare | 13353 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13389 | 1 | — | 0190-sliders.js |
| curveValue | 13390 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13406 | 23 | — | 0190-sliders.js |
| computeCurves | 13429 | 12 | — | 0190-sliders.js |
| curvesBox | 13442 | 8 | — | 0190-sliders.js |
| drawCurves | 13450 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13470 | 10 | — | 0190-sliders.js |
| openPlot | 13480 | 204 | — | 0190-sliders.js |
| openPlotWith | 13692 | 30 | — | 0190-sliders.js |
| askEngine | 13728 | 4 | — | 0190-sliders.js |
| numValue | 13736 | 5 | — | 0190-sliders.js |
| exactText | 13742 | 4 | — | 0190-sliders.js |
| withoutC | 13749 | 8 | — | 0190-sliders.js |
| applyPending | 13758 | 45 | — | 0190-sliders.js |
| compute | 13803 | 98 | — | 0190-sliders.js |
| autoView | 13901 | 50 | — | 0190-sliders.js |
| ctlRoom | 13952 | 4 | — | 0190-sliders.js |
| withoutRoom | 13957 | 5 | — | 0190-sliders.js |
| gifRoom | 13963 | 5 | — | 0190-sliders.js |
| niceStep | 13968 | 6 | — | 0190-sliders.js |
| engineNum | 13975 | 3 | — | 0190-sliders.js |
| fmt | 13979 | 7 | — | 0190-sliders.js |
| gridValues | 13988 | 8 | — | 0190-sliders.js |
| viewOk | 13997 | 4 | — | 0190-sliders.js |
| draw | 14001 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14112 | 27 | — | 0190-sliders.js |
| shortValue | 14141 | 10 | — | 0190-sliders.js |
| zoom | 14151 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14182 | 134 | — | 0190-sliders.js |
| showPoint | 14316 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14342 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14390 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14391 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14396 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14412 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14416 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14417 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14432 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14461 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14471 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14492 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14555 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14566 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14577 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14588 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14613 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14628 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14649 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14663 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14682 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14702 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14715 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14742 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14744 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14749 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14772 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14791 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14814 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14820 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14828 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14847 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14878 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14890 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14903 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14905 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14910 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14916 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14917 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14919 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14920 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14927 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14945 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14972 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15040 | 62 | — | 0230-area.js |
| syncAreaBox | 15103 | 8 | — | 0230-area.js |
| setAreaOpen | 15113 | 11 | — | 0230-area.js |
| revToggled | 15126 | 11 | — | 0230-area.js |
| revFailed | 15145 | 6 | — | 0230-area.js |
| revLit | 15151 | 1 | — | 0230-area.js |
| revTo3d | 15152 | 25 | — | 0230-area.js |
| revHint | 15179 | 13 | — | 0230-area.js |
| revReady | 15194 | 7 | — | 0230-area.js |
| buildShapes | 15205 | 27 | — | 0230-area.js |
| buildShapes2d | 15232 | 1 | — | 0230-area.js |
| drawShape2d | 15235 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15246 | 23 | — | 0230-area.js |
| areaG | 15269 | 1 | — | 0230-area.js |
| areaTyped | 15273 | 1 | — | 0230-area.js |
| areaPairChanged | 15274 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15346 | 16 | — | 0230-area.js |
| findCrossings | 15366 | 34 | — | 0230-area.js |
| crossingsOver | 15403 | 12 | — | 0230-area.js |
| niceNumber | 15417 | 14 | — | 0230-area.js |
| short | 15431 | 1 | — | 0230-area.js |
| numberPart | 15433 | 4 | — | 0230-area.js |
| splitRoots | 15438 | 8 | — | 0230-area.js |
| computeArea | 15449 | 11 | — | 0230-area.js |
| areaKey | 15461 | 4 | — | 0230-area.js |
| showAreaMode | 15465 | 7 | — | 0230-area.js |
| setAreaMode | 15472 | 11 | — | 0230-area.js |
| revealArea | 15484 | 9 | — | 0230-area.js |
| computeAreaOnly | 15494 | 75 | — | 0230-area.js |
| seriesY | 15571 | 11 | — | 0230-area.js |
| drawArea | 15582 | 88 | — | 0230-area.js |
| fmtK | 15671 | 5 | — | 0230-area.js |
| revState | 15677 | 4 | — | 0230-area.js |
| revUndoable | 15681 | 12 | — | 0230-area.js |
| revRestore | 15693 | 7 | — | 0230-area.js |
| revOpen | 15701 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15720 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15721 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15723 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15728 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15740 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15743 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15757 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15791 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15798 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15806 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15826 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15836 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15840 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15895 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15897 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16035 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16062 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16143 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16287 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16319 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16332 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16348 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16349 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16351 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16363 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16376 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16383 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16387 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16398 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16604 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16621 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16787 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16805 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16808 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16832 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16852 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16859 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16884 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16897 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16963 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17077 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17112 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17125 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17155 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17177 | 1 | — | 0260-volume.js |
| shapeTo3d | 17179 | 7 | — | 0260-volume.js |
| buildVolume3d | 17186 | 143 | — | 0260-volume.js |
| volumeAuto | 17331 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17343 | 6 | — | 0260-volume.js |
| drawSphere | 17351 | 25 | — | 0260-volume.js |
| clearVolume | 17377 | 8 | — | 0260-volume.js |
| setVolumeShade | 17387 | 15 | — | 0260-volume.js |
| solidNow | 17410 | 7 | — | 0260-volume.js |
| showSolidValues | 17417 | 17 | — | 0260-volume.js |
| solidRefresh | 17435 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17440 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17447 | 30 | — | 0260-volume.js |
| volumeSetup | 17478 | 10 | — | 0260-volume.js |
| realRegion | 17498 | 10 | — | 0260-volume.js |
| findRealRegion | 17508 | 58 | — | 0260-volume.js |
| signChanges | 17567 | 9 | — | 0260-volume.js |
| polar | 17576 | 1 | — | 0260-volume.js |
| regionExpr | 17579 | 6 | — | 0260-volume.js |
| regionNumeric | 17587 | 10 | — | 0260-volume.js |
| regionDigits | 17598 | 1 | — | 0260-volume.js |
| regionExact | 17604 | 1 | — | 0260-volume.js |
| regionIntegral | 17607 | 9 | — | 0260-volume.js |
| aboutValue | 17617 | 1 | — | 0260-volume.js |
| computeVolume | 17620 | 32 | — | 0260-volume.js |
| encOffer | 17655 | 9 | — | 0260-volume.js |
| computeSurface | 17666 | 64 | — | 0260-volume.js |
| encD | 17753 | 1 | — | 0260-volume.js |
| encGrid | 17755 | 5 | — | 0260-volume.js |
| encParts | 17761 | 22 | — | 0260-volume.js |
| encEdge | 17785 | 14 | — | 0260-volume.js |
| nearSimples | 17800 | 12 | — | 0260-volume.js |
| nearSimple | 17812 | 1 | — | 0260-volume.js |
| shiftSq | 17814 | 1 | — | 0260-volume.js |
| encValues | 17816 | 1 | — | 0260-volume.js |
| encRound | 17818 | 39 | — | 0260-volume.js |
| encRect | 17859 | 33 | — | 0260-volume.js |
| encSum | 17894 | 28 | — | 0260-volume.js |
| encNumeric | 17924 | 6 | — | 0260-volume.js |
| encText | 17931 | 12 | — | 0260-volume.js |
| encExpr | 17945 | 13 | — | 0260-volume.js |
| encIntegral | 17960 | 20 | — | 0260-volume.js |
| encRegion | 17983 | 34 | — | 0260-volume.js |
| computeEnclosed | 18018 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18108 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18109 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18122 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18134 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18155 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18157 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18256 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18328 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18345 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18345 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18347 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18354 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18369 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18377 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18383 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18417 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18427 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18439 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18523 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18529 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18538 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18611 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18613 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18622 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18647 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18678 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18744 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18764 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18777 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18788 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18789 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18795 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18845 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18846 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18852 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18876 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18885 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18916 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18923 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18926 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18933 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18951 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18955 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18979 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18986 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18991 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18992 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19176 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19189 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19239 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19247 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19263 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19297 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19315 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19316 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19323 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19329 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19341 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19346 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19361 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19380 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19401 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19451 | 10 | — | 0290-3d-plot-1.js |
| labText | 19462 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19465 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19466 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19477 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19492 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19497 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19516 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19531 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19560 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19562 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19564 | 1 | — | 0290-3d-plot-1.js |
| digits | 19566 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19576 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19580 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19587 | 29 | — | 0290-3d-plot-1.js |
| digText | 19617 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19626 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19628 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19630 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19634 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19646 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19726 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19735 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19751 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19758 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19931 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19958 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19987 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20008 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20020 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20033 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20046 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20106 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20109 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20138 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20216 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20247 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20289 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20335 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20342 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20348 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20357 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20362 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20368 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20369 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20370 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20374 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20375 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20376 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20384 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20436 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20460 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20517 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20547 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20578 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20602 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20609 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20664 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20671 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20882 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20901 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20944 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20947 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20948 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20950 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20954 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20960 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21075 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21124 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21144 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21279 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21292 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21349 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21470 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21635 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21678 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21878 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21899 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21901 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21912 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21931 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21962 | 1 | — | 0310-3d-plot-3.js |
| pp | 21964 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21967 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21974 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21984 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21991 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22029 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22069 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22077 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22084 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22114 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22116 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22123 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22140 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22154 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22229 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22344 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22414 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22443 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22496 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22521 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22580 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22592 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22844 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22848 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23631 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23644 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23665 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23696 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23916 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23917 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23919 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23929 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23931 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23935 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23941 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23952 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23953 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23999 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24013 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24033 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24056 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24080 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24101 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24116 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24136 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24162 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24172 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24195 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24208 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24234 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24764 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24770 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24772 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24791 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24849 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24853 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24859 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24867 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24879 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25082 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25085 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25088 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25089 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25090 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25116 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25123 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25135 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25144 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25164 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25187 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25193 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25197 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25216 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25254 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25298 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25332 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25334 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25335 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25341 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25343 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25355 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25368 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25380 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25391 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25410 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25423 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25445 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25452 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25464 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25469 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25514 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25542 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25557 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25594 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25662 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25875 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25900 | 14 | — | 0380-user-definitions.js |
| noteNames | 25915 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25931 | 26 | — | 0380-user-definitions.js |
| renameDef | 25961 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25970 | 1 | — | 0380-user-definitions.js |
| openDefs | 25971 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26118 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26126 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26145 | 9 | — | 0390-exchange-rates.js |
| openRates | 26154 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26188 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26198 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26199 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26208 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26219 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26229 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26273 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26294 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26306 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26319 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26332 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26333 | 28 | — | 0400-history-search-selection.js |
| selKey | 26366 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26367 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26391 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26416 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26424 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26452 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26460 | 12 | — | 0400-history-search-selection.js |
| selMore | 26472 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26545 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26550 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26562 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26563 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26579 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26588 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26613 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26638 | 12 | — | 0410-memory-keys.js |
| showMemory | 26650 | 6 | — | 0410-memory-keys.js |
| memOp | 26662 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26679 | 3 | — | 0410-memory-keys.js |
| memAdd | 26682 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26765 | 5 | — | 0420-what-is-new.js |
| closeNews | 26772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26773 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26818 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26841 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26842 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26845 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26858 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26887 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26897 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26902 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26911 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26961 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26963 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26979 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26988 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26997 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27015 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27037 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27055 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27064 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27084 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27090 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27099 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27120 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27144 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27165 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27166 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27180 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27192 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27207 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27311 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27318 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27346 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27352 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27361 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27368 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27377 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27382 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27387 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27388 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27389 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27398 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27403 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27414 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27421 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27445 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27448 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27465 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27496 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27503 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27506 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27509 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27513 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27524 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27543 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27762 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27780 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27782 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27790 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27793 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27802 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27809 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27816 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27844 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27845 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27849 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27861 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27875 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27937 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27970 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28059 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28072 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28105 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28168 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28170 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28206 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28239 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28252 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28266 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28327 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28337 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28347 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28450 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28525 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28575 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28648 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28688 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28693 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28699 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28757 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28766 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28794 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28840 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28855 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28859 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28865 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28871 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28917 | 1 | — | 0450-conversion.js |
| fuelFrom | 28918 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28921 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28940 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28942 | 5 | — | 0460-statistics-1.js |
| statNum | 28948 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28963 | 5 | — | 0460-statistics-1.js |
| statVal | 28972 | 4 | — | 0460-statistics-1.js |
| statPlain | 28984 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28995 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29007 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29019 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29032 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29039 | 4 | — | 0460-statistics-1.js |
| statMedian | 29049 | 1 | — | 0460-statistics-1.js |
| statSum | 29053 | 5 | — | 0460-statistics-1.js |
| statOne | 29059 | 17 | — | 0460-statistics-1.js |
| allSame | 29079 | 1 | — | 0460-statistics-1.js |
| statLine | 29082 | 17 | — | 0460-statistics-1.js |
| statR2 | 29101 | 10 | — | 0460-statistics-1.js |
| statModels | 29112 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29231 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29241 | 14 | — | 0460-statistics-1.js |
| slipKey | 29283 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29285 | 155 | — | 0460-statistics-1.js |
| importDecode | 29455 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29472 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29493 | 7 | — | 0460-statistics-1.js |
| importParse | 29501 | 33 | — | 0460-statistics-1.js |
| importFailText | 29534 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29545 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29560 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29635 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29659 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29665 | 2 | — | 0460-statistics-1.js |
| noteWord | 29669 | 1 | — | 0460-statistics-1.js |
| noteUses | 29671 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29685 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30361 | 9 | — | 0460-statistics-1.js |
| DISTS | 30371 | 7 | — | 0460-statistics-1.js |
| distCheck | 30380 | 7 | — | 0460-statistics-1.js |
| distPdf | 30388 | 14 | — | 0460-statistics-1.js |
| distMoments | 30423 | 7 | — | 0470-statistics-2.js |
| distRange | 30430 | 8 | — | 0470-statistics-2.js |
| distExpr | 30444 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30461 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30504 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30532 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30548 | 8 | — | 0470-statistics-2.js |
| tickNum | 30556 | 1 | — | 0470-statistics-2.js |
| binStep | 30560 | 10 | — | 0470-statistics-2.js |
| statPoly | 30571 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30592 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30594 | 1 | — | 0470-statistics-2.js |
| statsNow | 30600 | 1 | — | 0470-statistics-2.js |
| statsWith | 30607 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30619 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30642 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30656 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31394 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31779 | 1 | — | 0480-tools-1.js |
| toolMatches | 31780 | 6 | — | 0480-tools-1.js |
| toolTexts | 31791 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31804 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31813 | 4 | — | 0480-tools-1.js |
| toolMoment | 31822 | 1 | — | 0480-tools-1.js |
| toolCopy | 31823 | 1 | — | 0480-tools-1.js |
| toolKeep | 31824 | 1 | — | 0480-tools-1.js |
| toolMemo | 31826 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31827 | 1 | — | 0480-tools-1.js |
| itApi | 31828 | 8 | — | 0480-tools-1.js |
| loadCAD | 31837 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31843 | 4 | — | 0480-tools-1.js |
| cadApi | 31847 | 12 | — | 0480-tools-1.js |
| openCAD | 31859 | 4 | — | 0480-tools-1.js |
| pickCad | 31865 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31890 | 8 | — | 0480-tools-1.js |
| cadArrived | 31898 | 26 | — | 0480-tools-1.js |
| loadAR | 31925 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31928 | 4 | — | 0480-tools-1.js |
| arApi | 31934 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31941 | 3 | — | 0480-tools-1.js |
| loadTech | 31947 | 4 | — | 0480-tools-1.js |
| jsonOf | 31951 | 1 | — | 0480-tools-1.js |
| techApi | 31952 | 23 | — | 0480-tools-1.js |
| openTech | 31975 | 3 | — | 0480-tools-1.js |
| addToolLine | 31980 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31994 | 1 | — | 0480-tools-1.js |
| itKindOf | 31999 | 15 | — | 0480-tools-1.js |
| itWork | 32014 | 4 | — | 0480-tools-1.js |
| itPreview | 32019 | 8 | — | 0480-tools-1.js |
| itCommit | 32028 | 8 | — | 0480-tools-1.js |
| updateItBand | 32039 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32055 | 3 | — | 0480-tools-1.js |
| useTool | 32058 | 11 | — | 0480-tools-1.js |
| toolRow | 32069 | 5 | — | 0480-tools-1.js |
| openTools | 32074 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32140 | 2 | — | 0480-tools-1.js |
| PV | 32143 | 23 | — | 0480-tools-1.js |
| PHYS | 32168 | 144 | — | 0480-tools-1.js |
| sigDigits | 32313 | 8 | — | 0480-tools-1.js |
| sigRound | 32323 | 13 | — | 0480-tools-1.js |
| unitShow | 32337 | 1 | — | 0480-tools-1.js |
| supNum | 32338 | 1 | — | 0480-tools-1.js |
| unitDim | 32341 | 8 | — | 0480-tools-1.js |
| physValue | 32351 | 14 | — | 0480-tools-1.js |
| physParse | 32366 | 6 | — | 0480-tools-1.js |
| physSolve | 32373 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32414 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32615 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32616 | 1 | — | 0480-tools-1.js |
| prRng | 32619 | 5 | — | 0480-tools-1.js |
| prGcd | 32624 | 1 | — | 0480-tools-1.js |
| prQ | 32625 | 1 | — | 0480-tools-1.js |
| prQtext | 32626 | 1 | — | 0480-tools-1.js |
| prPoly | 32629 | 9 | — | 0480-tools-1.js |
| prMake | 32639 | 75 | — | 0480-tools-1.js |
| prSteps | 32715 | 1 | — | 0480-tools-1.js |
| prAsk | 32716 | 6 | — | 0480-tools-1.js |
| prAnswer | 32723 | 8 | — | 0480-tools-1.js |
| prParts | 32732 | 7 | — | 0480-tools-1.js |
| prJudge | 32740 | 23 | — | 0480-tools-1.js |
| prHint | 32764 | 11 | — | 0480-tools-1.js |
| prRedo | 32775 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32776 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32777 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32781 | 2 | — | 0480-tools-1.js |
| prIsIT | 32783 | 1 | — | 0480-tools-1.js |
| prSub | 32784 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32785 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32786 | 76 | — | 0480-tools-1.js |
| prAskIT | 32862 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32888 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32900 | 18 | — | 0480-tools-1.js |
| prHintIT | 32919 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32947 | 32 | — | 0480-tools-1.js |
| itGoName | 33095 | 6 | — | 0490-tools-2.js |
| itGo | 33101 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33106 | 23 | — | 0490-tools-2.js |
| openITIndex | 33129 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33143 | 13 | — | 0490-tools-2.js |
| prPrint | 33156 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33166 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33276 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33360 | 1 | — | 0490-tools-2.js |
| cardOf | 33369 | 1 | — | 0490-tools-2.js |
| levelName | 33370 | 1 | — | 0490-tools-2.js |
| openLearn | 33371 | 30 | — | 0490-tools-2.js |
| cardGraph | 33402 | 34 | — | 0490-tools-2.js |
| cardExample | 33440 | 18 | — | 0490-tools-2.js |
| cardSection | 33458 | 1 | — | 0490-tools-2.js |
| symLearned | 33475 | 1 | — | 0490-tools-2.js |
| symDictInto | 33476 | 26 | — | 0490-tools-2.js |
| symExample | 33506 | 7 | — | 0490-tools-2.js |
| symSlider | 33514 | 25 | — | 0490-tools-2.js |
| openSymCard | 33540 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33567 | 33 | — | 0490-tools-2.js |
| openCard | 33601 | 34 | — | 0490-tools-2.js |
| autoArgs | 33636 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33646 | 27 | — | 0490-tools-2.js |
| keyWhere | 33677 | 8 | — | 0490-tools-2.js |
| howShown | 33685 | 1 | — | 0490-tools-2.js |
| howGo | 33686 | 1 | — | 0490-tools-2.js |
| howRow | 33687 | 9 | — | 0490-tools-2.js |
| cardForLine | 33697 | 24 | — | 0490-tools-2.js |
| cardKeys | 33722 | 1 | — | 0490-tools-2.js |
| cardHow | 33727 | 7 | — | 0490-tools-2.js |
| lsE | 33735 | 1 | — | 0490-tools-2.js |
| lsS | 33736 | 1 | — | 0490-tools-2.js |
| lessonFill | 33747 | 10 | — | 0490-tools-2.js |
| prHow | 33758 | 1 | — | 0490-tools-2.js |
| unitSheet | 33761 | 10 | — | 0490-tools-2.js |
| newestLine | 33774 | 1 | — | 0490-tools-2.js |
| openToolId | 33775 | 1 | — | 0490-tools-2.js |
| open3dTry | 33776 | 7 | — | 0490-tools-2.js |
| needLine | 33783 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33784 | 36 | — | 0490-tools-2.js |
| openAppCard | 33820 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33839 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33844 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33852 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33864 | 8 | — | 0500-lists.js |
| openLists | 33872 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33882 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33948 | 2 | — | 0510-result-actions.js |
| copyActs | 33950 | 1 | — | 0510-result-actions.js |
| valueSheet | 33951 | 6 | — | 0510-result-actions.js |
| resultSheet | 33965 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33978 | 7 | — | 0510-result-actions.js |
| keepResult | 33992 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34165 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34370 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34407 | 11 | — | 0520-settings.js |
| fitBar | 34424 | 8 | — | 0520-settings.js |
| fitEntry | 34442 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34458 | 10 | — | 0520-settings.js |
| precisionSheet | 34469 | 14 | — | 0520-settings.js |
| cycle | 34483 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34509 | 5 | — | 0530-about.js |
| shareApp | 34515 | 6 | — | 0530-about.js |
| sendFeedback | 34523 | 9 | — | 0530-about.js |
| openAbout | 34532 | 51 | — | 0530-about.js |
| loadLicenses | 34584 | 10 | — | 0530-about.js |
| openLicenses | 34594 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34624 | 1 | — | 0540-pro.js |
| proPrompt | 34630 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34667 | 5 | — | 0540-pro.js |
| openTerms | 34675 | 1 | — | 0540-pro.js |
| cautionLine | 34681 | 4 | — | 0540-pro.js |
| joinSentences | 34686 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34691 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34703 | 1 | — | 0540-pro.js |
| PRO_LINE | 34705 | 24 | — | 0540-pro.js |
| PRO_INFO | 34730 | 32 | — | 0540-pro.js |
| proFeatures | 34766 | 7 | — | 0540-pro.js |
| proIco | 34796 | 6 | — | 0540-pro.js |
| freeFeatures | 34803 | 6 | — | 0540-pro.js |
| openPro | 34809 | 7 | — | 0540-pro.js |
| proStrip | 34820 | 18 | — | 0540-pro.js |
| fillPro | 34838 | 78 | — | 0540-pro.js |
| buyPro | 34916 | 4 | — | 0540-pro.js |
| restorePro | 34920 | 5 | — | 0540-pro.js |
| proChanged | 34926 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34942 | 30 | — | 0550-export.js |
| plainNumber | 34977 | 4 | — | 0550-export.js |
| clearHistImport | 34989 | 4 | histImport | 0550-export.js |
| importHistory | 34993 | 6 | histImport | 0550-export.js |
| csvContext | 35014 | 6 | — | 0550-export.js |
| readContext | 35020 | 13 | — | 0550-export.js |
| mapSnapshot | 35033 | 1 | — | 0550-export.js |
| fitFormOk | 35038 | 1 | — | 0550-export.js |
| histArith | 35044 | 28 | — | 0550-export.js |
| histValueOk | 35072 | 1 | — | 0550-export.js |
| histDec | 35080 | 1 | — | 0550-export.js |
| histKindCell | 35088 | 1 | — | 0550-export.js |
| histValueCell | 35095 | 1 | — | 0550-export.js |
| histSolFits | 35098 | 9 | — | 0550-export.js |
| histValueFits | 35110 | 21 | — | 0550-export.js |
| histToolFromFile | 35135 | 15 | — | 0550-export.js |
| histKeyExpr | 35151 | 1 | — | 0550-export.js |
| histFromComma | 35153 | 7 | — | 0550-export.js |
| histFromFile | 35164 | 6 | — | 0550-export.js |
| histExprFromFile | 35173 | 4 | — | 0550-export.js |
| histMinute | 35179 | 1 | — | 0550-export.js |
| histFileSame | 35192 | 23 | — | 0550-export.js |
| histAnswerKey | 35218 | 6 | — | 0550-export.js |
| histSameLine | 35227 | 2 | — | 0550-export.js |
| renumberRead | 35233 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35248 | 6 | — | 0550-export.js |
| parseHistoryFile | 35255 | 91 | — | 0550-export.js |
| histCsvKey | 35371 | 1 | — | 0550-export.js |
| readHistoryFile | 35380 | 85 | histPinned | 0550-export.js |
| historyFileText | 35469 | 1 | — | 0550-export.js |
| exportHistory | 35472 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35503 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35508 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35516 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35526 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35532 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35541 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35559 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35589 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35612 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35619 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35654 | 7 | — | 0570-back-pause.js |
| resetKeys | 35665 | 5 | — | 0570-back-pause.js |
| resetSheet | 35670 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35695 | 12 | — | 0570-back-pause.js |
| undoReady | 35709 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35713 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35715 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35718 | 7 | — | 0570-back-pause.js |
| resetAll | 35725 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35755 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35764 | 23 | — | 0570-back-pause.js |
| defsOf | 35787 | 1 | — | 0570-back-pause.js |
| namesGone | 35789 | 10 | — | 0570-back-pause.js |
| putBackLater | 35802 | 7 | — | 0570-back-pause.js |
| lostSheet | 35811 | 10 | — | 0570-back-pause.js |
| resetUndo | 35821 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35882 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35891 | 4 | — | 0570-back-pause.js |
| plainObj | 35895 | 1 | — | 0570-back-pause.js |
| keptInner | 35897 | 1 | — | 0570-back-pause.js |
| nameOk | 35899 | 1 | — | 0570-back-pause.js |
| textOk | 35900 | 1 | — | 0570-back-pause.js |
| defVarOk | 35901 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35902 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35905 | 2 | — | 0570-back-pause.js |
| backupValue | 35908 | 57 | — | 0570-back-pause.js |
| backupCheck | 35968 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36017 | 4 | — | 0570-back-pause.js |
| utf8Size | 36042 | 10 | — | 0570-back-pause.js |
| megabytes | 36052 | 1 | — | 0570-back-pause.js |
| groupedInt | 36053 | 1 | — | 0570-back-pause.js |
| backupOver | 36055 | 35 | — | 0570-back-pause.js |
| backupData | 36091 | 24 | — | 0570-back-pause.js |
| backupExport | 36115 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36152 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36166 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36184 | 13 | — | 0570-back-pause.js |
| backupArrived | 36198 | 7 | — | 0570-back-pause.js |
| backupSheet | 36206 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36236 | 1 | — | 0570-back-pause.js |
| defineEach | 36238 | 12 | — | 0570-back-pause.js |
| backupApply | 36250 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36301 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36302 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36335 | 3 | — | 0580-boot.js |
| activeSkin | 36338 | 1 | — | 0580-boot.js |
| skinFace | 36340 | 6 | — | 0580-boot.js |
| openSettingAt | 36347 | 8 | — | 0580-boot.js |
| openThemes | 36356 | 5 | — | 0580-boot.js |
| closeSkinTip | 36366 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36367 | 21 | skinTip | 0580-boot.js |
| tellBars | 36391 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36401 | 7 | — | 0580-boot.js |
| addKeyHint | 36409 | 4 | — | 0580-boot.js |
| syncKeyHints | 36413 | 6 | — | 0580-boot.js |
| fitKeyHints | 36421 | 13 | — | 0580-boot.js |
| applyTheme | 36435 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36466 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36490 | 20 | — | 0580-boot.js |
| chooseLanguage | 36513 | 5 | — | 0580-boot.js |
| langAutoLabel | 36519 | 5 | — | 0580-boot.js |
| langAutoNote | 36524 | 1 | — | 0580-boot.js |
| setLanguage | 36525 | 25 | — | 0580-boot.js |
| boot | 36574 | 28 | — | 0580-boot.js |
| startupMark | 36607 | 8 | — | 0580-boot.js |
| startEngine | 36615 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
