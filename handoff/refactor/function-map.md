# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,037、ページの関数の一番上の関数 1,650、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23045 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30939 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29970 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24436 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5197 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22789 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25874 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27838 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34513 | 208 | settings | 0520-settings.js |
| openPlot | 13667 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31695 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16590 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25088 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21874 | 196 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32755 | 189 | tools | 0480-tools-1.js |
| openWhole | 8997 | 188 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19186 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20867 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19952 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16813 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21666 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11372 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29570 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26227 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32497 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16333 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17376 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4672 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16085 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14365 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11540 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1808 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2805 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28072 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1652 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10733 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1815 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2307 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2543 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26399 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8119 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2770 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26527 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29843 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1812 | 50 | 2 | keepLine, releaseKept |
| histSel | 1790 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1817 | 7 | 2 | liveCell, liveCellOff |
| page | 2099 | 7 | 2 | setPage, settingsChanged |
| sugData | 12491 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1792 | 5 | 2 | memAdd, memOp |
| backupTip | 36664 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1790 | 4 | 2 | closeNews, showNews |
| fromBand | 1818 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5163 | 4 | 2 | commit, commitWork |
| ansLater | 579 | 3 | 2 | ansAgain, ansBack |
| committing | 5163 | 3 | 2 | commit, commitWork |
| skinTip | 36729 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 366 | 2 | 2 | hideToast, toast |
| histQuery | 1790 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1817 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1888 | 2 | 2 | autoFold, foldKeys |
| refitT | 827 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 908 | 1 | 2 | openSettings, saveSettings |
| livePending | 1816 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5163 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11925 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12491 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35372 | 1 | 2 | clearHistImport, importHistory |
| S | 876 | 81 | 1 | openSettings |
| NF | 947 | 44 | 1 | applyNumFmt |
| commaMode | 947 | 34 | 1 | applyNumFmt |
| engineReady | 3448 | 11 | 1 | startEngine |
| ansNos | 1670 | 10 | 1 | setAnsNos |
| PRO | 1218 | 6 | 1 | proChanged |
| keysFolded | 2351 | 6 | 1 | foldKeys |
| dualKeys | 2307 | 5 | 1 | applyDualKeys |
| histTouching | 1831 | 4 | 1 | histTouchEnd |
| rpnKeys | 2262 | 4 | 1 | buildKeypad |
| digitsSeen | 27276 | 4 | 1 | digitsMark |
| histReveal | 1821 | 3 | 1 | revealHistLine |
| pinch | 1948 | 3 | 1 | bindPinch |
| engineName | 34885 | 3 | 1 | startEngine |
| ansFromPage | 589 | 2 | 1 | setAnsFromPage |
| liveRes | 1816 | 2 | 1 | showPreview |
| progEl | 2479 | 2 | 1 | progBand |
| rpnEl | 2678 | 2 | 1 | rpnPaint |
| previewTimer | 3448 | 2 | 1 | exprChanged |
| busyTimer | 5163 | 2 | 1 | commitWork |
| flashTimer | 5483 | 2 | 1 | flashRecorded |
| heldTimer | 397 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 356 | 1 | — | 0020-helpers.js |
| trf | 359 | 1 | — | 0020-helpers.js |
| vibrate | 364 | 1 | — | 0020-helpers.js |
| toast | 369 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 398 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 403 | 7 | toastTimer | 0020-helpers.js |
| copyText | 412 | 4 | — | 0020-helpers.js |
| openUrl | 416 | 4 | — | 0020-helpers.js |
| manualLang | 430 | 1 | — | 0020-helpers.js |
| manualUrl | 431 | 1 | — | 0020-helpers.js |
| manualPdf | 432 | 1 | — | 0020-helpers.js |
| loadManual | 433 | 11 | — | 0020-helpers.js |
| openManualWeb | 445 | 4 | — | 0020-helpers.js |
| openManual | 450 | 13 | — | 0020-helpers.js |
| renderManual | 463 | 32 | — | 0020-helpers.js |
| manualGo | 495 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 595 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 805 | 1 | — | 0040-settings.js |
| clampText | 806 | 1 | — | 0040-settings.js |
| textFactor | 807 | 1 | — | 0040-settings.js |
| textScale | 808 | 1 | — | 0040-settings.js |
| histScale | 809 | 1 | — | 0040-settings.js |
| wrapMode | 817 | 1 | — | 0040-settings.js |
| wrapChars | 818 | 1 | — | 0040-settings.js |
| applyWrap | 819 | 5 | — | 0040-settings.js |
| applyTextSize | 828 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 844 | 5 | refitT | 0040-settings.js |
| setTextFactor | 851 | 8 | — | 0040-settings.js |
| saveSettings | 909 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 929 | 4 | — | 0050-number-format.js |
| localeFormat | 936 | 11 | — | 0050-number-format.js |
| groupLike | 954 | 14 | — | 0050-number-format.js |
| applyNumFmt | 969 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1001 | 14 | — | 0050-number-format.js |
| isDigit | 1015 | 1 | — | 0050-number-format.js |
| ungroupDots | 1021 | 5 | — | 0050-number-format.js |
| unApart | 1029 | 1 | — | 0050-number-format.js |
| toInternal | 1030 | 12 | — | 0050-number-format.js |
| basedPoint | 1043 | 1 | — | 0050-number-format.js |
| toDisplay | 1046 | 1 | — | 0050-number-format.js |
| answerDisplay | 1048 | 1 | — | 0050-number-format.js |
| withSigns | 1049 | 7 | — | 0050-number-format.js |
| displayed | 1056 | 8 | — | 0050-number-format.js |
| mathSource | 1081 | 13 | — | 0050-number-format.js |
| commaMath | 1095 | 17 | — | 0050-number-format.js |
| decSign | 1113 | 1 | — | 0050-number-format.js |
| digitSpaces | 1125 | 23 | — | 0050-number-format.js |
| groupedRun | 1151 | 11 | — | 0050-number-format.js |
| barsProblem | 1165 | 5 | — | 0050-number-format.js |
| formatProblem | 1171 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1219 | 8 | — | 0060-pro.js |
| proOffered | 1227 | 1 | — | 0060-pro.js |
| hasPro | 1228 | 1 | — | 0060-pro.js |
| proGate | 1299 | 6 | — | 0060-pro.js |
| maxPrecision | 1305 | 1 | — | 0060-pro.js |
| try3dLeft | 1315 | 4 | — | 0060-pro.js |
| can3d | 1319 | 1 | — | 0060-pro.js |
| may3d | 1321 | 1 | — | 0060-pro.js |
| open3dOk | 1323 | 6 | — | 0060-pro.js |
| startTry3d | 1329 | 6 | — | 0060-pro.js |
| endTry3d | 1336 | 7 | — | 0060-pro.js |
| showTry3d | 1343 | 1 | — | 0060-pro.js |
| trycadLeft | 1348 | 1 | — | 0060-pro.js |
| trycadMark | 1352 | 1 | — | 0060-pro.js |
| trycadWasOn | 1353 | 1 | — | 0060-pro.js |
| cadOk | 1354 | 12 | — | 0060-pro.js |
| endTrycad | 1366 | 6 | — | 0060-pro.js |
| left3d | 1374 | 6 | — | 0060-pro.js |
| reviewApi | 1404 | 4 | — | 0060-pro.js |
| reviewRec | 1408 | 1 | — | 0060-pro.js |
| installTime | 1416 | 6 | — | 0060-pro.js |
| reviewWhy | 1423 | 22 | — | 0060-pro.js |
| reviewMoment | 1446 | 6 | — | 0060-pro.js |
| askReview | 1452 | 6 | — | 0060-pro.js |
| reviewNote | 1458 | 1 | — | 0060-pro.js |
| noteUse | 1464 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1469 | 9 | — | 0060-pro.js |
| reviewDone | 1479 | 7 | — | 0060-pro.js |
| decimalsOnly | 1493 | 1 | — | 0060-pro.js |
| optsFor | 1494 | 4 | — | 0060-pro.js |
| addNotes | 1501 | 4 | — | 0060-pro.js |
| exactBeside | 1508 | 4 | — | 0060-pro.js |
| plainerForms | 1512 | 17 | — | 0060-pro.js |
| engineOpts | 1529 | 7 | — | 0060-pro.js |
| timeLimit | 1559 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1577 | 14 | — | 0070-history.js |
| histLineCheck | 1617 | 16 | — | 0070-history.js |
| validAnsNo | 1633 | 1 | — | 0070-history.js |
| histNoOf | 1651 | 1 | — | 0070-history.js |
| numberLines | 1654 | 6 | histNo | 0070-history.js |
| ansSkip | 1669 | 1 | — | 0070-history.js |
| setAnsNos | 1678 | 4 | ansNos | 0070-history.js |
| ansOf | 1684 | 13 | — | 0070-history.js |
| ansFollowHistory | 1699 | 9 | — | 0070-history.js |
| ansOfNow | 1709 | 7 | — | 0070-history.js |
| keepAsAns | 1718 | 15 | — | 0070-history.js |
| ansNowIndex | 1734 | 6 | — | 0070-history.js |
| ansNowAt | 1741 | 6 | — | 0070-history.js |
| toAsk | 1762 | 1 | — | 0070-history.js |
| askUses | 1763 | 16 | — | 0070-history.js |
| saveHistoryNow | 1780 | 1 | — | 0070-history.js |
| trimHistory | 1783 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1842 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1848 | 1 | — | 0080-elements-1.js |
| histUser | 1849 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1850 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1876 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1891 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1902 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1924 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1930 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1949 | 1 | — | 0080-elements-1.js |
| pinchApply | 1952 | 9 | — | 0080-elements-1.js |
| freezeLong | 1965 | 9 | — | 0080-elements-1.js |
| thawLong | 1974 | 1 | — | 0080-elements-1.js |
| bindPinch | 1975 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2085 | 1 | — | 0080-elements-1.js |
| makeKey | 2124 | 45 | — | 0080-elements-1.js |
| bindPress | 2172 | 26 | — | 0080-elements-1.js |
| openVarPop | 2201 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2213 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2219 | 1 | — | 0080-elements-1.js |
| symPage | 2223 | 23 | — | 0080-elements-1.js |
| symFields | 2247 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2263 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2309 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2332 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2333 | 12 | — | 0080-elements-1.js |
| foldKeys | 2352 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2368 | 35 | — | 0080-elements-1.js |
| setPage | 2403 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2416 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2429 | 9 | — | 0080-elements-1.js |
| progOn | 2449 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2450 | 4 | — | 0080-elements-1.js |
| progType | 2455 | 7 | — | 0080-elements-1.js |
| progInt | 2463 | 5 | — | 0080-elements-1.js |
| progParts | 2468 | 11 | — | 0080-elements-1.js |
| progBand | 2480 | 10 | progEl | 0080-elements-1.js |
| progSave | 2490 | 1 | — | 0080-elements-1.js |
| rpnClean | 2506 | 10 | — | 0080-elements-1.js |
| rpnItem | 2517 | 8 | — | 0080-elements-1.js |
| rpnLine | 2526 | 1 | — | 0080-elements-1.js |
| rpnFill | 2528 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2535 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2542 | 1 | — | 0080-elements-1.js |
| rpnSave | 2544 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2545 | 1 | — | 0080-elements-1.js |
| rpnKey | 2549 | 7 | — | 0080-elements-1.js |
| rpnArg | 2559 | 14 | — | 0080-elements-1.js |
| rpnWork | 2576 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2586 | 1 | — | 0080-elements-1.js |
| rpnTake | 2587 | 15 | — | 0080-elements-1.js |
| rpnOp | 2602 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2627 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2638 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2649 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2655 | 7 | — | 0080-elements-1.js |
| rpnShown | 2666 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2679 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2708 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2713 | 6 | — | 0080-elements-1.js |
| progRefresh | 2720 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2725 | 37 | — | 0080-elements-1.js |
| offerUndo | 2771 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2776 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2794 | 8 | — | 0080-elements-1.js |
| tgt | 2806 | 1 | — | 0080-elements-1.js |
| targetChanged | 2807 | 1 | — | 0080-elements-1.js |
| boxSelected | 2809 | 1 | — | 0080-elements-1.js |
| insert | 2810 | 32 | — | 0080-elements-1.js |
| naturalKey | 2847 | 17 | — | 0080-elements-1.js |
| naturalMove | 2866 | 11 | — | 0080-elements-1.js |
| mlOn | 2884 | 1 | — | 0080-elements-1.js |
| mlSetup | 2895 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2924 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2926 | 1 | — | 0080-elements-1.js |
| mlFromField | 2929 | 12 | — | 0080-elements-1.js |
| mlChanged | 2942 | 12 | — | 0080-elements-1.js |
| mlWords | 2955 | 5 | — | 0080-elements-1.js |
| mlTeX | 2965 | 15 | — | 0080-elements-1.js |
| mlInsert | 2981 | 11 | — | 0080-elements-1.js |
| mlAction | 2993 | 9 | — | 0080-elements-1.js |
| action | 3002 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3092 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3210 | 14 | — | 0080-elements-1.js |
| autosize | 3224 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3246 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3253 | 15 | — | 0080-elements-1.js |
| revealX | 3268 | 15 | — | 0080-elements-1.js |
| focusExpr | 3283 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3301 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3341 | 1 | — | 0086-key-modes.js |
| kmParen | 3343 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3349 | 5 | — | 0086-key-modes.js |
| kmPlace | 3356 | 4 | — | 0086-key-modes.js |
| kmBuild | 3360 | 15 | — | 0086-key-modes.js |
| kmSet | 3375 | 4 | — | 0086-key-modes.js |
| kmSync | 3380 | 18 | — | 0086-key-modes.js |
| kmLeave | 3399 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3403 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3421 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3432 | 6 | — | 0090-elements-2.js |
| normalizeField | 3438 | 7 | — | 0090-elements-2.js |
| noteField | 3455 | 9 | — | 0090-elements-2.js |
| stepField | 3464 | 13 | — | 0090-elements-2.js |
| syncTyping | 3479 | 1 | — | 0090-elements-2.js |
| exprChanged | 3480 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3501 | 1 | — | 0090-elements-2.js |
| asRead | 3502 | 1 | — | 0090-elements-2.js |
| treeProblem | 3504 | 17 | — | 0090-elements-2.js |
| isOpen | 3522 | 1 | — | 0090-elements-2.js |
| updateMathView | 3526 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3556 | 8 | — | 0090-elements-2.js |
| mathMarks | 3567 | 9 | — | 0090-elements-2.js |
| naturalSource | 3579 | 8 | — | 0090-elements-2.js |
| revealAt | 3587 | 10 | — | 0090-elements-2.js |
| revealIn | 3598 | 5 | — | 0090-elements-2.js |
| inputNotes | 3635 | 74 | — | 0090-elements-2.js |
| withNotes | 3711 | 10 | — | 0090-elements-2.js |
| previewFor | 3723 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3748 | 9 | — | 0090-elements-2.js |
| previewRefs | 3760 | 9 | — | 0090-elements-2.js |
| runPreview | 3769 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3806 | 16 | — | 0090-elements-2.js |
| shownText | 3823 | 6 | — | 0090-elements-2.js |
| displayResult | 3829 | 6 | — | 0090-elements-2.js |
| copyResultText | 3837 | 5 | — | 0090-elements-2.js |
| latexOf | 3845 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3879 | 20 | — | 0090-elements-2.js |
| ungroupText | 3901 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3907 | 4 | — | 0090-elements-2.js |
| resultText | 3911 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3922 | 40 | — | 0090-elements-2.js |
| supText | 3975 | 1 | — | 0090-elements-2.js |
| topApprox | 3977 | 13 | — | 0090-elements-2.js |
| resultLines | 3991 | 7 | — | 0090-elements-2.js |
| hasUnits | 3999 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4005 | 7 | — | 0090-elements-2.js |
| numberNodes | 4015 | 41 | — | 0090-elements-2.js |
| plainInto | 4057 | 14 | — | 0090-elements-2.js |
| groupText | 4077 | 14 | — | 0090-elements-2.js |
| mathWords | 4095 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4159 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4190 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4227 | 7 | — | 0090-elements-2.js |
| showResult | 4234 | 20 | — | 0090-elements-2.js |
| showReply | 4254 | 1 | — | 0090-elements-2.js |
| fitLines | 4257 | 33 | — | 0090-elements-2.js |
| isMathWord | 4293 | 1 | — | 0090-elements-2.js |
| mathResult | 4296 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4436 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4437 | 6 | — | 0090-elements-2.js |
| localMessage | 4443 | 13 | — | 0090-elements-2.js |
| sayable | 4464 | 1 | — | 0090-elements-2.js |
| POLE | 4465 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4466 | 1 | — | 0090-elements-2.js |
| typedCall | 4468 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4472 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4483 | 1 | — | 0100-giac-1.js |
| casKind | 4487 | 4 | — | 0100-giac-1.js |
| lateReply | 4491 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4493 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4504 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4505 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4515 | 7 | — | 0100-giac-1.js |
| casHint | 4523 | 13 | — | 0100-giac-1.js |
| casLoad | 4539 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4543 | 9 | — | 0100-giac-1.js |
| casFailText | 4554 | 1 | — | 0100-giac-1.js |
| casPlain | 4561 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4562 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4567 | 6 | — | 0100-giac-1.js |
| casChecks | 4576 | 1 | — | 0100-giac-1.js |
| casSame | 4577 | 1 | — | 0100-giac-1.js |
| casClose | 4577 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4578 | 1 | — | 0100-giac-1.js |
| casCheck | 4578 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4585 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4615 | 21 | — | 0100-giac-1.js |
| casAngled | 4641 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4647 | 12 | — | 0100-giac-1.js |
| casSigned | 4662 | 9 | — | 0100-giac-1.js |
| casTry | 4672 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4818 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4841 | 64 | — | 0100-giac-1.js |
| whyNone | 4906 | 6 | — | 0100-giac-1.js |
| topArgs | 4913 | 10 | — | 0100-giac-1.js |
| orderNote | 4925 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4928 | 1 | — | 0100-giac-1.js |
| engineForm | 4929 | 1 | — | 0100-giac-1.js |
| exactAgain | 4940 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4951 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4989 | 15 | — | 0100-giac-1.js |
| quantityName | 5004 | 1 | — | 0100-giac-1.js |
| dimText | 5006 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5018 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5023 | 25 | — | 0100-giac-1.js |
| showPreview | 5056 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5068 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5069 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5070 | 36 | — | 0100-giac-1.js |
| inchHint | 5109 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5120 | 1 | — | 0100-giac-1.js |
| symbolNote | 5123 | 21 | — | 0100-giac-1.js |
| inchNote | 5144 | 11 | — | 0100-giac-1.js |
| cutMessage | 5156 | 6 | — | 0100-giac-1.js |
| commit | 5178 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5194 | 3 | — | 0100-giac-1.js |
| commitWork | 5197 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5477 | 1 | — | 0100-giac-1.js |
| keptStale | 5478 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5480 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5484 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5493 | 12 | — | 0100-giac-1.js |
| keepLine | 5505 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5546 | 20 | — | 0100-giac-1.js |
| releaseKept | 5568 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5600 | 1 | — | 0100-giac-1.js |
| keptCut | 5607 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5658 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5683 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5693 | 16 | — | 0100-giac-1.js |
| definitionMade | 5709 | 24 | — | 0100-giac-1.js |
| setInput | 5733 | 11 | — | 0100-giac-1.js |
| hasAns | 5750 | 1 | — | 0110-giac-2.js |
| ansResolved | 5751 | 14 | — | 0110-giac-2.js |
| ansAgain | 5770 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5794 | 7 | — | 0110-giac-2.js |
| announce | 5826 | 7 | — | 0110-giac-2.js |
| formBoxes | 5859 | 1 | — | 0110-giac-2.js |
| cfRow | 5861 | 1 | — | 0110-giac-2.js |
| cfCol | 5862 | 1 | — | 0110-giac-2.js |
| cfOp | 5863 | 1 | — | 0110-giac-2.js |
| cfBig | 5864 | 1 | — | 0110-giac-2.js |
| cfT | 5865 | 1 | — | 0110-giac-2.js |
| cfLbl | 5866 | 1 | — | 0110-giac-2.js |
| textWidth | 5966 | 1 | — | 0110-giac-2.js |
| cfTeX | 5968 | 1 | — | 0110-giac-2.js |
| renderTeX | 5969 | 4 | — | 0110-giac-2.js |
| scanBox | 5977 | 11 | — | 0110-giac-2.js |
| boxText | 5989 | 5 | — | 0110-giac-2.js |
| asUnknown | 5997 | 5 | — | 0110-giac-2.js |
| formUnknown | 6005 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6007 | 9 | — | 0110-giac-2.js |
| formVar | 6017 | 5 | — | 0110-giac-2.js |
| formValue | 6022 | 10 | — | 0110-giac-2.js |
| eqNames | 6033 | 4 | — | 0110-giac-2.js |
| countEq | 6037 | 1 | — | 0110-giac-2.js |
| formProblems | 6039 | 36 | — | 0110-giac-2.js |
| formMissing | 6076 | 9 | — | 0110-giac-2.js |
| openForm | 6086 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6209 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6271 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6295 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6345 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6349 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6384 | 7 | — | 0110-giac-2.js |
| showCellPos | 6391 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6396 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6424 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6434 | 1 | — | 0110-giac-2.js |
| buildEquations | 6435 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6469 | 2 | — | 0110-giac-2.js |
| removeEquation | 6471 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6482 | 6 | — | 0110-giac-2.js |
| eqSide | 6489 | 5 | — | 0110-giac-2.js |
| solveExpr | 6494 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6508 | 4 | — | 0110-giac-2.js |
| closeForm | 6512 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6524 | 4 | — | 0110-giac-2.js |
| focusBox | 6531 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6540 | 11 | — | 0110-giac-2.js |
| formEnter | 6554 | 17 | — | 0110-giac-2.js |
| formChanged | 6571 | 68 | — | 0110-giac-2.js |
| revealResult | 6643 | 14 | — | 0110-giac-2.js |
| formInsert | 6658 | 17 | — | 0110-giac-2.js |
| formCalculate | 6675 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6708 | 8 | — | 0110-giac-2.js |
| formRestore | 6716 | 8 | — | 0110-giac-2.js |
| formRemember | 6725 | 19 | — | 0110-giac-2.js |
| keepDraft | 6747 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6752 | 5 | — | 0110-giac-2.js |
| formStep | 6758 | 14 | — | 0110-giac-2.js |
| formClear | 6772 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6783 | 23 | — | 0110-giac-2.js |
| matrixCells | 6807 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6817 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6830 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6847 | 11 | — | 0110-giac-2.js |
| pasteValue | 6860 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6868 | 10 | — | 0110-giac-2.js |
| pastedValues | 6879 | 12 | — | 0110-giac-2.js |
| pasteText | 6893 | 6 | — | 0110-giac-2.js |
| clipApi | 6902 | 1 | — | 0110-giac-2.js |
| clipShow | 6905 | 4 | — | 0110-giac-2.js |
| clipLook | 6909 | 8 | — | 0110-giac-2.js |
| clipPaste | 6917 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6930 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6997 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7006 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7035 | 27 | — | 0110-giac-2.js |
| parseBlock | 7062 | 17 | — | 0110-giac-2.js |
| formPaste | 7079 | 42 | — | 0110-giac-2.js |
| splitTop | 7123 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7134 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7177 | 9 | — | 0110-giac-2.js |
| hasX | 7192 | 1 | — | 0110-giac-2.js |
| r6 | 7193 | 1 | — | 0110-giac-2.js |
| eqVars | 7194 | 4 | — | 0110-giac-2.js |
| formGraphable | 7198 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7218 | 12 | — | 0110-giac-2.js |
| around | 7230 | 1 | — | 0110-giac-2.js |
| pairText | 7231 | 1 | — | 0110-giac-2.js |
| formGraph | 7232 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7316 | 11 | — | 0120-giac-3.js |
| plotSystem | 7328 | 15 | — | 0120-giac-3.js |
| matrixRows | 7354 | 15 | — | 0120-giac-3.js |
| graphRoute | 7369 | 39 | — | 0120-giac-3.js |
| graphOf | 7408 | 23 | — | 0120-giac-3.js |
| graphLabel | 7432 | 2 | — | 0120-giac-3.js |
| plottable | 7439 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7448 | 1 | — | 0120-giac-3.js |
| beforeClose | 7450 | 4 | — | 0120-giac-3.js |
| selectBox | 7456 | 17 | — | 0120-giac-3.js |
| firstPart | 7475 | 1 | — | 0120-giac-3.js |
| referenceParts | 7489 | 1 | — | 0120-giac-3.js |
| referenceText | 7490 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7491 | 1 | — | 0120-giac-3.js |
| lineRefs | 7493 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7494 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7521 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7528 | 20 | — | 0120-giac-3.js |
| putAns | 7551 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7562 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7564 | 1 | — | 0120-giac-3.js |
| hasConstant | 7595 | 4 | — | 0120-giac-3.js |
| rowValue | 7600 | 9 | — | 0120-giac-3.js |
| insertText | 7612 | 1 | — | 0120-giac-3.js |
| wrapValue | 7613 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7616 | 7 | — | 0120-giac-3.js |
| roundHowText | 7624 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7630 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7636 | 1 | — | 0120-giac-3.js |
| sureZeros | 7641 | 5 | — | 0120-giac-3.js |
| farFrom | 7647 | 8 | — | 0120-giac-3.js |
| halfUlp | 7656 | 1 | — | 0120-giac-3.js |
| keptValue | 7664 | 8 | — | 0120-giac-3.js |
| applyUnc | 7674 | 1 | — | 0120-giac-3.js |
| settlePM | 7679 | 1 | — | 0120-giac-3.js |
| settleUnc | 7684 | 22 | — | 0120-giac-3.js |
| pmRight | 7723 | 1 | — | 0120-giac-3.js |
| lossKind | 7724 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7739 | 1 | — | 0120-giac-3.js |
| lossFound | 7743 | 18 | — | 0120-giac-3.js |
| settleLoss | 7763 | 35 | — | 0120-giac-3.js |
| lossPreview | 7800 | 6 | — | 0120-giac-3.js |
| decParts | 7808 | 1 | — | 0120-giac-3.js |
| sigDigits | 7810 | 1 | — | 0120-giac-3.js |
| roundSig | 7812 | 1 | — | 0120-giac-3.js |
| decAgree | 7814 | 1 | — | 0120-giac-3.js |
| curPrecision | 7816 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7820 | 1 | — | 0120-giac-3.js |
| ansBack | 7836 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7854 | 1 | — | 0120-giac-3.js |
| bigGet | 7860 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7863 | 1 | — | 0120-giac-3.js |
| bigTried | 7864 | 1 | — | 0120-giac-3.js |
| hpGet | 7865 | 1 | — | 0120-giac-3.js |
| selUnc | 7869 | 5 | — | 0120-giac-3.js |
| lineUsable | 7875 | 1 | — | 0120-giac-3.js |
| refApprox | 7877 | 6 | — | 0120-giac-3.js |
| refineRefs | 7887 | 36 | — | 0120-giac-3.js |
| askExact | 7929 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7937 | 10 | — | 0120-giac-3.js |
| knowSure | 7949 | 26 | — | 0120-giac-3.js |
| sureRefs | 7976 | 1 | — | 0120-giac-3.js |
| lineAgain | 7982 | 1 | — | 0120-giac-3.js |
| ungrouped | 7983 | 1 | — | 0120-giac-3.js |
| bigExact | 7984 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8025 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8037 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8043 | 4 | — | 0120-giac-3.js |
| insertResult | 8048 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8086 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8095 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8097 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8103 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8104 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8112 | 1 | — | 0120-giac-3.js |
| renderHistory | 8120 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8159 | 4 | — | 0120-giac-3.js |
| drawOlder | 8163 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8178 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8182 | 12 | — | 0120-giac-3.js |
| historyItem | 8195 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8258 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8284 | 16 | — | 0120-giac-3.js |
| oneItems | 8306 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8307 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8308 | 11 | — | 0120-giac-3.js |
| oneLines | 8319 | 14 | — | 0120-giac-3.js |
| edgeFade | 8335 | 6 | — | 0120-giac-3.js |
| fadeSel | 8345 | 1 | — | 0120-giac-3.js |
| fadesIn | 8346 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8359 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8368 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8398 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8450 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8451 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8459 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8494 | 1 | — | 0120-giac-3.js |
| historyMenu | 8495 | 93 | — | 0120-giac-3.js |
| functionOfX | 8591 | 8 | — | 0120-giac-3.js |
| outerParens | 8600 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8619 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8678 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8688 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8698 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8711 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8715 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8727 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8729 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8742 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8745 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8765 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8771 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8772 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8779 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8809 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8810 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8814 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8832 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8950 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8997 | 188 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9185 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9247 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9282 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9303 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10417 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10431 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10434 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10440 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10441 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10458 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10462 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10463 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10475 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10485 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10547 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10587 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10717 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10759 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10766 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10767 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10779 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10780 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10781 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10782 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10788 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10814 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10822 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10888 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10930 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10939 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10948 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10957 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10967 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10981 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10997 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11002 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11014 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11015 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11017 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11020 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11026 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11039 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11040 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11042 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11049 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11067 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11078 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11083 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11097 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11113 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11127 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11128 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11177 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11179 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11222 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11240 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11248 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11269 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11270 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11283 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11299 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11333 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11347 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11354 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11355 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11367 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11372 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11532 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11542 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11560 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11569 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11590 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11596 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11617 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11623 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11633 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11648 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11680 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11685 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11724 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11754 | 4 | — | 0150-a-line-of-the.js |
| layers | 11758 | 17 | — | 0150-a-line-of-the.js |
| panel | 11777 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11822 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11897 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11905 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11926 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11931 | 14 | — | 0160-examples.js |
| runStarter | 11945 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11955 | 1 | — | 0160-examples.js |
| useExample | 12097 | 5 | — | 0160-examples.js |
| openExamples | 12102 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12136 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12176 | 7 | — | 0170-catalogs.js |
| catName | 12220 | 1 | — | 0170-catalogs.js |
| openCatalog | 12339 | 73 | — | 0170-catalogs.js |
| localName | 12417 | 6 | — | 0170-catalogs.js |
| catalogRow | 12423 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12464 | 11 | — | 0170-catalogs.js |
| useItem | 12475 | 5 | — | 0170-catalogs.js |
| unitText | 12517 | 5 | — | 0170-catalogs.js |
| loadSugData | 12522 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12529 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12557 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12573 | 15 | — | 0170-catalogs.js |
| unitsIn | 12590 | 14 | — | 0170-catalogs.js |
| unitNote | 12604 | 1 | — | 0170-catalogs.js |
| conversionChips | 12639 | 13 | — | 0170-catalogs.js |
| nameChips | 12654 | 40 | — | 0170-catalogs.js |
| unitCategory | 12695 | 4 | — | 0170-catalogs.js |
| showSuggest | 12699 | 11 | — | 0170-catalogs.js |
| applySuggest | 12711 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12732 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12774 | 62 | — | 0170-catalogs.js |
| argContext | 12842 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12860 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12896 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12924 | 1 | — | 0180-plot.js |
| topParts | 12926 | 12 | — | 0180-plot.js |
| topEquals | 12939 | 9 | — | 0180-plot.js |
| polarText | 12949 | 1 | — | 0180-plot.js |
| lineItems | 12951 | 28 | — | 0180-plot.js |
| equal2dKey | 12983 | 1 | — | 0180-plot.js |
| equal2dFor | 12984 | 9 | — | 0180-plot.js |
| plotItems | 12993 | 7 | — | 0180-plot.js |
| itemDefines | 13003 | 1 | — | 0180-plot.js |
| boxKind | 13018 | 1 | — | 0180-plot.js |
| tRange | 13020 | 1 | — | 0180-plot.js |
| sampleCurve | 13022 | 27 | — | 0180-plot.js |
| marchCells | 13051 | 48 | — | 0180-plot.js |
| gridAxis | 13099 | 1 | — | 0180-plot.js |
| computeImplicit | 13101 | 50 | — | 0180-plot.js |
| implicitWindow | 13152 | 8 | — | 0180-plot.js |
| shownExpr | 13163 | 1 | — | 0180-plot.js |
| setItems | 13164 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13204 | 1 | — | 0190-sliders.js |
| sliderLetters | 13206 | 10 | — | 0190-sliders.js |
| withSliders | 13217 | 4 | — | 0190-sliders.js |
| sliderOf | 13224 | 9 | — | 0190-sliders.js |
| sliderSet | 13233 | 5 | — | 0190-sliders.js |
| sliderValues | 13238 | 5 | — | 0190-sliders.js |
| sliderShown | 13243 | 1 | — | 0190-sliders.js |
| sliderBox | 13246 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13374 | 22 | — | 0190-sliders.js |
| sliderGif | 13398 | 39 | — | 0190-sliders.js |
| frameWithBand | 13438 | 12 | — | 0190-sliders.js |
| closedCurve | 13452 | 6 | — | 0190-sliders.js |
| selfCrossings | 13464 | 35 | — | 0190-sliders.js |
| crossesItself | 13499 | 38 | — | 0190-sliders.js |
| overlapShare | 13540 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13576 | 1 | — | 0190-sliders.js |
| curveValue | 13577 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13593 | 23 | — | 0190-sliders.js |
| computeCurves | 13616 | 12 | — | 0190-sliders.js |
| curvesBox | 13629 | 8 | — | 0190-sliders.js |
| drawCurves | 13637 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13657 | 10 | — | 0190-sliders.js |
| openPlot | 13667 | 207 | — | 0190-sliders.js |
| openPlotWith | 13882 | 30 | — | 0190-sliders.js |
| askEngine | 13917 | 4 | — | 0190-sliders.js |
| askNumber | 13926 | 4 | — | 0190-sliders.js |
| askText | 13932 | 1 | — | 0190-sliders.js |
| withoutC | 13936 | 8 | — | 0190-sliders.js |
| applyPending | 13945 | 45 | — | 0190-sliders.js |
| compute | 13990 | 98 | — | 0190-sliders.js |
| autoView | 14088 | 50 | — | 0190-sliders.js |
| ctlRoom | 14139 | 4 | — | 0190-sliders.js |
| withoutRoom | 14144 | 5 | — | 0190-sliders.js |
| gifRoom | 14150 | 5 | — | 0190-sliders.js |
| niceStep | 14155 | 6 | — | 0190-sliders.js |
| fmt | 14162 | 7 | — | 0190-sliders.js |
| gridValues | 14171 | 8 | — | 0190-sliders.js |
| viewOk | 14180 | 4 | — | 0190-sliders.js |
| draw | 14184 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14295 | 27 | — | 0190-sliders.js |
| shortValue | 14324 | 10 | — | 0190-sliders.js |
| zoom | 14334 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14365 | 134 | — | 0190-sliders.js |
| showPoint | 14499 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14525 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14573 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14574 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14579 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14595 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14599 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14600 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14615 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14644 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14654 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14675 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14732 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14734 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14738 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14749 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14760 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14770 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14796 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14812 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14833 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14840 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14847 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14866 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14884 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14886 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14899 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14926 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14928 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14933 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14946 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14954 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14956 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14976 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14999 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15005 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15012 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15031 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15062 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15074 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15087 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15089 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15094 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15100 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15101 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15103 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15104 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15111 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15122 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15150 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15218 | 62 | — | 0230-area.js |
| syncAreaBox | 15281 | 8 | — | 0230-area.js |
| setAreaOpen | 15291 | 11 | — | 0230-area.js |
| revToggled | 15304 | 11 | — | 0230-area.js |
| revFailed | 15323 | 6 | — | 0230-area.js |
| revLit | 15329 | 1 | — | 0230-area.js |
| revTo3d | 15330 | 25 | — | 0230-area.js |
| revHint | 15357 | 13 | — | 0230-area.js |
| revReady | 15372 | 7 | — | 0230-area.js |
| buildShapes | 15383 | 27 | — | 0230-area.js |
| buildShapes2d | 15410 | 1 | — | 0230-area.js |
| drawShape2d | 15413 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15425 | 23 | — | 0230-area.js |
| areaG | 15448 | 1 | — | 0230-area.js |
| areaTyped | 15452 | 1 | — | 0230-area.js |
| areaPairChanged | 15453 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15525 | 16 | — | 0230-area.js |
| findCrossings | 15545 | 35 | — | 0230-area.js |
| crossingsOver | 15583 | 12 | — | 0230-area.js |
| niceNumber | 15597 | 14 | — | 0230-area.js |
| short | 15611 | 1 | — | 0230-area.js |
| splitRoots | 15613 | 8 | — | 0230-area.js |
| computeArea | 15624 | 11 | — | 0230-area.js |
| areaNotDrawn | 15636 | 10 | — | 0230-area.js |
| areaKey | 15647 | 4 | — | 0230-area.js |
| showAreaMode | 15651 | 7 | — | 0230-area.js |
| setAreaMode | 15658 | 11 | — | 0230-area.js |
| revealArea | 15670 | 9 | — | 0230-area.js |
| computeAreaOnly | 15680 | 75 | — | 0230-area.js |
| seriesY | 15757 | 11 | — | 0230-area.js |
| drawArea | 15768 | 88 | — | 0230-area.js |
| fmtK | 15857 | 5 | — | 0230-area.js |
| revState | 15863 | 4 | — | 0230-area.js |
| revUndoable | 15867 | 12 | — | 0230-area.js |
| revRestore | 15879 | 7 | — | 0230-area.js |
| revOpen | 15887 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15906 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15907 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15909 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15914 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15926 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15929 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15944 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15978 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15985 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15993 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16014 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16024 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16028 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16083 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16085 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16223 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16250 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16333 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16479 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16511 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16524 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16540 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16541 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16543 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16555 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16568 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16575 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16579 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16590 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16796 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16813 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16978 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16996 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16999 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17023 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17043 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17050 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17075 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17088 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17154 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17267 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17302 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17315 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17345 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17367 | 1 | — | 0260-volume.js |
| shapeTo3d | 17369 | 7 | — | 0260-volume.js |
| buildVolume3d | 17376 | 143 | — | 0260-volume.js |
| volumeAuto | 17521 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17533 | 6 | — | 0260-volume.js |
| drawSphere | 17541 | 26 | — | 0260-volume.js |
| clearVolume | 17568 | 8 | — | 0260-volume.js |
| setVolumeShade | 17578 | 15 | — | 0260-volume.js |
| solidNow | 17601 | 7 | — | 0260-volume.js |
| showSolidValues | 17608 | 17 | — | 0260-volume.js |
| solidRefresh | 17626 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17631 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17638 | 30 | — | 0260-volume.js |
| volumeSetup | 17669 | 10 | — | 0260-volume.js |
| realRegion | 17689 | 10 | — | 0260-volume.js |
| findRealRegion | 17699 | 58 | — | 0260-volume.js |
| signChanges | 17758 | 9 | — | 0260-volume.js |
| polar | 17767 | 1 | — | 0260-volume.js |
| regionExpr | 17770 | 6 | — | 0260-volume.js |
| regionNumeric | 17778 | 10 | — | 0260-volume.js |
| regionDigits | 17789 | 1 | — | 0260-volume.js |
| regionExact | 17795 | 1 | — | 0260-volume.js |
| regionIntegral | 17798 | 9 | — | 0260-volume.js |
| aboutValue | 17808 | 1 | — | 0260-volume.js |
| computeVolume | 17811 | 32 | — | 0260-volume.js |
| encOffer | 17846 | 9 | — | 0260-volume.js |
| computeSurface | 17857 | 64 | — | 0260-volume.js |
| encD | 17944 | 1 | — | 0260-volume.js |
| encGrid | 17946 | 5 | — | 0260-volume.js |
| encParts | 17952 | 22 | — | 0260-volume.js |
| encEdge | 17976 | 14 | — | 0260-volume.js |
| nearSimples | 17991 | 12 | — | 0260-volume.js |
| nearSimple | 18003 | 1 | — | 0260-volume.js |
| shiftSq | 18005 | 1 | — | 0260-volume.js |
| encValues | 18007 | 1 | — | 0260-volume.js |
| encRound | 18009 | 39 | — | 0260-volume.js |
| encRect | 18050 | 33 | — | 0260-volume.js |
| encSum | 18085 | 28 | — | 0260-volume.js |
| encNumeric | 18115 | 6 | — | 0260-volume.js |
| encText | 18122 | 12 | — | 0260-volume.js |
| encExpr | 18136 | 13 | — | 0260-volume.js |
| encIntegral | 18151 | 20 | — | 0260-volume.js |
| encRegion | 18174 | 34 | — | 0260-volume.js |
| computeEnclosed | 18209 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18299 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18300 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18313 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18325 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18346 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18348 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18448 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18521 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18538 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18538 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18540 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18547 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18562 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18570 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18576 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18610 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18620 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18632 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18716 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18722 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18731 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18803 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18805 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18814 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18839 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18870 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18936 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18956 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18969 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18980 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18981 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18987 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19037 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19038 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19044 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19068 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19077 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19108 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19115 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19118 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19125 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19143 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19147 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19173 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19180 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19185 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19186 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19370 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19383 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19433 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19441 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19457 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19491 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19509 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19510 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19517 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19523 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19535 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19540 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19555 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19574 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19595 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19645 | 10 | — | 0290-3d-plot-1.js |
| labText | 19656 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19659 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19660 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19671 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19686 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19691 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19710 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19725 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19754 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19756 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19758 | 1 | — | 0290-3d-plot-1.js |
| digits | 19760 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19770 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19774 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19781 | 29 | — | 0290-3d-plot-1.js |
| digText | 19811 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19820 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19822 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19824 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19828 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19840 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19920 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19929 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19945 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19952 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20125 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20152 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20181 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20202 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20214 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20227 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20240 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20298 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20301 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20330 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20408 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20439 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20480 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20525 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20532 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20538 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20547 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20552 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20558 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20559 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20560 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20564 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20565 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20566 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20574 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20626 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20650 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20707 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20737 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20770 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20794 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20801 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 20860 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20867 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21078 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21097 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21140 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21143 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21144 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21146 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21150 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21156 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21271 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21320 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21340 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21475 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21488 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21545 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21666 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21831 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21874 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22075 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22096 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22098 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22109 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22128 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22159 | 1 | — | 0310-3d-plot-3.js |
| pp | 22161 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22164 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22171 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22181 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22188 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22226 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22266 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22274 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22281 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22311 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22313 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22320 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22337 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22351 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22426 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22541 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22611 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22640 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22693 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22718 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22777 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22789 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23041 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23045 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23832 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23845 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23866 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23897 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24117 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24118 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24120 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24129 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24130 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24132 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24135 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24136 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24142 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24153 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24154 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24167 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24200 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24214 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24234 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24257 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24281 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24302 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24317 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24337 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24363 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24373 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24397 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24410 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24436 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24973 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24979 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24981 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25000 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25058 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25062 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25068 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25076 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25088 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25294 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25297 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25300 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25301 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25302 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25328 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25335 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25347 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25356 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25376 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25399 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25405 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25409 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25428 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25466 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25510 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25544 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25546 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25547 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25553 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25555 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25567 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25580 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25592 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25603 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25622 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25635 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25657 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25664 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25676 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25681 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25726 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25754 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25769 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25806 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25874 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26094 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26119 | 14 | — | 0380-user-definitions.js |
| noteNames | 26134 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26153 | 8 | — | 0380-user-definitions.js |
| noArgument | 26162 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26163 | 27 | — | 0380-user-definitions.js |
| renameDef | 26194 | 9 | — | 0380-user-definitions.js |
| defsNow | 26204 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26210 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26226 | 1 | — | 0380-user-definitions.js |
| openDefs | 26227 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26373 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26381 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26400 | 9 | — | 0390-exchange-rates.js |
| openRates | 26409 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26443 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26453 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26454 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26463 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26474 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26484 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26528 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26549 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26561 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26574 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26587 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26588 | 28 | — | 0400-history-search-selection.js |
| selKey | 26621 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26622 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26646 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26671 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26679 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26708 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26716 | 12 | — | 0400-history-search-selection.js |
| selMore | 26728 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26801 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26806 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26818 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26819 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26835 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26844 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26869 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26894 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26908 | 7 | — | 0410-memory-keys.js |
| showMemory | 26915 | 10 | — | 0410-memory-keys.js |
| memOp | 26931 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26948 | 3 | — | 0410-memory-keys.js |
| memAdd | 26951 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27010 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27015 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27032 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27042 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27048 | 5 | — | 0420-what-is-new.js |
| closeNews | 27055 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27056 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27107 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27130 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27131 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27134 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27145 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27147 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27176 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27186 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27191 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27200 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27250 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27252 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27268 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27277 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27286 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27304 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27326 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27344 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27353 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27370 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27373 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27379 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27388 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27398 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27409 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27433 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27454 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27455 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27469 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27475 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27481 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27496 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27600 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27607 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27635 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27641 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27650 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27657 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27664 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27666 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27672 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27677 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27682 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27683 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27684 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27693 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27698 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27709 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27716 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27740 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27743 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27760 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27791 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27798 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27801 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27804 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27808 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27819 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27838 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28057 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28075 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28077 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28085 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28088 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28097 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28104 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28111 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28139 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28140 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28144 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28156 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28170 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28232 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28265 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28353 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28366 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28399 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28463 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28465 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28503 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28510 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28512 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28513 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28515 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28515 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28517 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28519 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28522 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28526 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28526 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28528 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28529 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28530 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28532 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28534 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28547 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28551 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28552 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28556 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28615 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28625 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28635 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28733 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28807 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28856 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28930 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28970 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28976 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29034 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29041 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29043 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29063 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29064 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29065 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29067 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29070 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29071 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29117 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29132 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29136 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29142 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29148 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29194 | 1 | — | 0450-conversion.js |
| fuelFrom | 29195 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29198 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29217 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29219 | 5 | — | 0460-statistics-1.js |
| statNum | 29225 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29240 | 5 | — | 0460-statistics-1.js |
| statVal | 29249 | 4 | — | 0460-statistics-1.js |
| statPlain | 29261 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29272 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29284 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29296 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29309 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29316 | 4 | — | 0460-statistics-1.js |
| statMedian | 29326 | 1 | — | 0460-statistics-1.js |
| statSum | 29330 | 5 | — | 0460-statistics-1.js |
| statOne | 29336 | 17 | — | 0460-statistics-1.js |
| allSame | 29356 | 1 | — | 0460-statistics-1.js |
| statLine | 29359 | 17 | — | 0460-statistics-1.js |
| statR2 | 29378 | 10 | — | 0460-statistics-1.js |
| statModels | 29389 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29506 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29519 | 21 | — | 0460-statistics-1.js |
| slipKey | 29568 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29570 | 155 | — | 0460-statistics-1.js |
| importDecode | 29740 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29757 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29778 | 7 | — | 0460-statistics-1.js |
| importParse | 29786 | 33 | — | 0460-statistics-1.js |
| importFailText | 29819 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29830 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29845 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29920 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29944 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29950 | 2 | — | 0460-statistics-1.js |
| noteWord | 29954 | 1 | — | 0460-statistics-1.js |
| noteUses | 29956 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29970 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30644 | 9 | — | 0460-statistics-1.js |
| DISTS | 30654 | 7 | — | 0460-statistics-1.js |
| distCheck | 30663 | 7 | — | 0460-statistics-1.js |
| distPdf | 30671 | 14 | — | 0460-statistics-1.js |
| distMoments | 30706 | 7 | — | 0470-statistics-2.js |
| distRange | 30713 | 8 | — | 0470-statistics-2.js |
| distExpr | 30727 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30744 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30787 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30815 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30831 | 8 | — | 0470-statistics-2.js |
| tickNum | 30839 | 1 | — | 0470-statistics-2.js |
| binStep | 30843 | 10 | — | 0470-statistics-2.js |
| statPoly | 30854 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30875 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30877 | 1 | — | 0470-statistics-2.js |
| statsNow | 30883 | 1 | — | 0470-statistics-2.js |
| statsWith | 30890 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30902 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30925 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30939 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31681 | 5 | — | 0470-statistics-2.js |
| convertPane | 31688 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31695 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32108 | 1 | — | 0480-tools-1.js |
| toolMatches | 32109 | 6 | — | 0480-tools-1.js |
| toolTexts | 32120 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32133 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32142 | 4 | — | 0480-tools-1.js |
| toolMoment | 32151 | 1 | — | 0480-tools-1.js |
| toolCopy | 32152 | 1 | — | 0480-tools-1.js |
| toolKeep | 32153 | 1 | — | 0480-tools-1.js |
| toolMemo | 32155 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32156 | 1 | — | 0480-tools-1.js |
| itApi | 32157 | 8 | — | 0480-tools-1.js |
| loadCAD | 32166 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32172 | 4 | — | 0480-tools-1.js |
| cadApi | 32176 | 12 | — | 0480-tools-1.js |
| openCAD | 32188 | 4 | — | 0480-tools-1.js |
| pickCad | 32194 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32219 | 8 | — | 0480-tools-1.js |
| cadArrived | 32227 | 26 | — | 0480-tools-1.js |
| loadAR | 32254 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32257 | 4 | — | 0480-tools-1.js |
| arApi | 32263 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32270 | 3 | — | 0480-tools-1.js |
| loadTech | 32276 | 4 | — | 0480-tools-1.js |
| jsonOf | 32280 | 1 | — | 0480-tools-1.js |
| techApi | 32281 | 23 | — | 0480-tools-1.js |
| openTech | 32304 | 3 | — | 0480-tools-1.js |
| addToolLine | 32309 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32323 | 1 | — | 0480-tools-1.js |
| itKindOf | 32328 | 15 | — | 0480-tools-1.js |
| itWork | 32343 | 4 | — | 0480-tools-1.js |
| itPreview | 32348 | 8 | — | 0480-tools-1.js |
| itCommit | 32357 | 8 | — | 0480-tools-1.js |
| updateItBand | 32368 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32384 | 3 | — | 0480-tools-1.js |
| useTool | 32387 | 11 | — | 0480-tools-1.js |
| toolRow | 32398 | 5 | — | 0480-tools-1.js |
| openTools | 32403 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32469 | 2 | — | 0480-tools-1.js |
| PV | 32472 | 23 | — | 0480-tools-1.js |
| PHYS | 32497 | 144 | — | 0480-tools-1.js |
| sigDigits | 32642 | 8 | — | 0480-tools-1.js |
| sigRound | 32652 | 13 | — | 0480-tools-1.js |
| unitShow | 32666 | 1 | — | 0480-tools-1.js |
| supNum | 32667 | 1 | — | 0480-tools-1.js |
| unitDim | 32670 | 8 | — | 0480-tools-1.js |
| ownPut | 32680 | 7 | — | 0480-tools-1.js |
| closedExpr | 32690 | 1 | — | 0480-tools-1.js |
| physValue | 32691 | 15 | — | 0480-tools-1.js |
| physParse | 32707 | 6 | — | 0480-tools-1.js |
| physSolve | 32714 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32755 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32952 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32953 | 1 | — | 0480-tools-1.js |
| prRng | 32956 | 5 | — | 0480-tools-1.js |
| prGcd | 32961 | 1 | — | 0480-tools-1.js |
| prQ | 32962 | 1 | — | 0480-tools-1.js |
| prQtext | 32963 | 1 | — | 0480-tools-1.js |
| prPoly | 32966 | 9 | — | 0480-tools-1.js |
| prMake | 32976 | 75 | — | 0480-tools-1.js |
| prSteps | 33052 | 1 | — | 0480-tools-1.js |
| prAsk | 33053 | 6 | — | 0480-tools-1.js |
| prAnswer | 33060 | 8 | — | 0480-tools-1.js |
| prParts | 33069 | 7 | — | 0480-tools-1.js |
| prJudge | 33077 | 23 | — | 0480-tools-1.js |
| prHint | 33101 | 11 | — | 0480-tools-1.js |
| prRedo | 33112 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33113 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33114 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33118 | 2 | — | 0480-tools-1.js |
| prIsIT | 33120 | 1 | — | 0480-tools-1.js |
| prSub | 33121 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33122 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33123 | 76 | — | 0480-tools-1.js |
| prAskIT | 33199 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33225 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33237 | 18 | — | 0480-tools-1.js |
| prHintIT | 33256 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33284 | 32 | — | 0480-tools-1.js |
| itGoName | 33432 | 6 | — | 0490-tools-2.js |
| itGo | 33438 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33443 | 23 | — | 0490-tools-2.js |
| openITIndex | 33466 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33480 | 13 | — | 0490-tools-2.js |
| prPrint | 33493 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33503 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33613 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33697 | 1 | — | 0490-tools-2.js |
| cardOf | 33706 | 1 | — | 0490-tools-2.js |
| levelName | 33707 | 1 | — | 0490-tools-2.js |
| openLearn | 33708 | 30 | — | 0490-tools-2.js |
| cardGraph | 33739 | 37 | — | 0490-tools-2.js |
| cardExample | 33780 | 18 | — | 0490-tools-2.js |
| cardSection | 33798 | 1 | — | 0490-tools-2.js |
| symLearned | 33815 | 1 | — | 0490-tools-2.js |
| symDictInto | 33816 | 26 | — | 0490-tools-2.js |
| symExample | 33846 | 7 | — | 0490-tools-2.js |
| symSlider | 33854 | 28 | — | 0490-tools-2.js |
| openSymCard | 33883 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33910 | 33 | — | 0490-tools-2.js |
| openCard | 33944 | 34 | — | 0490-tools-2.js |
| autoArgs | 33979 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33989 | 27 | — | 0490-tools-2.js |
| keyWhere | 34020 | 8 | — | 0490-tools-2.js |
| howShown | 34028 | 1 | — | 0490-tools-2.js |
| howGo | 34029 | 1 | — | 0490-tools-2.js |
| howRow | 34030 | 9 | — | 0490-tools-2.js |
| cardForLine | 34040 | 24 | — | 0490-tools-2.js |
| cardKeys | 34065 | 1 | — | 0490-tools-2.js |
| cardHow | 34070 | 7 | — | 0490-tools-2.js |
| lsE | 34078 | 1 | — | 0490-tools-2.js |
| lsS | 34079 | 1 | — | 0490-tools-2.js |
| ownText | 34081 | 1 | — | 0490-tools-2.js |
| lessonFill | 34092 | 10 | — | 0490-tools-2.js |
| prHow | 34104 | 1 | — | 0490-tools-2.js |
| unitSheet | 34107 | 10 | — | 0490-tools-2.js |
| newestLine | 34120 | 1 | — | 0490-tools-2.js |
| openToolId | 34121 | 1 | — | 0490-tools-2.js |
| open3dTry | 34122 | 7 | — | 0490-tools-2.js |
| needLine | 34129 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34130 | 36 | — | 0490-tools-2.js |
| openAppCard | 34166 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34185 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34190 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34198 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34210 | 8 | — | 0500-lists.js |
| openLists | 34218 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34228 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34295 | 2 | — | 0510-result-actions.js |
| copyActs | 34297 | 1 | — | 0510-result-actions.js |
| valueSheet | 34298 | 6 | — | 0510-result-actions.js |
| resultSheet | 34312 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34325 | 7 | — | 0510-result-actions.js |
| keepResult | 34339 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34513 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34721 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34761 | 1 | — | 0520-settings.js |
| updateChips | 34762 | 14 | — | 0520-settings.js |
| fitBar | 34782 | 8 | — | 0520-settings.js |
| fitEntry | 34804 | 15 | — | 0520-settings.js |
| fieldInSight | 34820 | 6 | — | 0520-settings.js |
| newScreen | 34830 | 9 | — | 0520-settings.js |
| setPrecisionNow | 34844 | 10 | — | 0520-settings.js |
| precisionSheet | 34855 | 14 | — | 0520-settings.js |
| cycle | 34869 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34895 | 5 | — | 0530-about.js |
| shareApp | 34901 | 6 | — | 0530-about.js |
| sendFeedback | 34909 | 9 | — | 0530-about.js |
| openAbout | 34918 | 51 | — | 0530-about.js |
| loadLicenses | 34970 | 10 | — | 0530-about.js |
| openLicenses | 34980 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35010 | 1 | — | 0540-pro.js |
| proPrompt | 35016 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35053 | 5 | — | 0540-pro.js |
| openTerms | 35061 | 1 | — | 0540-pro.js |
| cautionLine | 35067 | 4 | — | 0540-pro.js |
| joinSentences | 35072 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35077 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35089 | 1 | — | 0540-pro.js |
| PRO_LINE | 35091 | 24 | — | 0540-pro.js |
| PRO_INFO | 35116 | 32 | — | 0540-pro.js |
| proFeatures | 35152 | 7 | — | 0540-pro.js |
| proIco | 35182 | 6 | — | 0540-pro.js |
| freeFeatures | 35189 | 6 | — | 0540-pro.js |
| openPro | 35195 | 7 | — | 0540-pro.js |
| proStrip | 35206 | 18 | — | 0540-pro.js |
| fillPro | 35224 | 78 | — | 0540-pro.js |
| buyPro | 35302 | 4 | — | 0540-pro.js |
| restorePro | 35306 | 5 | — | 0540-pro.js |
| proChanged | 35312 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35328 | 30 | — | 0550-export.js |
| plainNumber | 35363 | 4 | — | 0550-export.js |
| clearHistImport | 35375 | 4 | histImport | 0550-export.js |
| importHistory | 35379 | 6 | histImport | 0550-export.js |
| csvContext | 35400 | 6 | — | 0550-export.js |
| readContext | 35406 | 13 | — | 0550-export.js |
| mapSnapshot | 35419 | 1 | — | 0550-export.js |
| fitFormOk | 35424 | 1 | — | 0550-export.js |
| histArith | 35425 | 1 | — | 0550-export.js |
| histValueOk | 35426 | 1 | — | 0550-export.js |
| saysExact | 35429 | 1 | — | 0550-export.js |
| keptValueOk | 35430 | 1 | — | 0550-export.js |
| histDec | 35438 | 1 | — | 0550-export.js |
| histKindCell | 35446 | 1 | — | 0550-export.js |
| histValueCell | 35453 | 1 | — | 0550-export.js |
| histSolFits | 35456 | 9 | — | 0550-export.js |
| histValueFits | 35468 | 21 | — | 0550-export.js |
| histToolFromFile | 35493 | 15 | — | 0550-export.js |
| exprForm | 35512 | 1 | — | 0550-export.js |
| histKeyExpr | 35513 | 1 | — | 0550-export.js |
| histFromComma | 35515 | 7 | — | 0550-export.js |
| histFromFile | 35526 | 6 | — | 0550-export.js |
| histExprFromFile | 35535 | 4 | — | 0550-export.js |
| histMinute | 35541 | 1 | — | 0550-export.js |
| histFileSame | 35554 | 23 | — | 0550-export.js |
| histAnswerKey | 35580 | 6 | — | 0550-export.js |
| histSameLine | 35589 | 2 | — | 0550-export.js |
| renumberRead | 35595 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35610 | 6 | — | 0550-export.js |
| parseHistoryFile | 35617 | 92 | — | 0550-export.js |
| histCsvKey | 35734 | 1 | — | 0550-export.js |
| readHistoryFile | 35743 | 85 | histPinned | 0550-export.js |
| historyFileText | 35832 | 1 | — | 0550-export.js |
| exportHistory | 35835 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35866 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35871 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35879 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35889 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35895 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35904 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35922 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35952 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35975 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35982 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36017 | 7 | — | 0570-back-pause.js |
| resetKeys | 36028 | 5 | — | 0570-back-pause.js |
| resetSheet | 36033 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36058 | 12 | — | 0570-back-pause.js |
| undoReady | 36072 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36076 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36078 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36081 | 7 | — | 0570-back-pause.js |
| resetAll | 36088 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36118 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36127 | 23 | — | 0570-back-pause.js |
| defsOf | 36150 | 1 | — | 0570-back-pause.js |
| namesGone | 36152 | 10 | — | 0570-back-pause.js |
| putBackLater | 36165 | 7 | — | 0570-back-pause.js |
| lostSheet | 36174 | 10 | — | 0570-back-pause.js |
| resetUndo | 36184 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36245 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36254 | 4 | — | 0570-back-pause.js |
| plainObj | 36258 | 1 | — | 0570-back-pause.js |
| keptInner | 36260 | 1 | — | 0570-back-pause.js |
| nameOk | 36262 | 1 | — | 0570-back-pause.js |
| textOk | 36263 | 1 | — | 0570-back-pause.js |
| defVarOk | 36264 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36265 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36268 | 2 | — | 0570-back-pause.js |
| backupValue | 36271 | 57 | — | 0570-back-pause.js |
| backupCheck | 36331 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36380 | 4 | — | 0570-back-pause.js |
| utf8Size | 36405 | 10 | — | 0570-back-pause.js |
| megabytes | 36415 | 1 | — | 0570-back-pause.js |
| groupedInt | 36416 | 1 | — | 0570-back-pause.js |
| backupOver | 36418 | 35 | — | 0570-back-pause.js |
| backupData | 36454 | 24 | — | 0570-back-pause.js |
| backupExport | 36478 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36515 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36529 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36547 | 13 | — | 0570-back-pause.js |
| backupArrived | 36561 | 7 | — | 0570-back-pause.js |
| backupSheet | 36569 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36599 | 1 | — | 0570-back-pause.js |
| defineEach | 36601 | 13 | — | 0570-back-pause.js |
| backupApply | 36614 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36665 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36666 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36699 | 3 | — | 0580-boot.js |
| activeSkin | 36702 | 1 | — | 0580-boot.js |
| skinFace | 36704 | 6 | — | 0580-boot.js |
| openSettingAt | 36711 | 8 | — | 0580-boot.js |
| openThemes | 36720 | 5 | — | 0580-boot.js |
| closeSkinTip | 36730 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36731 | 21 | skinTip | 0580-boot.js |
| tellBars | 36755 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36765 | 7 | — | 0580-boot.js |
| addKeyHint | 36773 | 4 | — | 0580-boot.js |
| syncKeyHints | 36777 | 6 | — | 0580-boot.js |
| fitKeyHints | 36785 | 13 | — | 0580-boot.js |
| applyTheme | 36799 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36830 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36854 | 20 | — | 0580-boot.js |
| chooseLanguage | 36877 | 5 | — | 0580-boot.js |
| langAutoLabel | 36883 | 5 | — | 0580-boot.js |
| langAutoNote | 36888 | 1 | — | 0580-boot.js |
| setLanguage | 36889 | 25 | — | 0580-boot.js |
| boot | 36938 | 29 | — | 0580-boot.js |
| startupMark | 36972 | 8 | — | 0580-boot.js |
| startEngine | 36980 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
