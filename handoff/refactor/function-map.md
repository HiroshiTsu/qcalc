# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,665、ページの関数の一番上の関数 1,624、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22771 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30657 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29688 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24158 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5044 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22515 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25594 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27555 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13394 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34173 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16325 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24810 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21601 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32418 | 193 | tools | 0480-tools-1.js |
| openWhole | 8781 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18919 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31395 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20594 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19685 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16548 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21393 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29288 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11132 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32171 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17111 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25947 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16070 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4520 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15822 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14097 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11295 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27789 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10511 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26117 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7910 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26245 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29561 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12215 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36293 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5010 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5010 | 3 | 2 | commit, commitWork |
| skinTip | 36358 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5010 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11672 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12215 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35005 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3296 | 11 | 1 | startEngine |
| ansNos | 1608 | 9 | 1 | setAnsNos |
| PRO | 1157 | 6 | 1 | proChanged |
| keysFolded | 2266 | 6 | 1 | foldKeys |
| dualKeys | 2222 | 5 | 1 | applyDualKeys |
| histTouching | 1748 | 4 | 1 | histTouchEnd |
| rpnKeys | 2175 | 4 | 1 | buildKeypad |
| digitsSeen | 26993 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34518 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1733 | 2 | 1 | showPreview |
| progEl | 2394 | 2 | 1 | progBand |
| previewTimer | 3296 | 2 | 1 | exprChanged |
| busyTimer | 5010 | 2 | 1 | commitWork |
| flashTimer | 5327 | 2 | 1 | flashRecorded |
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
| commaMath | 1034 | 17 | — | 0050-number-format.js |
| decSign | 1052 | 1 | — | 0050-number-format.js |
| digitSpaces | 1064 | 23 | — | 0050-number-format.js |
| groupedRun | 1090 | 11 | — | 0050-number-format.js |
| barsProblem | 1104 | 5 | — | 0050-number-format.js |
| formatProblem | 1110 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1158 | 8 | — | 0060-pro.js |
| proOffered | 1166 | 1 | — | 0060-pro.js |
| hasPro | 1167 | 1 | — | 0060-pro.js |
| proGate | 1238 | 6 | — | 0060-pro.js |
| maxPrecision | 1244 | 1 | — | 0060-pro.js |
| try3dLeft | 1254 | 4 | — | 0060-pro.js |
| can3d | 1258 | 1 | — | 0060-pro.js |
| may3d | 1260 | 1 | — | 0060-pro.js |
| open3dOk | 1262 | 6 | — | 0060-pro.js |
| startTry3d | 1268 | 6 | — | 0060-pro.js |
| endTry3d | 1275 | 7 | — | 0060-pro.js |
| showTry3d | 1282 | 1 | — | 0060-pro.js |
| trycadLeft | 1287 | 1 | — | 0060-pro.js |
| trycadMark | 1291 | 1 | — | 0060-pro.js |
| trycadWasOn | 1292 | 1 | — | 0060-pro.js |
| cadOk | 1293 | 12 | — | 0060-pro.js |
| endTrycad | 1305 | 6 | — | 0060-pro.js |
| left3d | 1313 | 6 | — | 0060-pro.js |
| reviewApi | 1343 | 4 | — | 0060-pro.js |
| reviewRec | 1347 | 1 | — | 0060-pro.js |
| installTime | 1355 | 6 | — | 0060-pro.js |
| reviewWhy | 1362 | 22 | — | 0060-pro.js |
| reviewMoment | 1385 | 6 | — | 0060-pro.js |
| askReview | 1391 | 6 | — | 0060-pro.js |
| reviewNote | 1397 | 1 | — | 0060-pro.js |
| noteUse | 1403 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1408 | 9 | — | 0060-pro.js |
| reviewDone | 1418 | 7 | — | 0060-pro.js |
| decimalsOnly | 1432 | 1 | — | 0060-pro.js |
| optsFor | 1433 | 4 | — | 0060-pro.js |
| addNotes | 1440 | 4 | — | 0060-pro.js |
| exactBeside | 1447 | 4 | — | 0060-pro.js |
| plainerForms | 1451 | 17 | — | 0060-pro.js |
| engineOpts | 1468 | 7 | — | 0060-pro.js |
| timeLimit | 1498 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1516 | 14 | — | 0070-history.js |
| histLineCheck | 1556 | 16 | — | 0070-history.js |
| validAnsNo | 1572 | 1 | — | 0070-history.js |
| histNoOf | 1590 | 1 | — | 0070-history.js |
| numberLines | 1593 | 6 | histNo | 0070-history.js |
| ansSkip | 1607 | 1 | — | 0070-history.js |
| setAnsNos | 1616 | 4 | ansNos | 0070-history.js |
| ansOf | 1622 | 13 | — | 0070-history.js |
| ansFollowHistory | 1637 | 13 | — | 0070-history.js |
| ansNowIndex | 1651 | 6 | — | 0070-history.js |
| ansNowAt | 1658 | 6 | — | 0070-history.js |
| toAsk | 1679 | 1 | — | 0070-history.js |
| askUses | 1680 | 16 | — | 0070-history.js |
| saveHistoryNow | 1697 | 1 | — | 0070-history.js |
| trimHistory | 1700 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1759 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1765 | 1 | — | 0080-elements-1.js |
| histUser | 1766 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1767 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1793 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1808 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1819 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1841 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1847 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1866 | 1 | — | 0080-elements-1.js |
| pinchApply | 1869 | 9 | — | 0080-elements-1.js |
| freezeLong | 1882 | 9 | — | 0080-elements-1.js |
| thawLong | 1891 | 1 | — | 0080-elements-1.js |
| bindPinch | 1892 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2002 | 1 | — | 0080-elements-1.js |
| makeKey | 2041 | 44 | — | 0080-elements-1.js |
| bindPress | 2088 | 26 | — | 0080-elements-1.js |
| openVarPop | 2117 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2131 | 1 | — | 0080-elements-1.js |
| symPage | 2135 | 23 | — | 0080-elements-1.js |
| symFields | 2159 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2176 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2224 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2247 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2248 | 12 | — | 0080-elements-1.js |
| foldKeys | 2267 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2283 | 35 | — | 0080-elements-1.js |
| setPage | 2318 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2331 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2344 | 9 | — | 0080-elements-1.js |
| progOn | 2364 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2365 | 4 | — | 0080-elements-1.js |
| progType | 2370 | 7 | — | 0080-elements-1.js |
| progInt | 2378 | 5 | — | 0080-elements-1.js |
| progParts | 2383 | 11 | — | 0080-elements-1.js |
| progBand | 2395 | 10 | progEl | 0080-elements-1.js |
| progSave | 2405 | 1 | — | 0080-elements-1.js |
| rpnClean | 2421 | 10 | — | 0080-elements-1.js |
| rpnItem | 2432 | 8 | — | 0080-elements-1.js |
| rpnLine | 2441 | 1 | — | 0080-elements-1.js |
| rpnFill | 2443 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2450 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2457 | 1 | — | 0080-elements-1.js |
| rpnSave | 2459 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2460 | 1 | — | 0080-elements-1.js |
| rpnKey | 2464 | 7 | — | 0080-elements-1.js |
| rpnArg | 2474 | 14 | — | 0080-elements-1.js |
| rpnWork | 2491 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2501 | 1 | — | 0080-elements-1.js |
| rpnTake | 2502 | 15 | — | 0080-elements-1.js |
| rpnOp | 2517 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2542 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2553 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2564 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2570 | 7 | — | 0080-elements-1.js |
| rpnShown | 2581 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2594 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2625 | 6 | — | 0080-elements-1.js |
| progRefresh | 2632 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2637 | 37 | — | 0080-elements-1.js |
| offerUndo | 2683 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2688 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2706 | 8 | — | 0080-elements-1.js |
| tgt | 2718 | 1 | — | 0080-elements-1.js |
| targetChanged | 2719 | 1 | — | 0080-elements-1.js |
| boxSelected | 2721 | 1 | — | 0080-elements-1.js |
| insert | 2722 | 32 | — | 0080-elements-1.js |
| naturalKey | 2759 | 17 | — | 0080-elements-1.js |
| naturalMove | 2778 | 11 | — | 0080-elements-1.js |
| mlOn | 2797 | 1 | — | 0080-elements-1.js |
| mlSetup | 2808 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2839 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2841 | 1 | — | 0080-elements-1.js |
| mlFromField | 2845 | 22 | — | 0080-elements-1.js |
| mlPlain | 2867 | 6 | — | 0080-elements-1.js |
| mlChanged | 2875 | 11 | — | 0080-elements-1.js |
| mlText | 2886 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2887 | 2 | — | 0080-elements-1.js |
| mlWords | 2890 | 5 | — | 0080-elements-1.js |
| mlInsert | 2896 | 11 | — | 0080-elements-1.js |
| mlAction | 2908 | 8 | — | 0080-elements-1.js |
| action | 2916 | 91 | — | 0080-elements-1.js |
| toggleKeyboard | 3008 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3127 | 14 | — | 0080-elements-1.js |
| autosize | 3141 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3163 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3170 | 15 | — | 0080-elements-1.js |
| revealX | 3185 | 15 | — | 0080-elements-1.js |
| focusExpr | 3200 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3218 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3251 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3269 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3280 | 6 | — | 0090-elements-2.js |
| normalizeField | 3286 | 7 | — | 0090-elements-2.js |
| noteField | 3303 | 9 | — | 0090-elements-2.js |
| stepField | 3312 | 13 | — | 0090-elements-2.js |
| syncTyping | 3327 | 1 | — | 0090-elements-2.js |
| exprChanged | 3328 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3349 | 1 | — | 0090-elements-2.js |
| asRead | 3350 | 1 | — | 0090-elements-2.js |
| treeProblem | 3352 | 16 | — | 0090-elements-2.js |
| isOpen | 3369 | 1 | — | 0090-elements-2.js |
| updateMathView | 3373 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3403 | 9 | — | 0090-elements-2.js |
| mathMarks | 3415 | 9 | — | 0090-elements-2.js |
| naturalSource | 3427 | 8 | — | 0090-elements-2.js |
| revealAt | 3435 | 10 | — | 0090-elements-2.js |
| revealIn | 3446 | 5 | — | 0090-elements-2.js |
| inputNotes | 3483 | 74 | — | 0090-elements-2.js |
| withNotes | 3559 | 10 | — | 0090-elements-2.js |
| previewFor | 3571 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3596 | 9 | — | 0090-elements-2.js |
| previewRefs | 3608 | 9 | — | 0090-elements-2.js |
| runPreview | 3617 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3654 | 16 | — | 0090-elements-2.js |
| shownText | 3671 | 6 | — | 0090-elements-2.js |
| displayResult | 3677 | 6 | — | 0090-elements-2.js |
| copyResultText | 3685 | 5 | — | 0090-elements-2.js |
| latexOf | 3693 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3727 | 20 | — | 0090-elements-2.js |
| ungroupText | 3749 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3755 | 4 | — | 0090-elements-2.js |
| resultText | 3759 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3770 | 40 | — | 0090-elements-2.js |
| supText | 3823 | 1 | — | 0090-elements-2.js |
| topApprox | 3825 | 13 | — | 0090-elements-2.js |
| resultLines | 3839 | 7 | — | 0090-elements-2.js |
| hasUnits | 3847 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3853 | 7 | — | 0090-elements-2.js |
| numberNodes | 3863 | 41 | — | 0090-elements-2.js |
| plainInto | 3905 | 14 | — | 0090-elements-2.js |
| groupText | 3925 | 14 | — | 0090-elements-2.js |
| mathWords | 3943 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4007 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4038 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4075 | 7 | — | 0090-elements-2.js |
| showResult | 4082 | 20 | — | 0090-elements-2.js |
| showReply | 4102 | 1 | — | 0090-elements-2.js |
| fitLines | 4105 | 33 | — | 0090-elements-2.js |
| isMathWord | 4141 | 1 | — | 0090-elements-2.js |
| mathResult | 4144 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4284 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4285 | 6 | — | 0090-elements-2.js |
| localMessage | 4291 | 13 | — | 0090-elements-2.js |
| sayable | 4312 | 1 | — | 0090-elements-2.js |
| POLE | 4313 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4314 | 1 | — | 0090-elements-2.js |
| typedCall | 4316 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4320 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4331 | 1 | — | 0100-giac-1.js |
| casKind | 4335 | 4 | — | 0100-giac-1.js |
| lateReply | 4339 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4341 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4352 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4353 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4363 | 7 | — | 0100-giac-1.js |
| casHint | 4371 | 13 | — | 0100-giac-1.js |
| casLoad | 4387 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4391 | 9 | — | 0100-giac-1.js |
| casFailText | 4402 | 1 | — | 0100-giac-1.js |
| casPlain | 4409 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4410 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4415 | 6 | — | 0100-giac-1.js |
| casChecks | 4424 | 1 | — | 0100-giac-1.js |
| casSame | 4425 | 1 | — | 0100-giac-1.js |
| casClose | 4425 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4426 | 1 | — | 0100-giac-1.js |
| casCheck | 4426 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4433 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4463 | 21 | — | 0100-giac-1.js |
| casAngled | 4489 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4495 | 12 | — | 0100-giac-1.js |
| casSigned | 4510 | 9 | — | 0100-giac-1.js |
| casTry | 4520 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4666 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4689 | 64 | — | 0100-giac-1.js |
| whyNone | 4754 | 6 | — | 0100-giac-1.js |
| topArgs | 4761 | 10 | — | 0100-giac-1.js |
| orderNote | 4773 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4776 | 1 | — | 0100-giac-1.js |
| engineForm | 4777 | 1 | — | 0100-giac-1.js |
| exactAgain | 4788 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4799 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4837 | 15 | — | 0100-giac-1.js |
| quantityName | 4852 | 1 | — | 0100-giac-1.js |
| dimText | 4854 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4866 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4871 | 25 | — | 0100-giac-1.js |
| showPreview | 4904 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4916 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4917 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4918 | 36 | — | 0100-giac-1.js |
| inchHint | 4957 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4968 | 1 | — | 0100-giac-1.js |
| symbolNote | 4971 | 20 | — | 0100-giac-1.js |
| inchNote | 4991 | 11 | — | 0100-giac-1.js |
| cutMessage | 5003 | 6 | — | 0100-giac-1.js |
| commit | 5025 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5041 | 3 | — | 0100-giac-1.js |
| commitWork | 5044 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5321 | 1 | — | 0100-giac-1.js |
| keptStale | 5322 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5324 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5328 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5335 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5381 | 19 | — | 0100-giac-1.js |
| releaseKept | 5402 | 31 | kept | 0100-giac-1.js |
| keptCut | 5439 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5490 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5514 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5524 | 16 | — | 0100-giac-1.js |
| definitionMade | 5540 | 24 | — | 0100-giac-1.js |
| setInput | 5564 | 11 | — | 0100-giac-1.js |
| hasAns | 5581 | 1 | — | 0110-giac-2.js |
| ansResolved | 5582 | 14 | — | 0110-giac-2.js |
| ansAgain | 5601 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5625 | 7 | — | 0110-giac-2.js |
| announce | 5657 | 7 | — | 0110-giac-2.js |
| formBoxes | 5690 | 1 | — | 0110-giac-2.js |
| cfRow | 5692 | 1 | — | 0110-giac-2.js |
| cfCol | 5693 | 1 | — | 0110-giac-2.js |
| cfOp | 5694 | 1 | — | 0110-giac-2.js |
| cfBig | 5695 | 1 | — | 0110-giac-2.js |
| cfT | 5696 | 1 | — | 0110-giac-2.js |
| cfLbl | 5697 | 1 | — | 0110-giac-2.js |
| textWidth | 5797 | 1 | — | 0110-giac-2.js |
| cfTeX | 5799 | 1 | — | 0110-giac-2.js |
| renderTeX | 5800 | 4 | — | 0110-giac-2.js |
| scanBox | 5808 | 11 | — | 0110-giac-2.js |
| boxText | 5820 | 5 | — | 0110-giac-2.js |
| isName | 5825 | 1 | — | 0110-giac-2.js |
| asUnknown | 5828 | 5 | — | 0110-giac-2.js |
| formUnknown | 5836 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5838 | 9 | — | 0110-giac-2.js |
| formVar | 5848 | 5 | — | 0110-giac-2.js |
| formValue | 5853 | 10 | — | 0110-giac-2.js |
| eqNames | 5864 | 4 | — | 0110-giac-2.js |
| countEq | 5868 | 1 | — | 0110-giac-2.js |
| formProblems | 5870 | 36 | — | 0110-giac-2.js |
| formMissing | 5907 | 9 | — | 0110-giac-2.js |
| openForm | 5917 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6040 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6102 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6126 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6176 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6180 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6215 | 7 | — | 0110-giac-2.js |
| showCellPos | 6222 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6227 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6255 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6265 | 1 | — | 0110-giac-2.js |
| buildEquations | 6266 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6300 | 2 | — | 0110-giac-2.js |
| removeEquation | 6302 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6313 | 6 | — | 0110-giac-2.js |
| eqSide | 6320 | 5 | — | 0110-giac-2.js |
| solveExpr | 6325 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6339 | 4 | — | 0110-giac-2.js |
| closeForm | 6343 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6355 | 4 | — | 0110-giac-2.js |
| focusBox | 6362 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6371 | 11 | — | 0110-giac-2.js |
| formEnter | 6385 | 17 | — | 0110-giac-2.js |
| formChanged | 6402 | 68 | — | 0110-giac-2.js |
| revealResult | 6474 | 14 | — | 0110-giac-2.js |
| formInsert | 6489 | 17 | — | 0110-giac-2.js |
| formCalculate | 6506 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6539 | 8 | — | 0110-giac-2.js |
| formRestore | 6547 | 8 | — | 0110-giac-2.js |
| formRemember | 6556 | 19 | — | 0110-giac-2.js |
| keepDraft | 6578 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6583 | 5 | — | 0110-giac-2.js |
| formStep | 6589 | 14 | — | 0110-giac-2.js |
| formClear | 6603 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6614 | 23 | — | 0110-giac-2.js |
| matrixCells | 6638 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6648 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6661 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6678 | 11 | — | 0110-giac-2.js |
| pasteValue | 6691 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6699 | 10 | — | 0110-giac-2.js |
| pastedValues | 6710 | 12 | — | 0110-giac-2.js |
| pasteText | 6724 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6730 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6797 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6806 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6835 | 27 | — | 0110-giac-2.js |
| parseBlock | 6862 | 17 | — | 0110-giac-2.js |
| formPaste | 6879 | 42 | — | 0110-giac-2.js |
| splitTop | 6923 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6934 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6977 | 9 | — | 0110-giac-2.js |
| hasX | 6992 | 1 | — | 0110-giac-2.js |
| r6 | 6993 | 1 | — | 0110-giac-2.js |
| eqVars | 6994 | 4 | — | 0110-giac-2.js |
| formGraphable | 6998 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7018 | 12 | — | 0110-giac-2.js |
| around | 7030 | 1 | — | 0110-giac-2.js |
| pairText | 7031 | 1 | — | 0110-giac-2.js |
| formGraph | 7032 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7116 | 11 | — | 0120-giac-3.js |
| plotSystem | 7128 | 15 | — | 0120-giac-3.js |
| matrixRows | 7154 | 15 | — | 0120-giac-3.js |
| graphRoute | 7169 | 39 | — | 0120-giac-3.js |
| graphOf | 7208 | 23 | — | 0120-giac-3.js |
| graphLabel | 7232 | 2 | — | 0120-giac-3.js |
| plottable | 7239 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7248 | 1 | — | 0120-giac-3.js |
| beforeClose | 7250 | 4 | — | 0120-giac-3.js |
| selectBox | 7256 | 17 | — | 0120-giac-3.js |
| firstPart | 7275 | 1 | — | 0120-giac-3.js |
| referenceParts | 7289 | 1 | — | 0120-giac-3.js |
| referenceText | 7290 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7291 | 1 | — | 0120-giac-3.js |
| lineRefs | 7293 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7294 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7321 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7328 | 20 | — | 0120-giac-3.js |
| putAns | 7351 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7362 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7364 | 1 | — | 0120-giac-3.js |
| rowValue | 7395 | 8 | — | 0120-giac-3.js |
| insertText | 7406 | 1 | — | 0120-giac-3.js |
| wrapValue | 7407 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7410 | 7 | — | 0120-giac-3.js |
| roundHowText | 7418 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7424 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7430 | 1 | — | 0120-giac-3.js |
| sureZeros | 7435 | 5 | — | 0120-giac-3.js |
| farFrom | 7441 | 8 | — | 0120-giac-3.js |
| halfUlp | 7450 | 1 | — | 0120-giac-3.js |
| keptValue | 7458 | 7 | — | 0120-giac-3.js |
| applyUnc | 7467 | 1 | — | 0120-giac-3.js |
| settlePM | 7472 | 1 | — | 0120-giac-3.js |
| settleUnc | 7477 | 22 | — | 0120-giac-3.js |
| pmRight | 7516 | 1 | — | 0120-giac-3.js |
| lossKind | 7517 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7532 | 1 | — | 0120-giac-3.js |
| lossFound | 7535 | 18 | — | 0120-giac-3.js |
| settleLoss | 7555 | 34 | — | 0120-giac-3.js |
| lossPreview | 7591 | 6 | — | 0120-giac-3.js |
| decParts | 7599 | 1 | — | 0120-giac-3.js |
| sigDigits | 7601 | 1 | — | 0120-giac-3.js |
| roundSig | 7603 | 1 | — | 0120-giac-3.js |
| decAgree | 7605 | 1 | — | 0120-giac-3.js |
| curPrecision | 7607 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7611 | 1 | — | 0120-giac-3.js |
| ansBack | 7627 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7645 | 1 | — | 0120-giac-3.js |
| bigGet | 7651 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7654 | 1 | — | 0120-giac-3.js |
| bigTried | 7655 | 1 | — | 0120-giac-3.js |
| hpGet | 7656 | 1 | — | 0120-giac-3.js |
| selUnc | 7660 | 5 | — | 0120-giac-3.js |
| lineUsable | 7666 | 1 | — | 0120-giac-3.js |
| refApprox | 7668 | 6 | — | 0120-giac-3.js |
| refineRefs | 7678 | 36 | — | 0120-giac-3.js |
| askExact | 7720 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7728 | 10 | — | 0120-giac-3.js |
| knowSure | 7740 | 26 | — | 0120-giac-3.js |
| sureRefs | 7767 | 1 | — | 0120-giac-3.js |
| lineAgain | 7773 | 1 | — | 0120-giac-3.js |
| ungrouped | 7774 | 1 | — | 0120-giac-3.js |
| bigExact | 7775 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7816 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7828 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7834 | 4 | — | 0120-giac-3.js |
| insertResult | 7839 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7877 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7886 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7888 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7894 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7895 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7903 | 1 | — | 0120-giac-3.js |
| renderHistory | 7911 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7950 | 4 | — | 0120-giac-3.js |
| drawOlder | 7954 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7969 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7973 | 12 | — | 0120-giac-3.js |
| historyItem | 7986 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8049 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8075 | 16 | — | 0120-giac-3.js |
| oneItems | 8097 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8098 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8099 | 11 | — | 0120-giac-3.js |
| oneLines | 8110 | 14 | — | 0120-giac-3.js |
| edgeFade | 8126 | 6 | — | 0120-giac-3.js |
| fadeSel | 8136 | 1 | — | 0120-giac-3.js |
| fadesIn | 8137 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8150 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8159 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8185 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8236 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8237 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8245 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8279 | 93 | — | 0120-giac-3.js |
| functionOfX | 8375 | 8 | — | 0120-giac-3.js |
| outerParens | 8384 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8403 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8462 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8472 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8482 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8495 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8499 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8511 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8513 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8526 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8529 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8549 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8555 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8556 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8563 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8593 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8594 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8598 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8616 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8734 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8781 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8967 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9029 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9061 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9082 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10196 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10210 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10213 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10220 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10237 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10241 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10242 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10254 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10264 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10326 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10366 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10495 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10537 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10544 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10545 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10557 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10558 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10559 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10560 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10566 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10592 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10600 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10666 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10708 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10717 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10726 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10735 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10745 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10759 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10775 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10780 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10792 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10793 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10795 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10798 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10804 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10817 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10818 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10820 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10827 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10845 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10856 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10861 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10875 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10891 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10905 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10906 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10955 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10957 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11000 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11018 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11026 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11047 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11048 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11061 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11077 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11111 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11127 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11132 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11287 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11296 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11314 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11323 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11344 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11350 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11371 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11377 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11387 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11402 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11434 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11439 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11478 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11507 | 17 | — | 0150-a-line-of-the.js |
| panel | 11526 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11571 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11644 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11652 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11673 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11678 | 14 | — | 0160-examples.js |
| runStarter | 11692 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11702 | 1 | — | 0160-examples.js |
| useExample | 11844 | 5 | — | 0160-examples.js |
| openExamples | 11849 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11883 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11918 | 7 | — | 0170-catalogs.js |
| catName | 11962 | 1 | — | 0170-catalogs.js |
| openCatalog | 12081 | 73 | — | 0170-catalogs.js |
| catalogRow | 12154 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12188 | 11 | — | 0170-catalogs.js |
| useItem | 12199 | 5 | — | 0170-catalogs.js |
| unitText | 12241 | 5 | — | 0170-catalogs.js |
| loadSugData | 12246 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12253 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12281 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12297 | 15 | — | 0170-catalogs.js |
| unitsIn | 12314 | 14 | — | 0170-catalogs.js |
| unitNote | 12328 | 1 | — | 0170-catalogs.js |
| conversionChips | 12363 | 13 | — | 0170-catalogs.js |
| nameChips | 12378 | 40 | — | 0170-catalogs.js |
| unitCategory | 12419 | 4 | — | 0170-catalogs.js |
| showSuggest | 12423 | 11 | — | 0170-catalogs.js |
| applySuggest | 12435 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12456 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12498 | 62 | — | 0170-catalogs.js |
| argContext | 12565 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12583 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12619 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12647 | 1 | — | 0180-plot.js |
| topParts | 12649 | 12 | — | 0180-plot.js |
| topEquals | 12662 | 9 | — | 0180-plot.js |
| polarText | 12672 | 1 | — | 0180-plot.js |
| lineItems | 12674 | 28 | — | 0180-plot.js |
| equal2dKey | 12706 | 1 | — | 0180-plot.js |
| equal2dFor | 12707 | 9 | — | 0180-plot.js |
| plotItems | 12716 | 7 | — | 0180-plot.js |
| itemDefines | 12726 | 1 | — | 0180-plot.js |
| boxKind | 12741 | 1 | — | 0180-plot.js |
| tRange | 12743 | 1 | — | 0180-plot.js |
| sampleCurve | 12745 | 27 | — | 0180-plot.js |
| marchCells | 12774 | 48 | — | 0180-plot.js |
| gridAxis | 12822 | 1 | — | 0180-plot.js |
| computeImplicit | 12824 | 50 | — | 0180-plot.js |
| implicitWindow | 12875 | 8 | — | 0180-plot.js |
| shownExpr | 12886 | 1 | — | 0180-plot.js |
| setItems | 12887 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12927 | 1 | — | 0190-sliders.js |
| sliderLetters | 12929 | 10 | — | 0190-sliders.js |
| withSliders | 12940 | 8 | — | 0190-sliders.js |
| sliderOf | 12951 | 9 | — | 0190-sliders.js |
| sliderSet | 12960 | 5 | — | 0190-sliders.js |
| sliderValues | 12965 | 5 | — | 0190-sliders.js |
| sliderShown | 12970 | 1 | — | 0190-sliders.js |
| sliderBox | 12973 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13101 | 22 | — | 0190-sliders.js |
| sliderGif | 13125 | 39 | — | 0190-sliders.js |
| frameWithBand | 13165 | 12 | — | 0190-sliders.js |
| closedCurve | 13179 | 6 | — | 0190-sliders.js |
| selfCrossings | 13191 | 35 | — | 0190-sliders.js |
| crossesItself | 13226 | 38 | — | 0190-sliders.js |
| overlapShare | 13267 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13303 | 1 | — | 0190-sliders.js |
| curveValue | 13304 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13320 | 23 | — | 0190-sliders.js |
| computeCurves | 13343 | 12 | — | 0190-sliders.js |
| curvesBox | 13356 | 8 | — | 0190-sliders.js |
| drawCurves | 13364 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13384 | 10 | — | 0190-sliders.js |
| openPlot | 13394 | 207 | — | 0190-sliders.js |
| openPlotWith | 13609 | 30 | — | 0190-sliders.js |
| askEngine | 13644 | 4 | — | 0190-sliders.js |
| askNumber | 13653 | 4 | — | 0190-sliders.js |
| askText | 13659 | 1 | — | 0190-sliders.js |
| withoutC | 13663 | 8 | — | 0190-sliders.js |
| applyPending | 13672 | 45 | — | 0190-sliders.js |
| compute | 13717 | 98 | — | 0190-sliders.js |
| autoView | 13815 | 50 | — | 0190-sliders.js |
| ctlRoom | 13866 | 4 | — | 0190-sliders.js |
| withoutRoom | 13871 | 5 | — | 0190-sliders.js |
| gifRoom | 13877 | 5 | — | 0190-sliders.js |
| niceStep | 13882 | 6 | — | 0190-sliders.js |
| engineNum | 13890 | 3 | — | 0190-sliders.js |
| fmt | 13894 | 7 | — | 0190-sliders.js |
| gridValues | 13903 | 8 | — | 0190-sliders.js |
| viewOk | 13912 | 4 | — | 0190-sliders.js |
| draw | 13916 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14027 | 27 | — | 0190-sliders.js |
| shortValue | 14056 | 10 | — | 0190-sliders.js |
| zoom | 14066 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14097 | 134 | — | 0190-sliders.js |
| showPoint | 14231 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14257 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14305 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14306 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14311 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14327 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14331 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14332 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14347 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14376 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14386 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14407 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14470 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14481 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14492 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14502 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14528 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14544 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14565 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14579 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14598 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14616 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14618 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14631 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14658 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14660 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14665 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14688 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14708 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14731 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14737 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14744 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14763 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14794 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14806 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14819 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14821 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14826 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14833 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14835 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14836 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14843 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14854 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14882 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14950 | 62 | — | 0230-area.js |
| syncAreaBox | 15013 | 8 | — | 0230-area.js |
| setAreaOpen | 15023 | 11 | — | 0230-area.js |
| revToggled | 15036 | 11 | — | 0230-area.js |
| revFailed | 15055 | 6 | — | 0230-area.js |
| revLit | 15061 | 1 | — | 0230-area.js |
| revTo3d | 15062 | 25 | — | 0230-area.js |
| revHint | 15089 | 13 | — | 0230-area.js |
| revReady | 15104 | 7 | — | 0230-area.js |
| buildShapes | 15115 | 27 | — | 0230-area.js |
| buildShapes2d | 15142 | 1 | — | 0230-area.js |
| drawShape2d | 15145 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15157 | 23 | — | 0230-area.js |
| areaG | 15180 | 1 | — | 0230-area.js |
| areaTyped | 15184 | 1 | — | 0230-area.js |
| areaPairChanged | 15185 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15257 | 16 | — | 0230-area.js |
| findCrossings | 15277 | 35 | — | 0230-area.js |
| crossingsOver | 15315 | 12 | — | 0230-area.js |
| niceNumber | 15329 | 14 | — | 0230-area.js |
| short | 15343 | 1 | — | 0230-area.js |
| numberPart | 15345 | 4 | — | 0230-area.js |
| splitRoots | 15350 | 8 | — | 0230-area.js |
| computeArea | 15361 | 11 | — | 0230-area.js |
| areaNotDrawn | 15373 | 10 | — | 0230-area.js |
| areaKey | 15384 | 4 | — | 0230-area.js |
| showAreaMode | 15388 | 7 | — | 0230-area.js |
| setAreaMode | 15395 | 11 | — | 0230-area.js |
| revealArea | 15407 | 9 | — | 0230-area.js |
| computeAreaOnly | 15417 | 75 | — | 0230-area.js |
| seriesY | 15494 | 11 | — | 0230-area.js |
| drawArea | 15505 | 88 | — | 0230-area.js |
| fmtK | 15594 | 5 | — | 0230-area.js |
| revState | 15600 | 4 | — | 0230-area.js |
| revUndoable | 15604 | 12 | — | 0230-area.js |
| revRestore | 15616 | 7 | — | 0230-area.js |
| revOpen | 15624 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15651 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15663 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15666 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15681 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15715 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15722 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15730 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15751 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15761 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15765 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15820 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15822 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15960 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15987 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16070 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16214 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16246 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16259 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16275 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16276 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16278 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16290 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16303 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16310 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16314 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16325 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16531 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16548 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16713 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16731 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16734 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16758 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16778 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16785 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16810 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16823 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16889 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17002 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17037 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17050 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17080 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17102 | 1 | — | 0260-volume.js |
| shapeTo3d | 17104 | 7 | — | 0260-volume.js |
| buildVolume3d | 17111 | 143 | — | 0260-volume.js |
| volumeAuto | 17256 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17268 | 6 | — | 0260-volume.js |
| drawSphere | 17276 | 26 | — | 0260-volume.js |
| clearVolume | 17303 | 8 | — | 0260-volume.js |
| setVolumeShade | 17313 | 15 | — | 0260-volume.js |
| solidNow | 17336 | 7 | — | 0260-volume.js |
| showSolidValues | 17343 | 17 | — | 0260-volume.js |
| solidRefresh | 17361 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17366 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17373 | 30 | — | 0260-volume.js |
| volumeSetup | 17404 | 10 | — | 0260-volume.js |
| realRegion | 17424 | 10 | — | 0260-volume.js |
| findRealRegion | 17434 | 58 | — | 0260-volume.js |
| signChanges | 17493 | 9 | — | 0260-volume.js |
| polar | 17502 | 1 | — | 0260-volume.js |
| regionExpr | 17505 | 6 | — | 0260-volume.js |
| regionNumeric | 17513 | 10 | — | 0260-volume.js |
| regionDigits | 17524 | 1 | — | 0260-volume.js |
| regionExact | 17530 | 1 | — | 0260-volume.js |
| regionIntegral | 17533 | 9 | — | 0260-volume.js |
| aboutValue | 17543 | 1 | — | 0260-volume.js |
| computeVolume | 17546 | 32 | — | 0260-volume.js |
| encOffer | 17581 | 9 | — | 0260-volume.js |
| computeSurface | 17592 | 64 | — | 0260-volume.js |
| encD | 17679 | 1 | — | 0260-volume.js |
| encGrid | 17681 | 5 | — | 0260-volume.js |
| encParts | 17687 | 22 | — | 0260-volume.js |
| encEdge | 17711 | 14 | — | 0260-volume.js |
| nearSimples | 17726 | 12 | — | 0260-volume.js |
| nearSimple | 17738 | 1 | — | 0260-volume.js |
| shiftSq | 17740 | 1 | — | 0260-volume.js |
| encValues | 17742 | 1 | — | 0260-volume.js |
| encRound | 17744 | 39 | — | 0260-volume.js |
| encRect | 17785 | 33 | — | 0260-volume.js |
| encSum | 17820 | 28 | — | 0260-volume.js |
| encNumeric | 17850 | 6 | — | 0260-volume.js |
| encText | 17857 | 12 | — | 0260-volume.js |
| encExpr | 17871 | 13 | — | 0260-volume.js |
| encIntegral | 17886 | 20 | — | 0260-volume.js |
| encRegion | 17909 | 34 | — | 0260-volume.js |
| computeEnclosed | 17944 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18034 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18035 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18048 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18060 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18081 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18083 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18183 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18256 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18273 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18275 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18282 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18297 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18305 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18311 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18345 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18355 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18367 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18451 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18457 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18466 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18538 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18540 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18549 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18574 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18605 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18671 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18691 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18704 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18715 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18716 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18722 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18772 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18773 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18779 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18803 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18812 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18843 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18850 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18853 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18860 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18878 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18882 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18906 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18913 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18918 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18919 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19103 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19116 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19166 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19174 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19190 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19224 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19242 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19243 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19250 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19256 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19268 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19273 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19288 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19307 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19328 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19378 | 10 | — | 0290-3d-plot-1.js |
| labText | 19389 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19392 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19393 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19404 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19419 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19424 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19443 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19458 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19487 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19489 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19491 | 1 | — | 0290-3d-plot-1.js |
| digits | 19493 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19503 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19507 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19514 | 29 | — | 0290-3d-plot-1.js |
| digText | 19544 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19553 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19555 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19557 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19561 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19573 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19653 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19662 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19678 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19685 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19858 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19885 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19914 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19935 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19947 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19960 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19973 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20031 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20034 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20063 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20141 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20172 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20213 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20258 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20265 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20271 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20280 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20285 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20291 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20293 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20297 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20298 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20299 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20307 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20359 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20383 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20440 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20470 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20501 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20525 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20532 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20587 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20594 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20805 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20824 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20867 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20870 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20871 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20873 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20877 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20883 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20998 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21047 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21067 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21202 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21215 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21272 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21393 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21558 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21601 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21801 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21822 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21824 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21835 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21854 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21885 | 1 | — | 0310-3d-plot-3.js |
| pp | 21887 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21890 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21897 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21907 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21914 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21952 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21992 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22000 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22007 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22037 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22039 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22046 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22063 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22077 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22152 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22267 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22337 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22366 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22419 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22444 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22503 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22515 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22767 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22771 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23554 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23567 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23588 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23619 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23842 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23858 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23864 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23876 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23922 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23936 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23956 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23979 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24003 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24024 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24039 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24059 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24085 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24095 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24119 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24132 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24158 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24695 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24701 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24703 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24722 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24780 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24784 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24790 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24798 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24810 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25014 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25017 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25022 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25048 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25055 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25067 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25076 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25096 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25119 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25125 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25129 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25148 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25186 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25230 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25264 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25266 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25267 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25275 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25287 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25300 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25312 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25323 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25342 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25355 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25377 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25384 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25396 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25401 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25446 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25474 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25489 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25526 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25594 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25814 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25839 | 14 | — | 0380-user-definitions.js |
| noteNames | 25854 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25873 | 8 | — | 0380-user-definitions.js |
| noArgument | 25882 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25883 | 27 | — | 0380-user-definitions.js |
| renameDef | 25914 | 9 | — | 0380-user-definitions.js |
| defsNow | 25924 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25930 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25946 | 1 | — | 0380-user-definitions.js |
| openDefs | 25947 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26091 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26099 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26118 | 9 | — | 0390-exchange-rates.js |
| openRates | 26127 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26161 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26171 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26172 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26181 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26192 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26202 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26246 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26267 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26279 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26292 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26305 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26306 | 28 | — | 0400-history-search-selection.js |
| selKey | 26339 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26340 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26364 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26389 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26397 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26426 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26434 | 12 | — | 0400-history-search-selection.js |
| selMore | 26446 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26519 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26524 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26536 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26537 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26553 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26562 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26587 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26612 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26626 | 7 | — | 0410-memory-keys.js |
| showMemory | 26633 | 9 | — | 0410-memory-keys.js |
| memOp | 26648 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26665 | 3 | — | 0410-memory-keys.js |
| memAdd | 26668 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26727 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26765 | 5 | — | 0420-what-is-new.js |
| closeNews | 26772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26773 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26824 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26848 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26851 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26862 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26864 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26893 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26903 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26908 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26917 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26967 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26969 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26985 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26994 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27003 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27021 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27043 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27061 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27070 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27090 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27105 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27126 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27150 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27171 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27172 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27186 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27198 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27213 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27317 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27324 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27352 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27358 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27367 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27374 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27381 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27383 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27389 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27394 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27399 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27400 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27401 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27410 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27415 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27426 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27433 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27457 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27460 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27477 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27508 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27515 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27518 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27521 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27525 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27536 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27555 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27774 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27792 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27794 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27802 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27805 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27814 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27821 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27828 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27856 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27857 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27861 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27873 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27887 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27949 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27982 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28070 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28083 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28116 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28180 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28182 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28220 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28251 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28273 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28332 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28342 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28352 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28450 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28524 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28573 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28647 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28687 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28693 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28751 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28760 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28788 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28834 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28849 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28853 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28859 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28865 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28911 | 1 | — | 0450-conversion.js |
| fuelFrom | 28912 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28915 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28934 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28936 | 5 | — | 0460-statistics-1.js |
| statNum | 28942 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28957 | 5 | — | 0460-statistics-1.js |
| statVal | 28966 | 4 | — | 0460-statistics-1.js |
| statPlain | 28978 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28989 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29001 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29013 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29026 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29033 | 4 | — | 0460-statistics-1.js |
| statMedian | 29043 | 1 | — | 0460-statistics-1.js |
| statSum | 29047 | 5 | — | 0460-statistics-1.js |
| statOne | 29053 | 17 | — | 0460-statistics-1.js |
| allSame | 29073 | 1 | — | 0460-statistics-1.js |
| statLine | 29076 | 17 | — | 0460-statistics-1.js |
| statR2 | 29095 | 10 | — | 0460-statistics-1.js |
| statModels | 29106 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29225 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29238 | 20 | — | 0460-statistics-1.js |
| slipKey | 29286 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29288 | 155 | — | 0460-statistics-1.js |
| importDecode | 29458 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29475 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29496 | 7 | — | 0460-statistics-1.js |
| importParse | 29504 | 33 | — | 0460-statistics-1.js |
| importFailText | 29537 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29548 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29563 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29638 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29662 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29668 | 2 | — | 0460-statistics-1.js |
| noteWord | 29672 | 1 | — | 0460-statistics-1.js |
| noteUses | 29674 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29688 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30362 | 9 | — | 0460-statistics-1.js |
| DISTS | 30372 | 7 | — | 0460-statistics-1.js |
| distCheck | 30381 | 7 | — | 0460-statistics-1.js |
| distPdf | 30389 | 14 | — | 0460-statistics-1.js |
| distMoments | 30424 | 7 | — | 0470-statistics-2.js |
| distRange | 30431 | 8 | — | 0470-statistics-2.js |
| distExpr | 30445 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30462 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30505 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30533 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30549 | 8 | — | 0470-statistics-2.js |
| tickNum | 30557 | 1 | — | 0470-statistics-2.js |
| binStep | 30561 | 10 | — | 0470-statistics-2.js |
| statPoly | 30572 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30593 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30595 | 1 | — | 0470-statistics-2.js |
| statsNow | 30601 | 1 | — | 0470-statistics-2.js |
| statsWith | 30608 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30620 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30643 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30657 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31395 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31782 | 1 | — | 0480-tools-1.js |
| toolMatches | 31783 | 6 | — | 0480-tools-1.js |
| toolTexts | 31794 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31807 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31816 | 4 | — | 0480-tools-1.js |
| toolMoment | 31825 | 1 | — | 0480-tools-1.js |
| toolCopy | 31826 | 1 | — | 0480-tools-1.js |
| toolKeep | 31827 | 1 | — | 0480-tools-1.js |
| toolMemo | 31829 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31830 | 1 | — | 0480-tools-1.js |
| itApi | 31831 | 8 | — | 0480-tools-1.js |
| loadCAD | 31840 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31846 | 4 | — | 0480-tools-1.js |
| cadApi | 31850 | 12 | — | 0480-tools-1.js |
| openCAD | 31862 | 4 | — | 0480-tools-1.js |
| pickCad | 31868 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31893 | 8 | — | 0480-tools-1.js |
| cadArrived | 31901 | 26 | — | 0480-tools-1.js |
| loadAR | 31928 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31931 | 4 | — | 0480-tools-1.js |
| arApi | 31937 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31944 | 3 | — | 0480-tools-1.js |
| loadTech | 31950 | 4 | — | 0480-tools-1.js |
| jsonOf | 31954 | 1 | — | 0480-tools-1.js |
| techApi | 31955 | 23 | — | 0480-tools-1.js |
| openTech | 31978 | 3 | — | 0480-tools-1.js |
| addToolLine | 31983 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31997 | 1 | — | 0480-tools-1.js |
| itKindOf | 32002 | 15 | — | 0480-tools-1.js |
| itWork | 32017 | 4 | — | 0480-tools-1.js |
| itPreview | 32022 | 8 | — | 0480-tools-1.js |
| itCommit | 32031 | 8 | — | 0480-tools-1.js |
| updateItBand | 32042 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32058 | 3 | — | 0480-tools-1.js |
| useTool | 32061 | 11 | — | 0480-tools-1.js |
| toolRow | 32072 | 5 | — | 0480-tools-1.js |
| openTools | 32077 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32143 | 2 | — | 0480-tools-1.js |
| PV | 32146 | 23 | — | 0480-tools-1.js |
| PHYS | 32171 | 144 | — | 0480-tools-1.js |
| sigDigits | 32316 | 8 | — | 0480-tools-1.js |
| sigRound | 32326 | 13 | — | 0480-tools-1.js |
| unitShow | 32340 | 1 | — | 0480-tools-1.js |
| supNum | 32341 | 1 | — | 0480-tools-1.js |
| unitDim | 32344 | 8 | — | 0480-tools-1.js |
| physValue | 32354 | 15 | — | 0480-tools-1.js |
| physParse | 32370 | 6 | — | 0480-tools-1.js |
| physSolve | 32377 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32418 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32619 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32620 | 1 | — | 0480-tools-1.js |
| prRng | 32623 | 5 | — | 0480-tools-1.js |
| prGcd | 32628 | 1 | — | 0480-tools-1.js |
| prQ | 32629 | 1 | — | 0480-tools-1.js |
| prQtext | 32630 | 1 | — | 0480-tools-1.js |
| prPoly | 32633 | 9 | — | 0480-tools-1.js |
| prMake | 32643 | 75 | — | 0480-tools-1.js |
| prSteps | 32719 | 1 | — | 0480-tools-1.js |
| prAsk | 32720 | 6 | — | 0480-tools-1.js |
| prAnswer | 32727 | 8 | — | 0480-tools-1.js |
| prParts | 32736 | 7 | — | 0480-tools-1.js |
| prJudge | 32744 | 23 | — | 0480-tools-1.js |
| prHint | 32768 | 11 | — | 0480-tools-1.js |
| prRedo | 32779 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32780 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32781 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32785 | 2 | — | 0480-tools-1.js |
| prIsIT | 32787 | 1 | — | 0480-tools-1.js |
| prSub | 32788 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32789 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32790 | 76 | — | 0480-tools-1.js |
| prAskIT | 32866 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32892 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32904 | 18 | — | 0480-tools-1.js |
| prHintIT | 32923 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32951 | 32 | — | 0480-tools-1.js |
| itGoName | 33099 | 6 | — | 0490-tools-2.js |
| itGo | 33105 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33110 | 23 | — | 0490-tools-2.js |
| openITIndex | 33133 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33147 | 13 | — | 0490-tools-2.js |
| prPrint | 33160 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33170 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33280 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33364 | 1 | — | 0490-tools-2.js |
| cardOf | 33373 | 1 | — | 0490-tools-2.js |
| levelName | 33374 | 1 | — | 0490-tools-2.js |
| openLearn | 33375 | 30 | — | 0490-tools-2.js |
| cardGraph | 33406 | 34 | — | 0490-tools-2.js |
| cardExample | 33444 | 18 | — | 0490-tools-2.js |
| cardSection | 33462 | 1 | — | 0490-tools-2.js |
| symLearned | 33479 | 1 | — | 0490-tools-2.js |
| symDictInto | 33480 | 26 | — | 0490-tools-2.js |
| symExample | 33510 | 7 | — | 0490-tools-2.js |
| symSlider | 33518 | 25 | — | 0490-tools-2.js |
| openSymCard | 33544 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33571 | 33 | — | 0490-tools-2.js |
| openCard | 33605 | 34 | — | 0490-tools-2.js |
| autoArgs | 33640 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33650 | 27 | — | 0490-tools-2.js |
| keyWhere | 33681 | 8 | — | 0490-tools-2.js |
| howShown | 33689 | 1 | — | 0490-tools-2.js |
| howGo | 33690 | 1 | — | 0490-tools-2.js |
| howRow | 33691 | 9 | — | 0490-tools-2.js |
| cardForLine | 33701 | 24 | — | 0490-tools-2.js |
| cardKeys | 33726 | 1 | — | 0490-tools-2.js |
| cardHow | 33731 | 7 | — | 0490-tools-2.js |
| lsE | 33739 | 1 | — | 0490-tools-2.js |
| lsS | 33740 | 1 | — | 0490-tools-2.js |
| ownText | 33742 | 1 | — | 0490-tools-2.js |
| lessonFill | 33753 | 10 | — | 0490-tools-2.js |
| prHow | 33765 | 1 | — | 0490-tools-2.js |
| unitSheet | 33768 | 10 | — | 0490-tools-2.js |
| newestLine | 33781 | 1 | — | 0490-tools-2.js |
| openToolId | 33782 | 1 | — | 0490-tools-2.js |
| open3dTry | 33783 | 7 | — | 0490-tools-2.js |
| needLine | 33790 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33791 | 36 | — | 0490-tools-2.js |
| openAppCard | 33827 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33846 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33851 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33859 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33871 | 8 | — | 0500-lists.js |
| openLists | 33879 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33889 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33956 | 2 | — | 0510-result-actions.js |
| copyActs | 33958 | 1 | — | 0510-result-actions.js |
| valueSheet | 33959 | 6 | — | 0510-result-actions.js |
| resultSheet | 33973 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33986 | 7 | — | 0510-result-actions.js |
| keepResult | 34000 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34173 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34378 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34415 | 11 | — | 0520-settings.js |
| fitBar | 34432 | 8 | — | 0520-settings.js |
| fitEntry | 34454 | 12 | — | 0520-settings.js |
| fieldInSight | 34467 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34477 | 10 | — | 0520-settings.js |
| precisionSheet | 34488 | 14 | — | 0520-settings.js |
| cycle | 34502 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34528 | 5 | — | 0530-about.js |
| shareApp | 34534 | 6 | — | 0530-about.js |
| sendFeedback | 34542 | 9 | — | 0530-about.js |
| openAbout | 34551 | 51 | — | 0530-about.js |
| loadLicenses | 34603 | 10 | — | 0530-about.js |
| openLicenses | 34613 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34643 | 1 | — | 0540-pro.js |
| proPrompt | 34649 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34686 | 5 | — | 0540-pro.js |
| openTerms | 34694 | 1 | — | 0540-pro.js |
| cautionLine | 34700 | 4 | — | 0540-pro.js |
| joinSentences | 34705 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34710 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34722 | 1 | — | 0540-pro.js |
| PRO_LINE | 34724 | 24 | — | 0540-pro.js |
| PRO_INFO | 34749 | 32 | — | 0540-pro.js |
| proFeatures | 34785 | 7 | — | 0540-pro.js |
| proIco | 34815 | 6 | — | 0540-pro.js |
| freeFeatures | 34822 | 6 | — | 0540-pro.js |
| openPro | 34828 | 7 | — | 0540-pro.js |
| proStrip | 34839 | 18 | — | 0540-pro.js |
| fillPro | 34857 | 78 | — | 0540-pro.js |
| buyPro | 34935 | 4 | — | 0540-pro.js |
| restorePro | 34939 | 5 | — | 0540-pro.js |
| proChanged | 34945 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34961 | 30 | — | 0550-export.js |
| plainNumber | 34996 | 4 | — | 0550-export.js |
| clearHistImport | 35008 | 4 | histImport | 0550-export.js |
| importHistory | 35012 | 6 | histImport | 0550-export.js |
| csvContext | 35033 | 6 | — | 0550-export.js |
| readContext | 35039 | 13 | — | 0550-export.js |
| mapSnapshot | 35052 | 1 | — | 0550-export.js |
| fitFormOk | 35057 | 1 | — | 0550-export.js |
| histArith | 35058 | 1 | — | 0550-export.js |
| histValueOk | 35059 | 1 | — | 0550-export.js |
| saysExact | 35062 | 1 | — | 0550-export.js |
| keptValueOk | 35063 | 1 | — | 0550-export.js |
| histDec | 35071 | 1 | — | 0550-export.js |
| histKindCell | 35079 | 1 | — | 0550-export.js |
| histValueCell | 35086 | 1 | — | 0550-export.js |
| histSolFits | 35089 | 9 | — | 0550-export.js |
| histValueFits | 35101 | 21 | — | 0550-export.js |
| histToolFromFile | 35126 | 15 | — | 0550-export.js |
| withZeros | 35143 | 1 | — | 0550-export.js |
| histKeyExpr | 35144 | 1 | — | 0550-export.js |
| histFromComma | 35146 | 7 | — | 0550-export.js |
| histFromFile | 35157 | 6 | — | 0550-export.js |
| histExprFromFile | 35166 | 4 | — | 0550-export.js |
| histMinute | 35172 | 1 | — | 0550-export.js |
| histFileSame | 35185 | 23 | — | 0550-export.js |
| histAnswerKey | 35211 | 6 | — | 0550-export.js |
| histSameLine | 35220 | 2 | — | 0550-export.js |
| renumberRead | 35226 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35241 | 6 | — | 0550-export.js |
| parseHistoryFile | 35248 | 91 | — | 0550-export.js |
| histCsvKey | 35364 | 1 | — | 0550-export.js |
| readHistoryFile | 35373 | 85 | histPinned | 0550-export.js |
| historyFileText | 35462 | 1 | — | 0550-export.js |
| exportHistory | 35465 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35496 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35501 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35509 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35519 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35525 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35534 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35552 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35582 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35605 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35612 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35647 | 7 | — | 0570-back-pause.js |
| resetKeys | 35658 | 5 | — | 0570-back-pause.js |
| resetSheet | 35663 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35688 | 12 | — | 0570-back-pause.js |
| undoReady | 35702 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35706 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35708 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35711 | 7 | — | 0570-back-pause.js |
| resetAll | 35718 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35748 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35757 | 23 | — | 0570-back-pause.js |
| defsOf | 35780 | 1 | — | 0570-back-pause.js |
| namesGone | 35782 | 10 | — | 0570-back-pause.js |
| putBackLater | 35795 | 7 | — | 0570-back-pause.js |
| lostSheet | 35804 | 10 | — | 0570-back-pause.js |
| resetUndo | 35814 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35875 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35884 | 4 | — | 0570-back-pause.js |
| plainObj | 35888 | 1 | — | 0570-back-pause.js |
| keptInner | 35890 | 1 | — | 0570-back-pause.js |
| nameOk | 35892 | 1 | — | 0570-back-pause.js |
| textOk | 35893 | 1 | — | 0570-back-pause.js |
| defVarOk | 35894 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35895 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35898 | 2 | — | 0570-back-pause.js |
| backupValue | 35901 | 57 | — | 0570-back-pause.js |
| backupCheck | 35961 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36010 | 4 | — | 0570-back-pause.js |
| utf8Size | 36035 | 10 | — | 0570-back-pause.js |
| megabytes | 36045 | 1 | — | 0570-back-pause.js |
| groupedInt | 36046 | 1 | — | 0570-back-pause.js |
| backupOver | 36048 | 35 | — | 0570-back-pause.js |
| backupData | 36084 | 24 | — | 0570-back-pause.js |
| backupExport | 36108 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36145 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36159 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36177 | 13 | — | 0570-back-pause.js |
| backupArrived | 36191 | 7 | — | 0570-back-pause.js |
| backupSheet | 36199 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36229 | 1 | — | 0570-back-pause.js |
| defineEach | 36231 | 12 | — | 0570-back-pause.js |
| backupApply | 36243 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36294 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36295 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36328 | 3 | — | 0580-boot.js |
| activeSkin | 36331 | 1 | — | 0580-boot.js |
| skinFace | 36333 | 6 | — | 0580-boot.js |
| openSettingAt | 36340 | 8 | — | 0580-boot.js |
| openThemes | 36349 | 5 | — | 0580-boot.js |
| closeSkinTip | 36359 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36360 | 21 | skinTip | 0580-boot.js |
| tellBars | 36384 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36394 | 7 | — | 0580-boot.js |
| addKeyHint | 36402 | 4 | — | 0580-boot.js |
| syncKeyHints | 36406 | 6 | — | 0580-boot.js |
| fitKeyHints | 36414 | 13 | — | 0580-boot.js |
| applyTheme | 36428 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36459 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36483 | 20 | — | 0580-boot.js |
| chooseLanguage | 36506 | 5 | — | 0580-boot.js |
| langAutoLabel | 36512 | 5 | — | 0580-boot.js |
| langAutoNote | 36517 | 1 | — | 0580-boot.js |
| setLanguage | 36518 | 25 | — | 0580-boot.js |
| boot | 36567 | 28 | — | 0580-boot.js |
| startupMark | 36600 | 8 | — | 0580-boot.js |
| startEngine | 36608 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
