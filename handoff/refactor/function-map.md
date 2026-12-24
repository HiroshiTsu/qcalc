# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,834、ページの関数の一番上の関数 1,640、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22940 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30826 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29857 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24327 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5203 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22684 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25763 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27724 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13554 | 215 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34342 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16493 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24979 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21770 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32587 | 193 | tools | 0480-tools-1.js |
| openWhole | 8940 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19087 | 184 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31564 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20763 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19854 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16716 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21562 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29457 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11291 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32340 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17279 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26116 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16238 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4679 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15990 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14265 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11454 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1727 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2719 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27958 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1593 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10670 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1734 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2224 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2460 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26286 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8069 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2684 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26414 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29730 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1731 | 47 | 2 | keepLine, releaseKept |
| histSel | 1709 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1736 | 7 | 2 | liveCell, liveCellOff |
| page | 2018 | 7 | 2 | setPage, settingsChanged |
| sugData | 12375 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1711 | 5 | 2 | memAdd, memOp |
| backupTip | 36462 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1709 | 4 | 2 | closeNews, showNews |
| fromBand | 1737 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5169 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5169 | 3 | 2 | commit, commitWork |
| skinTip | 36527 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1709 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1736 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1807 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1735 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5169 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11832 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12375 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35174 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3456 | 11 | 1 | startEngine |
| ansNos | 1610 | 9 | 1 | setAnsNos |
| PRO | 1159 | 6 | 1 | proChanged |
| keysFolded | 2268 | 6 | 1 | foldKeys |
| dualKeys | 2224 | 5 | 1 | applyDualKeys |
| histTouching | 1750 | 4 | 1 | histTouchEnd |
| rpnKeys | 2177 | 4 | 1 | buildKeypad |
| digitsSeen | 27162 | 4 | 1 | digitsMark |
| histReveal | 1740 | 3 | 1 | revealHistLine |
| pinch | 1867 | 3 | 1 | bindPinch |
| engineName | 34687 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1735 | 2 | 1 | showPreview |
| progEl | 2396 | 2 | 1 | progBand |
| previewTimer | 3456 | 2 | 1 | exprChanged |
| busyTimer | 5169 | 2 | 1 | commitWork |
| flashTimer | 5486 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 10 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 991 | 1 | — | 0050-number-format.js |
| answerDisplay | 993 | 1 | — | 0050-number-format.js |
| withSigns | 994 | 9 | — | 0050-number-format.js |
| mathSource | 1020 | 13 | — | 0050-number-format.js |
| drawMath | 1034 | 1 | — | 0050-number-format.js |
| commaMath | 1036 | 17 | — | 0050-number-format.js |
| decSign | 1054 | 1 | — | 0050-number-format.js |
| digitSpaces | 1066 | 23 | — | 0050-number-format.js |
| groupedRun | 1092 | 11 | — | 0050-number-format.js |
| barsProblem | 1106 | 5 | — | 0050-number-format.js |
| formatProblem | 1112 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1160 | 8 | — | 0060-pro.js |
| proOffered | 1168 | 1 | — | 0060-pro.js |
| hasPro | 1169 | 1 | — | 0060-pro.js |
| proGate | 1240 | 6 | — | 0060-pro.js |
| maxPrecision | 1246 | 1 | — | 0060-pro.js |
| try3dLeft | 1256 | 4 | — | 0060-pro.js |
| can3d | 1260 | 1 | — | 0060-pro.js |
| may3d | 1262 | 1 | — | 0060-pro.js |
| open3dOk | 1264 | 6 | — | 0060-pro.js |
| startTry3d | 1270 | 6 | — | 0060-pro.js |
| endTry3d | 1277 | 7 | — | 0060-pro.js |
| showTry3d | 1284 | 1 | — | 0060-pro.js |
| trycadLeft | 1289 | 1 | — | 0060-pro.js |
| trycadMark | 1293 | 1 | — | 0060-pro.js |
| trycadWasOn | 1294 | 1 | — | 0060-pro.js |
| cadOk | 1295 | 12 | — | 0060-pro.js |
| endTrycad | 1307 | 6 | — | 0060-pro.js |
| left3d | 1315 | 6 | — | 0060-pro.js |
| reviewApi | 1345 | 4 | — | 0060-pro.js |
| reviewRec | 1349 | 1 | — | 0060-pro.js |
| installTime | 1357 | 6 | — | 0060-pro.js |
| reviewWhy | 1364 | 22 | — | 0060-pro.js |
| reviewMoment | 1387 | 6 | — | 0060-pro.js |
| askReview | 1393 | 6 | — | 0060-pro.js |
| reviewNote | 1399 | 1 | — | 0060-pro.js |
| noteUse | 1405 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1410 | 9 | — | 0060-pro.js |
| reviewDone | 1420 | 7 | — | 0060-pro.js |
| decimalsOnly | 1434 | 1 | — | 0060-pro.js |
| optsFor | 1435 | 4 | — | 0060-pro.js |
| addNotes | 1442 | 4 | — | 0060-pro.js |
| exactBeside | 1449 | 4 | — | 0060-pro.js |
| plainerForms | 1453 | 17 | — | 0060-pro.js |
| engineOpts | 1470 | 7 | — | 0060-pro.js |
| timeLimit | 1500 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1518 | 14 | — | 0070-history.js |
| histLineCheck | 1558 | 16 | — | 0070-history.js |
| validAnsNo | 1574 | 1 | — | 0070-history.js |
| histNoOf | 1592 | 1 | — | 0070-history.js |
| numberLines | 1595 | 6 | histNo | 0070-history.js |
| ansSkip | 1609 | 1 | — | 0070-history.js |
| setAnsNos | 1618 | 4 | ansNos | 0070-history.js |
| ansOf | 1624 | 13 | — | 0070-history.js |
| ansFollowHistory | 1639 | 13 | — | 0070-history.js |
| ansNowIndex | 1653 | 6 | — | 0070-history.js |
| ansNowAt | 1660 | 6 | — | 0070-history.js |
| toAsk | 1681 | 1 | — | 0070-history.js |
| askUses | 1682 | 16 | — | 0070-history.js |
| saveHistoryNow | 1699 | 1 | — | 0070-history.js |
| trimHistory | 1702 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1761 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1767 | 1 | — | 0080-elements-1.js |
| histUser | 1768 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1769 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1795 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1810 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1821 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1843 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1849 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1868 | 1 | — | 0080-elements-1.js |
| pinchApply | 1871 | 9 | — | 0080-elements-1.js |
| freezeLong | 1884 | 9 | — | 0080-elements-1.js |
| thawLong | 1893 | 1 | — | 0080-elements-1.js |
| bindPinch | 1894 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2004 | 1 | — | 0080-elements-1.js |
| makeKey | 2043 | 44 | — | 0080-elements-1.js |
| bindPress | 2090 | 26 | — | 0080-elements-1.js |
| openVarPop | 2119 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2133 | 1 | — | 0080-elements-1.js |
| symPage | 2137 | 23 | — | 0080-elements-1.js |
| symFields | 2161 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2178 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2226 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2249 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2250 | 12 | — | 0080-elements-1.js |
| foldKeys | 2269 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2285 | 35 | — | 0080-elements-1.js |
| setPage | 2320 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2333 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2346 | 9 | — | 0080-elements-1.js |
| progOn | 2366 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2367 | 4 | — | 0080-elements-1.js |
| progType | 2372 | 7 | — | 0080-elements-1.js |
| progInt | 2380 | 5 | — | 0080-elements-1.js |
| progParts | 2385 | 11 | — | 0080-elements-1.js |
| progBand | 2397 | 10 | progEl | 0080-elements-1.js |
| progSave | 2407 | 1 | — | 0080-elements-1.js |
| rpnClean | 2423 | 10 | — | 0080-elements-1.js |
| rpnItem | 2434 | 8 | — | 0080-elements-1.js |
| rpnLine | 2443 | 1 | — | 0080-elements-1.js |
| rpnFill | 2445 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2452 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2459 | 1 | — | 0080-elements-1.js |
| rpnSave | 2461 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2462 | 1 | — | 0080-elements-1.js |
| rpnKey | 2466 | 7 | — | 0080-elements-1.js |
| rpnArg | 2476 | 14 | — | 0080-elements-1.js |
| rpnWork | 2493 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2503 | 1 | — | 0080-elements-1.js |
| rpnTake | 2504 | 15 | — | 0080-elements-1.js |
| rpnOp | 2519 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2544 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2555 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2566 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2572 | 7 | — | 0080-elements-1.js |
| rpnShown | 2583 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2596 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2627 | 6 | — | 0080-elements-1.js |
| progRefresh | 2634 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2639 | 37 | — | 0080-elements-1.js |
| offerUndo | 2685 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2690 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2708 | 8 | — | 0080-elements-1.js |
| tgt | 2721 | 1 | — | 0080-elements-1.js |
| boxed | 2721 | 1 | — | 0080-elements-1.js |
| targetChanged | 2722 | 1 | — | 0080-elements-1.js |
| boxSelected | 2724 | 1 | — | 0080-elements-1.js |
| insert | 2725 | 32 | — | 0080-elements-1.js |
| naturalKey | 2762 | 17 | — | 0080-elements-1.js |
| naturalMove | 2781 | 11 | — | 0080-elements-1.js |
| mlOn | 2799 | 1 | — | 0080-elements-1.js |
| mlSetup | 2810 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2839 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2841 | 1 | — | 0080-elements-1.js |
| mlFromField | 2844 | 12 | — | 0080-elements-1.js |
| mlChanged | 2857 | 12 | — | 0080-elements-1.js |
| mlWords | 2870 | 5 | — | 0080-elements-1.js |
| mlTeX | 2880 | 15 | — | 0080-elements-1.js |
| mlInsert | 2896 | 11 | — | 0080-elements-1.js |
| mlAction | 2908 | 9 | — | 0080-elements-1.js |
| action | 2917 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3008 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3126 | 14 | — | 0080-elements-1.js |
| autosize | 3140 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3162 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3169 | 15 | — | 0080-elements-1.js |
| revealX | 3184 | 15 | — | 0080-elements-1.js |
| focusExpr | 3199 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3217 | 20 | — | 0085-key-tabs-fit.js |
| exprKeys | 3260 | 11 | — | 0087-expr-keys.js |
| fpLine | 3272 | 4 | — | 0087-expr-keys.js |
| fpView | 3277 | 10 | — | 0087-expr-keys.js |
| fpKey | 3287 | 5 | — | 0087-expr-keys.js |
| fpEquals | 3292 | 1 | — | 0087-expr-keys.js |
| fpAct | 3293 | 1 | — | 0087-expr-keys.js |
| fpDo | 3294 | 1 | — | 0087-expr-keys.js |
| fpDefs | 3297 | 3 | — | 0087-expr-keys.js |
| fpLetters | 3300 | 7 | — | 0087-expr-keys.js |
| fpPage | 3307 | 9 | — | 0087-expr-keys.js |
| fpSwitch | 3317 | 9 | — | 0087-expr-keys.js |
| fpBuild | 3326 | 24 | — | 0087-expr-keys.js |
| fpRow | 3351 | 16 | — | 0087-expr-keys.js |
| showExprKeys | 3367 | 13 | — | 0087-expr-keys.js |
| fpRoom | 3383 | 18 | — | 0087-expr-keys.js |
| hideExprKeys | 3401 | 6 | — | 0087-expr-keys.js |
| normalizeJa | 3411 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3429 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3440 | 6 | — | 0090-elements-2.js |
| normalizeField | 3446 | 7 | — | 0090-elements-2.js |
| noteField | 3463 | 9 | — | 0090-elements-2.js |
| stepField | 3472 | 13 | — | 0090-elements-2.js |
| syncTyping | 3487 | 1 | — | 0090-elements-2.js |
| exprChanged | 3488 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3509 | 1 | — | 0090-elements-2.js |
| asRead | 3510 | 1 | — | 0090-elements-2.js |
| treeProblem | 3512 | 16 | — | 0090-elements-2.js |
| isOpen | 3529 | 1 | — | 0090-elements-2.js |
| updateMathView | 3533 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3563 | 8 | — | 0090-elements-2.js |
| mathMarks | 3574 | 9 | — | 0090-elements-2.js |
| naturalSource | 3586 | 8 | — | 0090-elements-2.js |
| revealAt | 3594 | 10 | — | 0090-elements-2.js |
| revealIn | 3605 | 5 | — | 0090-elements-2.js |
| inputNotes | 3642 | 74 | — | 0090-elements-2.js |
| withNotes | 3718 | 10 | — | 0090-elements-2.js |
| previewFor | 3730 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3755 | 9 | — | 0090-elements-2.js |
| previewRefs | 3767 | 9 | — | 0090-elements-2.js |
| runPreview | 3776 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3813 | 16 | — | 0090-elements-2.js |
| shownText | 3830 | 6 | — | 0090-elements-2.js |
| displayResult | 3836 | 6 | — | 0090-elements-2.js |
| copyResultText | 3844 | 5 | — | 0090-elements-2.js |
| latexOf | 3852 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3886 | 20 | — | 0090-elements-2.js |
| ungroupText | 3908 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3914 | 4 | — | 0090-elements-2.js |
| resultText | 3918 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3929 | 40 | — | 0090-elements-2.js |
| supText | 3982 | 1 | — | 0090-elements-2.js |
| topApprox | 3984 | 13 | — | 0090-elements-2.js |
| resultLines | 3998 | 7 | — | 0090-elements-2.js |
| hasUnits | 4006 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4012 | 7 | — | 0090-elements-2.js |
| numberNodes | 4022 | 41 | — | 0090-elements-2.js |
| plainInto | 4064 | 14 | — | 0090-elements-2.js |
| groupText | 4084 | 14 | — | 0090-elements-2.js |
| mathWords | 4102 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4166 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4197 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4234 | 7 | — | 0090-elements-2.js |
| showResult | 4241 | 20 | — | 0090-elements-2.js |
| showReply | 4261 | 1 | — | 0090-elements-2.js |
| fitLines | 4264 | 33 | — | 0090-elements-2.js |
| isMathWord | 4300 | 1 | — | 0090-elements-2.js |
| mathResult | 4303 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4443 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4444 | 6 | — | 0090-elements-2.js |
| localMessage | 4450 | 13 | — | 0090-elements-2.js |
| sayable | 4471 | 1 | — | 0090-elements-2.js |
| POLE | 4472 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4473 | 1 | — | 0090-elements-2.js |
| typedCall | 4475 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4479 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4490 | 1 | — | 0100-giac-1.js |
| casKind | 4494 | 4 | — | 0100-giac-1.js |
| lateReply | 4498 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4500 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4511 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4512 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4522 | 7 | — | 0100-giac-1.js |
| casHint | 4530 | 13 | — | 0100-giac-1.js |
| casLoad | 4546 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4550 | 9 | — | 0100-giac-1.js |
| casFailText | 4561 | 1 | — | 0100-giac-1.js |
| casPlain | 4568 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4569 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4574 | 6 | — | 0100-giac-1.js |
| casChecks | 4583 | 1 | — | 0100-giac-1.js |
| casSame | 4584 | 1 | — | 0100-giac-1.js |
| casClose | 4584 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4585 | 1 | — | 0100-giac-1.js |
| casCheck | 4585 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4592 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4622 | 21 | — | 0100-giac-1.js |
| casAngled | 4648 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4654 | 12 | — | 0100-giac-1.js |
| casSigned | 4669 | 9 | — | 0100-giac-1.js |
| casTry | 4679 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4825 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4848 | 64 | — | 0100-giac-1.js |
| whyNone | 4913 | 6 | — | 0100-giac-1.js |
| topArgs | 4920 | 10 | — | 0100-giac-1.js |
| orderNote | 4932 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4935 | 1 | — | 0100-giac-1.js |
| engineForm | 4936 | 1 | — | 0100-giac-1.js |
| exactAgain | 4947 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4958 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4996 | 15 | — | 0100-giac-1.js |
| quantityName | 5011 | 1 | — | 0100-giac-1.js |
| dimText | 5013 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5025 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5030 | 25 | — | 0100-giac-1.js |
| showPreview | 5063 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5075 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5076 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5077 | 36 | — | 0100-giac-1.js |
| inchHint | 5116 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5127 | 1 | — | 0100-giac-1.js |
| symbolNote | 5130 | 20 | — | 0100-giac-1.js |
| inchNote | 5150 | 11 | — | 0100-giac-1.js |
| cutMessage | 5162 | 6 | — | 0100-giac-1.js |
| commit | 5184 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5200 | 3 | — | 0100-giac-1.js |
| commitWork | 5203 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5480 | 1 | — | 0100-giac-1.js |
| keptStale | 5481 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5483 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5487 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5494 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5540 | 19 | — | 0100-giac-1.js |
| releaseKept | 5561 | 31 | kept | 0100-giac-1.js |
| keptCut | 5598 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5649 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5673 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5683 | 16 | — | 0100-giac-1.js |
| definitionMade | 5699 | 24 | — | 0100-giac-1.js |
| setInput | 5723 | 11 | — | 0100-giac-1.js |
| hasAns | 5740 | 1 | — | 0110-giac-2.js |
| ansResolved | 5741 | 14 | — | 0110-giac-2.js |
| ansAgain | 5760 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5784 | 7 | — | 0110-giac-2.js |
| announce | 5816 | 7 | — | 0110-giac-2.js |
| formBoxes | 5849 | 1 | — | 0110-giac-2.js |
| cfRow | 5851 | 1 | — | 0110-giac-2.js |
| cfCol | 5852 | 1 | — | 0110-giac-2.js |
| cfOp | 5853 | 1 | — | 0110-giac-2.js |
| cfBig | 5854 | 1 | — | 0110-giac-2.js |
| cfT | 5855 | 1 | — | 0110-giac-2.js |
| cfLbl | 5856 | 1 | — | 0110-giac-2.js |
| textWidth | 5956 | 1 | — | 0110-giac-2.js |
| cfTeX | 5958 | 1 | — | 0110-giac-2.js |
| renderTeX | 5959 | 4 | — | 0110-giac-2.js |
| scanBox | 5967 | 11 | — | 0110-giac-2.js |
| boxText | 5979 | 5 | — | 0110-giac-2.js |
| isName | 5984 | 1 | — | 0110-giac-2.js |
| asUnknown | 5987 | 5 | — | 0110-giac-2.js |
| formUnknown | 5995 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5997 | 9 | — | 0110-giac-2.js |
| formVar | 6007 | 5 | — | 0110-giac-2.js |
| formValue | 6012 | 10 | — | 0110-giac-2.js |
| eqNames | 6023 | 4 | — | 0110-giac-2.js |
| countEq | 6027 | 1 | — | 0110-giac-2.js |
| formProblems | 6029 | 36 | — | 0110-giac-2.js |
| formMissing | 6066 | 9 | — | 0110-giac-2.js |
| openForm | 6076 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6199 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6261 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6285 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6335 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6339 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6374 | 7 | — | 0110-giac-2.js |
| showCellPos | 6381 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6386 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6414 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6424 | 1 | — | 0110-giac-2.js |
| buildEquations | 6425 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6459 | 2 | — | 0110-giac-2.js |
| removeEquation | 6461 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6472 | 6 | — | 0110-giac-2.js |
| eqSide | 6479 | 5 | — | 0110-giac-2.js |
| solveExpr | 6484 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6498 | 4 | — | 0110-giac-2.js |
| closeForm | 6502 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6514 | 4 | — | 0110-giac-2.js |
| focusBox | 6521 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6530 | 11 | — | 0110-giac-2.js |
| formEnter | 6544 | 17 | — | 0110-giac-2.js |
| formChanged | 6561 | 68 | — | 0110-giac-2.js |
| revealResult | 6633 | 14 | — | 0110-giac-2.js |
| formInsert | 6648 | 17 | — | 0110-giac-2.js |
| formCalculate | 6665 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6698 | 8 | — | 0110-giac-2.js |
| formRestore | 6706 | 8 | — | 0110-giac-2.js |
| formRemember | 6715 | 19 | — | 0110-giac-2.js |
| keepDraft | 6737 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6742 | 5 | — | 0110-giac-2.js |
| formStep | 6748 | 14 | — | 0110-giac-2.js |
| formClear | 6762 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6773 | 23 | — | 0110-giac-2.js |
| matrixCells | 6797 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6807 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6820 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6837 | 11 | — | 0110-giac-2.js |
| pasteValue | 6850 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6858 | 10 | — | 0110-giac-2.js |
| pastedValues | 6869 | 12 | — | 0110-giac-2.js |
| pasteText | 6883 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6889 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6956 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6965 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6994 | 27 | — | 0110-giac-2.js |
| parseBlock | 7021 | 17 | — | 0110-giac-2.js |
| formPaste | 7038 | 42 | — | 0110-giac-2.js |
| splitTop | 7082 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7093 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7136 | 9 | — | 0110-giac-2.js |
| hasX | 7151 | 1 | — | 0110-giac-2.js |
| r6 | 7152 | 1 | — | 0110-giac-2.js |
| eqVars | 7153 | 4 | — | 0110-giac-2.js |
| formGraphable | 7157 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7177 | 12 | — | 0110-giac-2.js |
| around | 7189 | 1 | — | 0110-giac-2.js |
| pairText | 7190 | 1 | — | 0110-giac-2.js |
| formGraph | 7191 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7275 | 11 | — | 0120-giac-3.js |
| plotSystem | 7287 | 15 | — | 0120-giac-3.js |
| matrixRows | 7313 | 15 | — | 0120-giac-3.js |
| graphRoute | 7328 | 39 | — | 0120-giac-3.js |
| graphOf | 7367 | 23 | — | 0120-giac-3.js |
| graphLabel | 7391 | 2 | — | 0120-giac-3.js |
| plottable | 7398 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7407 | 1 | — | 0120-giac-3.js |
| beforeClose | 7409 | 4 | — | 0120-giac-3.js |
| selectBox | 7415 | 17 | — | 0120-giac-3.js |
| firstPart | 7434 | 1 | — | 0120-giac-3.js |
| referenceParts | 7448 | 1 | — | 0120-giac-3.js |
| referenceText | 7449 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7450 | 1 | — | 0120-giac-3.js |
| lineRefs | 7452 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7453 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7480 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7487 | 20 | — | 0120-giac-3.js |
| putAns | 7510 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7521 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7523 | 1 | — | 0120-giac-3.js |
| rowValue | 7554 | 8 | — | 0120-giac-3.js |
| insertText | 7565 | 1 | — | 0120-giac-3.js |
| wrapValue | 7566 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7569 | 7 | — | 0120-giac-3.js |
| roundHowText | 7577 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7583 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7589 | 1 | — | 0120-giac-3.js |
| sureZeros | 7594 | 5 | — | 0120-giac-3.js |
| farFrom | 7600 | 8 | — | 0120-giac-3.js |
| halfUlp | 7609 | 1 | — | 0120-giac-3.js |
| keptValue | 7617 | 7 | — | 0120-giac-3.js |
| applyUnc | 7626 | 1 | — | 0120-giac-3.js |
| settlePM | 7631 | 1 | — | 0120-giac-3.js |
| settleUnc | 7636 | 22 | — | 0120-giac-3.js |
| pmRight | 7675 | 1 | — | 0120-giac-3.js |
| lossKind | 7676 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7691 | 1 | — | 0120-giac-3.js |
| lossFound | 7694 | 18 | — | 0120-giac-3.js |
| settleLoss | 7714 | 34 | — | 0120-giac-3.js |
| lossPreview | 7750 | 6 | — | 0120-giac-3.js |
| decParts | 7758 | 1 | — | 0120-giac-3.js |
| sigDigits | 7760 | 1 | — | 0120-giac-3.js |
| roundSig | 7762 | 1 | — | 0120-giac-3.js |
| decAgree | 7764 | 1 | — | 0120-giac-3.js |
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
| refApprox | 7827 | 6 | — | 0120-giac-3.js |
| refineRefs | 7837 | 36 | — | 0120-giac-3.js |
| askExact | 7879 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7887 | 10 | — | 0120-giac-3.js |
| knowSure | 7899 | 26 | — | 0120-giac-3.js |
| sureRefs | 7926 | 1 | — | 0120-giac-3.js |
| lineAgain | 7932 | 1 | — | 0120-giac-3.js |
| ungrouped | 7933 | 1 | — | 0120-giac-3.js |
| bigExact | 7934 | 28 | — | 0120-giac-3.js |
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
| historyMenu | 8438 | 93 | — | 0120-giac-3.js |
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
| formSays | 8670 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8672 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8685 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8688 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8708 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8714 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8715 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8722 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8752 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8753 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8757 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8775 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8893 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8940 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9126 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9188 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9220 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9241 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10355 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10369 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10378 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10379 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10400 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10401 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10413 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10423 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10485 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10525 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10654 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10696 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10703 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10704 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10716 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10717 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10718 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10719 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10725 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10751 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10759 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10825 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10867 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10876 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10885 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10894 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10904 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10918 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10934 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10939 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10951 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10952 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10954 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10957 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10963 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10976 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10977 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10979 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10986 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11004 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11015 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11020 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11034 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11050 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11064 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11065 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11114 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11116 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11159 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11177 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11185 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11206 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11207 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11220 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11236 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11270 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11286 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11291 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11446 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11455 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11473 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11482 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11503 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11509 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11530 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11536 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11546 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11561 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11593 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11598 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11637 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11666 | 17 | — | 0150-a-line-of-the.js |
| panel | 11685 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11730 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11803 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11811 | 14 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11833 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11838 | 14 | — | 0160-examples.js |
| runStarter | 11852 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11862 | 1 | — | 0160-examples.js |
| useExample | 12004 | 5 | — | 0160-examples.js |
| openExamples | 12009 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12043 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12078 | 7 | — | 0170-catalogs.js |
| catName | 12122 | 1 | — | 0170-catalogs.js |
| openCatalog | 12241 | 73 | — | 0170-catalogs.js |
| catalogRow | 12314 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12348 | 11 | — | 0170-catalogs.js |
| useItem | 12359 | 5 | — | 0170-catalogs.js |
| unitText | 12401 | 5 | — | 0170-catalogs.js |
| loadSugData | 12406 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12413 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12441 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12457 | 15 | — | 0170-catalogs.js |
| unitsIn | 12474 | 14 | — | 0170-catalogs.js |
| unitNote | 12488 | 1 | — | 0170-catalogs.js |
| conversionChips | 12523 | 13 | — | 0170-catalogs.js |
| nameChips | 12538 | 40 | — | 0170-catalogs.js |
| unitCategory | 12579 | 4 | — | 0170-catalogs.js |
| showSuggest | 12583 | 11 | — | 0170-catalogs.js |
| applySuggest | 12595 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12616 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12658 | 62 | — | 0170-catalogs.js |
| argContext | 12725 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12743 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12779 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12807 | 1 | — | 0180-plot.js |
| topParts | 12809 | 12 | — | 0180-plot.js |
| topEquals | 12822 | 9 | — | 0180-plot.js |
| polarText | 12832 | 1 | — | 0180-plot.js |
| lineItems | 12834 | 28 | — | 0180-plot.js |
| equal2dKey | 12866 | 1 | — | 0180-plot.js |
| equal2dFor | 12867 | 9 | — | 0180-plot.js |
| plotItems | 12876 | 7 | — | 0180-plot.js |
| itemDefines | 12886 | 1 | — | 0180-plot.js |
| boxKind | 12901 | 1 | — | 0180-plot.js |
| tRange | 12903 | 1 | — | 0180-plot.js |
| sampleCurve | 12905 | 27 | — | 0180-plot.js |
| marchCells | 12934 | 48 | — | 0180-plot.js |
| gridAxis | 12982 | 1 | — | 0180-plot.js |
| computeImplicit | 12984 | 50 | — | 0180-plot.js |
| implicitWindow | 13035 | 8 | — | 0180-plot.js |
| shownExpr | 13046 | 1 | — | 0180-plot.js |
| setItems | 13047 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13087 | 1 | — | 0190-sliders.js |
| sliderLetters | 13089 | 10 | — | 0190-sliders.js |
| withSliders | 13100 | 8 | — | 0190-sliders.js |
| sliderOf | 13111 | 9 | — | 0190-sliders.js |
| sliderSet | 13120 | 5 | — | 0190-sliders.js |
| sliderValues | 13125 | 5 | — | 0190-sliders.js |
| sliderShown | 13130 | 1 | — | 0190-sliders.js |
| sliderBox | 13133 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13261 | 22 | — | 0190-sliders.js |
| sliderGif | 13285 | 39 | — | 0190-sliders.js |
| frameWithBand | 13325 | 12 | — | 0190-sliders.js |
| closedCurve | 13339 | 6 | — | 0190-sliders.js |
| selfCrossings | 13351 | 35 | — | 0190-sliders.js |
| crossesItself | 13386 | 38 | — | 0190-sliders.js |
| overlapShare | 13427 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13463 | 1 | — | 0190-sliders.js |
| curveValue | 13464 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13480 | 23 | — | 0190-sliders.js |
| computeCurves | 13503 | 12 | — | 0190-sliders.js |
| curvesBox | 13516 | 8 | — | 0190-sliders.js |
| drawCurves | 13524 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13544 | 10 | — | 0190-sliders.js |
| openPlot | 13554 | 215 | — | 0190-sliders.js |
| openPlotWith | 13777 | 30 | — | 0190-sliders.js |
| askEngine | 13812 | 4 | — | 0190-sliders.js |
| askNumber | 13821 | 4 | — | 0190-sliders.js |
| askText | 13827 | 1 | — | 0190-sliders.js |
| withoutC | 13831 | 8 | — | 0190-sliders.js |
| applyPending | 13840 | 45 | — | 0190-sliders.js |
| compute | 13885 | 98 | — | 0190-sliders.js |
| autoView | 13983 | 50 | — | 0190-sliders.js |
| ctlRoom | 14034 | 4 | — | 0190-sliders.js |
| withoutRoom | 14039 | 5 | — | 0190-sliders.js |
| gifRoom | 14045 | 5 | — | 0190-sliders.js |
| niceStep | 14050 | 6 | — | 0190-sliders.js |
| engineNum | 14058 | 3 | — | 0190-sliders.js |
| fmt | 14062 | 7 | — | 0190-sliders.js |
| gridValues | 14071 | 8 | — | 0190-sliders.js |
| viewOk | 14080 | 4 | — | 0190-sliders.js |
| draw | 14084 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14195 | 27 | — | 0190-sliders.js |
| shortValue | 14224 | 10 | — | 0190-sliders.js |
| zoom | 14234 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14265 | 134 | — | 0190-sliders.js |
| showPoint | 14399 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14425 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14473 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14474 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14479 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14495 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14499 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14500 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14515 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14544 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14554 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14575 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14631 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14638 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14649 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14660 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14670 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14696 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14712 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14733 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14747 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14766 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14786 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14799 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14826 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14828 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14833 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14846 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14854 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14856 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14876 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14899 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14905 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14912 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14931 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14962 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14974 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14987 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14989 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14994 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15000 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15001 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15003 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15004 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15011 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15022 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15050 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15118 | 62 | — | 0230-area.js |
| syncAreaBox | 15181 | 8 | — | 0230-area.js |
| setAreaOpen | 15191 | 11 | — | 0230-area.js |
| revToggled | 15204 | 11 | — | 0230-area.js |
| revFailed | 15223 | 6 | — | 0230-area.js |
| revLit | 15229 | 1 | — | 0230-area.js |
| revTo3d | 15230 | 25 | — | 0230-area.js |
| revHint | 15257 | 13 | — | 0230-area.js |
| revReady | 15272 | 7 | — | 0230-area.js |
| buildShapes | 15283 | 27 | — | 0230-area.js |
| buildShapes2d | 15310 | 1 | — | 0230-area.js |
| drawShape2d | 15313 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15325 | 23 | — | 0230-area.js |
| areaG | 15348 | 1 | — | 0230-area.js |
| areaTyped | 15352 | 1 | — | 0230-area.js |
| areaPairChanged | 15353 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15425 | 16 | — | 0230-area.js |
| findCrossings | 15445 | 35 | — | 0230-area.js |
| crossingsOver | 15483 | 12 | — | 0230-area.js |
| niceNumber | 15497 | 14 | — | 0230-area.js |
| short | 15511 | 1 | — | 0230-area.js |
| numberPart | 15513 | 4 | — | 0230-area.js |
| splitRoots | 15518 | 8 | — | 0230-area.js |
| computeArea | 15529 | 11 | — | 0230-area.js |
| areaNotDrawn | 15541 | 10 | — | 0230-area.js |
| areaKey | 15552 | 4 | — | 0230-area.js |
| showAreaMode | 15556 | 7 | — | 0230-area.js |
| setAreaMode | 15563 | 11 | — | 0230-area.js |
| revealArea | 15575 | 9 | — | 0230-area.js |
| computeAreaOnly | 15585 | 75 | — | 0230-area.js |
| seriesY | 15662 | 11 | — | 0230-area.js |
| drawArea | 15673 | 88 | — | 0230-area.js |
| fmtK | 15762 | 5 | — | 0230-area.js |
| revState | 15768 | 4 | — | 0230-area.js |
| revUndoable | 15772 | 12 | — | 0230-area.js |
| revRestore | 15784 | 7 | — | 0230-area.js |
| revOpen | 15792 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15811 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15812 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15814 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15819 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15831 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15834 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15849 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15883 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15890 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15898 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15919 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15929 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15933 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15988 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15990 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16128 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16155 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16238 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16382 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16414 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16427 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16443 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16444 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16446 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16458 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16471 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16478 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16482 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16493 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16699 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16716 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16881 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16899 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16902 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16926 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16946 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16953 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16978 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16991 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17057 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17170 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17205 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17218 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17248 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17270 | 1 | — | 0260-volume.js |
| shapeTo3d | 17272 | 7 | — | 0260-volume.js |
| buildVolume3d | 17279 | 143 | — | 0260-volume.js |
| volumeAuto | 17424 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17436 | 6 | — | 0260-volume.js |
| drawSphere | 17444 | 26 | — | 0260-volume.js |
| clearVolume | 17471 | 8 | — | 0260-volume.js |
| setVolumeShade | 17481 | 15 | — | 0260-volume.js |
| solidNow | 17504 | 7 | — | 0260-volume.js |
| showSolidValues | 17511 | 17 | — | 0260-volume.js |
| solidRefresh | 17529 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17534 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17541 | 30 | — | 0260-volume.js |
| volumeSetup | 17572 | 10 | — | 0260-volume.js |
| realRegion | 17592 | 10 | — | 0260-volume.js |
| findRealRegion | 17602 | 58 | — | 0260-volume.js |
| signChanges | 17661 | 9 | — | 0260-volume.js |
| polar | 17670 | 1 | — | 0260-volume.js |
| regionExpr | 17673 | 6 | — | 0260-volume.js |
| regionNumeric | 17681 | 10 | — | 0260-volume.js |
| regionDigits | 17692 | 1 | — | 0260-volume.js |
| regionExact | 17698 | 1 | — | 0260-volume.js |
| regionIntegral | 17701 | 9 | — | 0260-volume.js |
| aboutValue | 17711 | 1 | — | 0260-volume.js |
| computeVolume | 17714 | 32 | — | 0260-volume.js |
| encOffer | 17749 | 9 | — | 0260-volume.js |
| computeSurface | 17760 | 64 | — | 0260-volume.js |
| encD | 17847 | 1 | — | 0260-volume.js |
| encGrid | 17849 | 5 | — | 0260-volume.js |
| encParts | 17855 | 22 | — | 0260-volume.js |
| encEdge | 17879 | 14 | — | 0260-volume.js |
| nearSimples | 17894 | 12 | — | 0260-volume.js |
| nearSimple | 17906 | 1 | — | 0260-volume.js |
| shiftSq | 17908 | 1 | — | 0260-volume.js |
| encValues | 17910 | 1 | — | 0260-volume.js |
| encRound | 17912 | 39 | — | 0260-volume.js |
| encRect | 17953 | 33 | — | 0260-volume.js |
| encSum | 17988 | 28 | — | 0260-volume.js |
| encNumeric | 18018 | 6 | — | 0260-volume.js |
| encText | 18025 | 12 | — | 0260-volume.js |
| encExpr | 18039 | 13 | — | 0260-volume.js |
| encIntegral | 18054 | 20 | — | 0260-volume.js |
| encRegion | 18077 | 34 | — | 0260-volume.js |
| computeEnclosed | 18112 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18202 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18203 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18216 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18228 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18249 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18251 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18351 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18424 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18441 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18441 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18443 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18450 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18465 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18473 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18479 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18513 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18523 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18535 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18619 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18625 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18634 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18706 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18708 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18717 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18742 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18773 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18839 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18859 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18872 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18883 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18884 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18890 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18940 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18941 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18947 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18971 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18980 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19011 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19018 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19021 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19028 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19046 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19050 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19074 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19081 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19086 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19087 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19272 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19285 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19335 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19343 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19359 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19393 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19411 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19412 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19419 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19425 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19437 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19442 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19457 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19476 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19497 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19547 | 10 | — | 0290-3d-plot-1.js |
| labText | 19558 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19561 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19562 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19573 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19588 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19593 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19612 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19627 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19656 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19658 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19660 | 1 | — | 0290-3d-plot-1.js |
| digits | 19662 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19672 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19676 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19683 | 29 | — | 0290-3d-plot-1.js |
| digText | 19713 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19722 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19724 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19726 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19730 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19742 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19822 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19831 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19847 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19854 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20027 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20054 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20083 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20104 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20116 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20129 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20142 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20200 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20203 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20232 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20310 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20341 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20382 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20427 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20434 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20440 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20449 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20454 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20460 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20461 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20462 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20466 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20467 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20468 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20476 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20528 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20552 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20609 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20639 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20670 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20694 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20701 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20756 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20763 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20974 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20993 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21036 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21039 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21040 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21042 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21046 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21052 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21167 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21216 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21236 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21371 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21384 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21441 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21562 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21727 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21770 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21970 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21991 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21993 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22004 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22023 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22054 | 1 | — | 0310-3d-plot-3.js |
| pp | 22056 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22059 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22066 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22076 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22083 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22121 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22161 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22169 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22176 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22206 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22208 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22215 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22232 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22246 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22321 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22436 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22506 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22535 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22588 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22613 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22672 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22684 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22936 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22940 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23723 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23736 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23757 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23788 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24008 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24009 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24011 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24020 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24021 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24023 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24026 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24027 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24033 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24044 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24045 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24058 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24091 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24105 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24125 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24148 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24172 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24193 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24208 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24228 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24254 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24264 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24288 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24301 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24327 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24864 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24870 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24872 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24891 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24949 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24953 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24959 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24967 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24979 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25183 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25186 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25189 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25190 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25191 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25217 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25224 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25236 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25245 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25265 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25288 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25294 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25298 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25317 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25355 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25399 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25433 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25435 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25436 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25442 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25444 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25456 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25469 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25481 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25492 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25511 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25524 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25546 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25553 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25565 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25570 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25615 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25643 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25658 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25695 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25763 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25983 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26008 | 14 | — | 0380-user-definitions.js |
| noteNames | 26023 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26042 | 8 | — | 0380-user-definitions.js |
| noArgument | 26051 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26052 | 27 | — | 0380-user-definitions.js |
| renameDef | 26083 | 9 | — | 0380-user-definitions.js |
| defsNow | 26093 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26099 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26115 | 1 | — | 0380-user-definitions.js |
| openDefs | 26116 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26260 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26268 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26287 | 9 | — | 0390-exchange-rates.js |
| openRates | 26296 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26330 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26340 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26341 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26350 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26361 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26371 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26415 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26436 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26448 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26461 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26474 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26475 | 28 | — | 0400-history-search-selection.js |
| selKey | 26508 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26509 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26533 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26558 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26566 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26595 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26603 | 12 | — | 0400-history-search-selection.js |
| selMore | 26615 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26688 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26693 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26705 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26706 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26722 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26731 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26756 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26781 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26795 | 7 | — | 0410-memory-keys.js |
| showMemory | 26802 | 9 | — | 0410-memory-keys.js |
| memOp | 26817 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26834 | 3 | — | 0410-memory-keys.js |
| memAdd | 26837 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26896 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26901 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26918 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26928 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26934 | 5 | — | 0420-what-is-new.js |
| closeNews | 26941 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26942 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26993 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27016 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27017 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27020 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27031 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27033 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27062 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27072 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27077 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27086 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27136 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27138 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27154 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27163 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27172 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27190 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27212 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27230 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27239 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27256 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27259 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27265 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27274 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27284 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27295 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27319 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27340 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27341 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27355 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27361 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27367 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27382 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27486 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27493 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27521 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27527 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27536 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27543 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27550 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27552 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27558 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27563 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27568 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27569 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27570 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27579 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27584 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27595 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27602 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27626 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27629 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27646 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27677 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27684 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27687 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27690 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27694 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27705 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27724 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27943 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27961 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27963 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27971 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27974 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27983 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27990 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27997 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28025 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28026 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28030 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28042 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28056 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28118 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28151 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28239 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28252 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28285 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28349 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28351 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28389 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28396 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28398 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28399 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28401 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28401 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28403 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28405 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28408 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28412 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28412 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28414 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28415 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28416 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28418 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28420 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28433 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28437 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28438 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28442 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28501 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28511 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28521 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28619 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28693 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28742 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28816 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28856 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28862 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28920 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28929 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28950 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28951 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28957 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29003 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29018 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29022 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29028 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29034 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29080 | 1 | — | 0450-conversion.js |
| fuelFrom | 29081 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29084 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29103 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29105 | 5 | — | 0460-statistics-1.js |
| statNum | 29111 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29126 | 5 | — | 0460-statistics-1.js |
| statVal | 29135 | 4 | — | 0460-statistics-1.js |
| statPlain | 29147 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29158 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29170 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29182 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29195 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29202 | 4 | — | 0460-statistics-1.js |
| statMedian | 29212 | 1 | — | 0460-statistics-1.js |
| statSum | 29216 | 5 | — | 0460-statistics-1.js |
| statOne | 29222 | 17 | — | 0460-statistics-1.js |
| allSame | 29242 | 1 | — | 0460-statistics-1.js |
| statLine | 29245 | 17 | — | 0460-statistics-1.js |
| statR2 | 29264 | 10 | — | 0460-statistics-1.js |
| statModels | 29275 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29394 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29407 | 20 | — | 0460-statistics-1.js |
| slipKey | 29455 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29457 | 155 | — | 0460-statistics-1.js |
| importDecode | 29627 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29644 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29665 | 7 | — | 0460-statistics-1.js |
| importParse | 29673 | 33 | — | 0460-statistics-1.js |
| importFailText | 29706 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29717 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29732 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29807 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29831 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29837 | 2 | — | 0460-statistics-1.js |
| noteWord | 29841 | 1 | — | 0460-statistics-1.js |
| noteUses | 29843 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29857 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30531 | 9 | — | 0460-statistics-1.js |
| DISTS | 30541 | 7 | — | 0460-statistics-1.js |
| distCheck | 30550 | 7 | — | 0460-statistics-1.js |
| distPdf | 30558 | 14 | — | 0460-statistics-1.js |
| distMoments | 30593 | 7 | — | 0470-statistics-2.js |
| distRange | 30600 | 8 | — | 0470-statistics-2.js |
| distExpr | 30614 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30631 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30674 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30702 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30718 | 8 | — | 0470-statistics-2.js |
| tickNum | 30726 | 1 | — | 0470-statistics-2.js |
| binStep | 30730 | 10 | — | 0470-statistics-2.js |
| statPoly | 30741 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30762 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30764 | 1 | — | 0470-statistics-2.js |
| statsNow | 30770 | 1 | — | 0470-statistics-2.js |
| statsWith | 30777 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30789 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30812 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30826 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31564 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31951 | 1 | — | 0480-tools-1.js |
| toolMatches | 31952 | 6 | — | 0480-tools-1.js |
| toolTexts | 31963 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31976 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31985 | 4 | — | 0480-tools-1.js |
| toolMoment | 31994 | 1 | — | 0480-tools-1.js |
| toolCopy | 31995 | 1 | — | 0480-tools-1.js |
| toolKeep | 31996 | 1 | — | 0480-tools-1.js |
| toolMemo | 31998 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31999 | 1 | — | 0480-tools-1.js |
| itApi | 32000 | 8 | — | 0480-tools-1.js |
| loadCAD | 32009 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32015 | 4 | — | 0480-tools-1.js |
| cadApi | 32019 | 12 | — | 0480-tools-1.js |
| openCAD | 32031 | 4 | — | 0480-tools-1.js |
| pickCad | 32037 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32062 | 8 | — | 0480-tools-1.js |
| cadArrived | 32070 | 26 | — | 0480-tools-1.js |
| loadAR | 32097 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32100 | 4 | — | 0480-tools-1.js |
| arApi | 32106 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32113 | 3 | — | 0480-tools-1.js |
| loadTech | 32119 | 4 | — | 0480-tools-1.js |
| jsonOf | 32123 | 1 | — | 0480-tools-1.js |
| techApi | 32124 | 23 | — | 0480-tools-1.js |
| openTech | 32147 | 3 | — | 0480-tools-1.js |
| addToolLine | 32152 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32166 | 1 | — | 0480-tools-1.js |
| itKindOf | 32171 | 15 | — | 0480-tools-1.js |
| itWork | 32186 | 4 | — | 0480-tools-1.js |
| itPreview | 32191 | 8 | — | 0480-tools-1.js |
| itCommit | 32200 | 8 | — | 0480-tools-1.js |
| updateItBand | 32211 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32227 | 3 | — | 0480-tools-1.js |
| useTool | 32230 | 11 | — | 0480-tools-1.js |
| toolRow | 32241 | 5 | — | 0480-tools-1.js |
| openTools | 32246 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32312 | 2 | — | 0480-tools-1.js |
| PV | 32315 | 23 | — | 0480-tools-1.js |
| PHYS | 32340 | 144 | — | 0480-tools-1.js |
| sigDigits | 32485 | 8 | — | 0480-tools-1.js |
| sigRound | 32495 | 13 | — | 0480-tools-1.js |
| unitShow | 32509 | 1 | — | 0480-tools-1.js |
| supNum | 32510 | 1 | — | 0480-tools-1.js |
| unitDim | 32513 | 8 | — | 0480-tools-1.js |
| physValue | 32523 | 15 | — | 0480-tools-1.js |
| physParse | 32539 | 6 | — | 0480-tools-1.js |
| physSolve | 32546 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32587 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32788 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32789 | 1 | — | 0480-tools-1.js |
| prRng | 32792 | 5 | — | 0480-tools-1.js |
| prGcd | 32797 | 1 | — | 0480-tools-1.js |
| prQ | 32798 | 1 | — | 0480-tools-1.js |
| prQtext | 32799 | 1 | — | 0480-tools-1.js |
| prPoly | 32802 | 9 | — | 0480-tools-1.js |
| prMake | 32812 | 75 | — | 0480-tools-1.js |
| prSteps | 32888 | 1 | — | 0480-tools-1.js |
| prAsk | 32889 | 6 | — | 0480-tools-1.js |
| prAnswer | 32896 | 8 | — | 0480-tools-1.js |
| prParts | 32905 | 7 | — | 0480-tools-1.js |
| prJudge | 32913 | 23 | — | 0480-tools-1.js |
| prHint | 32937 | 11 | — | 0480-tools-1.js |
| prRedo | 32948 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32949 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32950 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32954 | 2 | — | 0480-tools-1.js |
| prIsIT | 32956 | 1 | — | 0480-tools-1.js |
| prSub | 32957 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32958 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32959 | 76 | — | 0480-tools-1.js |
| prAskIT | 33035 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33061 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33073 | 18 | — | 0480-tools-1.js |
| prHintIT | 33092 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33120 | 32 | — | 0480-tools-1.js |
| itGoName | 33268 | 6 | — | 0490-tools-2.js |
| itGo | 33274 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33279 | 23 | — | 0490-tools-2.js |
| openITIndex | 33302 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33316 | 13 | — | 0490-tools-2.js |
| prPrint | 33329 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33339 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33449 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33533 | 1 | — | 0490-tools-2.js |
| cardOf | 33542 | 1 | — | 0490-tools-2.js |
| levelName | 33543 | 1 | — | 0490-tools-2.js |
| openLearn | 33544 | 30 | — | 0490-tools-2.js |
| cardGraph | 33575 | 34 | — | 0490-tools-2.js |
| cardExample | 33613 | 18 | — | 0490-tools-2.js |
| cardSection | 33631 | 1 | — | 0490-tools-2.js |
| symLearned | 33648 | 1 | — | 0490-tools-2.js |
| symDictInto | 33649 | 26 | — | 0490-tools-2.js |
| symExample | 33679 | 7 | — | 0490-tools-2.js |
| symSlider | 33687 | 25 | — | 0490-tools-2.js |
| openSymCard | 33713 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33740 | 33 | — | 0490-tools-2.js |
| openCard | 33774 | 34 | — | 0490-tools-2.js |
| autoArgs | 33809 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33819 | 27 | — | 0490-tools-2.js |
| keyWhere | 33850 | 8 | — | 0490-tools-2.js |
| howShown | 33858 | 1 | — | 0490-tools-2.js |
| howGo | 33859 | 1 | — | 0490-tools-2.js |
| howRow | 33860 | 9 | — | 0490-tools-2.js |
| cardForLine | 33870 | 24 | — | 0490-tools-2.js |
| cardKeys | 33895 | 1 | — | 0490-tools-2.js |
| cardHow | 33900 | 7 | — | 0490-tools-2.js |
| lsE | 33908 | 1 | — | 0490-tools-2.js |
| lsS | 33909 | 1 | — | 0490-tools-2.js |
| ownText | 33911 | 1 | — | 0490-tools-2.js |
| lessonFill | 33922 | 10 | — | 0490-tools-2.js |
| prHow | 33934 | 1 | — | 0490-tools-2.js |
| unitSheet | 33937 | 10 | — | 0490-tools-2.js |
| newestLine | 33950 | 1 | — | 0490-tools-2.js |
| openToolId | 33951 | 1 | — | 0490-tools-2.js |
| open3dTry | 33952 | 7 | — | 0490-tools-2.js |
| needLine | 33959 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33960 | 36 | — | 0490-tools-2.js |
| openAppCard | 33996 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34015 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34020 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34028 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34040 | 8 | — | 0500-lists.js |
| openLists | 34048 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34058 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34125 | 2 | — | 0510-result-actions.js |
| copyActs | 34127 | 1 | — | 0510-result-actions.js |
| valueSheet | 34128 | 6 | — | 0510-result-actions.js |
| resultSheet | 34142 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34155 | 7 | — | 0510-result-actions.js |
| keepResult | 34169 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34342 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34547 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34584 | 11 | — | 0520-settings.js |
| fitBar | 34601 | 8 | — | 0520-settings.js |
| fitEntry | 34623 | 12 | — | 0520-settings.js |
| fieldInSight | 34636 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34646 | 10 | — | 0520-settings.js |
| precisionSheet | 34657 | 14 | — | 0520-settings.js |
| cycle | 34671 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34697 | 5 | — | 0530-about.js |
| shareApp | 34703 | 6 | — | 0530-about.js |
| sendFeedback | 34711 | 9 | — | 0530-about.js |
| openAbout | 34720 | 51 | — | 0530-about.js |
| loadLicenses | 34772 | 10 | — | 0530-about.js |
| openLicenses | 34782 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34812 | 1 | — | 0540-pro.js |
| proPrompt | 34818 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34855 | 5 | — | 0540-pro.js |
| openTerms | 34863 | 1 | — | 0540-pro.js |
| cautionLine | 34869 | 4 | — | 0540-pro.js |
| joinSentences | 34874 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34879 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34891 | 1 | — | 0540-pro.js |
| PRO_LINE | 34893 | 24 | — | 0540-pro.js |
| PRO_INFO | 34918 | 32 | — | 0540-pro.js |
| proFeatures | 34954 | 7 | — | 0540-pro.js |
| proIco | 34984 | 6 | — | 0540-pro.js |
| freeFeatures | 34991 | 6 | — | 0540-pro.js |
| openPro | 34997 | 7 | — | 0540-pro.js |
| proStrip | 35008 | 18 | — | 0540-pro.js |
| fillPro | 35026 | 78 | — | 0540-pro.js |
| buyPro | 35104 | 4 | — | 0540-pro.js |
| restorePro | 35108 | 5 | — | 0540-pro.js |
| proChanged | 35114 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35130 | 30 | — | 0550-export.js |
| plainNumber | 35165 | 4 | — | 0550-export.js |
| clearHistImport | 35177 | 4 | histImport | 0550-export.js |
| importHistory | 35181 | 6 | histImport | 0550-export.js |
| csvContext | 35202 | 6 | — | 0550-export.js |
| readContext | 35208 | 13 | — | 0550-export.js |
| mapSnapshot | 35221 | 1 | — | 0550-export.js |
| fitFormOk | 35226 | 1 | — | 0550-export.js |
| histArith | 35227 | 1 | — | 0550-export.js |
| histValueOk | 35228 | 1 | — | 0550-export.js |
| saysExact | 35231 | 1 | — | 0550-export.js |
| keptValueOk | 35232 | 1 | — | 0550-export.js |
| histDec | 35240 | 1 | — | 0550-export.js |
| histKindCell | 35248 | 1 | — | 0550-export.js |
| histValueCell | 35255 | 1 | — | 0550-export.js |
| histSolFits | 35258 | 9 | — | 0550-export.js |
| histValueFits | 35270 | 21 | — | 0550-export.js |
| histToolFromFile | 35295 | 15 | — | 0550-export.js |
| withZeros | 35312 | 1 | — | 0550-export.js |
| histKeyExpr | 35313 | 1 | — | 0550-export.js |
| histFromComma | 35315 | 7 | — | 0550-export.js |
| histFromFile | 35326 | 6 | — | 0550-export.js |
| histExprFromFile | 35335 | 4 | — | 0550-export.js |
| histMinute | 35341 | 1 | — | 0550-export.js |
| histFileSame | 35354 | 23 | — | 0550-export.js |
| histAnswerKey | 35380 | 6 | — | 0550-export.js |
| histSameLine | 35389 | 2 | — | 0550-export.js |
| renumberRead | 35395 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35410 | 6 | — | 0550-export.js |
| parseHistoryFile | 35417 | 91 | — | 0550-export.js |
| histCsvKey | 35533 | 1 | — | 0550-export.js |
| readHistoryFile | 35542 | 85 | histPinned | 0550-export.js |
| historyFileText | 35631 | 1 | — | 0550-export.js |
| exportHistory | 35634 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35665 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35670 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35678 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35688 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35694 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35703 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35721 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35751 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35774 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35781 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35816 | 7 | — | 0570-back-pause.js |
| resetKeys | 35827 | 5 | — | 0570-back-pause.js |
| resetSheet | 35832 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35857 | 12 | — | 0570-back-pause.js |
| undoReady | 35871 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35875 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35877 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35880 | 7 | — | 0570-back-pause.js |
| resetAll | 35887 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35917 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35926 | 23 | — | 0570-back-pause.js |
| defsOf | 35949 | 1 | — | 0570-back-pause.js |
| namesGone | 35951 | 10 | — | 0570-back-pause.js |
| putBackLater | 35964 | 7 | — | 0570-back-pause.js |
| lostSheet | 35973 | 10 | — | 0570-back-pause.js |
| resetUndo | 35983 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36044 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36053 | 4 | — | 0570-back-pause.js |
| plainObj | 36057 | 1 | — | 0570-back-pause.js |
| keptInner | 36059 | 1 | — | 0570-back-pause.js |
| nameOk | 36061 | 1 | — | 0570-back-pause.js |
| textOk | 36062 | 1 | — | 0570-back-pause.js |
| defVarOk | 36063 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36064 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36067 | 2 | — | 0570-back-pause.js |
| backupValue | 36070 | 57 | — | 0570-back-pause.js |
| backupCheck | 36130 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36179 | 4 | — | 0570-back-pause.js |
| utf8Size | 36204 | 10 | — | 0570-back-pause.js |
| megabytes | 36214 | 1 | — | 0570-back-pause.js |
| groupedInt | 36215 | 1 | — | 0570-back-pause.js |
| backupOver | 36217 | 35 | — | 0570-back-pause.js |
| backupData | 36253 | 24 | — | 0570-back-pause.js |
| backupExport | 36277 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36314 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36328 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36346 | 13 | — | 0570-back-pause.js |
| backupArrived | 36360 | 7 | — | 0570-back-pause.js |
| backupSheet | 36368 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36398 | 1 | — | 0570-back-pause.js |
| defineEach | 36400 | 12 | — | 0570-back-pause.js |
| backupApply | 36412 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36463 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36464 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36497 | 3 | — | 0580-boot.js |
| activeSkin | 36500 | 1 | — | 0580-boot.js |
| skinFace | 36502 | 6 | — | 0580-boot.js |
| openSettingAt | 36509 | 8 | — | 0580-boot.js |
| openThemes | 36518 | 5 | — | 0580-boot.js |
| closeSkinTip | 36528 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36529 | 21 | skinTip | 0580-boot.js |
| tellBars | 36553 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36563 | 7 | — | 0580-boot.js |
| addKeyHint | 36571 | 4 | — | 0580-boot.js |
| syncKeyHints | 36575 | 6 | — | 0580-boot.js |
| fitKeyHints | 36583 | 13 | — | 0580-boot.js |
| applyTheme | 36597 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36628 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36652 | 20 | — | 0580-boot.js |
| chooseLanguage | 36675 | 5 | — | 0580-boot.js |
| langAutoLabel | 36681 | 5 | — | 0580-boot.js |
| langAutoNote | 36686 | 1 | — | 0580-boot.js |
| setLanguage | 36687 | 25 | — | 0580-boot.js |
| boot | 36736 | 28 | — | 0580-boot.js |
| startupMark | 36769 | 8 | — | 0580-boot.js |
| startEngine | 36777 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
