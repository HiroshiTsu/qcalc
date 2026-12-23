# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,714、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22890 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30698 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29727 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24276 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5203 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22634 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27585 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25704 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34207 | 205 | settings | 0520-settings.js |
| openPlot | 13522 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16440 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24921 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21720 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32456 | 193 | tools | 0480-tools-1.js |
| openWhole | 8938 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19034 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31436 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20713 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19800 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16663 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21512 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29327 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11270 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26013 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32210 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17228 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16185 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15939 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14224 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21186 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11432 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1691 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2682 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27819 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1565 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10693 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1698 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2188 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2423 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26186 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8072 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2647 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26314 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29600 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1695 | 46 | 2 | keepLine, releaseKept |
| histSel | 1673 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1700 | 7 | 2 | liveCell, liveCellOff |
| page | 1982 | 7 | 2 | setPage, settingsChanged |
| sugData | 12346 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36342 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1673 | 4 | 2 | closeNews, showNews |
| memory | 1675 | 4 | 2 | memAdd, memOp |
| fromBand | 1701 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5180 | 3 | 2 | commit, commitWork |
| stopping | 5180 | 3 | 2 | commit, commitWork |
| skinTip | 36407 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1673 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1700 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1771 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1699 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5180 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11805 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12346 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35028 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 80 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3247 | 11 | 1 | startEngine |
| ansNos | 1582 | 8 | 1 | setAnsNos |
| PRO | 1132 | 6 | 1 | proChanged |
| keysFolded | 2232 | 6 | 1 | foldKeys |
| dualKeys | 2188 | 5 | 1 | applyDualKeys |
| histTouching | 1714 | 4 | 1 | histTouchEnd |
| rpnKeys | 2141 | 4 | 1 | buildKeypad |
| digitsSeen | 27029 | 4 | 1 | digitsMark |
| histReveal | 1704 | 3 | 1 | revealHistLine |
| pinch | 1831 | 3 | 1 | bindPinch |
| engineName | 34541 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 553 | 2 | 1 | setAnsFromPage |
| liveRes | 1699 | 2 | 1 | showPreview |
| progEl | 2360 | 2 | 1 | progBand |
| previewTimer | 3247 | 2 | 1 | exprChanged |
| busyTimer | 5180 | 2 | 1 | commitWork |
| flashTimer | 5477 | 2 | 1 | flashRecorded |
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
| inverseProblem | 1079 | 7 | — | 0050-number-format.js |
| formatProblem | 1087 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1133 | 8 | — | 0060-pro.js |
| proOffered | 1141 | 1 | — | 0060-pro.js |
| hasPro | 1142 | 1 | — | 0060-pro.js |
| proGate | 1213 | 6 | — | 0060-pro.js |
| maxPrecision | 1219 | 1 | — | 0060-pro.js |
| try3dLeft | 1229 | 4 | — | 0060-pro.js |
| can3d | 1233 | 1 | — | 0060-pro.js |
| may3d | 1235 | 1 | — | 0060-pro.js |
| open3dOk | 1237 | 6 | — | 0060-pro.js |
| startTry3d | 1243 | 6 | — | 0060-pro.js |
| endTry3d | 1250 | 7 | — | 0060-pro.js |
| showTry3d | 1257 | 1 | — | 0060-pro.js |
| trycadLeft | 1262 | 1 | — | 0060-pro.js |
| trycadMark | 1266 | 1 | — | 0060-pro.js |
| trycadWasOn | 1267 | 1 | — | 0060-pro.js |
| cadOk | 1268 | 12 | — | 0060-pro.js |
| endTrycad | 1280 | 6 | — | 0060-pro.js |
| left3d | 1288 | 6 | — | 0060-pro.js |
| reviewApi | 1318 | 4 | — | 0060-pro.js |
| reviewRec | 1322 | 1 | — | 0060-pro.js |
| installTime | 1330 | 6 | — | 0060-pro.js |
| reviewWhy | 1337 | 22 | — | 0060-pro.js |
| reviewMoment | 1360 | 6 | — | 0060-pro.js |
| askReview | 1366 | 6 | — | 0060-pro.js |
| reviewNote | 1372 | 1 | — | 0060-pro.js |
| noteUse | 1378 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1383 | 9 | — | 0060-pro.js |
| reviewDone | 1393 | 7 | — | 0060-pro.js |
| decimalsOnly | 1407 | 1 | — | 0060-pro.js |
| optsFor | 1408 | 4 | — | 0060-pro.js |
| addNotes | 1415 | 4 | — | 0060-pro.js |
| exactBeside | 1422 | 4 | — | 0060-pro.js |
| plainerForms | 1426 | 16 | — | 0060-pro.js |
| engineOpts | 1442 | 7 | — | 0060-pro.js |
| timeLimit | 1472 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1490 | 14 | — | 0070-history.js |
| histLineCheck | 1530 | 16 | — | 0070-history.js |
| validAnsNo | 1546 | 1 | — | 0070-history.js |
| histNoOf | 1564 | 1 | — | 0070-history.js |
| numberLines | 1567 | 6 | histNo | 0070-history.js |
| ansSkip | 1581 | 1 | — | 0070-history.js |
| setAnsNos | 1590 | 4 | ansNos | 0070-history.js |
| ansOf | 1596 | 13 | — | 0070-history.js |
| ansFollowHistory | 1611 | 12 | — | 0070-history.js |
| ansNowIndex | 1624 | 6 | — | 0070-history.js |
| toAsk | 1645 | 1 | — | 0070-history.js |
| askUses | 1646 | 16 | — | 0070-history.js |
| saveHistoryNow | 1663 | 1 | — | 0070-history.js |
| trimHistory | 1666 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1725 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1731 | 1 | — | 0080-elements-1.js |
| histUser | 1732 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1733 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1759 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1774 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1785 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1807 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1813 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1832 | 1 | — | 0080-elements-1.js |
| pinchApply | 1835 | 9 | — | 0080-elements-1.js |
| freezeLong | 1848 | 9 | — | 0080-elements-1.js |
| thawLong | 1857 | 1 | — | 0080-elements-1.js |
| bindPinch | 1858 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1968 | 1 | — | 0080-elements-1.js |
| makeKey | 2007 | 44 | — | 0080-elements-1.js |
| bindPress | 2054 | 26 | — | 0080-elements-1.js |
| openVarPop | 2083 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2097 | 1 | — | 0080-elements-1.js |
| symPage | 2101 | 23 | — | 0080-elements-1.js |
| symFields | 2125 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2142 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2190 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2213 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2214 | 12 | — | 0080-elements-1.js |
| foldKeys | 2233 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2249 | 35 | — | 0080-elements-1.js |
| setPage | 2284 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2297 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2310 | 9 | — | 0080-elements-1.js |
| progOn | 2330 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2331 | 4 | — | 0080-elements-1.js |
| progType | 2336 | 7 | — | 0080-elements-1.js |
| progInt | 2344 | 5 | — | 0080-elements-1.js |
| progParts | 2349 | 11 | — | 0080-elements-1.js |
| progBand | 2361 | 10 | progEl | 0080-elements-1.js |
| progSave | 2371 | 1 | — | 0080-elements-1.js |
| rpnClean | 2387 | 9 | — | 0080-elements-1.js |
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
| normalizeExpr | 3225 | 12 | — | 0090-elements-2.js |
| normalizeField | 3237 | 7 | — | 0090-elements-2.js |
| noteField | 3254 | 9 | — | 0090-elements-2.js |
| stepField | 3263 | 13 | — | 0090-elements-2.js |
| syncTyping | 3278 | 1 | — | 0090-elements-2.js |
| exprChanged | 3279 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3300 | 1 | — | 0090-elements-2.js |
| asRead | 3301 | 1 | — | 0090-elements-2.js |
| treeProblem | 3303 | 15 | — | 0090-elements-2.js |
| isOpen | 3319 | 1 | — | 0090-elements-2.js |
| updateMathView | 3323 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3353 | 8 | — | 0090-elements-2.js |
| mathMarks | 3364 | 9 | — | 0090-elements-2.js |
| naturalSource | 3376 | 8 | — | 0090-elements-2.js |
| revealAt | 3384 | 10 | — | 0090-elements-2.js |
| revealIn | 3395 | 5 | — | 0090-elements-2.js |
| inputNotes | 3432 | 74 | — | 0090-elements-2.js |
| withNotes | 3508 | 10 | — | 0090-elements-2.js |
| previewFor | 3520 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3547 | 9 | — | 0090-elements-2.js |
| previewRefs | 3559 | 9 | — | 0090-elements-2.js |
| runPreview | 3568 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3605 | 16 | — | 0090-elements-2.js |
| shownText | 3622 | 6 | — | 0090-elements-2.js |
| displayResult | 3628 | 6 | — | 0090-elements-2.js |
| copyResultText | 3636 | 5 | — | 0090-elements-2.js |
| latexOf | 3644 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3678 | 20 | — | 0090-elements-2.js |
| ungroupText | 3700 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3706 | 4 | — | 0090-elements-2.js |
| resultText | 3710 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3721 | 40 | — | 0090-elements-2.js |
| supText | 3774 | 1 | — | 0090-elements-2.js |
| topApprox | 3776 | 13 | — | 0090-elements-2.js |
| resultLines | 3790 | 7 | — | 0090-elements-2.js |
| hasUnits | 3798 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3804 | 7 | — | 0090-elements-2.js |
| numberNodes | 3814 | 41 | — | 0090-elements-2.js |
| plainInto | 3856 | 14 | — | 0090-elements-2.js |
| groupText | 3876 | 14 | — | 0090-elements-2.js |
| mathWords | 3894 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3958 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3989 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4026 | 7 | — | 0090-elements-2.js |
| showResult | 4033 | 20 | — | 0090-elements-2.js |
| showReply | 4053 | 1 | — | 0090-elements-2.js |
| fitLines | 4056 | 27 | — | 0090-elements-2.js |
| isMathWord | 4086 | 1 | — | 0090-elements-2.js |
| mathResult | 4089 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4230 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4231 | 6 | — | 0090-elements-2.js |
| endsOpen | 4238 | 1 | — | 0090-elements-2.js |
| localMessage | 4239 | 13 | — | 0090-elements-2.js |
| sayable | 4260 | 1 | — | 0090-elements-2.js |
| POLE | 4261 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4262 | 1 | — | 0090-elements-2.js |
| typedCall | 4264 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4268 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4279 | 1 | — | 0100-giac-1.js |
| casKind | 4283 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4288 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4298 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4299 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4308 | 7 | — | 0100-giac-1.js |
| casHint | 4316 | 13 | — | 0100-giac-1.js |
| casLoad | 4332 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4336 | 9 | — | 0100-giac-1.js |
| casFailText | 4347 | 1 | — | 0100-giac-1.js |
| casPlain | 4354 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4355 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4360 | 6 | — | 0100-giac-1.js |
| casSame | 4368 | 5 | — | 0100-giac-1.js |
| casNum | 4389 | 6 | — | 0100-giac-1.js |
| casClose | 4397 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4402 | 1 | — | 0100-giac-1.js |
| listOf | 4403 | 1 | — | 0100-giac-1.js |
| casCheck | 4404 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4511 | 5 | — | 0100-giac-1.js |
| casDefinite | 4521 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4573 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4603 | 21 | — | 0100-giac-1.js |
| topSplit | 4625 | 9 | — | 0100-giac-1.js |
| casAngled | 4640 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4646 | 12 | — | 0100-giac-1.js |
| casSigned | 4661 | 9 | — | 0100-giac-1.js |
| casTry | 4670 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4805 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4826 | 57 | — | 0100-giac-1.js |
| topArgs | 4884 | 10 | — | 0100-giac-1.js |
| orderNote | 4898 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4901 | 1 | — | 0100-giac-1.js |
| engineForm | 4902 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4903 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4904 | 44 | — | 0100-giac-1.js |
| exactAgain | 4959 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4970 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5007 | 15 | — | 0100-giac-1.js |
| quantityName | 5022 | 1 | — | 0100-giac-1.js |
| dimText | 5024 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5036 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5041 | 25 | — | 0100-giac-1.js |
| showPreview | 5074 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5086 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5087 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5088 | 36 | — | 0100-giac-1.js |
| inchHint | 5127 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5138 | 1 | — | 0100-giac-1.js |
| symbolNote | 5141 | 20 | — | 0100-giac-1.js |
| inchNote | 5161 | 11 | — | 0100-giac-1.js |
| cutMessage | 5173 | 6 | — | 0100-giac-1.js |
| commit | 5191 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5203 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5471 | 1 | — | 0100-giac-1.js |
| keptStale | 5472 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5474 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5478 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5485 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5529 | 19 | — | 0100-giac-1.js |
| releaseKept | 5550 | 31 | kept | 0100-giac-1.js |
| keptCut | 5587 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5635 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5659 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5669 | 16 | — | 0100-giac-1.js |
| definitionMade | 5685 | 30 | — | 0100-giac-1.js |
| setInput | 5715 | 8 | — | 0100-giac-1.js |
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
| insertText | 7513 | 7 | — | 0120-giac-3.js |
| wrapValue | 7520 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7534 | 7 | — | 0120-giac-3.js |
| roundHowText | 7542 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7548 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7573 | 4 | — | 0120-giac-3.js |
| halfUlp | 7578 | 6 | — | 0120-giac-3.js |
| keptValue | 7591 | 7 | — | 0120-giac-3.js |
| applyUnc | 7600 | 10 | — | 0120-giac-3.js |
| settlePM | 7614 | 1 | — | 0120-giac-3.js |
| settleUnc | 7619 | 21 | — | 0120-giac-3.js |
| pmRight | 7658 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7659 | 1 | — | 0120-giac-3.js |
| lossKind | 7660 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7675 | 1 | — | 0120-giac-3.js |
| lossFound | 7678 | 17 | — | 0120-giac-3.js |
| settleLoss | 7697 | 31 | — | 0120-giac-3.js |
| lossPreview | 7730 | 6 | — | 0120-giac-3.js |
| decParts | 7738 | 6 | — | 0120-giac-3.js |
| sigDigits | 7745 | 1 | — | 0120-giac-3.js |
| roundSig | 7747 | 12 | — | 0120-giac-3.js |
| decAgree | 7760 | 7 | — | 0120-giac-3.js |
| curPrecision | 7768 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7772 | 1 | — | 0120-giac-3.js |
| ansBack | 7788 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7806 | 1 | — | 0120-giac-3.js |
| bigGet | 7812 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7815 | 1 | — | 0120-giac-3.js |
| bigTried | 7816 | 1 | — | 0120-giac-3.js |
| hpGet | 7817 | 1 | — | 0120-giac-3.js |
| selUnc | 7821 | 5 | — | 0120-giac-3.js |
| lineUsable | 7827 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7829 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7833 | 5 | — | 0120-giac-3.js |
| refApprox | 7839 | 12 | — | 0120-giac-3.js |
| refineRefs | 7855 | 31 | — | 0120-giac-3.js |
| askExact | 7892 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7899 | 10 | — | 0120-giac-3.js |
| knowSure | 7911 | 17 | — | 0120-giac-3.js |
| sureRefs | 7929 | 1 | — | 0120-giac-3.js |
| lineAgain | 7935 | 1 | — | 0120-giac-3.js |
| bigExact | 7936 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7978 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7990 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7996 | 4 | — | 0120-giac-3.js |
| insertResult | 8001 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8039 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8048 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8050 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8056 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8057 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8065 | 1 | — | 0120-giac-3.js |
| renderHistory | 8073 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8112 | 4 | — | 0120-giac-3.js |
| drawOlder | 8116 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8131 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8135 | 12 | — | 0120-giac-3.js |
| historyItem | 8148 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8211 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8237 | 16 | — | 0120-giac-3.js |
| oneItems | 8259 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8260 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8261 | 11 | — | 0120-giac-3.js |
| oneLines | 8272 | 14 | — | 0120-giac-3.js |
| edgeFade | 8288 | 6 | — | 0120-giac-3.js |
| fadeSel | 8298 | 1 | — | 0120-giac-3.js |
| fadesIn | 8299 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8312 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8321 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8347 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8398 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8399 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8407 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8441 | 92 | — | 0120-giac-3.js |
| functionOfX | 8536 | 8 | — | 0120-giac-3.js |
| outerParens | 8545 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8564 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8623 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8633 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8643 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8656 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8660 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8672 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8685 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8688 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8708 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8714 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8715 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8722 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8751 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8752 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8756 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8776 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8891 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8938 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9127 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9192 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9224 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9245 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10357 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10369 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10392 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10395 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10401 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10402 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10419 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10423 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10424 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10436 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10447 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10509 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10548 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10677 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10719 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10726 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10727 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10740 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10741 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10742 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10748 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10774 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10782 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10848 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10890 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10899 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10908 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10917 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10927 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10941 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10957 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10962 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10974 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10975 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10977 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10980 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10987 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10999 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11000 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11002 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11011 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11026 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11037 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11038 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11055 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11071 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11086 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11100 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11101 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11103 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11150 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11168 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11176 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11197 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11198 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11209 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11222 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11256 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11270 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11424 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11433 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11451 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11460 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11481 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11487 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11508 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11514 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11524 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11539 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11571 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11576 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11615 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11644 | 17 | — | 0150-a-line-of-the.js |
| panel | 11663 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11708 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11777 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11785 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11806 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11811 | 14 | — | 0160-examples.js |
| runStarter | 11825 | 6 | nextOpts | 0160-examples.js |
| useExample | 11975 | 5 | — | 0160-examples.js |
| openExamples | 11980 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12014 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12049 | 7 | — | 0170-catalogs.js |
| catName | 12093 | 1 | — | 0170-catalogs.js |
| openCatalog | 12212 | 73 | — | 0170-catalogs.js |
| catalogRow | 12285 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12319 | 11 | — | 0170-catalogs.js |
| useItem | 12330 | 5 | — | 0170-catalogs.js |
| unitText | 12372 | 5 | — | 0170-catalogs.js |
| loadSugData | 12377 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12384 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12412 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12428 | 15 | — | 0170-catalogs.js |
| unitsIn | 12445 | 14 | — | 0170-catalogs.js |
| unitNote | 12459 | 1 | — | 0170-catalogs.js |
| conversionChips | 12494 | 13 | — | 0170-catalogs.js |
| nameChips | 12509 | 40 | — | 0170-catalogs.js |
| unitCategory | 12550 | 4 | — | 0170-catalogs.js |
| showSuggest | 12554 | 11 | — | 0170-catalogs.js |
| applySuggest | 12566 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12587 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12629 | 62 | — | 0170-catalogs.js |
| argContext | 12696 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12714 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12750 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12778 | 1 | — | 0180-plot.js |
| topParts | 12780 | 12 | — | 0180-plot.js |
| topEquals | 12793 | 9 | — | 0180-plot.js |
| lineItems | 12805 | 28 | — | 0180-plot.js |
| equal2dKey | 12837 | 1 | — | 0180-plot.js |
| equal2dFor | 12838 | 9 | — | 0180-plot.js |
| plotItems | 12847 | 7 | — | 0180-plot.js |
| itemDefines | 12857 | 1 | — | 0180-plot.js |
| boxKind | 12871 | 1 | — | 0180-plot.js |
| tRange | 12873 | 1 | — | 0180-plot.js |
| sampleCurve | 12875 | 27 | — | 0180-plot.js |
| marchCells | 12904 | 48 | — | 0180-plot.js |
| gridAxis | 12952 | 1 | — | 0180-plot.js |
| computeImplicit | 12954 | 50 | — | 0180-plot.js |
| implicitWindow | 13005 | 8 | — | 0180-plot.js |
| shownExpr | 13016 | 1 | — | 0180-plot.js |
| setItems | 13017 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13058 | 1 | — | 0190-sliders.js |
| sliderLetters | 13060 | 13 | — | 0190-sliders.js |
| withSliders | 13074 | 4 | — | 0190-sliders.js |
| sliderOf | 13081 | 9 | — | 0190-sliders.js |
| sliderSet | 13090 | 5 | — | 0190-sliders.js |
| sliderValues | 13095 | 5 | — | 0190-sliders.js |
| sliderShown | 13100 | 1 | — | 0190-sliders.js |
| sliderBox | 13103 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13229 | 22 | — | 0190-sliders.js |
| sliderGif | 13253 | 39 | — | 0190-sliders.js |
| frameWithBand | 13293 | 12 | — | 0190-sliders.js |
| closedCurve | 13307 | 6 | — | 0190-sliders.js |
| selfCrossings | 13319 | 35 | — | 0190-sliders.js |
| crossesItself | 13354 | 38 | — | 0190-sliders.js |
| overlapShare | 13395 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13431 | 1 | — | 0190-sliders.js |
| curveValue | 13432 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13448 | 23 | — | 0190-sliders.js |
| computeCurves | 13471 | 12 | — | 0190-sliders.js |
| curvesBox | 13484 | 8 | — | 0190-sliders.js |
| drawCurves | 13492 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13512 | 10 | — | 0190-sliders.js |
| openPlot | 13522 | 204 | — | 0190-sliders.js |
| openPlotWith | 13734 | 30 | — | 0190-sliders.js |
| askEngine | 13770 | 4 | — | 0190-sliders.js |
| numValue | 13778 | 5 | — | 0190-sliders.js |
| exactText | 13784 | 4 | — | 0190-sliders.js |
| withoutC | 13791 | 8 | — | 0190-sliders.js |
| applyPending | 13800 | 45 | — | 0190-sliders.js |
| compute | 13845 | 98 | — | 0190-sliders.js |
| autoView | 13943 | 50 | — | 0190-sliders.js |
| ctlRoom | 13994 | 4 | — | 0190-sliders.js |
| withoutRoom | 13999 | 5 | — | 0190-sliders.js |
| gifRoom | 14005 | 5 | — | 0190-sliders.js |
| niceStep | 14010 | 6 | — | 0190-sliders.js |
| engineNum | 14017 | 3 | — | 0190-sliders.js |
| fmt | 14021 | 7 | — | 0190-sliders.js |
| gridValues | 14030 | 8 | — | 0190-sliders.js |
| viewOk | 14039 | 4 | — | 0190-sliders.js |
| draw | 14043 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14154 | 27 | — | 0190-sliders.js |
| shortValue | 14183 | 10 | — | 0190-sliders.js |
| zoom | 14193 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14224 | 134 | — | 0190-sliders.js |
| showPoint | 14358 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14384 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14432 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14433 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14438 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14454 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14458 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14459 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14474 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14503 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14513 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14534 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14586 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14593 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14597 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14608 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14619 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14630 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14655 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14670 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14691 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14698 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14705 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14724 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14742 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14744 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14757 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14786 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14791 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14804 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14812 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14814 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14833 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14856 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14862 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14870 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14889 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14920 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14932 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14945 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14947 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14952 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14958 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14959 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14961 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14962 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14969 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14987 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15014 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15082 | 62 | — | 0230-area.js |
| syncAreaBox | 15145 | 8 | — | 0230-area.js |
| setAreaOpen | 15155 | 11 | — | 0230-area.js |
| revToggled | 15168 | 11 | — | 0230-area.js |
| revFailed | 15187 | 6 | — | 0230-area.js |
| revLit | 15193 | 1 | — | 0230-area.js |
| revTo3d | 15194 | 25 | — | 0230-area.js |
| revHint | 15221 | 13 | — | 0230-area.js |
| revReady | 15236 | 7 | — | 0230-area.js |
| buildShapes | 15247 | 27 | — | 0230-area.js |
| buildShapes2d | 15274 | 1 | — | 0230-area.js |
| drawShape2d | 15277 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15288 | 23 | — | 0230-area.js |
| areaG | 15311 | 1 | — | 0230-area.js |
| areaTyped | 15315 | 1 | — | 0230-area.js |
| areaPairChanged | 15316 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15388 | 16 | — | 0230-area.js |
| findCrossings | 15408 | 34 | — | 0230-area.js |
| crossingsOver | 15445 | 12 | — | 0230-area.js |
| niceNumber | 15459 | 14 | — | 0230-area.js |
| short | 15473 | 1 | — | 0230-area.js |
| numberPart | 15475 | 4 | — | 0230-area.js |
| splitRoots | 15480 | 8 | — | 0230-area.js |
| computeArea | 15491 | 11 | — | 0230-area.js |
| areaKey | 15503 | 4 | — | 0230-area.js |
| showAreaMode | 15507 | 7 | — | 0230-area.js |
| setAreaMode | 15514 | 11 | — | 0230-area.js |
| revealArea | 15526 | 9 | — | 0230-area.js |
| computeAreaOnly | 15536 | 75 | — | 0230-area.js |
| seriesY | 15613 | 11 | — | 0230-area.js |
| drawArea | 15624 | 88 | — | 0230-area.js |
| fmtK | 15713 | 5 | — | 0230-area.js |
| revState | 15719 | 4 | — | 0230-area.js |
| revUndoable | 15723 | 12 | — | 0230-area.js |
| revRestore | 15735 | 7 | — | 0230-area.js |
| revOpen | 15743 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15762 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15763 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15765 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15770 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15782 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15785 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15799 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15833 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15840 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15848 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15868 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15878 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15882 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15937 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15939 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16077 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16104 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16185 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16329 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16361 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16374 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16390 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16391 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16393 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16405 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16418 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16425 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16429 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16440 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16646 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16663 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16829 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16847 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16850 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16874 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16894 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16901 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16926 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16939 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17005 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17119 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17154 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17167 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17197 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17219 | 1 | — | 0260-volume.js |
| shapeTo3d | 17221 | 7 | — | 0260-volume.js |
| buildVolume3d | 17228 | 143 | — | 0260-volume.js |
| volumeAuto | 17373 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17385 | 6 | — | 0260-volume.js |
| drawSphere | 17393 | 25 | — | 0260-volume.js |
| clearVolume | 17419 | 8 | — | 0260-volume.js |
| setVolumeShade | 17429 | 15 | — | 0260-volume.js |
| solidNow | 17452 | 7 | — | 0260-volume.js |
| showSolidValues | 17459 | 17 | — | 0260-volume.js |
| solidRefresh | 17477 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17482 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17489 | 30 | — | 0260-volume.js |
| volumeSetup | 17520 | 10 | — | 0260-volume.js |
| realRegion | 17540 | 10 | — | 0260-volume.js |
| findRealRegion | 17550 | 58 | — | 0260-volume.js |
| signChanges | 17609 | 9 | — | 0260-volume.js |
| polar | 17618 | 1 | — | 0260-volume.js |
| regionExpr | 17621 | 6 | — | 0260-volume.js |
| regionNumeric | 17629 | 10 | — | 0260-volume.js |
| regionDigits | 17640 | 1 | — | 0260-volume.js |
| regionExact | 17646 | 1 | — | 0260-volume.js |
| regionIntegral | 17649 | 9 | — | 0260-volume.js |
| aboutValue | 17659 | 1 | — | 0260-volume.js |
| computeVolume | 17662 | 32 | — | 0260-volume.js |
| encOffer | 17697 | 9 | — | 0260-volume.js |
| computeSurface | 17708 | 64 | — | 0260-volume.js |
| encD | 17795 | 1 | — | 0260-volume.js |
| encGrid | 17797 | 5 | — | 0260-volume.js |
| encParts | 17803 | 22 | — | 0260-volume.js |
| encEdge | 17827 | 14 | — | 0260-volume.js |
| nearSimples | 17842 | 12 | — | 0260-volume.js |
| nearSimple | 17854 | 1 | — | 0260-volume.js |
| shiftSq | 17856 | 1 | — | 0260-volume.js |
| encValues | 17858 | 1 | — | 0260-volume.js |
| encRound | 17860 | 39 | — | 0260-volume.js |
| encRect | 17901 | 33 | — | 0260-volume.js |
| encSum | 17936 | 28 | — | 0260-volume.js |
| encNumeric | 17966 | 6 | — | 0260-volume.js |
| encText | 17973 | 12 | — | 0260-volume.js |
| encExpr | 17987 | 13 | — | 0260-volume.js |
| encIntegral | 18002 | 20 | — | 0260-volume.js |
| encRegion | 18025 | 34 | — | 0260-volume.js |
| computeEnclosed | 18060 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18150 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18151 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18164 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18176 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18197 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18199 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18298 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18370 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18387 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18387 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18389 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18396 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18411 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18419 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18425 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18459 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18469 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18481 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18565 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18571 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18580 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18653 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18655 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18664 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18689 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18720 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18786 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18806 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18819 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18830 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18831 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18837 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18887 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18888 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18894 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18918 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18927 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18958 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18965 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18968 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18975 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18993 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18997 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19021 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19028 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19033 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19034 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19218 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19231 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19281 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19289 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19305 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19339 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19357 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19358 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19365 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19371 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19383 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19388 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19403 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19422 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19443 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19493 | 10 | — | 0290-3d-plot-1.js |
| labText | 19504 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19507 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19508 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19519 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19534 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19539 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19558 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19573 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19602 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19604 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19606 | 1 | — | 0290-3d-plot-1.js |
| digits | 19608 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19618 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19622 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19629 | 29 | — | 0290-3d-plot-1.js |
| digText | 19659 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19668 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19670 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19672 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19676 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19688 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19768 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19777 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19793 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19800 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19973 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20000 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20029 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20050 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20062 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20075 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20088 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20148 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20151 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20180 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20258 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20289 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20331 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20377 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20384 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20390 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20399 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20404 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20410 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20411 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20412 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20416 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20417 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20418 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20426 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20478 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20502 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20559 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20589 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20620 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20644 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20651 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20706 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20713 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20924 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20943 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20986 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20989 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20990 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20992 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20996 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21002 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21117 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21166 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21186 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21321 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21334 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21391 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21512 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21677 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21720 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21920 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21941 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21943 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21954 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21973 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22004 | 1 | — | 0310-3d-plot-3.js |
| pp | 22006 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22009 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22016 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22026 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22033 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22071 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22111 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22119 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22126 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22156 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22158 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22165 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22182 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22196 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22271 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22386 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22456 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22485 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22538 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22563 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22622 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22634 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22886 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22890 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23673 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23686 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23707 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23738 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23958 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23959 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23961 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23970 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23971 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23973 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23976 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23977 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23983 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23994 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23995 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24008 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24041 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24055 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24075 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24098 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24122 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24143 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24158 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24178 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24204 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24214 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24237 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24250 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24276 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24806 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24812 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24814 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24833 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24891 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24895 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24901 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24909 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24921 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25124 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25127 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25130 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25131 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25132 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25158 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25165 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25177 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25186 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25206 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25229 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25235 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25239 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25258 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25296 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25340 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25374 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25376 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25377 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25383 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25385 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25397 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25410 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25422 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25433 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25452 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25465 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25487 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25494 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25506 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25511 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25556 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25584 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25599 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25636 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25704 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25917 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25942 | 14 | — | 0380-user-definitions.js |
| noteNames | 25957 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25973 | 26 | — | 0380-user-definitions.js |
| renameDef | 26003 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26012 | 1 | — | 0380-user-definitions.js |
| openDefs | 26013 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26160 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26168 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26187 | 9 | — | 0390-exchange-rates.js |
| openRates | 26196 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26230 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26240 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26241 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26250 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26261 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26271 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26315 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26336 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26348 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26361 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26374 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26375 | 28 | — | 0400-history-search-selection.js |
| selKey | 26408 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26409 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26433 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26458 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26466 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26494 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26502 | 12 | — | 0400-history-search-selection.js |
| selMore | 26514 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26587 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26592 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26604 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26605 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26621 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26630 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26655 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26680 | 12 | — | 0410-memory-keys.js |
| showMemory | 26692 | 6 | — | 0410-memory-keys.js |
| memOp | 26704 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26721 | 3 | — | 0410-memory-keys.js |
| memAdd | 26724 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26774 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26791 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26801 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26807 | 5 | — | 0420-what-is-new.js |
| closeNews | 26814 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26815 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26860 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26883 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26884 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26887 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26898 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26900 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26929 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26939 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26944 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26953 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27003 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27005 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27021 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27030 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27039 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27057 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27079 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27097 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27106 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27123 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27126 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27132 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27141 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27151 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27162 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27186 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27207 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27208 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27222 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27228 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27234 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27249 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27353 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27360 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27388 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27394 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27403 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27410 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27419 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27424 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27429 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27430 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27431 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27440 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27445 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27456 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27463 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27487 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27490 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27507 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27538 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27545 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27548 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27551 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27555 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27566 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27585 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27804 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27822 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27824 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27832 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27835 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27844 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27851 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27858 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27886 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27887 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27891 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27903 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27917 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27979 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28012 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28101 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28114 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28147 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28210 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28212 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28248 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28277 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28279 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28281 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28294 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28300 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28303 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28308 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28369 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28379 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28389 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28492 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28567 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28617 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28690 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28730 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28735 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28741 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28799 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28808 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28828 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28829 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28830 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28832 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28835 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28836 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28882 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28897 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28901 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28907 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28913 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28959 | 1 | — | 0450-conversion.js |
| fuelFrom | 28960 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28963 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28982 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28984 | 5 | — | 0460-statistics-1.js |
| statNum | 28990 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29005 | 5 | — | 0460-statistics-1.js |
| statVal | 29014 | 4 | — | 0460-statistics-1.js |
| statPlain | 29026 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29037 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29049 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29061 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29074 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29081 | 4 | — | 0460-statistics-1.js |
| statMedian | 29091 | 1 | — | 0460-statistics-1.js |
| statSum | 29095 | 5 | — | 0460-statistics-1.js |
| statOne | 29101 | 17 | — | 0460-statistics-1.js |
| allSame | 29121 | 1 | — | 0460-statistics-1.js |
| statLine | 29124 | 17 | — | 0460-statistics-1.js |
| statR2 | 29143 | 10 | — | 0460-statistics-1.js |
| statModels | 29154 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29273 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29283 | 14 | — | 0460-statistics-1.js |
| slipKey | 29325 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29327 | 155 | — | 0460-statistics-1.js |
| importDecode | 29497 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29514 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29535 | 7 | — | 0460-statistics-1.js |
| importParse | 29543 | 33 | — | 0460-statistics-1.js |
| importFailText | 29576 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29587 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29602 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29677 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29701 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29707 | 2 | — | 0460-statistics-1.js |
| noteWord | 29711 | 1 | — | 0460-statistics-1.js |
| noteUses | 29713 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29727 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30403 | 9 | — | 0460-statistics-1.js |
| DISTS | 30413 | 7 | — | 0460-statistics-1.js |
| distCheck | 30422 | 7 | — | 0460-statistics-1.js |
| distPdf | 30430 | 14 | — | 0460-statistics-1.js |
| distMoments | 30465 | 7 | — | 0470-statistics-2.js |
| distRange | 30472 | 8 | — | 0470-statistics-2.js |
| distExpr | 30486 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30503 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30546 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30574 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30590 | 8 | — | 0470-statistics-2.js |
| tickNum | 30598 | 1 | — | 0470-statistics-2.js |
| binStep | 30602 | 10 | — | 0470-statistics-2.js |
| statPoly | 30613 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30634 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30636 | 1 | — | 0470-statistics-2.js |
| statsNow | 30642 | 1 | — | 0470-statistics-2.js |
| statsWith | 30649 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30661 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30684 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30698 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31436 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31821 | 1 | — | 0480-tools-1.js |
| toolMatches | 31822 | 6 | — | 0480-tools-1.js |
| toolTexts | 31833 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31846 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31855 | 4 | — | 0480-tools-1.js |
| toolMoment | 31864 | 1 | — | 0480-tools-1.js |
| toolCopy | 31865 | 1 | — | 0480-tools-1.js |
| toolKeep | 31866 | 1 | — | 0480-tools-1.js |
| toolMemo | 31868 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31869 | 1 | — | 0480-tools-1.js |
| itApi | 31870 | 8 | — | 0480-tools-1.js |
| loadCAD | 31879 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31885 | 4 | — | 0480-tools-1.js |
| cadApi | 31889 | 12 | — | 0480-tools-1.js |
| openCAD | 31901 | 4 | — | 0480-tools-1.js |
| pickCad | 31907 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31932 | 8 | — | 0480-tools-1.js |
| cadArrived | 31940 | 26 | — | 0480-tools-1.js |
| loadAR | 31967 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31970 | 4 | — | 0480-tools-1.js |
| arApi | 31976 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31983 | 3 | — | 0480-tools-1.js |
| loadTech | 31989 | 4 | — | 0480-tools-1.js |
| jsonOf | 31993 | 1 | — | 0480-tools-1.js |
| techApi | 31994 | 23 | — | 0480-tools-1.js |
| openTech | 32017 | 3 | — | 0480-tools-1.js |
| addToolLine | 32022 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32036 | 1 | — | 0480-tools-1.js |
| itKindOf | 32041 | 15 | — | 0480-tools-1.js |
| itWork | 32056 | 4 | — | 0480-tools-1.js |
| itPreview | 32061 | 8 | — | 0480-tools-1.js |
| itCommit | 32070 | 8 | — | 0480-tools-1.js |
| updateItBand | 32081 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32097 | 3 | — | 0480-tools-1.js |
| useTool | 32100 | 11 | — | 0480-tools-1.js |
| toolRow | 32111 | 5 | — | 0480-tools-1.js |
| openTools | 32116 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32182 | 2 | — | 0480-tools-1.js |
| PV | 32185 | 23 | — | 0480-tools-1.js |
| PHYS | 32210 | 144 | — | 0480-tools-1.js |
| sigDigits | 32355 | 8 | — | 0480-tools-1.js |
| sigRound | 32365 | 13 | — | 0480-tools-1.js |
| unitShow | 32379 | 1 | — | 0480-tools-1.js |
| supNum | 32380 | 1 | — | 0480-tools-1.js |
| unitDim | 32383 | 8 | — | 0480-tools-1.js |
| physValue | 32393 | 14 | — | 0480-tools-1.js |
| physParse | 32408 | 6 | — | 0480-tools-1.js |
| physSolve | 32415 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32456 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32657 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32658 | 1 | — | 0480-tools-1.js |
| prRng | 32661 | 5 | — | 0480-tools-1.js |
| prGcd | 32666 | 1 | — | 0480-tools-1.js |
| prQ | 32667 | 1 | — | 0480-tools-1.js |
| prQtext | 32668 | 1 | — | 0480-tools-1.js |
| prPoly | 32671 | 9 | — | 0480-tools-1.js |
| prMake | 32681 | 75 | — | 0480-tools-1.js |
| prSteps | 32757 | 1 | — | 0480-tools-1.js |
| prAsk | 32758 | 6 | — | 0480-tools-1.js |
| prAnswer | 32765 | 8 | — | 0480-tools-1.js |
| prParts | 32774 | 7 | — | 0480-tools-1.js |
| prJudge | 32782 | 23 | — | 0480-tools-1.js |
| prHint | 32806 | 11 | — | 0480-tools-1.js |
| prRedo | 32817 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32818 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32819 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32823 | 2 | — | 0480-tools-1.js |
| prIsIT | 32825 | 1 | — | 0480-tools-1.js |
| prSub | 32826 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32827 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32828 | 76 | — | 0480-tools-1.js |
| prAskIT | 32904 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32930 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32942 | 18 | — | 0480-tools-1.js |
| prHintIT | 32961 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32989 | 32 | — | 0480-tools-1.js |
| itGoName | 33137 | 6 | — | 0490-tools-2.js |
| itGo | 33143 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33148 | 23 | — | 0490-tools-2.js |
| openITIndex | 33171 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33185 | 13 | — | 0490-tools-2.js |
| prPrint | 33198 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33208 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33318 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33402 | 1 | — | 0490-tools-2.js |
| cardOf | 33411 | 1 | — | 0490-tools-2.js |
| levelName | 33412 | 1 | — | 0490-tools-2.js |
| openLearn | 33413 | 30 | — | 0490-tools-2.js |
| cardGraph | 33444 | 34 | — | 0490-tools-2.js |
| cardExample | 33482 | 18 | — | 0490-tools-2.js |
| cardSection | 33500 | 1 | — | 0490-tools-2.js |
| symLearned | 33517 | 1 | — | 0490-tools-2.js |
| symDictInto | 33518 | 26 | — | 0490-tools-2.js |
| symExample | 33548 | 7 | — | 0490-tools-2.js |
| symSlider | 33556 | 25 | — | 0490-tools-2.js |
| openSymCard | 33582 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33609 | 33 | — | 0490-tools-2.js |
| openCard | 33643 | 34 | — | 0490-tools-2.js |
| autoArgs | 33678 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33688 | 27 | — | 0490-tools-2.js |
| keyWhere | 33719 | 8 | — | 0490-tools-2.js |
| howShown | 33727 | 1 | — | 0490-tools-2.js |
| howGo | 33728 | 1 | — | 0490-tools-2.js |
| howRow | 33729 | 9 | — | 0490-tools-2.js |
| cardForLine | 33739 | 24 | — | 0490-tools-2.js |
| cardKeys | 33764 | 1 | — | 0490-tools-2.js |
| cardHow | 33769 | 7 | — | 0490-tools-2.js |
| lsE | 33777 | 1 | — | 0490-tools-2.js |
| lsS | 33778 | 1 | — | 0490-tools-2.js |
| lessonFill | 33789 | 10 | — | 0490-tools-2.js |
| prHow | 33800 | 1 | — | 0490-tools-2.js |
| unitSheet | 33803 | 10 | — | 0490-tools-2.js |
| newestLine | 33816 | 1 | — | 0490-tools-2.js |
| openToolId | 33817 | 1 | — | 0490-tools-2.js |
| open3dTry | 33818 | 7 | — | 0490-tools-2.js |
| needLine | 33825 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33826 | 36 | — | 0490-tools-2.js |
| openAppCard | 33862 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33881 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33886 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33894 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33906 | 8 | — | 0500-lists.js |
| openLists | 33914 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33924 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33990 | 2 | — | 0510-result-actions.js |
| copyActs | 33992 | 1 | — | 0510-result-actions.js |
| valueSheet | 33993 | 6 | — | 0510-result-actions.js |
| resultSheet | 34007 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34020 | 7 | — | 0510-result-actions.js |
| keepResult | 34034 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34207 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34412 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34449 | 11 | — | 0520-settings.js |
| fitBar | 34466 | 8 | — | 0520-settings.js |
| fitEntry | 34484 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34500 | 10 | — | 0520-settings.js |
| precisionSheet | 34511 | 14 | — | 0520-settings.js |
| cycle | 34525 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34551 | 5 | — | 0530-about.js |
| shareApp | 34557 | 6 | — | 0530-about.js |
| sendFeedback | 34565 | 9 | — | 0530-about.js |
| openAbout | 34574 | 51 | — | 0530-about.js |
| loadLicenses | 34626 | 10 | — | 0530-about.js |
| openLicenses | 34636 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34666 | 1 | — | 0540-pro.js |
| proPrompt | 34672 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34709 | 5 | — | 0540-pro.js |
| openTerms | 34717 | 1 | — | 0540-pro.js |
| cautionLine | 34723 | 4 | — | 0540-pro.js |
| joinSentences | 34728 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34733 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34745 | 1 | — | 0540-pro.js |
| PRO_LINE | 34747 | 24 | — | 0540-pro.js |
| PRO_INFO | 34772 | 32 | — | 0540-pro.js |
| proFeatures | 34808 | 7 | — | 0540-pro.js |
| proIco | 34838 | 6 | — | 0540-pro.js |
| freeFeatures | 34845 | 6 | — | 0540-pro.js |
| openPro | 34851 | 7 | — | 0540-pro.js |
| proStrip | 34862 | 18 | — | 0540-pro.js |
| fillPro | 34880 | 78 | — | 0540-pro.js |
| buyPro | 34958 | 4 | — | 0540-pro.js |
| restorePro | 34962 | 5 | — | 0540-pro.js |
| proChanged | 34968 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34984 | 30 | — | 0550-export.js |
| plainNumber | 35019 | 4 | — | 0550-export.js |
| clearHistImport | 35031 | 4 | histImport | 0550-export.js |
| importHistory | 35035 | 6 | histImport | 0550-export.js |
| csvContext | 35056 | 6 | — | 0550-export.js |
| readContext | 35062 | 13 | — | 0550-export.js |
| mapSnapshot | 35075 | 1 | — | 0550-export.js |
| fitFormOk | 35080 | 1 | — | 0550-export.js |
| histArith | 35086 | 28 | — | 0550-export.js |
| histValueOk | 35114 | 1 | — | 0550-export.js |
| histDec | 35122 | 1 | — | 0550-export.js |
| histKindCell | 35130 | 1 | — | 0550-export.js |
| histValueCell | 35137 | 1 | — | 0550-export.js |
| histSolFits | 35140 | 9 | — | 0550-export.js |
| histValueFits | 35152 | 21 | — | 0550-export.js |
| histToolFromFile | 35177 | 15 | — | 0550-export.js |
| histKeyExpr | 35193 | 1 | — | 0550-export.js |
| histFromComma | 35195 | 7 | — | 0550-export.js |
| histFromFile | 35206 | 6 | — | 0550-export.js |
| histExprFromFile | 35215 | 4 | — | 0550-export.js |
| histMinute | 35221 | 1 | — | 0550-export.js |
| histFileSame | 35234 | 23 | — | 0550-export.js |
| histAnswerKey | 35260 | 6 | — | 0550-export.js |
| histSameLine | 35269 | 2 | — | 0550-export.js |
| renumberRead | 35275 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35290 | 6 | — | 0550-export.js |
| parseHistoryFile | 35297 | 91 | — | 0550-export.js |
| histCsvKey | 35413 | 1 | — | 0550-export.js |
| readHistoryFile | 35422 | 85 | histPinned | 0550-export.js |
| historyFileText | 35511 | 1 | — | 0550-export.js |
| exportHistory | 35514 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35545 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35550 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35558 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35568 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35574 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35583 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35601 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35631 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35654 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35661 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35696 | 7 | — | 0570-back-pause.js |
| resetKeys | 35707 | 5 | — | 0570-back-pause.js |
| resetSheet | 35712 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35737 | 12 | — | 0570-back-pause.js |
| undoReady | 35751 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35755 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35757 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35760 | 7 | — | 0570-back-pause.js |
| resetAll | 35767 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35797 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35806 | 23 | — | 0570-back-pause.js |
| defsOf | 35829 | 1 | — | 0570-back-pause.js |
| namesGone | 35831 | 10 | — | 0570-back-pause.js |
| putBackLater | 35844 | 7 | — | 0570-back-pause.js |
| lostSheet | 35853 | 10 | — | 0570-back-pause.js |
| resetUndo | 35863 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35924 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35933 | 4 | — | 0570-back-pause.js |
| plainObj | 35937 | 1 | — | 0570-back-pause.js |
| keptInner | 35939 | 1 | — | 0570-back-pause.js |
| nameOk | 35941 | 1 | — | 0570-back-pause.js |
| textOk | 35942 | 1 | — | 0570-back-pause.js |
| defVarOk | 35943 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35944 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35947 | 2 | — | 0570-back-pause.js |
| backupValue | 35950 | 57 | — | 0570-back-pause.js |
| backupCheck | 36010 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36059 | 4 | — | 0570-back-pause.js |
| utf8Size | 36084 | 10 | — | 0570-back-pause.js |
| megabytes | 36094 | 1 | — | 0570-back-pause.js |
| groupedInt | 36095 | 1 | — | 0570-back-pause.js |
| backupOver | 36097 | 35 | — | 0570-back-pause.js |
| backupData | 36133 | 24 | — | 0570-back-pause.js |
| backupExport | 36157 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36194 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36208 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36226 | 13 | — | 0570-back-pause.js |
| backupArrived | 36240 | 7 | — | 0570-back-pause.js |
| backupSheet | 36248 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36278 | 1 | — | 0570-back-pause.js |
| defineEach | 36280 | 12 | — | 0570-back-pause.js |
| backupApply | 36292 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36343 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36344 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36377 | 3 | — | 0580-boot.js |
| activeSkin | 36380 | 1 | — | 0580-boot.js |
| skinFace | 36382 | 6 | — | 0580-boot.js |
| openSettingAt | 36389 | 8 | — | 0580-boot.js |
| openThemes | 36398 | 5 | — | 0580-boot.js |
| closeSkinTip | 36408 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36409 | 21 | skinTip | 0580-boot.js |
| tellBars | 36433 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36443 | 7 | — | 0580-boot.js |
| addKeyHint | 36451 | 4 | — | 0580-boot.js |
| syncKeyHints | 36455 | 6 | — | 0580-boot.js |
| fitKeyHints | 36463 | 13 | — | 0580-boot.js |
| applyTheme | 36477 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36508 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36532 | 20 | — | 0580-boot.js |
| chooseLanguage | 36555 | 5 | — | 0580-boot.js |
| langAutoLabel | 36561 | 5 | — | 0580-boot.js |
| langAutoNote | 36566 | 1 | — | 0580-boot.js |
| setLanguage | 36567 | 25 | — | 0580-boot.js |
| boot | 36616 | 28 | — | 0580-boot.js |
| startupMark | 36649 | 8 | — | 0580-boot.js |
| startEngine | 36657 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
