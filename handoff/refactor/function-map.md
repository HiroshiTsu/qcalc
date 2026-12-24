# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,685、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22790 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30681 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29712 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24177 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5042 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22534 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25613 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27579 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13411 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34191 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16344 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24829 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21620 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32442 | 187 | tools | 0480-tools-1.js |
| openWhole | 8794 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18938 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31419 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20613 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19704 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16567 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21412 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29312 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11146 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32195 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16087 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17130 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25966 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4518 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15839 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14114 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11309 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1729 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2721 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27813 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1595 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10524 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1736 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2226 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2462 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26136 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7923 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2686 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26264 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29585 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1733 | 47 | 2 | keepLine, releaseKept |
| histSel | 1711 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1738 | 7 | 2 | liveCell, liveCellOff |
| page | 2020 | 7 | 2 | setPage, settingsChanged |
| sugData | 12232 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1713 | 5 | 2 | memAdd, memOp |
| backupTip | 36313 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1711 | 4 | 2 | closeNews, showNews |
| fromBand | 1739 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5008 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5008 | 3 | 2 | commit, commitWork |
| skinTip | 36378 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1711 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1738 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1809 | 2 | 2 | autoFold, foldKeys |
| refitT | 780 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 861 | 1 | 2 | openSettings, saveSettings |
| livePending | 1737 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5008 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11686 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12232 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35023 | 1 | 2 | clearHistImport, importHistory |
| S | 829 | 81 | 1 | openSettings |
| NF | 900 | 44 | 1 | applyNumFmt |
| commaMode | 900 | 34 | 1 | applyNumFmt |
| engineReady | 3295 | 11 | 1 | startEngine |
| ansNos | 1612 | 9 | 1 | setAnsNos |
| PRO | 1161 | 6 | 1 | proChanged |
| keysFolded | 2270 | 6 | 1 | foldKeys |
| dualKeys | 2226 | 5 | 1 | applyDualKeys |
| histTouching | 1752 | 4 | 1 | histTouchEnd |
| rpnKeys | 2179 | 4 | 1 | buildKeypad |
| digitsSeen | 27017 | 4 | 1 | digitsMark |
| histReveal | 1742 | 3 | 1 | revealHistLine |
| pinch | 1869 | 3 | 1 | bindPinch |
| engineName | 34536 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1737 | 2 | 1 | showPreview |
| progEl | 2398 | 2 | 1 | progBand |
| previewTimer | 3295 | 2 | 1 | exprChanged |
| busyTimer | 5008 | 2 | 1 | commitWork |
| flashTimer | 5325 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 780 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 758 | 1 | — | 0040-settings.js |
| clampText | 759 | 1 | — | 0040-settings.js |
| textFactor | 760 | 1 | — | 0040-settings.js |
| textScale | 761 | 1 | — | 0040-settings.js |
| histScale | 762 | 1 | — | 0040-settings.js |
| wrapMode | 770 | 1 | — | 0040-settings.js |
| wrapChars | 771 | 1 | — | 0040-settings.js |
| applyWrap | 772 | 5 | — | 0040-settings.js |
| applyTextSize | 781 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 797 | 5 | refitT | 0040-settings.js |
| setTextFactor | 804 | 8 | — | 0040-settings.js |
| saveSettings | 862 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 882 | 4 | — | 0050-number-format.js |
| localeFormat | 889 | 11 | — | 0050-number-format.js |
| groupLike | 907 | 14 | — | 0050-number-format.js |
| applyNumFmt | 922 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 954 | 14 | — | 0050-number-format.js |
| isDigit | 968 | 1 | — | 0050-number-format.js |
| ungroupDots | 974 | 5 | — | 0050-number-format.js |
| toInternal | 979 | 10 | — | 0050-number-format.js |
| basedPoint | 990 | 1 | — | 0050-number-format.js |
| toDisplay | 993 | 1 | — | 0050-number-format.js |
| answerDisplay | 995 | 1 | — | 0050-number-format.js |
| withSigns | 996 | 9 | — | 0050-number-format.js |
| mathSource | 1022 | 13 | — | 0050-number-format.js |
| commaMath | 1036 | 17 | — | 0050-number-format.js |
| decSign | 1054 | 1 | — | 0050-number-format.js |
| digitSpaces | 1066 | 25 | — | 0050-number-format.js |
| groupedRun | 1094 | 11 | — | 0050-number-format.js |
| barsProblem | 1108 | 5 | — | 0050-number-format.js |
| formatProblem | 1114 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1162 | 8 | — | 0060-pro.js |
| proOffered | 1170 | 1 | — | 0060-pro.js |
| hasPro | 1171 | 1 | — | 0060-pro.js |
| proGate | 1242 | 6 | — | 0060-pro.js |
| maxPrecision | 1248 | 1 | — | 0060-pro.js |
| try3dLeft | 1258 | 4 | — | 0060-pro.js |
| can3d | 1262 | 1 | — | 0060-pro.js |
| may3d | 1264 | 1 | — | 0060-pro.js |
| open3dOk | 1266 | 6 | — | 0060-pro.js |
| startTry3d | 1272 | 6 | — | 0060-pro.js |
| endTry3d | 1279 | 7 | — | 0060-pro.js |
| showTry3d | 1286 | 1 | — | 0060-pro.js |
| trycadLeft | 1291 | 1 | — | 0060-pro.js |
| trycadMark | 1295 | 1 | — | 0060-pro.js |
| trycadWasOn | 1296 | 1 | — | 0060-pro.js |
| cadOk | 1297 | 12 | — | 0060-pro.js |
| endTrycad | 1309 | 6 | — | 0060-pro.js |
| left3d | 1317 | 6 | — | 0060-pro.js |
| reviewApi | 1347 | 4 | — | 0060-pro.js |
| reviewRec | 1351 | 1 | — | 0060-pro.js |
| installTime | 1359 | 6 | — | 0060-pro.js |
| reviewWhy | 1366 | 22 | — | 0060-pro.js |
| reviewMoment | 1389 | 6 | — | 0060-pro.js |
| askReview | 1395 | 6 | — | 0060-pro.js |
| reviewNote | 1401 | 1 | — | 0060-pro.js |
| noteUse | 1407 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1412 | 9 | — | 0060-pro.js |
| reviewDone | 1422 | 7 | — | 0060-pro.js |
| decimalsOnly | 1436 | 1 | — | 0060-pro.js |
| optsFor | 1437 | 4 | — | 0060-pro.js |
| addNotes | 1444 | 4 | — | 0060-pro.js |
| exactBeside | 1451 | 4 | — | 0060-pro.js |
| plainerForms | 1455 | 17 | — | 0060-pro.js |
| engineOpts | 1472 | 7 | — | 0060-pro.js |
| timeLimit | 1502 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1520 | 14 | — | 0070-history.js |
| histLineCheck | 1560 | 16 | — | 0070-history.js |
| validAnsNo | 1576 | 1 | — | 0070-history.js |
| histNoOf | 1594 | 1 | — | 0070-history.js |
| numberLines | 1597 | 6 | histNo | 0070-history.js |
| ansSkip | 1611 | 1 | — | 0070-history.js |
| setAnsNos | 1620 | 4 | ansNos | 0070-history.js |
| ansOf | 1626 | 13 | — | 0070-history.js |
| ansFollowHistory | 1641 | 13 | — | 0070-history.js |
| ansNowIndex | 1655 | 6 | — | 0070-history.js |
| ansNowAt | 1662 | 6 | — | 0070-history.js |
| toAsk | 1683 | 1 | — | 0070-history.js |
| askUses | 1684 | 16 | — | 0070-history.js |
| saveHistoryNow | 1701 | 1 | — | 0070-history.js |
| trimHistory | 1704 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1763 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1769 | 1 | — | 0080-elements-1.js |
| histUser | 1770 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1771 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1797 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1812 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1823 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1845 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1851 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1870 | 1 | — | 0080-elements-1.js |
| pinchApply | 1873 | 9 | — | 0080-elements-1.js |
| freezeLong | 1886 | 9 | — | 0080-elements-1.js |
| thawLong | 1895 | 1 | — | 0080-elements-1.js |
| bindPinch | 1896 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2006 | 1 | — | 0080-elements-1.js |
| makeKey | 2045 | 44 | — | 0080-elements-1.js |
| bindPress | 2092 | 26 | — | 0080-elements-1.js |
| openVarPop | 2121 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2135 | 1 | — | 0080-elements-1.js |
| symPage | 2139 | 23 | — | 0080-elements-1.js |
| symFields | 2163 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2180 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2228 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2251 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2252 | 12 | — | 0080-elements-1.js |
| foldKeys | 2271 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2287 | 35 | — | 0080-elements-1.js |
| setPage | 2322 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2335 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2348 | 9 | — | 0080-elements-1.js |
| progOn | 2368 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2369 | 4 | — | 0080-elements-1.js |
| progType | 2374 | 7 | — | 0080-elements-1.js |
| progInt | 2382 | 5 | — | 0080-elements-1.js |
| progParts | 2387 | 11 | — | 0080-elements-1.js |
| progBand | 2399 | 10 | progEl | 0080-elements-1.js |
| progSave | 2409 | 1 | — | 0080-elements-1.js |
| rpnClean | 2425 | 10 | — | 0080-elements-1.js |
| rpnItem | 2436 | 8 | — | 0080-elements-1.js |
| rpnLine | 2445 | 1 | — | 0080-elements-1.js |
| rpnFill | 2447 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2454 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2461 | 1 | — | 0080-elements-1.js |
| rpnSave | 2463 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2464 | 1 | — | 0080-elements-1.js |
| rpnKey | 2468 | 7 | — | 0080-elements-1.js |
| rpnArg | 2478 | 14 | — | 0080-elements-1.js |
| rpnWork | 2495 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2505 | 1 | — | 0080-elements-1.js |
| rpnTake | 2506 | 15 | — | 0080-elements-1.js |
| rpnOp | 2521 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2546 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2557 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2568 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2574 | 7 | — | 0080-elements-1.js |
| rpnShown | 2585 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2598 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2629 | 6 | — | 0080-elements-1.js |
| progRefresh | 2636 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2641 | 37 | — | 0080-elements-1.js |
| offerUndo | 2687 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2692 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2710 | 8 | — | 0080-elements-1.js |
| tgt | 2722 | 1 | — | 0080-elements-1.js |
| targetChanged | 2723 | 1 | — | 0080-elements-1.js |
| boxSelected | 2725 | 1 | — | 0080-elements-1.js |
| insert | 2726 | 32 | — | 0080-elements-1.js |
| naturalKey | 2763 | 17 | — | 0080-elements-1.js |
| naturalMove | 2782 | 11 | — | 0080-elements-1.js |
| mlOn | 2800 | 1 | — | 0080-elements-1.js |
| mlSetup | 2811 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2840 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2842 | 1 | — | 0080-elements-1.js |
| mlFromField | 2845 | 12 | — | 0080-elements-1.js |
| mlChanged | 2858 | 12 | — | 0080-elements-1.js |
| mlWords | 2871 | 5 | — | 0080-elements-1.js |
| mlTeX | 2881 | 15 | — | 0080-elements-1.js |
| mlInsert | 2897 | 11 | — | 0080-elements-1.js |
| mlAction | 2909 | 9 | — | 0080-elements-1.js |
| action | 2918 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3008 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3126 | 14 | — | 0080-elements-1.js |
| autosize | 3140 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3162 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3169 | 15 | — | 0080-elements-1.js |
| revealX | 3184 | 15 | — | 0080-elements-1.js |
| focusExpr | 3199 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3217 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3250 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3268 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3279 | 6 | — | 0090-elements-2.js |
| normalizeField | 3285 | 7 | — | 0090-elements-2.js |
| noteField | 3302 | 9 | — | 0090-elements-2.js |
| stepField | 3311 | 13 | — | 0090-elements-2.js |
| syncTyping | 3326 | 1 | — | 0090-elements-2.js |
| exprChanged | 3327 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3348 | 1 | — | 0090-elements-2.js |
| asRead | 3349 | 1 | — | 0090-elements-2.js |
| treeProblem | 3351 | 16 | — | 0090-elements-2.js |
| isOpen | 3368 | 1 | — | 0090-elements-2.js |
| updateMathView | 3372 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3402 | 8 | — | 0090-elements-2.js |
| mathMarks | 3413 | 9 | — | 0090-elements-2.js |
| naturalSource | 3425 | 8 | — | 0090-elements-2.js |
| revealAt | 3433 | 10 | — | 0090-elements-2.js |
| revealIn | 3444 | 5 | — | 0090-elements-2.js |
| inputNotes | 3481 | 74 | — | 0090-elements-2.js |
| withNotes | 3557 | 10 | — | 0090-elements-2.js |
| previewFor | 3569 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3594 | 9 | — | 0090-elements-2.js |
| previewRefs | 3606 | 9 | — | 0090-elements-2.js |
| runPreview | 3615 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3652 | 16 | — | 0090-elements-2.js |
| shownText | 3669 | 6 | — | 0090-elements-2.js |
| displayResult | 3675 | 6 | — | 0090-elements-2.js |
| copyResultText | 3683 | 5 | — | 0090-elements-2.js |
| latexOf | 3691 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3725 | 20 | — | 0090-elements-2.js |
| ungroupText | 3747 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3753 | 4 | — | 0090-elements-2.js |
| resultText | 3757 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3768 | 40 | — | 0090-elements-2.js |
| supText | 3821 | 1 | — | 0090-elements-2.js |
| topApprox | 3823 | 13 | — | 0090-elements-2.js |
| resultLines | 3837 | 7 | — | 0090-elements-2.js |
| hasUnits | 3845 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3851 | 7 | — | 0090-elements-2.js |
| numberNodes | 3861 | 41 | — | 0090-elements-2.js |
| plainInto | 3903 | 14 | — | 0090-elements-2.js |
| groupText | 3923 | 14 | — | 0090-elements-2.js |
| mathWords | 3941 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4005 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4036 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4073 | 7 | — | 0090-elements-2.js |
| showResult | 4080 | 20 | — | 0090-elements-2.js |
| showReply | 4100 | 1 | — | 0090-elements-2.js |
| fitLines | 4103 | 33 | — | 0090-elements-2.js |
| isMathWord | 4139 | 1 | — | 0090-elements-2.js |
| mathResult | 4142 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4282 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4283 | 6 | — | 0090-elements-2.js |
| localMessage | 4289 | 13 | — | 0090-elements-2.js |
| sayable | 4310 | 1 | — | 0090-elements-2.js |
| POLE | 4311 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4312 | 1 | — | 0090-elements-2.js |
| typedCall | 4314 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4318 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4329 | 1 | — | 0100-giac-1.js |
| casKind | 4333 | 4 | — | 0100-giac-1.js |
| lateReply | 4337 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4339 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4350 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4351 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4361 | 7 | — | 0100-giac-1.js |
| casHint | 4369 | 13 | — | 0100-giac-1.js |
| casLoad | 4385 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4389 | 9 | — | 0100-giac-1.js |
| casFailText | 4400 | 1 | — | 0100-giac-1.js |
| casPlain | 4407 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4408 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4413 | 6 | — | 0100-giac-1.js |
| casChecks | 4422 | 1 | — | 0100-giac-1.js |
| casSame | 4423 | 1 | — | 0100-giac-1.js |
| casClose | 4423 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4424 | 1 | — | 0100-giac-1.js |
| casCheck | 4424 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4431 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4461 | 21 | — | 0100-giac-1.js |
| casAngled | 4487 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4493 | 12 | — | 0100-giac-1.js |
| casSigned | 4508 | 9 | — | 0100-giac-1.js |
| casTry | 4518 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4664 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4687 | 64 | — | 0100-giac-1.js |
| whyNone | 4752 | 6 | — | 0100-giac-1.js |
| topArgs | 4759 | 10 | — | 0100-giac-1.js |
| orderNote | 4771 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4774 | 1 | — | 0100-giac-1.js |
| engineForm | 4775 | 1 | — | 0100-giac-1.js |
| exactAgain | 4786 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4797 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4835 | 15 | — | 0100-giac-1.js |
| quantityName | 4850 | 1 | — | 0100-giac-1.js |
| dimText | 4852 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4864 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4869 | 25 | — | 0100-giac-1.js |
| showPreview | 4902 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4914 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4915 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4916 | 36 | — | 0100-giac-1.js |
| inchHint | 4955 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4966 | 1 | — | 0100-giac-1.js |
| symbolNote | 4969 | 20 | — | 0100-giac-1.js |
| inchNote | 4989 | 11 | — | 0100-giac-1.js |
| cutMessage | 5001 | 6 | — | 0100-giac-1.js |
| commit | 5023 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5039 | 3 | — | 0100-giac-1.js |
| commitWork | 5042 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5319 | 1 | — | 0100-giac-1.js |
| keptStale | 5320 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5322 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5326 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5333 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5379 | 19 | — | 0100-giac-1.js |
| releaseKept | 5400 | 31 | kept | 0100-giac-1.js |
| keptCut | 5437 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5488 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5512 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5522 | 16 | — | 0100-giac-1.js |
| definitionMade | 5538 | 24 | — | 0100-giac-1.js |
| setInput | 5562 | 11 | — | 0100-giac-1.js |
| hasAns | 5579 | 1 | — | 0110-giac-2.js |
| ansResolved | 5580 | 14 | — | 0110-giac-2.js |
| ansAgain | 5599 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5623 | 7 | — | 0110-giac-2.js |
| announce | 5655 | 7 | — | 0110-giac-2.js |
| formBoxes | 5688 | 1 | — | 0110-giac-2.js |
| cfRow | 5690 | 1 | — | 0110-giac-2.js |
| cfCol | 5691 | 1 | — | 0110-giac-2.js |
| cfOp | 5692 | 1 | — | 0110-giac-2.js |
| cfBig | 5693 | 1 | — | 0110-giac-2.js |
| cfT | 5694 | 1 | — | 0110-giac-2.js |
| cfLbl | 5695 | 1 | — | 0110-giac-2.js |
| textWidth | 5795 | 1 | — | 0110-giac-2.js |
| cfTeX | 5797 | 1 | — | 0110-giac-2.js |
| renderTeX | 5798 | 4 | — | 0110-giac-2.js |
| scanBox | 5806 | 11 | — | 0110-giac-2.js |
| boxText | 5818 | 5 | — | 0110-giac-2.js |
| isName | 5823 | 1 | — | 0110-giac-2.js |
| asUnknown | 5826 | 5 | — | 0110-giac-2.js |
| formUnknown | 5834 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5836 | 9 | — | 0110-giac-2.js |
| formVar | 5846 | 5 | — | 0110-giac-2.js |
| formValue | 5851 | 10 | — | 0110-giac-2.js |
| eqNames | 5862 | 4 | — | 0110-giac-2.js |
| countEq | 5866 | 1 | — | 0110-giac-2.js |
| formProblems | 5868 | 36 | — | 0110-giac-2.js |
| formMissing | 5905 | 9 | — | 0110-giac-2.js |
| openForm | 5915 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6038 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6100 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6124 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6174 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6178 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6213 | 7 | — | 0110-giac-2.js |
| showCellPos | 6220 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6225 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6254 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6264 | 1 | — | 0110-giac-2.js |
| buildEquations | 6265 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6299 | 2 | — | 0110-giac-2.js |
| removeEquation | 6301 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6312 | 6 | — | 0110-giac-2.js |
| eqSide | 6319 | 5 | — | 0110-giac-2.js |
| solveExpr | 6324 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6338 | 4 | — | 0110-giac-2.js |
| closeForm | 6342 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6354 | 4 | — | 0110-giac-2.js |
| focusBox | 6361 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6370 | 11 | — | 0110-giac-2.js |
| formEnter | 6384 | 17 | — | 0110-giac-2.js |
| formChanged | 6401 | 68 | — | 0110-giac-2.js |
| revealResult | 6473 | 14 | — | 0110-giac-2.js |
| formInsert | 6488 | 17 | — | 0110-giac-2.js |
| formCalculate | 6505 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6538 | 8 | — | 0110-giac-2.js |
| formRestore | 6546 | 8 | — | 0110-giac-2.js |
| formRemember | 6555 | 19 | — | 0110-giac-2.js |
| keepDraft | 6577 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6582 | 5 | — | 0110-giac-2.js |
| formStep | 6588 | 14 | — | 0110-giac-2.js |
| formClear | 6602 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6613 | 23 | — | 0110-giac-2.js |
| matrixCells | 6637 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6647 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6660 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6677 | 11 | — | 0110-giac-2.js |
| pasteValue | 6690 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6698 | 10 | — | 0110-giac-2.js |
| pastedValues | 6709 | 12 | — | 0110-giac-2.js |
| pasteText | 6723 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6729 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6796 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6805 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6834 | 27 | — | 0110-giac-2.js |
| parseBlock | 6861 | 17 | — | 0110-giac-2.js |
| formPaste | 6878 | 42 | — | 0110-giac-2.js |
| splitTop | 6922 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6933 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6976 | 9 | — | 0110-giac-2.js |
| hasX | 6991 | 1 | — | 0110-giac-2.js |
| r6 | 6992 | 1 | — | 0110-giac-2.js |
| eqVars | 6993 | 4 | — | 0110-giac-2.js |
| formGraphable | 6997 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7017 | 12 | — | 0110-giac-2.js |
| around | 7029 | 1 | — | 0110-giac-2.js |
| pairText | 7030 | 1 | — | 0110-giac-2.js |
| formGraph | 7031 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7115 | 11 | — | 0120-giac-3.js |
| plotSystem | 7127 | 15 | — | 0120-giac-3.js |
| matrixRows | 7153 | 15 | — | 0120-giac-3.js |
| graphRoute | 7168 | 39 | — | 0120-giac-3.js |
| graphOf | 7207 | 23 | — | 0120-giac-3.js |
| graphLabel | 7231 | 2 | — | 0120-giac-3.js |
| plottable | 7238 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7247 | 1 | — | 0120-giac-3.js |
| beforeClose | 7249 | 4 | — | 0120-giac-3.js |
| selectBox | 7255 | 17 | — | 0120-giac-3.js |
| firstPart | 7274 | 1 | — | 0120-giac-3.js |
| referenceParts | 7288 | 1 | — | 0120-giac-3.js |
| referenceText | 7289 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7290 | 1 | — | 0120-giac-3.js |
| lineRefs | 7292 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7293 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7320 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7341 | 20 | — | 0120-giac-3.js |
| putAns | 7364 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7375 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7377 | 1 | — | 0120-giac-3.js |
| rowValue | 7408 | 8 | — | 0120-giac-3.js |
| insertText | 7419 | 1 | — | 0120-giac-3.js |
| wrapValue | 7420 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7423 | 7 | — | 0120-giac-3.js |
| roundHowText | 7431 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7437 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7443 | 1 | — | 0120-giac-3.js |
| sureZeros | 7448 | 5 | — | 0120-giac-3.js |
| farFrom | 7454 | 8 | — | 0120-giac-3.js |
| halfUlp | 7463 | 1 | — | 0120-giac-3.js |
| keptValue | 7471 | 7 | — | 0120-giac-3.js |
| applyUnc | 7480 | 1 | — | 0120-giac-3.js |
| settlePM | 7485 | 1 | — | 0120-giac-3.js |
| settleUnc | 7490 | 22 | — | 0120-giac-3.js |
| pmRight | 7529 | 1 | — | 0120-giac-3.js |
| lossKind | 7530 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7545 | 1 | — | 0120-giac-3.js |
| lossFound | 7548 | 18 | — | 0120-giac-3.js |
| settleLoss | 7568 | 34 | — | 0120-giac-3.js |
| lossPreview | 7604 | 6 | — | 0120-giac-3.js |
| decParts | 7612 | 1 | — | 0120-giac-3.js |
| sigDigits | 7614 | 1 | — | 0120-giac-3.js |
| roundSig | 7616 | 1 | — | 0120-giac-3.js |
| decAgree | 7618 | 1 | — | 0120-giac-3.js |
| curPrecision | 7620 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7624 | 1 | — | 0120-giac-3.js |
| ansBack | 7640 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7658 | 1 | — | 0120-giac-3.js |
| bigGet | 7664 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7667 | 1 | — | 0120-giac-3.js |
| bigTried | 7668 | 1 | — | 0120-giac-3.js |
| hpGet | 7669 | 1 | — | 0120-giac-3.js |
| selUnc | 7673 | 5 | — | 0120-giac-3.js |
| lineUsable | 7679 | 1 | — | 0120-giac-3.js |
| refApprox | 7681 | 6 | — | 0120-giac-3.js |
| refineRefs | 7691 | 36 | — | 0120-giac-3.js |
| askExact | 7733 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7741 | 10 | — | 0120-giac-3.js |
| knowSure | 7753 | 26 | — | 0120-giac-3.js |
| sureRefs | 7780 | 1 | — | 0120-giac-3.js |
| lineAgain | 7786 | 1 | — | 0120-giac-3.js |
| ungrouped | 7787 | 1 | — | 0120-giac-3.js |
| bigExact | 7788 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7829 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7841 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7847 | 4 | — | 0120-giac-3.js |
| insertResult | 7852 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7890 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7899 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7901 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7907 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7908 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7916 | 1 | — | 0120-giac-3.js |
| renderHistory | 7924 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7963 | 4 | — | 0120-giac-3.js |
| drawOlder | 7967 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7982 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7986 | 12 | — | 0120-giac-3.js |
| historyItem | 7999 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8062 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8088 | 16 | — | 0120-giac-3.js |
| oneItems | 8110 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8111 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8112 | 11 | — | 0120-giac-3.js |
| oneLines | 8123 | 14 | — | 0120-giac-3.js |
| edgeFade | 8139 | 6 | — | 0120-giac-3.js |
| fadeSel | 8149 | 1 | — | 0120-giac-3.js |
| fadesIn | 8150 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8163 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8172 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8198 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8249 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8250 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8258 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8292 | 93 | — | 0120-giac-3.js |
| functionOfX | 8388 | 8 | — | 0120-giac-3.js |
| outerParens | 8397 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8416 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8475 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8485 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8495 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8508 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8512 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8524 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8526 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8539 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8542 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8568 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8569 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8576 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8606 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8607 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8611 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8629 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8747 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8794 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8980 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9042 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9074 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9095 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10209 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10223 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10226 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10233 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10250 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10254 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10255 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10267 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10277 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10339 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10379 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10508 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10550 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10557 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10558 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10570 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10571 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10572 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10573 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10579 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10605 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10613 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10679 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10721 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10730 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10739 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10748 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10758 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10772 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10788 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10793 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10805 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10806 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10808 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10811 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10817 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10830 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10831 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10833 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10840 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10858 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10869 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10874 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10888 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10904 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10919 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10920 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10969 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10971 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11014 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11032 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11040 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11061 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11062 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11075 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11091 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11125 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11141 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11146 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11301 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11310 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11328 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11337 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11358 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11364 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11385 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11391 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11401 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11416 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11448 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11453 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11492 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11521 | 17 | — | 0150-a-line-of-the.js |
| panel | 11540 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11585 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11658 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11666 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11687 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11692 | 14 | — | 0160-examples.js |
| runStarter | 11706 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11716 | 1 | — | 0160-examples.js |
| useExample | 11858 | 5 | — | 0160-examples.js |
| openExamples | 11863 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11897 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11935 | 7 | — | 0170-catalogs.js |
| catName | 11979 | 1 | — | 0170-catalogs.js |
| openCatalog | 12098 | 73 | — | 0170-catalogs.js |
| catalogRow | 12171 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12205 | 11 | — | 0170-catalogs.js |
| useItem | 12216 | 5 | — | 0170-catalogs.js |
| unitText | 12258 | 5 | — | 0170-catalogs.js |
| loadSugData | 12263 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12270 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12298 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12314 | 15 | — | 0170-catalogs.js |
| unitsIn | 12331 | 14 | — | 0170-catalogs.js |
| unitNote | 12345 | 1 | — | 0170-catalogs.js |
| conversionChips | 12380 | 13 | — | 0170-catalogs.js |
| nameChips | 12395 | 40 | — | 0170-catalogs.js |
| unitCategory | 12436 | 4 | — | 0170-catalogs.js |
| showSuggest | 12440 | 11 | — | 0170-catalogs.js |
| applySuggest | 12452 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12473 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12515 | 62 | — | 0170-catalogs.js |
| argContext | 12582 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12600 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12636 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12664 | 1 | — | 0180-plot.js |
| topParts | 12666 | 12 | — | 0180-plot.js |
| topEquals | 12679 | 9 | — | 0180-plot.js |
| polarText | 12689 | 1 | — | 0180-plot.js |
| lineItems | 12691 | 28 | — | 0180-plot.js |
| equal2dKey | 12723 | 1 | — | 0180-plot.js |
| equal2dFor | 12724 | 9 | — | 0180-plot.js |
| plotItems | 12733 | 7 | — | 0180-plot.js |
| itemDefines | 12743 | 1 | — | 0180-plot.js |
| boxKind | 12758 | 1 | — | 0180-plot.js |
| tRange | 12760 | 1 | — | 0180-plot.js |
| sampleCurve | 12762 | 27 | — | 0180-plot.js |
| marchCells | 12791 | 48 | — | 0180-plot.js |
| gridAxis | 12839 | 1 | — | 0180-plot.js |
| computeImplicit | 12841 | 50 | — | 0180-plot.js |
| implicitWindow | 12892 | 8 | — | 0180-plot.js |
| shownExpr | 12903 | 1 | — | 0180-plot.js |
| setItems | 12904 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12944 | 1 | — | 0190-sliders.js |
| sliderLetters | 12946 | 10 | — | 0190-sliders.js |
| withSliders | 12957 | 8 | — | 0190-sliders.js |
| sliderOf | 12968 | 9 | — | 0190-sliders.js |
| sliderSet | 12977 | 5 | — | 0190-sliders.js |
| sliderValues | 12982 | 5 | — | 0190-sliders.js |
| sliderShown | 12987 | 1 | — | 0190-sliders.js |
| sliderBox | 12990 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13118 | 22 | — | 0190-sliders.js |
| sliderGif | 13142 | 39 | — | 0190-sliders.js |
| frameWithBand | 13182 | 12 | — | 0190-sliders.js |
| closedCurve | 13196 | 6 | — | 0190-sliders.js |
| selfCrossings | 13208 | 35 | — | 0190-sliders.js |
| crossesItself | 13243 | 38 | — | 0190-sliders.js |
| overlapShare | 13284 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13320 | 1 | — | 0190-sliders.js |
| curveValue | 13321 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13337 | 23 | — | 0190-sliders.js |
| computeCurves | 13360 | 12 | — | 0190-sliders.js |
| curvesBox | 13373 | 8 | — | 0190-sliders.js |
| drawCurves | 13381 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13401 | 10 | — | 0190-sliders.js |
| openPlot | 13411 | 207 | — | 0190-sliders.js |
| openPlotWith | 13626 | 30 | — | 0190-sliders.js |
| askEngine | 13661 | 4 | — | 0190-sliders.js |
| askNumber | 13670 | 4 | — | 0190-sliders.js |
| askText | 13676 | 1 | — | 0190-sliders.js |
| withoutC | 13680 | 8 | — | 0190-sliders.js |
| applyPending | 13689 | 45 | — | 0190-sliders.js |
| compute | 13734 | 98 | — | 0190-sliders.js |
| autoView | 13832 | 50 | — | 0190-sliders.js |
| ctlRoom | 13883 | 4 | — | 0190-sliders.js |
| withoutRoom | 13888 | 5 | — | 0190-sliders.js |
| gifRoom | 13894 | 5 | — | 0190-sliders.js |
| niceStep | 13899 | 6 | — | 0190-sliders.js |
| engineNum | 13907 | 3 | — | 0190-sliders.js |
| fmt | 13911 | 7 | — | 0190-sliders.js |
| gridValues | 13920 | 8 | — | 0190-sliders.js |
| viewOk | 13929 | 4 | — | 0190-sliders.js |
| draw | 13933 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14044 | 27 | — | 0190-sliders.js |
| shortValue | 14073 | 10 | — | 0190-sliders.js |
| zoom | 14083 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14114 | 134 | — | 0190-sliders.js |
| showPoint | 14248 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14274 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14322 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14323 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14328 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14344 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14348 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14349 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14364 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14393 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14403 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14424 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14476 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14480 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14481 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14487 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14498 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14509 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14519 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14545 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14561 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14582 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14589 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14596 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14615 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14635 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14648 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14677 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14682 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14695 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14705 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14725 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14748 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14754 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14761 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14780 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14811 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14823 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14836 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14838 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14843 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14849 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14850 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14852 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14853 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14860 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14871 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14899 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14967 | 62 | — | 0230-area.js |
| syncAreaBox | 15030 | 8 | — | 0230-area.js |
| setAreaOpen | 15040 | 11 | — | 0230-area.js |
| revToggled | 15053 | 11 | — | 0230-area.js |
| revFailed | 15072 | 6 | — | 0230-area.js |
| revLit | 15078 | 1 | — | 0230-area.js |
| revTo3d | 15079 | 25 | — | 0230-area.js |
| revHint | 15106 | 13 | — | 0230-area.js |
| revReady | 15121 | 7 | — | 0230-area.js |
| buildShapes | 15132 | 27 | — | 0230-area.js |
| buildShapes2d | 15159 | 1 | — | 0230-area.js |
| drawShape2d | 15162 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15174 | 23 | — | 0230-area.js |
| areaG | 15197 | 1 | — | 0230-area.js |
| areaTyped | 15201 | 1 | — | 0230-area.js |
| areaPairChanged | 15202 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15274 | 16 | — | 0230-area.js |
| findCrossings | 15294 | 35 | — | 0230-area.js |
| crossingsOver | 15332 | 12 | — | 0230-area.js |
| niceNumber | 15346 | 14 | — | 0230-area.js |
| short | 15360 | 1 | — | 0230-area.js |
| numberPart | 15362 | 4 | — | 0230-area.js |
| splitRoots | 15367 | 8 | — | 0230-area.js |
| computeArea | 15378 | 11 | — | 0230-area.js |
| areaNotDrawn | 15390 | 10 | — | 0230-area.js |
| areaKey | 15401 | 4 | — | 0230-area.js |
| showAreaMode | 15405 | 7 | — | 0230-area.js |
| setAreaMode | 15412 | 11 | — | 0230-area.js |
| revealArea | 15424 | 9 | — | 0230-area.js |
| computeAreaOnly | 15434 | 75 | — | 0230-area.js |
| seriesY | 15511 | 11 | — | 0230-area.js |
| drawArea | 15522 | 88 | — | 0230-area.js |
| fmtK | 15611 | 5 | — | 0230-area.js |
| revState | 15617 | 4 | — | 0230-area.js |
| revUndoable | 15621 | 12 | — | 0230-area.js |
| revRestore | 15633 | 7 | — | 0230-area.js |
| revOpen | 15641 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15660 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15661 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15663 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15668 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15680 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15683 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15698 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15732 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15739 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15747 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15768 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15778 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15782 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15837 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15839 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15977 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16004 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16087 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16233 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16265 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16278 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16294 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16295 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16297 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16309 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16322 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16329 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16333 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16344 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16550 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16567 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16732 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16750 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16753 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16777 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16797 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16804 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16829 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16842 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16908 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17021 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17056 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17069 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17099 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17121 | 1 | — | 0260-volume.js |
| shapeTo3d | 17123 | 7 | — | 0260-volume.js |
| buildVolume3d | 17130 | 143 | — | 0260-volume.js |
| volumeAuto | 17275 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17287 | 6 | — | 0260-volume.js |
| drawSphere | 17295 | 26 | — | 0260-volume.js |
| clearVolume | 17322 | 8 | — | 0260-volume.js |
| setVolumeShade | 17332 | 15 | — | 0260-volume.js |
| solidNow | 17355 | 7 | — | 0260-volume.js |
| showSolidValues | 17362 | 17 | — | 0260-volume.js |
| solidRefresh | 17380 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17385 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17392 | 30 | — | 0260-volume.js |
| volumeSetup | 17423 | 10 | — | 0260-volume.js |
| realRegion | 17443 | 10 | — | 0260-volume.js |
| findRealRegion | 17453 | 58 | — | 0260-volume.js |
| signChanges | 17512 | 9 | — | 0260-volume.js |
| polar | 17521 | 1 | — | 0260-volume.js |
| regionExpr | 17524 | 6 | — | 0260-volume.js |
| regionNumeric | 17532 | 10 | — | 0260-volume.js |
| regionDigits | 17543 | 1 | — | 0260-volume.js |
| regionExact | 17549 | 1 | — | 0260-volume.js |
| regionIntegral | 17552 | 9 | — | 0260-volume.js |
| aboutValue | 17562 | 1 | — | 0260-volume.js |
| computeVolume | 17565 | 32 | — | 0260-volume.js |
| encOffer | 17600 | 9 | — | 0260-volume.js |
| computeSurface | 17611 | 64 | — | 0260-volume.js |
| encD | 17698 | 1 | — | 0260-volume.js |
| encGrid | 17700 | 5 | — | 0260-volume.js |
| encParts | 17706 | 22 | — | 0260-volume.js |
| encEdge | 17730 | 14 | — | 0260-volume.js |
| nearSimples | 17745 | 12 | — | 0260-volume.js |
| nearSimple | 17757 | 1 | — | 0260-volume.js |
| shiftSq | 17759 | 1 | — | 0260-volume.js |
| encValues | 17761 | 1 | — | 0260-volume.js |
| encRound | 17763 | 39 | — | 0260-volume.js |
| encRect | 17804 | 33 | — | 0260-volume.js |
| encSum | 17839 | 28 | — | 0260-volume.js |
| encNumeric | 17869 | 6 | — | 0260-volume.js |
| encText | 17876 | 12 | — | 0260-volume.js |
| encExpr | 17890 | 13 | — | 0260-volume.js |
| encIntegral | 17905 | 20 | — | 0260-volume.js |
| encRegion | 17928 | 34 | — | 0260-volume.js |
| computeEnclosed | 17963 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18053 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18054 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18067 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18079 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18100 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18102 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18202 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18275 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18292 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18292 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18294 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18301 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18316 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18324 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18330 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18364 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18374 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18386 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18470 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18476 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18485 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18557 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18559 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18568 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18593 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18624 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18690 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18710 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18723 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18734 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18735 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18741 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18791 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18792 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18798 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18822 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18831 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18862 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18869 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18872 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18879 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18897 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18901 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18925 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18932 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18937 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18938 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19122 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19135 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19185 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19193 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19209 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19243 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19261 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19262 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19269 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19275 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19287 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19292 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19307 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19326 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19347 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19397 | 10 | — | 0290-3d-plot-1.js |
| labText | 19408 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19411 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19412 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19423 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19438 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19443 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19462 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19477 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19506 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19508 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19510 | 1 | — | 0290-3d-plot-1.js |
| digits | 19512 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19522 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19526 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19533 | 29 | — | 0290-3d-plot-1.js |
| digText | 19563 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19572 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19574 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19576 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19580 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19592 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19672 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19681 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19697 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19704 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19877 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19904 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19933 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19954 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19966 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19979 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19992 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20050 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20053 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20082 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20160 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20191 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20232 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20277 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20284 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20290 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20299 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20304 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20310 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20311 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20312 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20316 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20317 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20318 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20326 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20378 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20402 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20459 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20489 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20520 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20544 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20551 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20606 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20613 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20824 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20843 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20886 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20889 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20890 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20892 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20896 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20902 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21017 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21066 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21086 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21221 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21234 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21291 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21412 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21577 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21620 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21820 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21841 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21843 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21854 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21873 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21904 | 1 | — | 0310-3d-plot-3.js |
| pp | 21906 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21909 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21916 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21926 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21933 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21971 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22011 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22019 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22026 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22056 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22058 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22065 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22082 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22096 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22171 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22286 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22356 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22385 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22438 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22463 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22522 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22534 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22786 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22790 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23573 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23586 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23607 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23638 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23861 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23870 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23871 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23877 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23883 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23895 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23908 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23941 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23955 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23975 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23998 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24022 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24043 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24058 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24078 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24104 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24114 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24138 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24151 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24177 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24714 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24720 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24722 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24741 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24799 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24803 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24809 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24817 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24829 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25033 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25036 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25039 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25040 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25041 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25067 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25074 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25086 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25095 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25115 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25138 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25144 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25148 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25167 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25205 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25249 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25283 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25285 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25286 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25292 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25294 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25306 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25319 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25331 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25342 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25361 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25374 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25396 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25403 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25415 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25420 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25465 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25493 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25508 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25545 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25613 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25833 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25858 | 14 | — | 0380-user-definitions.js |
| noteNames | 25873 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25892 | 8 | — | 0380-user-definitions.js |
| noArgument | 25901 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25902 | 27 | — | 0380-user-definitions.js |
| renameDef | 25933 | 9 | — | 0380-user-definitions.js |
| defsNow | 25943 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25949 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25965 | 1 | — | 0380-user-definitions.js |
| openDefs | 25966 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26110 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26118 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26137 | 9 | — | 0390-exchange-rates.js |
| openRates | 26146 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26180 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26190 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26191 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26200 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26211 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26221 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26265 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26286 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26298 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26311 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26324 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26325 | 28 | — | 0400-history-search-selection.js |
| selKey | 26358 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26359 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26383 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26408 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26416 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26445 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26453 | 12 | — | 0400-history-search-selection.js |
| selMore | 26465 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26538 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26543 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26555 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26556 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26572 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26581 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26606 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26631 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26645 | 7 | — | 0410-memory-keys.js |
| showMemory | 26652 | 9 | — | 0410-memory-keys.js |
| memOp | 26667 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26684 | 3 | — | 0410-memory-keys.js |
| memAdd | 26689 | 23 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26751 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26756 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26773 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26783 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26789 | 5 | — | 0420-what-is-new.js |
| closeNews | 26796 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26797 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26848 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26871 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26872 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26875 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26888 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26917 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26927 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26932 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26941 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26993 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27009 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27018 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27027 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27045 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27067 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27085 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27094 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27111 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27114 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27120 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27129 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27139 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27150 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27174 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27195 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27196 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27210 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27222 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27237 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27341 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27348 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27376 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27382 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27391 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27398 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27405 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27407 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27413 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27418 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27423 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27424 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27425 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27434 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27439 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27450 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27457 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27481 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27484 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27501 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27532 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27539 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27542 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27545 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27549 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27560 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27579 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27798 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27816 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27818 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27826 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27829 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27838 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27845 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27852 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27880 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27881 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27885 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27897 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27911 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27973 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28006 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28094 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28107 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28140 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28204 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28206 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28244 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28275 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28297 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28356 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28366 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28376 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28474 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28548 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28597 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28671 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28711 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28717 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28775 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28784 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28804 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28805 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28812 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28858 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28873 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28877 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28883 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28889 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28935 | 1 | — | 0450-conversion.js |
| fuelFrom | 28936 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28939 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28958 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28960 | 5 | — | 0460-statistics-1.js |
| statNum | 28966 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28981 | 5 | — | 0460-statistics-1.js |
| statVal | 28990 | 4 | — | 0460-statistics-1.js |
| statPlain | 29002 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29013 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29025 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29037 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29050 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29057 | 4 | — | 0460-statistics-1.js |
| statMedian | 29067 | 1 | — | 0460-statistics-1.js |
| statSum | 29071 | 5 | — | 0460-statistics-1.js |
| statOne | 29077 | 17 | — | 0460-statistics-1.js |
| allSame | 29097 | 1 | — | 0460-statistics-1.js |
| statLine | 29100 | 17 | — | 0460-statistics-1.js |
| statR2 | 29119 | 10 | — | 0460-statistics-1.js |
| statModels | 29130 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29249 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29262 | 20 | — | 0460-statistics-1.js |
| slipKey | 29310 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29312 | 155 | — | 0460-statistics-1.js |
| importDecode | 29482 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29499 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29520 | 7 | — | 0460-statistics-1.js |
| importParse | 29528 | 33 | — | 0460-statistics-1.js |
| importFailText | 29561 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29572 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29587 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29662 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29686 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29692 | 2 | — | 0460-statistics-1.js |
| noteWord | 29696 | 1 | — | 0460-statistics-1.js |
| noteUses | 29698 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29712 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30386 | 9 | — | 0460-statistics-1.js |
| DISTS | 30396 | 7 | — | 0460-statistics-1.js |
| distCheck | 30405 | 7 | — | 0460-statistics-1.js |
| distPdf | 30413 | 14 | — | 0460-statistics-1.js |
| distMoments | 30448 | 7 | — | 0470-statistics-2.js |
| distRange | 30455 | 8 | — | 0470-statistics-2.js |
| distExpr | 30469 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30486 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30529 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30557 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30573 | 8 | — | 0470-statistics-2.js |
| tickNum | 30581 | 1 | — | 0470-statistics-2.js |
| binStep | 30585 | 10 | — | 0470-statistics-2.js |
| statPoly | 30596 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30617 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30619 | 1 | — | 0470-statistics-2.js |
| statsNow | 30625 | 1 | — | 0470-statistics-2.js |
| statsWith | 30632 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30644 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30667 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30681 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31419 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31806 | 1 | — | 0480-tools-1.js |
| toolMatches | 31807 | 6 | — | 0480-tools-1.js |
| toolTexts | 31818 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31831 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31840 | 4 | — | 0480-tools-1.js |
| toolMoment | 31849 | 1 | — | 0480-tools-1.js |
| toolCopy | 31850 | 1 | — | 0480-tools-1.js |
| toolKeep | 31851 | 1 | — | 0480-tools-1.js |
| toolMemo | 31853 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31854 | 1 | — | 0480-tools-1.js |
| itApi | 31855 | 8 | — | 0480-tools-1.js |
| loadCAD | 31864 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31870 | 4 | — | 0480-tools-1.js |
| cadApi | 31874 | 12 | — | 0480-tools-1.js |
| openCAD | 31886 | 4 | — | 0480-tools-1.js |
| pickCad | 31892 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31917 | 8 | — | 0480-tools-1.js |
| cadArrived | 31925 | 26 | — | 0480-tools-1.js |
| loadAR | 31952 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31955 | 4 | — | 0480-tools-1.js |
| arApi | 31961 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31968 | 3 | — | 0480-tools-1.js |
| loadTech | 31974 | 4 | — | 0480-tools-1.js |
| jsonOf | 31978 | 1 | — | 0480-tools-1.js |
| techApi | 31979 | 23 | — | 0480-tools-1.js |
| openTech | 32002 | 3 | — | 0480-tools-1.js |
| addToolLine | 32007 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32021 | 1 | — | 0480-tools-1.js |
| itKindOf | 32026 | 15 | — | 0480-tools-1.js |
| itWork | 32041 | 4 | — | 0480-tools-1.js |
| itPreview | 32046 | 8 | — | 0480-tools-1.js |
| itCommit | 32055 | 8 | — | 0480-tools-1.js |
| updateItBand | 32066 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32082 | 3 | — | 0480-tools-1.js |
| useTool | 32085 | 11 | — | 0480-tools-1.js |
| toolRow | 32096 | 5 | — | 0480-tools-1.js |
| openTools | 32101 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32167 | 2 | — | 0480-tools-1.js |
| PV | 32170 | 23 | — | 0480-tools-1.js |
| PHYS | 32195 | 144 | — | 0480-tools-1.js |
| sigDigits | 32340 | 8 | — | 0480-tools-1.js |
| sigRound | 32350 | 13 | — | 0480-tools-1.js |
| unitShow | 32364 | 1 | — | 0480-tools-1.js |
| supNum | 32365 | 1 | — | 0480-tools-1.js |
| unitDim | 32368 | 8 | — | 0480-tools-1.js |
| physValue | 32378 | 15 | — | 0480-tools-1.js |
| physParse | 32394 | 6 | — | 0480-tools-1.js |
| physSolve | 32401 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32442 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 32637 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32638 | 1 | — | 0480-tools-1.js |
| prRng | 32641 | 5 | — | 0480-tools-1.js |
| prGcd | 32646 | 1 | — | 0480-tools-1.js |
| prQ | 32647 | 1 | — | 0480-tools-1.js |
| prQtext | 32648 | 1 | — | 0480-tools-1.js |
| prPoly | 32651 | 9 | — | 0480-tools-1.js |
| prMake | 32661 | 75 | — | 0480-tools-1.js |
| prSteps | 32737 | 1 | — | 0480-tools-1.js |
| prAsk | 32738 | 6 | — | 0480-tools-1.js |
| prAnswer | 32745 | 8 | — | 0480-tools-1.js |
| prParts | 32754 | 7 | — | 0480-tools-1.js |
| prJudge | 32762 | 23 | — | 0480-tools-1.js |
| prHint | 32786 | 11 | — | 0480-tools-1.js |
| prRedo | 32797 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32798 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32799 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32803 | 2 | — | 0480-tools-1.js |
| prIsIT | 32805 | 1 | — | 0480-tools-1.js |
| prSub | 32806 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32807 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32808 | 76 | — | 0480-tools-1.js |
| prAskIT | 32884 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32910 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32922 | 18 | — | 0480-tools-1.js |
| prHintIT | 32941 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32969 | 32 | — | 0480-tools-1.js |
| itGoName | 33117 | 6 | — | 0490-tools-2.js |
| itGo | 33123 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33128 | 23 | — | 0490-tools-2.js |
| openITIndex | 33151 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33165 | 13 | — | 0490-tools-2.js |
| prPrint | 33178 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33188 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33298 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33382 | 1 | — | 0490-tools-2.js |
| cardOf | 33391 | 1 | — | 0490-tools-2.js |
| levelName | 33392 | 1 | — | 0490-tools-2.js |
| openLearn | 33393 | 30 | — | 0490-tools-2.js |
| cardGraph | 33424 | 34 | — | 0490-tools-2.js |
| cardExample | 33462 | 18 | — | 0490-tools-2.js |
| cardSection | 33480 | 1 | — | 0490-tools-2.js |
| symLearned | 33497 | 1 | — | 0490-tools-2.js |
| symDictInto | 33498 | 26 | — | 0490-tools-2.js |
| symExample | 33528 | 7 | — | 0490-tools-2.js |
| symSlider | 33536 | 25 | — | 0490-tools-2.js |
| openSymCard | 33562 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33589 | 33 | — | 0490-tools-2.js |
| openCard | 33623 | 34 | — | 0490-tools-2.js |
| autoArgs | 33658 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33668 | 27 | — | 0490-tools-2.js |
| keyWhere | 33699 | 8 | — | 0490-tools-2.js |
| howShown | 33707 | 1 | — | 0490-tools-2.js |
| howGo | 33708 | 1 | — | 0490-tools-2.js |
| howRow | 33709 | 9 | — | 0490-tools-2.js |
| cardForLine | 33719 | 24 | — | 0490-tools-2.js |
| cardKeys | 33744 | 1 | — | 0490-tools-2.js |
| cardHow | 33749 | 7 | — | 0490-tools-2.js |
| lsE | 33757 | 1 | — | 0490-tools-2.js |
| lsS | 33758 | 1 | — | 0490-tools-2.js |
| ownText | 33760 | 1 | — | 0490-tools-2.js |
| lessonFill | 33771 | 10 | — | 0490-tools-2.js |
| prHow | 33783 | 1 | — | 0490-tools-2.js |
| unitSheet | 33786 | 10 | — | 0490-tools-2.js |
| newestLine | 33799 | 1 | — | 0490-tools-2.js |
| openToolId | 33800 | 1 | — | 0490-tools-2.js |
| open3dTry | 33801 | 7 | — | 0490-tools-2.js |
| needLine | 33808 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33809 | 36 | — | 0490-tools-2.js |
| openAppCard | 33845 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33864 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33869 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33877 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33889 | 8 | — | 0500-lists.js |
| openLists | 33897 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33907 | 50 | — | 0500-lists.js |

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
| updateChips | 34433 | 11 | — | 0520-settings.js |
| fitBar | 34450 | 8 | — | 0520-settings.js |
| fitEntry | 34472 | 12 | — | 0520-settings.js |
| fieldInSight | 34485 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34495 | 10 | — | 0520-settings.js |
| precisionSheet | 34506 | 14 | — | 0520-settings.js |
| cycle | 34520 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34546 | 5 | — | 0530-about.js |
| shareApp | 34552 | 6 | — | 0530-about.js |
| sendFeedback | 34560 | 9 | — | 0530-about.js |
| openAbout | 34569 | 51 | — | 0530-about.js |
| loadLicenses | 34621 | 10 | — | 0530-about.js |
| openLicenses | 34631 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34661 | 1 | — | 0540-pro.js |
| proPrompt | 34667 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34704 | 5 | — | 0540-pro.js |
| openTerms | 34712 | 1 | — | 0540-pro.js |
| cautionLine | 34718 | 4 | — | 0540-pro.js |
| joinSentences | 34723 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34728 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34740 | 1 | — | 0540-pro.js |
| PRO_LINE | 34742 | 24 | — | 0540-pro.js |
| PRO_INFO | 34767 | 32 | — | 0540-pro.js |
| proFeatures | 34803 | 7 | — | 0540-pro.js |
| proIco | 34833 | 6 | — | 0540-pro.js |
| freeFeatures | 34840 | 6 | — | 0540-pro.js |
| openPro | 34846 | 7 | — | 0540-pro.js |
| proStrip | 34857 | 18 | — | 0540-pro.js |
| fillPro | 34875 | 78 | — | 0540-pro.js |
| buyPro | 34953 | 4 | — | 0540-pro.js |
| restorePro | 34957 | 5 | — | 0540-pro.js |
| proChanged | 34963 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34979 | 30 | — | 0550-export.js |
| plainNumber | 35014 | 4 | — | 0550-export.js |
| clearHistImport | 35026 | 4 | histImport | 0550-export.js |
| importHistory | 35030 | 6 | histImport | 0550-export.js |
| csvContext | 35051 | 6 | — | 0550-export.js |
| readContext | 35057 | 13 | — | 0550-export.js |
| mapSnapshot | 35070 | 1 | — | 0550-export.js |
| fitFormOk | 35075 | 1 | — | 0550-export.js |
| histArith | 35076 | 1 | — | 0550-export.js |
| histValueOk | 35077 | 1 | — | 0550-export.js |
| saysExact | 35080 | 1 | — | 0550-export.js |
| keptValueOk | 35081 | 1 | — | 0550-export.js |
| histDec | 35089 | 1 | — | 0550-export.js |
| histKindCell | 35097 | 1 | — | 0550-export.js |
| histValueCell | 35104 | 1 | — | 0550-export.js |
| histSolFits | 35107 | 9 | — | 0550-export.js |
| histValueFits | 35119 | 21 | — | 0550-export.js |
| histToolFromFile | 35144 | 15 | — | 0550-export.js |
| exprForm | 35163 | 1 | — | 0550-export.js |
| histKeyExpr | 35164 | 1 | — | 0550-export.js |
| histFromComma | 35166 | 7 | — | 0550-export.js |
| histFromFile | 35177 | 6 | — | 0550-export.js |
| histExprFromFile | 35186 | 4 | — | 0550-export.js |
| histMinute | 35192 | 1 | — | 0550-export.js |
| histFileSame | 35205 | 23 | — | 0550-export.js |
| histAnswerKey | 35231 | 6 | — | 0550-export.js |
| histSameLine | 35240 | 2 | — | 0550-export.js |
| renumberRead | 35246 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35261 | 6 | — | 0550-export.js |
| parseHistoryFile | 35268 | 91 | — | 0550-export.js |
| histCsvKey | 35384 | 1 | — | 0550-export.js |
| readHistoryFile | 35393 | 85 | histPinned | 0550-export.js |
| historyFileText | 35482 | 1 | — | 0550-export.js |
| exportHistory | 35485 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35521 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35529 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35539 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35545 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35554 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35572 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35602 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35625 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35632 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35667 | 7 | — | 0570-back-pause.js |
| resetKeys | 35678 | 5 | — | 0570-back-pause.js |
| resetSheet | 35683 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35708 | 12 | — | 0570-back-pause.js |
| undoReady | 35722 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35726 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35728 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35731 | 7 | — | 0570-back-pause.js |
| resetAll | 35738 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35768 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35777 | 23 | — | 0570-back-pause.js |
| defsOf | 35800 | 1 | — | 0570-back-pause.js |
| namesGone | 35802 | 10 | — | 0570-back-pause.js |
| putBackLater | 35815 | 7 | — | 0570-back-pause.js |
| lostSheet | 35824 | 10 | — | 0570-back-pause.js |
| resetUndo | 35834 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35895 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35904 | 4 | — | 0570-back-pause.js |
| plainObj | 35908 | 1 | — | 0570-back-pause.js |
| keptInner | 35910 | 1 | — | 0570-back-pause.js |
| nameOk | 35912 | 1 | — | 0570-back-pause.js |
| textOk | 35913 | 1 | — | 0570-back-pause.js |
| defVarOk | 35914 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35915 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35918 | 2 | — | 0570-back-pause.js |
| backupValue | 35921 | 57 | — | 0570-back-pause.js |
| backupCheck | 35981 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36030 | 4 | — | 0570-back-pause.js |
| utf8Size | 36055 | 10 | — | 0570-back-pause.js |
| megabytes | 36065 | 1 | — | 0570-back-pause.js |
| groupedInt | 36066 | 1 | — | 0570-back-pause.js |
| backupOver | 36068 | 35 | — | 0570-back-pause.js |
| backupData | 36104 | 24 | — | 0570-back-pause.js |
| backupExport | 36128 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36165 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36179 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36197 | 13 | — | 0570-back-pause.js |
| backupArrived | 36211 | 7 | — | 0570-back-pause.js |
| backupSheet | 36219 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36249 | 1 | — | 0570-back-pause.js |
| defineEach | 36251 | 12 | — | 0570-back-pause.js |
| backupApply | 36263 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36314 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36315 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36348 | 3 | — | 0580-boot.js |
| activeSkin | 36351 | 1 | — | 0580-boot.js |
| skinFace | 36353 | 6 | — | 0580-boot.js |
| openSettingAt | 36360 | 8 | — | 0580-boot.js |
| openThemes | 36369 | 5 | — | 0580-boot.js |
| closeSkinTip | 36379 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36380 | 21 | skinTip | 0580-boot.js |
| tellBars | 36404 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36414 | 7 | — | 0580-boot.js |
| addKeyHint | 36422 | 4 | — | 0580-boot.js |
| syncKeyHints | 36426 | 6 | — | 0580-boot.js |
| fitKeyHints | 36434 | 13 | — | 0580-boot.js |
| applyTheme | 36448 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36479 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36503 | 20 | — | 0580-boot.js |
| chooseLanguage | 36526 | 5 | — | 0580-boot.js |
| langAutoLabel | 36532 | 5 | — | 0580-boot.js |
| langAutoNote | 36537 | 1 | — | 0580-boot.js |
| setLanguage | 36538 | 25 | — | 0580-boot.js |
| boot | 36587 | 28 | — | 0580-boot.js |
| startupMark | 36620 | 8 | — | 0580-boot.js |
| startEngine | 36628 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
