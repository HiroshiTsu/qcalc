# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,701、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22852 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30682 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29711 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24239 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5150 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22596 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25675 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27567 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34194 | 205 | settings | 0520-settings.js |
| openPlot | 13486 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16405 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24891 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21682 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32442 | 193 | tools | 0480-tools-1.js |
| openWhole | 8928 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19000 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31420 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20675 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19766 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16628 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21474 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29311 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11233 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25992 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32196 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17191 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16150 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15903 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14189 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21148 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11395 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1686 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2677 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27801 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1560 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10658 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1693 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2183 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2418 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26166 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8058 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2642 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26294 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29584 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1690 | 46 | 2 | keepLine, releaseKept |
| histSel | 1668 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1695 | 7 | 2 | liveCell, liveCellOff |
| page | 1977 | 7 | 2 | setPage, settingsChanged |
| sugData | 12309 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36329 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1668 | 4 | 2 | closeNews, showNews |
| memory | 1670 | 4 | 2 | memAdd, memOp |
| fromBand | 1696 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5127 | 3 | 2 | commit, commitWork |
| stopping | 5127 | 3 | 2 | commit, commitWork |
| skinTip | 36394 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1668 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1695 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1766 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1694 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5127 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11768 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12309 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35015 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 80 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3237 | 11 | 1 | startEngine |
| ansNos | 1577 | 8 | 1 | setAnsNos |
| PRO | 1126 | 6 | 1 | proChanged |
| keysFolded | 2227 | 6 | 1 | foldKeys |
| dualKeys | 2183 | 5 | 1 | applyDualKeys |
| histTouching | 1709 | 4 | 1 | histTouchEnd |
| rpnKeys | 2136 | 4 | 1 | buildKeypad |
| digitsSeen | 27011 | 4 | 1 | digitsMark |
| histReveal | 1699 | 3 | 1 | revealHistLine |
| pinch | 1826 | 3 | 1 | bindPinch |
| engineName | 34528 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1694 | 2 | 1 | showPreview |
| progEl | 2355 | 2 | 1 | progBand |
| previewTimer | 3237 | 2 | 1 | exprChanged |
| busyTimer | 5127 | 2 | 1 | commitWork |
| flashTimer | 5424 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 755 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 553 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 733 | 1 | — | 0040-settings.js |
| clampText | 734 | 1 | — | 0040-settings.js |
| textFactor | 735 | 1 | — | 0040-settings.js |
| textScale | 736 | 1 | — | 0040-settings.js |
| histScale | 737 | 1 | — | 0040-settings.js |
| wrapMode | 745 | 1 | — | 0040-settings.js |
| wrapChars | 746 | 1 | — | 0040-settings.js |
| applyWrap | 747 | 5 | — | 0040-settings.js |
| applyTextSize | 756 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 772 | 5 | refitT | 0040-settings.js |
| setTextFactor | 779 | 8 | — | 0040-settings.js |
| saveSettings | 837 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 857 | 4 | — | 0050-number-format.js |
| localeFormat | 864 | 11 | — | 0050-number-format.js |
| groupLike | 882 | 14 | — | 0050-number-format.js |
| applyNumFmt | 897 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 929 | 14 | — | 0050-number-format.js |
| isDigit | 943 | 1 | — | 0050-number-format.js |
| ungroupDots | 949 | 5 | — | 0050-number-format.js |
| toInternal | 954 | 10 | — | 0050-number-format.js |
| basedPoint | 965 | 1 | — | 0050-number-format.js |
| toDisplay | 967 | 8 | — | 0050-number-format.js |
| mathSource | 992 | 13 | — | 0050-number-format.js |
| commaMath | 1006 | 17 | — | 0050-number-format.js |
| decSign | 1024 | 1 | — | 0050-number-format.js |
| digitSpaces | 1036 | 22 | — | 0050-number-format.js |
| groupedRun | 1061 | 11 | — | 0050-number-format.js |
| barsProblem | 1075 | 5 | — | 0050-number-format.js |
| formatProblem | 1081 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1127 | 8 | — | 0060-pro.js |
| proOffered | 1135 | 1 | — | 0060-pro.js |
| hasPro | 1136 | 1 | — | 0060-pro.js |
| proGate | 1207 | 6 | — | 0060-pro.js |
| maxPrecision | 1213 | 1 | — | 0060-pro.js |
| try3dLeft | 1223 | 4 | — | 0060-pro.js |
| can3d | 1227 | 1 | — | 0060-pro.js |
| may3d | 1229 | 1 | — | 0060-pro.js |
| open3dOk | 1231 | 6 | — | 0060-pro.js |
| startTry3d | 1237 | 6 | — | 0060-pro.js |
| endTry3d | 1244 | 7 | — | 0060-pro.js |
| showTry3d | 1251 | 1 | — | 0060-pro.js |
| trycadLeft | 1256 | 1 | — | 0060-pro.js |
| trycadMark | 1260 | 1 | — | 0060-pro.js |
| trycadWasOn | 1261 | 1 | — | 0060-pro.js |
| cadOk | 1262 | 12 | — | 0060-pro.js |
| endTrycad | 1274 | 6 | — | 0060-pro.js |
| left3d | 1282 | 6 | — | 0060-pro.js |
| reviewApi | 1312 | 4 | — | 0060-pro.js |
| reviewRec | 1316 | 1 | — | 0060-pro.js |
| installTime | 1324 | 6 | — | 0060-pro.js |
| reviewWhy | 1331 | 22 | — | 0060-pro.js |
| reviewMoment | 1354 | 6 | — | 0060-pro.js |
| askReview | 1360 | 6 | — | 0060-pro.js |
| reviewNote | 1366 | 1 | — | 0060-pro.js |
| noteUse | 1372 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1377 | 9 | — | 0060-pro.js |
| reviewDone | 1387 | 7 | — | 0060-pro.js |
| decimalsOnly | 1401 | 1 | — | 0060-pro.js |
| optsFor | 1402 | 4 | — | 0060-pro.js |
| addNotes | 1409 | 4 | — | 0060-pro.js |
| exactBeside | 1416 | 4 | — | 0060-pro.js |
| plainerForms | 1420 | 17 | — | 0060-pro.js |
| engineOpts | 1437 | 7 | — | 0060-pro.js |
| timeLimit | 1467 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1485 | 14 | — | 0070-history.js |
| histLineCheck | 1525 | 16 | — | 0070-history.js |
| validAnsNo | 1541 | 1 | — | 0070-history.js |
| histNoOf | 1559 | 1 | — | 0070-history.js |
| numberLines | 1562 | 6 | histNo | 0070-history.js |
| ansSkip | 1576 | 1 | — | 0070-history.js |
| setAnsNos | 1585 | 4 | ansNos | 0070-history.js |
| ansOf | 1591 | 13 | — | 0070-history.js |
| ansFollowHistory | 1606 | 12 | — | 0070-history.js |
| ansNowIndex | 1619 | 6 | — | 0070-history.js |
| toAsk | 1640 | 1 | — | 0070-history.js |
| askUses | 1641 | 16 | — | 0070-history.js |
| saveHistoryNow | 1658 | 1 | — | 0070-history.js |
| trimHistory | 1661 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1720 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1726 | 1 | — | 0080-elements-1.js |
| histUser | 1727 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1728 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1754 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1769 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1780 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1802 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1808 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1827 | 1 | — | 0080-elements-1.js |
| pinchApply | 1830 | 9 | — | 0080-elements-1.js |
| freezeLong | 1843 | 9 | — | 0080-elements-1.js |
| thawLong | 1852 | 1 | — | 0080-elements-1.js |
| bindPinch | 1853 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1963 | 1 | — | 0080-elements-1.js |
| makeKey | 2002 | 44 | — | 0080-elements-1.js |
| bindPress | 2049 | 26 | — | 0080-elements-1.js |
| openVarPop | 2078 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2092 | 1 | — | 0080-elements-1.js |
| symPage | 2096 | 23 | — | 0080-elements-1.js |
| symFields | 2120 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2137 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2185 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2208 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2209 | 12 | — | 0080-elements-1.js |
| foldKeys | 2228 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2244 | 35 | — | 0080-elements-1.js |
| setPage | 2279 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2292 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2305 | 9 | — | 0080-elements-1.js |
| progOn | 2325 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2326 | 4 | — | 0080-elements-1.js |
| progType | 2331 | 7 | — | 0080-elements-1.js |
| progInt | 2339 | 5 | — | 0080-elements-1.js |
| progParts | 2344 | 11 | — | 0080-elements-1.js |
| progBand | 2356 | 10 | progEl | 0080-elements-1.js |
| progSave | 2366 | 1 | — | 0080-elements-1.js |
| rpnClean | 2382 | 9 | — | 0080-elements-1.js |
| rpnItem | 2392 | 8 | — | 0080-elements-1.js |
| rpnLine | 2401 | 1 | — | 0080-elements-1.js |
| rpnFill | 2403 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2410 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2417 | 1 | — | 0080-elements-1.js |
| rpnSave | 2419 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2420 | 1 | — | 0080-elements-1.js |
| rpnKey | 2424 | 7 | — | 0080-elements-1.js |
| rpnArg | 2434 | 14 | — | 0080-elements-1.js |
| rpnWork | 2451 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2461 | 1 | — | 0080-elements-1.js |
| rpnTake | 2462 | 15 | — | 0080-elements-1.js |
| rpnOp | 2477 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2502 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2513 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2524 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2530 | 7 | — | 0080-elements-1.js |
| rpnShown | 2541 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2554 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2585 | 6 | — | 0080-elements-1.js |
| progRefresh | 2592 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2597 | 37 | — | 0080-elements-1.js |
| offerUndo | 2643 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2648 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2666 | 8 | — | 0080-elements-1.js |
| tgt | 2678 | 1 | — | 0080-elements-1.js |
| targetChanged | 2679 | 1 | — | 0080-elements-1.js |
| boxSelected | 2681 | 1 | — | 0080-elements-1.js |
| insert | 2682 | 32 | — | 0080-elements-1.js |
| naturalKey | 2719 | 17 | — | 0080-elements-1.js |
| naturalMove | 2738 | 11 | — | 0080-elements-1.js |
| mlOn | 2756 | 1 | — | 0080-elements-1.js |
| mlSetup | 2767 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2796 | 1 | — | 0080-elements-1.js |
| mlFromField | 2799 | 12 | — | 0080-elements-1.js |
| mlChanged | 2812 | 12 | — | 0080-elements-1.js |
| mlWords | 2825 | 5 | — | 0080-elements-1.js |
| mlTeX | 2835 | 15 | — | 0080-elements-1.js |
| mlInsert | 2851 | 11 | — | 0080-elements-1.js |
| mlAction | 2863 | 9 | — | 0080-elements-1.js |
| action | 2872 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2962 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3080 | 14 | — | 0080-elements-1.js |
| autosize | 3094 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3116 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3123 | 15 | — | 0080-elements-1.js |
| revealX | 3138 | 15 | — | 0080-elements-1.js |
| focusExpr | 3153 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3171 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3204 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3220 | 7 | — | 0090-elements-2.js |
| normalizeField | 3227 | 7 | — | 0090-elements-2.js |
| noteField | 3244 | 9 | — | 0090-elements-2.js |
| stepField | 3253 | 13 | — | 0090-elements-2.js |
| syncTyping | 3268 | 1 | — | 0090-elements-2.js |
| exprChanged | 3269 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3290 | 1 | — | 0090-elements-2.js |
| asRead | 3291 | 1 | — | 0090-elements-2.js |
| treeProblem | 3293 | 16 | — | 0090-elements-2.js |
| isOpen | 3310 | 1 | — | 0090-elements-2.js |
| updateMathView | 3314 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3344 | 8 | — | 0090-elements-2.js |
| mathMarks | 3355 | 9 | — | 0090-elements-2.js |
| naturalSource | 3367 | 8 | — | 0090-elements-2.js |
| revealAt | 3375 | 10 | — | 0090-elements-2.js |
| revealIn | 3386 | 5 | — | 0090-elements-2.js |
| inputNotes | 3423 | 74 | — | 0090-elements-2.js |
| withNotes | 3499 | 10 | — | 0090-elements-2.js |
| previewFor | 3511 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3536 | 9 | — | 0090-elements-2.js |
| previewRefs | 3548 | 9 | — | 0090-elements-2.js |
| runPreview | 3557 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3594 | 16 | — | 0090-elements-2.js |
| shownText | 3611 | 6 | — | 0090-elements-2.js |
| displayResult | 3617 | 6 | — | 0090-elements-2.js |
| copyResultText | 3625 | 5 | — | 0090-elements-2.js |
| latexOf | 3633 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3667 | 20 | — | 0090-elements-2.js |
| ungroupText | 3689 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3695 | 4 | — | 0090-elements-2.js |
| resultText | 3699 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3710 | 40 | — | 0090-elements-2.js |
| supText | 3763 | 1 | — | 0090-elements-2.js |
| topApprox | 3765 | 13 | — | 0090-elements-2.js |
| resultLines | 3779 | 7 | — | 0090-elements-2.js |
| hasUnits | 3787 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3793 | 7 | — | 0090-elements-2.js |
| numberNodes | 3803 | 41 | — | 0090-elements-2.js |
| plainInto | 3845 | 14 | — | 0090-elements-2.js |
| groupText | 3865 | 14 | — | 0090-elements-2.js |
| mathWords | 3883 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3947 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3978 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4015 | 7 | — | 0090-elements-2.js |
| showResult | 4022 | 20 | — | 0090-elements-2.js |
| showReply | 4042 | 1 | — | 0090-elements-2.js |
| fitLines | 4045 | 27 | — | 0090-elements-2.js |
| isMathWord | 4075 | 1 | — | 0090-elements-2.js |
| mathResult | 4078 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4219 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4220 | 6 | — | 0090-elements-2.js |
| localMessage | 4226 | 13 | — | 0090-elements-2.js |
| sayable | 4247 | 1 | — | 0090-elements-2.js |
| POLE | 4248 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4249 | 1 | — | 0090-elements-2.js |
| typedCall | 4251 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4255 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4266 | 1 | — | 0100-giac-1.js |
| casKind | 4270 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4275 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4285 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4286 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4295 | 7 | — | 0100-giac-1.js |
| casHint | 4303 | 13 | — | 0100-giac-1.js |
| casLoad | 4319 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4323 | 9 | — | 0100-giac-1.js |
| casFailText | 4334 | 1 | — | 0100-giac-1.js |
| casPlain | 4341 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4342 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4347 | 6 | — | 0100-giac-1.js |
| casSame | 4355 | 5 | — | 0100-giac-1.js |
| casNum | 4376 | 6 | — | 0100-giac-1.js |
| casClose | 4384 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4389 | 1 | — | 0100-giac-1.js |
| listOf | 4390 | 1 | — | 0100-giac-1.js |
| casCheck | 4391 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4498 | 5 | — | 0100-giac-1.js |
| casDefinite | 4508 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4560 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4590 | 21 | — | 0100-giac-1.js |
| topSplit | 4612 | 9 | — | 0100-giac-1.js |
| casAngled | 4626 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4632 | 12 | — | 0100-giac-1.js |
| casSigned | 4647 | 9 | — | 0100-giac-1.js |
| casTry | 4656 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4791 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4812 | 57 | — | 0100-giac-1.js |
| whyNone | 4870 | 6 | — | 0100-giac-1.js |
| topArgs | 4877 | 10 | — | 0100-giac-1.js |
| orderNote | 4891 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4894 | 1 | — | 0100-giac-1.js |
| engineForm | 4895 | 1 | — | 0100-giac-1.js |
| exactAgain | 4906 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4917 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4954 | 15 | — | 0100-giac-1.js |
| quantityName | 4969 | 1 | — | 0100-giac-1.js |
| dimText | 4971 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4983 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4988 | 25 | — | 0100-giac-1.js |
| showPreview | 5021 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5033 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5034 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5035 | 36 | — | 0100-giac-1.js |
| inchHint | 5074 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5085 | 1 | — | 0100-giac-1.js |
| symbolNote | 5088 | 20 | — | 0100-giac-1.js |
| inchNote | 5108 | 11 | — | 0100-giac-1.js |
| cutMessage | 5120 | 6 | — | 0100-giac-1.js |
| commit | 5138 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5150 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5418 | 1 | — | 0100-giac-1.js |
| keptStale | 5419 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5421 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5425 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5432 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5476 | 19 | — | 0100-giac-1.js |
| releaseKept | 5497 | 31 | kept | 0100-giac-1.js |
| keptCut | 5534 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5582 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5606 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5616 | 16 | — | 0100-giac-1.js |
| definitionMade | 5632 | 30 | — | 0100-giac-1.js |
| setInput | 5662 | 9 | — | 0100-giac-1.js |
| hasAns | 5677 | 1 | — | 0110-giac-2.js |
| ansResolved | 5678 | 13 | — | 0110-giac-2.js |
| ansAgain | 5696 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5720 | 7 | — | 0110-giac-2.js |
| announce | 5752 | 7 | — | 0110-giac-2.js |
| formBoxes | 5785 | 1 | — | 0110-giac-2.js |
| cfRow | 5787 | 1 | — | 0110-giac-2.js |
| cfCol | 5788 | 1 | — | 0110-giac-2.js |
| cfOp | 5789 | 1 | — | 0110-giac-2.js |
| cfBig | 5790 | 1 | — | 0110-giac-2.js |
| cfT | 5791 | 1 | — | 0110-giac-2.js |
| cfLbl | 5792 | 1 | — | 0110-giac-2.js |
| textWidth | 5892 | 1 | — | 0110-giac-2.js |
| cfTeX | 5894 | 1 | — | 0110-giac-2.js |
| renderTeX | 5895 | 4 | — | 0110-giac-2.js |
| scanBox | 5903 | 11 | — | 0110-giac-2.js |
| boxText | 5915 | 5 | — | 0110-giac-2.js |
| isName | 5920 | 1 | — | 0110-giac-2.js |
| asUnknown | 5923 | 5 | — | 0110-giac-2.js |
| formUnknown | 5931 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5933 | 9 | — | 0110-giac-2.js |
| formVar | 5943 | 5 | — | 0110-giac-2.js |
| formValue | 5948 | 10 | — | 0110-giac-2.js |
| eqNames | 5959 | 4 | — | 0110-giac-2.js |
| countEq | 5963 | 1 | — | 0110-giac-2.js |
| formProblems | 5965 | 36 | — | 0110-giac-2.js |
| formMissing | 6002 | 9 | — | 0110-giac-2.js |
| openForm | 6012 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6135 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6197 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6221 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6271 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6275 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6310 | 7 | — | 0110-giac-2.js |
| showCellPos | 6317 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6322 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6350 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6360 | 1 | — | 0110-giac-2.js |
| buildEquations | 6361 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6395 | 2 | — | 0110-giac-2.js |
| removeEquation | 6397 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6408 | 6 | — | 0110-giac-2.js |
| eqSide | 6415 | 5 | — | 0110-giac-2.js |
| solveExpr | 6420 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6434 | 4 | — | 0110-giac-2.js |
| closeForm | 6438 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6450 | 4 | — | 0110-giac-2.js |
| focusBox | 6457 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6466 | 11 | — | 0110-giac-2.js |
| formEnter | 6480 | 17 | — | 0110-giac-2.js |
| formChanged | 6497 | 68 | — | 0110-giac-2.js |
| revealResult | 6569 | 14 | — | 0110-giac-2.js |
| formInsert | 6584 | 17 | — | 0110-giac-2.js |
| formCalculate | 6601 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6634 | 8 | — | 0110-giac-2.js |
| formRestore | 6642 | 8 | — | 0110-giac-2.js |
| formRemember | 6651 | 19 | — | 0110-giac-2.js |
| keepDraft | 6673 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6678 | 5 | — | 0110-giac-2.js |
| formStep | 6684 | 14 | — | 0110-giac-2.js |
| formClear | 6698 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6709 | 23 | — | 0110-giac-2.js |
| matrixCells | 6733 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6743 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6756 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6773 | 11 | — | 0110-giac-2.js |
| pasteValue | 6786 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6794 | 10 | — | 0110-giac-2.js |
| pastedValues | 6805 | 12 | — | 0110-giac-2.js |
| pasteText | 6819 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6825 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6892 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6901 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6930 | 27 | — | 0110-giac-2.js |
| parseBlock | 6957 | 17 | — | 0110-giac-2.js |
| formPaste | 6974 | 42 | — | 0110-giac-2.js |
| splitTop | 7018 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7029 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7072 | 9 | — | 0110-giac-2.js |
| hasX | 7087 | 1 | — | 0110-giac-2.js |
| r6 | 7088 | 1 | — | 0110-giac-2.js |
| eqVars | 7089 | 4 | — | 0110-giac-2.js |
| formGraphable | 7093 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7113 | 12 | — | 0110-giac-2.js |
| around | 7125 | 1 | — | 0110-giac-2.js |
| pairText | 7126 | 1 | — | 0110-giac-2.js |
| formGraph | 7127 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7211 | 11 | — | 0120-giac-3.js |
| plotSystem | 7223 | 15 | — | 0120-giac-3.js |
| matrixRows | 7249 | 15 | — | 0120-giac-3.js |
| graphRoute | 7264 | 32 | — | 0120-giac-3.js |
| graphOf | 7296 | 23 | — | 0120-giac-3.js |
| graphLabel | 7320 | 2 | — | 0120-giac-3.js |
| plottable | 7327 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7336 | 1 | — | 0120-giac-3.js |
| beforeClose | 7338 | 4 | — | 0120-giac-3.js |
| selectBox | 7344 | 17 | — | 0120-giac-3.js |
| firstPart | 7363 | 5 | — | 0120-giac-3.js |
| referenceParts | 7381 | 1 | — | 0120-giac-3.js |
| referenceText | 7382 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7383 | 1 | — | 0120-giac-3.js |
| lineRefs | 7385 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7386 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7408 | 16 | — | 0120-giac-3.js |
| rowValue | 7454 | 7 | — | 0120-giac-3.js |
| insertText | 7464 | 8 | — | 0120-giac-3.js |
| wrapValue | 7472 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7486 | 7 | — | 0120-giac-3.js |
| roundHowText | 7494 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7500 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7525 | 4 | — | 0120-giac-3.js |
| wideDec | 7532 | 1 | — | 0120-giac-3.js |
| withZeros | 7534 | 5 | — | 0120-giac-3.js |
| sureZeros | 7540 | 9 | — | 0120-giac-3.js |
| halfUlp | 7550 | 6 | — | 0120-giac-3.js |
| keptValue | 7563 | 7 | — | 0120-giac-3.js |
| applyUnc | 7572 | 12 | — | 0120-giac-3.js |
| settlePM | 7588 | 1 | — | 0120-giac-3.js |
| settleUnc | 7593 | 22 | — | 0120-giac-3.js |
| pmRight | 7632 | 1 | — | 0120-giac-3.js |
| lossKind | 7633 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7648 | 1 | — | 0120-giac-3.js |
| lossFound | 7651 | 18 | — | 0120-giac-3.js |
| settleLoss | 7671 | 31 | — | 0120-giac-3.js |
| lossPreview | 7704 | 6 | — | 0120-giac-3.js |
| decParts | 7712 | 6 | — | 0120-giac-3.js |
| sigDigits | 7719 | 1 | — | 0120-giac-3.js |
| roundSig | 7721 | 12 | — | 0120-giac-3.js |
| decAgree | 7734 | 7 | — | 0120-giac-3.js |
| curPrecision | 7742 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7746 | 1 | — | 0120-giac-3.js |
| ansBack | 7762 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7780 | 1 | — | 0120-giac-3.js |
| bigGet | 7786 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7789 | 1 | — | 0120-giac-3.js |
| bigTried | 7790 | 1 | — | 0120-giac-3.js |
| hpGet | 7791 | 1 | — | 0120-giac-3.js |
| selUnc | 7795 | 5 | — | 0120-giac-3.js |
| lineUsable | 7801 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7803 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7807 | 5 | — | 0120-giac-3.js |
| refApprox | 7813 | 12 | — | 0120-giac-3.js |
| refineRefs | 7829 | 31 | — | 0120-giac-3.js |
| askExact | 7866 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7874 | 11 | — | 0120-giac-3.js |
| knowSure | 7887 | 26 | — | 0120-giac-3.js |
| sureRefs | 7914 | 1 | — | 0120-giac-3.js |
| lineAgain | 7920 | 1 | — | 0120-giac-3.js |
| ungrouped | 7921 | 1 | — | 0120-giac-3.js |
| bigExact | 7922 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7964 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7976 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7982 | 4 | — | 0120-giac-3.js |
| insertResult | 7987 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8025 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8034 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8036 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8042 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8043 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8051 | 1 | — | 0120-giac-3.js |
| renderHistory | 8059 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8098 | 4 | — | 0120-giac-3.js |
| drawOlder | 8102 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8117 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8121 | 12 | — | 0120-giac-3.js |
| historyItem | 8134 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8197 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8223 | 16 | — | 0120-giac-3.js |
| oneItems | 8245 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8246 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8247 | 11 | — | 0120-giac-3.js |
| oneLines | 8258 | 14 | — | 0120-giac-3.js |
| edgeFade | 8274 | 6 | — | 0120-giac-3.js |
| fadeSel | 8284 | 1 | — | 0120-giac-3.js |
| fadesIn | 8285 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8298 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8307 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8333 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8384 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8385 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8393 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8427 | 92 | — | 0120-giac-3.js |
| functionOfX | 8522 | 8 | — | 0120-giac-3.js |
| outerParens | 8531 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8550 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8609 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8619 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8629 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8642 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8646 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8658 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8660 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8673 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8676 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8696 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8702 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8703 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8710 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8740 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8741 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8745 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8763 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8881 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8928 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9114 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9176 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9208 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9229 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10343 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10357 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10360 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10366 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10367 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10384 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10389 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10401 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10411 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10473 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10513 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10642 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10684 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10691 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10692 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10704 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10705 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10706 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10707 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10713 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10739 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10747 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10813 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10855 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10864 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10873 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10882 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10892 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10906 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10922 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10927 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10939 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10940 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10942 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10945 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10951 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10963 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10964 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10966 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10975 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10990 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11001 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11002 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11019 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11035 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11050 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11064 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11065 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11067 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11113 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11131 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11139 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11160 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11161 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11172 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11185 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11219 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11233 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11387 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11396 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11414 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11423 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11444 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11450 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11471 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11477 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11487 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11502 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11534 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11539 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11578 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11607 | 17 | — | 0150-a-line-of-the.js |
| panel | 11626 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11671 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11740 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11748 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11769 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11774 | 14 | — | 0160-examples.js |
| runStarter | 11788 | 6 | nextOpts | 0160-examples.js |
| useExample | 11938 | 5 | — | 0160-examples.js |
| openExamples | 11943 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11977 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12012 | 7 | — | 0170-catalogs.js |
| catName | 12056 | 1 | — | 0170-catalogs.js |
| openCatalog | 12175 | 73 | — | 0170-catalogs.js |
| catalogRow | 12248 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12282 | 11 | — | 0170-catalogs.js |
| useItem | 12293 | 5 | — | 0170-catalogs.js |
| unitText | 12335 | 5 | — | 0170-catalogs.js |
| loadSugData | 12340 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12347 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12375 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12391 | 15 | — | 0170-catalogs.js |
| unitsIn | 12408 | 14 | — | 0170-catalogs.js |
| unitNote | 12422 | 1 | — | 0170-catalogs.js |
| conversionChips | 12457 | 13 | — | 0170-catalogs.js |
| nameChips | 12472 | 40 | — | 0170-catalogs.js |
| unitCategory | 12513 | 4 | — | 0170-catalogs.js |
| showSuggest | 12517 | 11 | — | 0170-catalogs.js |
| applySuggest | 12529 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12550 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12592 | 62 | — | 0170-catalogs.js |
| argContext | 12659 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12677 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12713 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12741 | 1 | — | 0180-plot.js |
| topParts | 12743 | 12 | — | 0180-plot.js |
| topEquals | 12756 | 9 | — | 0180-plot.js |
| lineItems | 12768 | 28 | — | 0180-plot.js |
| equal2dKey | 12800 | 1 | — | 0180-plot.js |
| equal2dFor | 12801 | 9 | — | 0180-plot.js |
| plotItems | 12810 | 7 | — | 0180-plot.js |
| itemDefines | 12820 | 1 | — | 0180-plot.js |
| boxKind | 12834 | 1 | — | 0180-plot.js |
| tRange | 12836 | 1 | — | 0180-plot.js |
| sampleCurve | 12838 | 27 | — | 0180-plot.js |
| marchCells | 12867 | 48 | — | 0180-plot.js |
| gridAxis | 12915 | 1 | — | 0180-plot.js |
| computeImplicit | 12917 | 50 | — | 0180-plot.js |
| implicitWindow | 12968 | 8 | — | 0180-plot.js |
| shownExpr | 12979 | 1 | — | 0180-plot.js |
| setItems | 12980 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13020 | 1 | — | 0190-sliders.js |
| sliderLetters | 13022 | 10 | — | 0190-sliders.js |
| withSliders | 13033 | 7 | — | 0190-sliders.js |
| sliderOf | 13043 | 9 | — | 0190-sliders.js |
| sliderSet | 13052 | 5 | — | 0190-sliders.js |
| sliderValues | 13057 | 5 | — | 0190-sliders.js |
| sliderShown | 13062 | 1 | — | 0190-sliders.js |
| sliderBox | 13065 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13193 | 22 | — | 0190-sliders.js |
| sliderGif | 13217 | 39 | — | 0190-sliders.js |
| frameWithBand | 13257 | 12 | — | 0190-sliders.js |
| closedCurve | 13271 | 6 | — | 0190-sliders.js |
| selfCrossings | 13283 | 35 | — | 0190-sliders.js |
| crossesItself | 13318 | 38 | — | 0190-sliders.js |
| overlapShare | 13359 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13395 | 1 | — | 0190-sliders.js |
| curveValue | 13396 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13412 | 23 | — | 0190-sliders.js |
| computeCurves | 13435 | 12 | — | 0190-sliders.js |
| curvesBox | 13448 | 8 | — | 0190-sliders.js |
| drawCurves | 13456 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13476 | 10 | — | 0190-sliders.js |
| openPlot | 13486 | 204 | — | 0190-sliders.js |
| openPlotWith | 13698 | 30 | — | 0190-sliders.js |
| askEngine | 13733 | 4 | — | 0190-sliders.js |
| askNumber | 13742 | 4 | — | 0190-sliders.js |
| askText | 13748 | 1 | — | 0190-sliders.js |
| noAnswer | 13751 | 2 | — | 0190-sliders.js |
| withoutC | 13756 | 8 | — | 0190-sliders.js |
| applyPending | 13765 | 45 | — | 0190-sliders.js |
| compute | 13810 | 98 | — | 0190-sliders.js |
| autoView | 13908 | 50 | — | 0190-sliders.js |
| ctlRoom | 13959 | 4 | — | 0190-sliders.js |
| withoutRoom | 13964 | 5 | — | 0190-sliders.js |
| gifRoom | 13970 | 5 | — | 0190-sliders.js |
| niceStep | 13975 | 6 | — | 0190-sliders.js |
| engineNum | 13982 | 3 | — | 0190-sliders.js |
| fmt | 13986 | 7 | — | 0190-sliders.js |
| gridValues | 13995 | 8 | — | 0190-sliders.js |
| viewOk | 14004 | 4 | — | 0190-sliders.js |
| draw | 14008 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14119 | 27 | — | 0190-sliders.js |
| shortValue | 14148 | 10 | — | 0190-sliders.js |
| zoom | 14158 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14189 | 134 | — | 0190-sliders.js |
| showPoint | 14323 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14349 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14397 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14398 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14403 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14419 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14423 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14424 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14439 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14468 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14478 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14499 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14558 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14562 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14573 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14584 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14594 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14620 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14636 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14657 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14664 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14671 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14690 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14710 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14723 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14750 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14752 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14757 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14780 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14800 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14823 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14829 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14836 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14855 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14886 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14898 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14911 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14913 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14918 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14924 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14925 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14927 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14928 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14935 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14946 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14974 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15042 | 62 | — | 0230-area.js |
| syncAreaBox | 15105 | 8 | — | 0230-area.js |
| setAreaOpen | 15115 | 11 | — | 0230-area.js |
| revToggled | 15128 | 11 | — | 0230-area.js |
| revFailed | 15147 | 6 | — | 0230-area.js |
| revLit | 15153 | 1 | — | 0230-area.js |
| revTo3d | 15154 | 25 | — | 0230-area.js |
| revHint | 15181 | 13 | — | 0230-area.js |
| revReady | 15196 | 7 | — | 0230-area.js |
| buildShapes | 15207 | 27 | — | 0230-area.js |
| buildShapes2d | 15234 | 1 | — | 0230-area.js |
| drawShape2d | 15237 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15249 | 23 | — | 0230-area.js |
| areaG | 15272 | 1 | — | 0230-area.js |
| areaTyped | 15276 | 1 | — | 0230-area.js |
| areaPairChanged | 15277 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15349 | 16 | — | 0230-area.js |
| findCrossings | 15369 | 35 | — | 0230-area.js |
| crossingsOver | 15407 | 12 | — | 0230-area.js |
| niceNumber | 15421 | 14 | — | 0230-area.js |
| short | 15435 | 1 | — | 0230-area.js |
| numberPart | 15437 | 4 | — | 0230-area.js |
| splitRoots | 15442 | 8 | — | 0230-area.js |
| computeArea | 15453 | 11 | — | 0230-area.js |
| areaKey | 15465 | 4 | — | 0230-area.js |
| showAreaMode | 15469 | 7 | — | 0230-area.js |
| setAreaMode | 15476 | 11 | — | 0230-area.js |
| revealArea | 15488 | 9 | — | 0230-area.js |
| computeAreaOnly | 15498 | 75 | — | 0230-area.js |
| seriesY | 15575 | 11 | — | 0230-area.js |
| drawArea | 15586 | 88 | — | 0230-area.js |
| fmtK | 15675 | 5 | — | 0230-area.js |
| revState | 15681 | 4 | — | 0230-area.js |
| revUndoable | 15685 | 12 | — | 0230-area.js |
| revRestore | 15697 | 7 | — | 0230-area.js |
| revOpen | 15705 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15724 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15725 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15727 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15732 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15744 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15747 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15762 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15796 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15803 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15811 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15832 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15842 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15846 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15901 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15903 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16041 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16068 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16150 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16294 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16326 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16339 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16355 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16356 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16358 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16370 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16383 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16390 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16394 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16405 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16611 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16628 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16793 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16811 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16814 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16838 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16858 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16865 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16890 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16903 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16969 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17082 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17117 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17130 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17160 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17182 | 1 | — | 0260-volume.js |
| shapeTo3d | 17184 | 7 | — | 0260-volume.js |
| buildVolume3d | 17191 | 143 | — | 0260-volume.js |
| volumeAuto | 17336 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17348 | 6 | — | 0260-volume.js |
| drawSphere | 17356 | 26 | — | 0260-volume.js |
| clearVolume | 17383 | 8 | — | 0260-volume.js |
| setVolumeShade | 17393 | 15 | — | 0260-volume.js |
| solidNow | 17416 | 7 | — | 0260-volume.js |
| showSolidValues | 17423 | 17 | — | 0260-volume.js |
| solidRefresh | 17441 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17446 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17453 | 30 | — | 0260-volume.js |
| volumeSetup | 17484 | 10 | — | 0260-volume.js |
| realRegion | 17504 | 10 | — | 0260-volume.js |
| findRealRegion | 17514 | 58 | — | 0260-volume.js |
| signChanges | 17573 | 9 | — | 0260-volume.js |
| polar | 17582 | 1 | — | 0260-volume.js |
| regionExpr | 17585 | 6 | — | 0260-volume.js |
| regionNumeric | 17593 | 10 | — | 0260-volume.js |
| regionDigits | 17604 | 1 | — | 0260-volume.js |
| regionExact | 17610 | 1 | — | 0260-volume.js |
| regionIntegral | 17613 | 9 | — | 0260-volume.js |
| aboutValue | 17623 | 1 | — | 0260-volume.js |
| computeVolume | 17626 | 32 | — | 0260-volume.js |
| encOffer | 17661 | 9 | — | 0260-volume.js |
| computeSurface | 17672 | 64 | — | 0260-volume.js |
| encD | 17759 | 1 | — | 0260-volume.js |
| encGrid | 17761 | 5 | — | 0260-volume.js |
| encParts | 17767 | 22 | — | 0260-volume.js |
| encEdge | 17791 | 14 | — | 0260-volume.js |
| nearSimples | 17806 | 12 | — | 0260-volume.js |
| nearSimple | 17818 | 1 | — | 0260-volume.js |
| shiftSq | 17820 | 1 | — | 0260-volume.js |
| encValues | 17822 | 1 | — | 0260-volume.js |
| encRound | 17824 | 39 | — | 0260-volume.js |
| encRect | 17865 | 33 | — | 0260-volume.js |
| encSum | 17900 | 28 | — | 0260-volume.js |
| encNumeric | 17930 | 6 | — | 0260-volume.js |
| encText | 17937 | 12 | — | 0260-volume.js |
| encExpr | 17951 | 13 | — | 0260-volume.js |
| encIntegral | 17966 | 20 | — | 0260-volume.js |
| encRegion | 17989 | 34 | — | 0260-volume.js |
| computeEnclosed | 18024 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18114 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18115 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18128 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18140 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18161 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18163 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18263 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18336 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18353 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18353 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18355 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18362 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18377 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18385 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18391 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18425 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18435 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18447 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18531 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18537 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18546 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18619 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18621 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18630 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18655 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18686 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18752 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18772 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18785 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18796 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18797 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18803 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18853 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18854 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18860 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18884 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18893 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18924 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18931 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18934 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18941 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18959 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18963 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18987 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18994 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18999 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19000 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19184 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19197 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19247 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19255 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19271 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19305 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19323 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19324 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19331 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19337 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19349 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19354 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19369 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19388 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19409 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19459 | 10 | — | 0290-3d-plot-1.js |
| labText | 19470 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19473 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19474 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19485 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19500 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19505 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19524 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19539 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19568 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19570 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19572 | 1 | — | 0290-3d-plot-1.js |
| digits | 19574 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19584 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19588 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19595 | 29 | — | 0290-3d-plot-1.js |
| digText | 19625 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19634 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19636 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19638 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19642 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19654 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19734 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19743 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19759 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19766 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19939 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19966 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19995 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20016 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20028 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20041 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20054 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20112 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20115 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20144 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20222 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20253 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20294 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20339 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20346 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20352 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20361 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20366 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20372 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20373 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20374 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20378 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20379 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20380 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20388 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20440 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20464 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20521 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20551 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20582 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20606 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20613 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20668 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20675 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20886 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20905 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20948 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20951 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20952 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20954 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20958 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20964 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21079 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21128 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21148 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21283 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21296 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21353 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21474 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21639 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21682 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21882 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21903 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21905 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21916 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21935 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21966 | 1 | — | 0310-3d-plot-3.js |
| pp | 21968 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21971 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21978 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21988 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21995 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22033 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22073 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22081 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22088 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22118 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22120 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22127 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22144 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22158 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22233 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22348 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22418 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22447 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22500 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22525 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22584 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22596 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22848 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22852 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23635 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23648 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23669 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23700 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23920 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23921 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23923 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23933 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23935 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23939 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23945 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23956 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23957 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23970 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24003 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24017 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24037 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24060 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24084 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24105 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24120 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24140 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24166 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24176 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24200 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24213 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24239 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24776 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24782 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24784 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24803 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24861 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24865 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24871 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24879 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24891 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25095 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25098 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25101 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25102 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25103 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25129 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25136 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25148 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25157 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25177 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25200 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25206 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25210 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25229 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25267 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25311 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25345 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25347 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25348 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25356 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25368 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25381 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25393 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25404 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25423 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25436 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25458 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25465 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25477 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25482 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25527 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25555 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25570 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25607 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25675 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25895 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25920 | 14 | — | 0380-user-definitions.js |
| noteNames | 25935 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25951 | 27 | — | 0380-user-definitions.js |
| renameDef | 25982 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25991 | 1 | — | 0380-user-definitions.js |
| openDefs | 25992 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26140 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26148 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26167 | 9 | — | 0390-exchange-rates.js |
| openRates | 26176 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26210 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26220 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26221 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26230 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26241 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26251 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26295 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26316 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26328 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26341 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26354 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26355 | 28 | — | 0400-history-search-selection.js |
| selKey | 26388 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26389 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26413 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26438 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26446 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26475 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26483 | 12 | — | 0400-history-search-selection.js |
| selMore | 26495 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26568 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26573 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26585 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26586 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26602 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26611 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26636 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26661 | 12 | — | 0410-memory-keys.js |
| showMemory | 26673 | 6 | — | 0410-memory-keys.js |
| memOp | 26685 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26702 | 3 | — | 0410-memory-keys.js |
| memAdd | 26705 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26756 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26773 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26783 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26789 | 5 | — | 0420-what-is-new.js |
| closeNews | 26796 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26797 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26842 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26865 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26866 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26869 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26880 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26882 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26911 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26921 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26926 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26935 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26985 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26987 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27003 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27012 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27021 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27039 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27061 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27079 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27088 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27105 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27108 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27114 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27123 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27133 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27144 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27168 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27189 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27190 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27204 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27210 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27216 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27231 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27335 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27342 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27370 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27376 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27385 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27392 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27401 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27406 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27411 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27412 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27413 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27422 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27427 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27438 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27445 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27469 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27472 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27489 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27520 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27527 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27530 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27533 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27537 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27548 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27567 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27786 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27804 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27806 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27814 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27817 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27826 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27833 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27840 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27868 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27869 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27873 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27885 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27899 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27961 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27994 | 83 | — | 0440-everyday-calculations.js |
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
| openConverter | 31420 | 181 | — | 0470-statistics-2.js |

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
| recalcWithDigits | 33910 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33977 | 2 | — | 0510-result-actions.js |
| copyActs | 33979 | 1 | — | 0510-result-actions.js |
| valueSheet | 33980 | 6 | — | 0510-result-actions.js |
| resultSheet | 33994 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34007 | 7 | — | 0510-result-actions.js |
| keepResult | 34021 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34194 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34399 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34436 | 11 | — | 0520-settings.js |
| fitBar | 34453 | 8 | — | 0520-settings.js |
| fitEntry | 34471 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34487 | 10 | — | 0520-settings.js |
| precisionSheet | 34498 | 14 | — | 0520-settings.js |
| cycle | 34512 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34538 | 5 | — | 0530-about.js |
| shareApp | 34544 | 6 | — | 0530-about.js |
| sendFeedback | 34552 | 9 | — | 0530-about.js |
| openAbout | 34561 | 51 | — | 0530-about.js |
| loadLicenses | 34613 | 10 | — | 0530-about.js |
| openLicenses | 34623 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34653 | 1 | — | 0540-pro.js |
| proPrompt | 34659 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34696 | 5 | — | 0540-pro.js |
| openTerms | 34704 | 1 | — | 0540-pro.js |
| cautionLine | 34710 | 4 | — | 0540-pro.js |
| joinSentences | 34715 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34720 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34732 | 1 | — | 0540-pro.js |
| PRO_LINE | 34734 | 24 | — | 0540-pro.js |
| PRO_INFO | 34759 | 32 | — | 0540-pro.js |
| proFeatures | 34795 | 7 | — | 0540-pro.js |
| proIco | 34825 | 6 | — | 0540-pro.js |
| freeFeatures | 34832 | 6 | — | 0540-pro.js |
| openPro | 34838 | 7 | — | 0540-pro.js |
| proStrip | 34849 | 18 | — | 0540-pro.js |
| fillPro | 34867 | 78 | — | 0540-pro.js |
| buyPro | 34945 | 4 | — | 0540-pro.js |
| restorePro | 34949 | 5 | — | 0540-pro.js |
| proChanged | 34955 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34971 | 30 | — | 0550-export.js |
| plainNumber | 35006 | 4 | — | 0550-export.js |
| clearHistImport | 35018 | 4 | histImport | 0550-export.js |
| importHistory | 35022 | 6 | histImport | 0550-export.js |
| csvContext | 35043 | 6 | — | 0550-export.js |
| readContext | 35049 | 13 | — | 0550-export.js |
| mapSnapshot | 35062 | 1 | — | 0550-export.js |
| fitFormOk | 35067 | 1 | — | 0550-export.js |
| histArith | 35073 | 28 | — | 0550-export.js |
| histValueOk | 35101 | 1 | — | 0550-export.js |
| histDec | 35109 | 1 | — | 0550-export.js |
| histKindCell | 35117 | 1 | — | 0550-export.js |
| histValueCell | 35124 | 1 | — | 0550-export.js |
| histSolFits | 35127 | 9 | — | 0550-export.js |
| histValueFits | 35139 | 21 | — | 0550-export.js |
| histToolFromFile | 35164 | 15 | — | 0550-export.js |
| histKeyExpr | 35180 | 1 | — | 0550-export.js |
| histFromComma | 35182 | 7 | — | 0550-export.js |
| histFromFile | 35193 | 6 | — | 0550-export.js |
| histExprFromFile | 35202 | 4 | — | 0550-export.js |
| histMinute | 35208 | 1 | — | 0550-export.js |
| histFileSame | 35221 | 23 | — | 0550-export.js |
| histAnswerKey | 35247 | 6 | — | 0550-export.js |
| histSameLine | 35256 | 2 | — | 0550-export.js |
| renumberRead | 35262 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35277 | 6 | — | 0550-export.js |
| parseHistoryFile | 35284 | 91 | — | 0550-export.js |
| histCsvKey | 35400 | 1 | — | 0550-export.js |
| readHistoryFile | 35409 | 85 | histPinned | 0550-export.js |
| historyFileText | 35498 | 1 | — | 0550-export.js |
| exportHistory | 35501 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35532 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35537 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35545 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35555 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35561 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35570 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35588 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35618 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35641 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35648 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35683 | 7 | — | 0570-back-pause.js |
| resetKeys | 35694 | 5 | — | 0570-back-pause.js |
| resetSheet | 35699 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35724 | 12 | — | 0570-back-pause.js |
| undoReady | 35738 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35742 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35744 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35747 | 7 | — | 0570-back-pause.js |
| resetAll | 35754 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35784 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35793 | 23 | — | 0570-back-pause.js |
| defsOf | 35816 | 1 | — | 0570-back-pause.js |
| namesGone | 35818 | 10 | — | 0570-back-pause.js |
| putBackLater | 35831 | 7 | — | 0570-back-pause.js |
| lostSheet | 35840 | 10 | — | 0570-back-pause.js |
| resetUndo | 35850 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35911 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35920 | 4 | — | 0570-back-pause.js |
| plainObj | 35924 | 1 | — | 0570-back-pause.js |
| keptInner | 35926 | 1 | — | 0570-back-pause.js |
| nameOk | 35928 | 1 | — | 0570-back-pause.js |
| textOk | 35929 | 1 | — | 0570-back-pause.js |
| defVarOk | 35930 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35931 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35934 | 2 | — | 0570-back-pause.js |
| backupValue | 35937 | 57 | — | 0570-back-pause.js |
| backupCheck | 35997 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36046 | 4 | — | 0570-back-pause.js |
| utf8Size | 36071 | 10 | — | 0570-back-pause.js |
| megabytes | 36081 | 1 | — | 0570-back-pause.js |
| groupedInt | 36082 | 1 | — | 0570-back-pause.js |
| backupOver | 36084 | 35 | — | 0570-back-pause.js |
| backupData | 36120 | 24 | — | 0570-back-pause.js |
| backupExport | 36144 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36181 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36195 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36213 | 13 | — | 0570-back-pause.js |
| backupArrived | 36227 | 7 | — | 0570-back-pause.js |
| backupSheet | 36235 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36265 | 1 | — | 0570-back-pause.js |
| defineEach | 36267 | 12 | — | 0570-back-pause.js |
| backupApply | 36279 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36330 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36331 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36364 | 3 | — | 0580-boot.js |
| activeSkin | 36367 | 1 | — | 0580-boot.js |
| skinFace | 36369 | 6 | — | 0580-boot.js |
| openSettingAt | 36376 | 8 | — | 0580-boot.js |
| openThemes | 36385 | 5 | — | 0580-boot.js |
| closeSkinTip | 36395 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36396 | 21 | skinTip | 0580-boot.js |
| tellBars | 36420 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36430 | 7 | — | 0580-boot.js |
| addKeyHint | 36438 | 4 | — | 0580-boot.js |
| syncKeyHints | 36442 | 6 | — | 0580-boot.js |
| fitKeyHints | 36450 | 13 | — | 0580-boot.js |
| applyTheme | 36464 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36495 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36519 | 20 | — | 0580-boot.js |
| chooseLanguage | 36542 | 5 | — | 0580-boot.js |
| langAutoLabel | 36548 | 5 | — | 0580-boot.js |
| langAutoNote | 36553 | 1 | — | 0580-boot.js |
| setLanguage | 36554 | 25 | — | 0580-boot.js |
| boot | 36603 | 28 | — | 0580-boot.js |
| startupMark | 36636 | 8 | — | 0580-boot.js |
| startEngine | 36644 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
