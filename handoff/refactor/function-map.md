# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,725、ページの関数の一番上の関数 1,627、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22826 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30683 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29717 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24213 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5077 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22570 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25649 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27593 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13456 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31435 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34238 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16380 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24865 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21656 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32483 | 193 | tools | 0480-tools-1.js |
| openWhole | 8839 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18974 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20649 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19740 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16603 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21448 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29317 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11181 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32236 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17166 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25989 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16125 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4556 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15878 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14158 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11342 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1712 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2702 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27827 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1579 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10569 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1719 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2207 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2443 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26159 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7968 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2667 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26287 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29590 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1716 | 48 | 2 | keepLine, releaseKept |
| histSel | 1694 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1721 | 7 | 2 | liveCell, liveCellOff |
| page | 2003 | 7 | 2 | setPage, settingsChanged |
| sugData | 12277 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1696 | 5 | 2 | memAdd, memOp |
| backupTip | 36352 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1694 | 4 | 2 | closeNews, showNews |
| fromBand | 1722 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5046 | 4 | 2 | commit, commitWork |
| ansLater | 554 | 3 | 2 | ansAgain, ansBack |
| committing | 5046 | 3 | 2 | commit, commitWork |
| skinTip | 36417 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1694 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1721 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1792 | 2 | 2 | autoFold, foldKeys |
| refitT | 772 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 853 | 1 | 2 | openSettings, saveSettings |
| livePending | 1720 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5046 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11719 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12277 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35064 | 1 | 2 | clearHistImport, importHistory |
| S | 821 | 81 | 1 | openSettings |
| NF | 892 | 44 | 1 | applyNumFmt |
| commaMode | 892 | 35 | 1 | applyNumFmt |
| engineReady | 3333 | 11 | 1 | startEngine |
| ansNos | 1596 | 9 | 1 | setAnsNos |
| PRO | 1145 | 6 | 1 | proChanged |
| keysFolded | 2251 | 6 | 1 | foldKeys |
| dualKeys | 2207 | 5 | 1 | applyDualKeys |
| histTouching | 1735 | 4 | 1 | histTouchEnd |
| rpnKeys | 2162 | 4 | 1 | buildKeypad |
| digitsSeen | 27031 | 4 | 1 | digitsMark |
| histReveal | 1725 | 3 | 1 | revealHistLine |
| pinch | 1852 | 3 | 1 | bindPinch |
| engineName | 34577 | 3 | 1 | startEngine |
| toastTimer | 344 | 2 | 1 | toast |
| ansFromPage | 564 | 2 | 1 | setAnsFromPage |
| liveRes | 1720 | 2 | 1 | showPreview |
| progEl | 2379 | 2 | 1 | progBand |
| previewTimer | 3333 | 2 | 1 | exprChanged |
| busyTimer | 5046 | 2 | 1 | commitWork |
| flashTimer | 5359 | 2 | 1 | flashRecorded |
| heldTimer | 375 | 1 | 1 | heldNote |
| fitScales | 772 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 334 | 1 | — | 0020-helpers.js |
| trf | 337 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| toast | 347 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 376 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 381 | 4 | — | 0020-helpers.js |
| copyText | 387 | 4 | — | 0020-helpers.js |
| openUrl | 391 | 4 | — | 0020-helpers.js |
| manualLang | 405 | 1 | — | 0020-helpers.js |
| manualUrl | 406 | 1 | — | 0020-helpers.js |
| manualPdf | 407 | 1 | — | 0020-helpers.js |
| loadManual | 408 | 11 | — | 0020-helpers.js |
| openManualWeb | 420 | 4 | — | 0020-helpers.js |
| openManual | 425 | 13 | — | 0020-helpers.js |
| renderManual | 438 | 32 | — | 0020-helpers.js |
| manualGo | 470 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 570 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 750 | 1 | — | 0040-settings.js |
| clampText | 751 | 1 | — | 0040-settings.js |
| textFactor | 752 | 1 | — | 0040-settings.js |
| textScale | 753 | 1 | — | 0040-settings.js |
| histScale | 754 | 1 | — | 0040-settings.js |
| wrapMode | 762 | 1 | — | 0040-settings.js |
| wrapChars | 763 | 1 | — | 0040-settings.js |
| applyWrap | 764 | 5 | — | 0040-settings.js |
| applyTextSize | 773 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 789 | 5 | refitT | 0040-settings.js |
| setTextFactor | 796 | 8 | — | 0040-settings.js |
| saveSettings | 854 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 874 | 4 | — | 0050-number-format.js |
| localeFormat | 881 | 11 | — | 0050-number-format.js |
| groupLike | 899 | 14 | — | 0050-number-format.js |
| applyNumFmt | 914 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 946 | 14 | — | 0050-number-format.js |
| isDigit | 960 | 1 | — | 0050-number-format.js |
| ungroupDots | 966 | 5 | — | 0050-number-format.js |
| toInternal | 971 | 10 | — | 0050-number-format.js |
| basedPoint | 982 | 1 | — | 0050-number-format.js |
| toDisplay | 984 | 9 | — | 0050-number-format.js |
| mathSource | 1010 | 13 | — | 0050-number-format.js |
| commaMath | 1024 | 17 | — | 0050-number-format.js |
| decSign | 1042 | 1 | — | 0050-number-format.js |
| digitSpaces | 1054 | 23 | — | 0050-number-format.js |
| groupedRun | 1080 | 11 | — | 0050-number-format.js |
| barsProblem | 1094 | 5 | — | 0050-number-format.js |
| formatProblem | 1100 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1146 | 8 | — | 0060-pro.js |
| proOffered | 1154 | 1 | — | 0060-pro.js |
| hasPro | 1155 | 1 | — | 0060-pro.js |
| proGate | 1226 | 6 | — | 0060-pro.js |
| maxPrecision | 1232 | 1 | — | 0060-pro.js |
| try3dLeft | 1242 | 4 | — | 0060-pro.js |
| can3d | 1246 | 1 | — | 0060-pro.js |
| may3d | 1248 | 1 | — | 0060-pro.js |
| open3dOk | 1250 | 6 | — | 0060-pro.js |
| startTry3d | 1256 | 6 | — | 0060-pro.js |
| endTry3d | 1263 | 7 | — | 0060-pro.js |
| showTry3d | 1270 | 1 | — | 0060-pro.js |
| trycadLeft | 1275 | 1 | — | 0060-pro.js |
| trycadMark | 1279 | 1 | — | 0060-pro.js |
| trycadWasOn | 1280 | 1 | — | 0060-pro.js |
| cadOk | 1281 | 12 | — | 0060-pro.js |
| endTrycad | 1293 | 6 | — | 0060-pro.js |
| left3d | 1301 | 6 | — | 0060-pro.js |
| reviewApi | 1331 | 4 | — | 0060-pro.js |
| reviewRec | 1335 | 1 | — | 0060-pro.js |
| installTime | 1343 | 6 | — | 0060-pro.js |
| reviewWhy | 1350 | 22 | — | 0060-pro.js |
| reviewMoment | 1373 | 6 | — | 0060-pro.js |
| askReview | 1379 | 6 | — | 0060-pro.js |
| reviewNote | 1385 | 1 | — | 0060-pro.js |
| noteUse | 1391 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1396 | 9 | — | 0060-pro.js |
| reviewDone | 1406 | 7 | — | 0060-pro.js |
| decimalsOnly | 1420 | 1 | — | 0060-pro.js |
| optsFor | 1421 | 4 | — | 0060-pro.js |
| addNotes | 1428 | 4 | — | 0060-pro.js |
| exactBeside | 1435 | 4 | — | 0060-pro.js |
| plainerForms | 1439 | 17 | — | 0060-pro.js |
| engineOpts | 1456 | 7 | — | 0060-pro.js |
| timeLimit | 1486 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1504 | 14 | — | 0070-history.js |
| histLineCheck | 1544 | 16 | — | 0070-history.js |
| validAnsNo | 1560 | 1 | — | 0070-history.js |
| histNoOf | 1578 | 1 | — | 0070-history.js |
| numberLines | 1581 | 6 | histNo | 0070-history.js |
| ansSkip | 1595 | 1 | — | 0070-history.js |
| setAnsNos | 1604 | 4 | ansNos | 0070-history.js |
| ansOf | 1610 | 13 | — | 0070-history.js |
| ansFollowHistory | 1625 | 12 | — | 0070-history.js |
| ansNowIndex | 1638 | 6 | — | 0070-history.js |
| ansNowAt | 1645 | 6 | — | 0070-history.js |
| toAsk | 1666 | 1 | — | 0070-history.js |
| askUses | 1667 | 16 | — | 0070-history.js |
| saveHistoryNow | 1684 | 1 | — | 0070-history.js |
| trimHistory | 1687 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1746 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1752 | 1 | — | 0080-elements-1.js |
| histUser | 1753 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1754 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1780 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1795 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1806 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1828 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1834 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1853 | 1 | — | 0080-elements-1.js |
| pinchApply | 1856 | 9 | — | 0080-elements-1.js |
| freezeLong | 1869 | 9 | — | 0080-elements-1.js |
| thawLong | 1878 | 1 | — | 0080-elements-1.js |
| bindPinch | 1879 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1989 | 1 | — | 0080-elements-1.js |
| makeKey | 2028 | 44 | — | 0080-elements-1.js |
| bindPress | 2075 | 26 | — | 0080-elements-1.js |
| openVarPop | 2104 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2118 | 1 | — | 0080-elements-1.js |
| symPage | 2122 | 23 | — | 0080-elements-1.js |
| symFields | 2146 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2163 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2209 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2232 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2233 | 12 | — | 0080-elements-1.js |
| foldKeys | 2252 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2268 | 35 | — | 0080-elements-1.js |
| setPage | 2303 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2316 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2329 | 9 | — | 0080-elements-1.js |
| progOn | 2349 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2350 | 4 | — | 0080-elements-1.js |
| progType | 2355 | 7 | — | 0080-elements-1.js |
| progInt | 2363 | 5 | — | 0080-elements-1.js |
| progParts | 2368 | 11 | — | 0080-elements-1.js |
| progBand | 2380 | 10 | progEl | 0080-elements-1.js |
| progSave | 2390 | 1 | — | 0080-elements-1.js |
| rpnClean | 2406 | 10 | — | 0080-elements-1.js |
| rpnItem | 2417 | 8 | — | 0080-elements-1.js |
| rpnLine | 2426 | 1 | — | 0080-elements-1.js |
| rpnFill | 2428 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2435 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2442 | 1 | — | 0080-elements-1.js |
| rpnSave | 2444 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2445 | 1 | — | 0080-elements-1.js |
| rpnKey | 2449 | 7 | — | 0080-elements-1.js |
| rpnArg | 2459 | 14 | — | 0080-elements-1.js |
| rpnWork | 2476 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2486 | 1 | — | 0080-elements-1.js |
| rpnTake | 2487 | 15 | — | 0080-elements-1.js |
| rpnOp | 2502 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2527 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2538 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2549 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2555 | 7 | — | 0080-elements-1.js |
| rpnShown | 2566 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2579 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2610 | 6 | — | 0080-elements-1.js |
| progRefresh | 2617 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2622 | 37 | — | 0080-elements-1.js |
| offerUndo | 2668 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2673 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2691 | 8 | — | 0080-elements-1.js |
| tgt | 2703 | 1 | — | 0080-elements-1.js |
| targetChanged | 2704 | 1 | — | 0080-elements-1.js |
| boxSelected | 2706 | 1 | — | 0080-elements-1.js |
| insert | 2707 | 32 | — | 0080-elements-1.js |
| naturalKey | 2744 | 17 | — | 0080-elements-1.js |
| naturalMove | 2763 | 11 | — | 0080-elements-1.js |
| mlOn | 2781 | 1 | — | 0080-elements-1.js |
| mlSetup | 2792 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2821 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2823 | 1 | — | 0080-elements-1.js |
| mlFromField | 2826 | 12 | — | 0080-elements-1.js |
| mlChanged | 2839 | 12 | — | 0080-elements-1.js |
| mlWords | 2852 | 5 | — | 0080-elements-1.js |
| mlTeX | 2862 | 15 | — | 0080-elements-1.js |
| mlInsert | 2878 | 11 | — | 0080-elements-1.js |
| mlAction | 2890 | 9 | — | 0080-elements-1.js |
| action | 2899 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2989 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3107 | 14 | — | 0080-elements-1.js |
| autosize | 3121 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3143 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3150 | 15 | — | 0080-elements-1.js |
| revealX | 3165 | 15 | — | 0080-elements-1.js |
| focusExpr | 3180 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3198 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3238 | 1 | — | 0086-key-modes.js |
| kmParen | 3240 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3246 | 5 | — | 0086-key-modes.js |
| kmPlace | 3253 | 4 | — | 0086-key-modes.js |
| kmBuild | 3257 | 15 | — | 0086-key-modes.js |
| kmSet | 3272 | 4 | — | 0086-key-modes.js |
| kmSync | 3277 | 18 | — | 0086-key-modes.js |
| kmLeave | 3296 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3300 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3316 | 7 | — | 0090-elements-2.js |
| normalizeField | 3323 | 7 | — | 0090-elements-2.js |
| noteField | 3340 | 9 | — | 0090-elements-2.js |
| stepField | 3349 | 13 | — | 0090-elements-2.js |
| syncTyping | 3364 | 1 | — | 0090-elements-2.js |
| exprChanged | 3365 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3386 | 1 | — | 0090-elements-2.js |
| asRead | 3387 | 1 | — | 0090-elements-2.js |
| treeProblem | 3389 | 16 | — | 0090-elements-2.js |
| isOpen | 3406 | 1 | — | 0090-elements-2.js |
| updateMathView | 3410 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3440 | 8 | — | 0090-elements-2.js |
| mathMarks | 3451 | 9 | — | 0090-elements-2.js |
| naturalSource | 3463 | 8 | — | 0090-elements-2.js |
| revealAt | 3471 | 10 | — | 0090-elements-2.js |
| revealIn | 3482 | 5 | — | 0090-elements-2.js |
| inputNotes | 3519 | 74 | — | 0090-elements-2.js |
| withNotes | 3595 | 10 | — | 0090-elements-2.js |
| previewFor | 3607 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3632 | 9 | — | 0090-elements-2.js |
| previewRefs | 3644 | 9 | — | 0090-elements-2.js |
| runPreview | 3653 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3690 | 16 | — | 0090-elements-2.js |
| shownText | 3707 | 6 | — | 0090-elements-2.js |
| displayResult | 3713 | 6 | — | 0090-elements-2.js |
| copyResultText | 3721 | 5 | — | 0090-elements-2.js |
| latexOf | 3729 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3763 | 20 | — | 0090-elements-2.js |
| ungroupText | 3785 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3791 | 4 | — | 0090-elements-2.js |
| resultText | 3795 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3806 | 40 | — | 0090-elements-2.js |
| supText | 3859 | 1 | — | 0090-elements-2.js |
| topApprox | 3861 | 13 | — | 0090-elements-2.js |
| resultLines | 3875 | 7 | — | 0090-elements-2.js |
| hasUnits | 3883 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3889 | 7 | — | 0090-elements-2.js |
| numberNodes | 3899 | 41 | — | 0090-elements-2.js |
| plainInto | 3941 | 14 | — | 0090-elements-2.js |
| groupText | 3961 | 14 | — | 0090-elements-2.js |
| mathWords | 3979 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4043 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4074 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4111 | 7 | — | 0090-elements-2.js |
| showResult | 4118 | 20 | — | 0090-elements-2.js |
| showReply | 4138 | 1 | — | 0090-elements-2.js |
| fitLines | 4141 | 33 | — | 0090-elements-2.js |
| isMathWord | 4177 | 1 | — | 0090-elements-2.js |
| mathResult | 4180 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4320 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4321 | 6 | — | 0090-elements-2.js |
| localMessage | 4327 | 13 | — | 0090-elements-2.js |
| sayable | 4348 | 1 | — | 0090-elements-2.js |
| POLE | 4349 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4350 | 1 | — | 0090-elements-2.js |
| typedCall | 4352 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4356 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4367 | 1 | — | 0100-giac-1.js |
| casKind | 4371 | 4 | — | 0100-giac-1.js |
| lateReply | 4375 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4377 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4388 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4389 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4399 | 7 | — | 0100-giac-1.js |
| casHint | 4407 | 13 | — | 0100-giac-1.js |
| casLoad | 4423 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4427 | 9 | — | 0100-giac-1.js |
| casFailText | 4438 | 1 | — | 0100-giac-1.js |
| casPlain | 4445 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4446 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4451 | 6 | — | 0100-giac-1.js |
| casChecks | 4460 | 1 | — | 0100-giac-1.js |
| casSame | 4461 | 1 | — | 0100-giac-1.js |
| casClose | 4461 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4462 | 1 | — | 0100-giac-1.js |
| casCheck | 4462 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4469 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4499 | 21 | — | 0100-giac-1.js |
| casAngled | 4525 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4531 | 12 | — | 0100-giac-1.js |
| casSigned | 4546 | 9 | — | 0100-giac-1.js |
| casTry | 4556 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4702 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4725 | 64 | — | 0100-giac-1.js |
| whyNone | 4790 | 6 | — | 0100-giac-1.js |
| topArgs | 4797 | 10 | — | 0100-giac-1.js |
| orderNote | 4809 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4812 | 1 | — | 0100-giac-1.js |
| engineForm | 4813 | 1 | — | 0100-giac-1.js |
| exactAgain | 4824 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4835 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4873 | 15 | — | 0100-giac-1.js |
| quantityName | 4888 | 1 | — | 0100-giac-1.js |
| dimText | 4890 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4902 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4907 | 25 | — | 0100-giac-1.js |
| showPreview | 4940 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4952 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4953 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4954 | 36 | — | 0100-giac-1.js |
| inchHint | 4993 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5004 | 1 | — | 0100-giac-1.js |
| symbolNote | 5007 | 20 | — | 0100-giac-1.js |
| inchNote | 5027 | 11 | — | 0100-giac-1.js |
| cutMessage | 5039 | 6 | — | 0100-giac-1.js |
| commit | 5058 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5074 | 3 | — | 0100-giac-1.js |
| commitWork | 5077 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5353 | 1 | — | 0100-giac-1.js |
| keptStale | 5354 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5356 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5360 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5367 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5413 | 19 | — | 0100-giac-1.js |
| releaseKept | 5434 | 31 | kept | 0100-giac-1.js |
| keptCut | 5471 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5522 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5546 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5556 | 16 | — | 0100-giac-1.js |
| definitionMade | 5572 | 24 | — | 0100-giac-1.js |
| setInput | 5596 | 11 | — | 0100-giac-1.js |
| hasAns | 5613 | 1 | — | 0110-giac-2.js |
| ansResolved | 5614 | 14 | — | 0110-giac-2.js |
| ansAgain | 5633 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5657 | 7 | — | 0110-giac-2.js |
| announce | 5689 | 7 | — | 0110-giac-2.js |
| formBoxes | 5722 | 1 | — | 0110-giac-2.js |
| cfRow | 5724 | 1 | — | 0110-giac-2.js |
| cfCol | 5725 | 1 | — | 0110-giac-2.js |
| cfOp | 5726 | 1 | — | 0110-giac-2.js |
| cfBig | 5727 | 1 | — | 0110-giac-2.js |
| cfT | 5728 | 1 | — | 0110-giac-2.js |
| cfLbl | 5729 | 1 | — | 0110-giac-2.js |
| textWidth | 5829 | 1 | — | 0110-giac-2.js |
| cfTeX | 5831 | 1 | — | 0110-giac-2.js |
| renderTeX | 5832 | 4 | — | 0110-giac-2.js |
| scanBox | 5840 | 11 | — | 0110-giac-2.js |
| boxText | 5852 | 5 | — | 0110-giac-2.js |
| isName | 5857 | 1 | — | 0110-giac-2.js |
| asUnknown | 5860 | 5 | — | 0110-giac-2.js |
| formUnknown | 5868 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5870 | 9 | — | 0110-giac-2.js |
| formVar | 5880 | 5 | — | 0110-giac-2.js |
| formValue | 5885 | 10 | — | 0110-giac-2.js |
| eqNames | 5896 | 4 | — | 0110-giac-2.js |
| countEq | 5900 | 1 | — | 0110-giac-2.js |
| formProblems | 5902 | 36 | — | 0110-giac-2.js |
| formMissing | 5939 | 9 | — | 0110-giac-2.js |
| openForm | 5949 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6072 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6134 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6158 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6208 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6212 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6247 | 7 | — | 0110-giac-2.js |
| showCellPos | 6254 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6259 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6287 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6297 | 1 | — | 0110-giac-2.js |
| buildEquations | 6298 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6332 | 2 | — | 0110-giac-2.js |
| removeEquation | 6334 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6345 | 6 | — | 0110-giac-2.js |
| eqSide | 6352 | 5 | — | 0110-giac-2.js |
| solveExpr | 6357 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6371 | 4 | — | 0110-giac-2.js |
| closeForm | 6375 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6387 | 4 | — | 0110-giac-2.js |
| focusBox | 6394 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6403 | 11 | — | 0110-giac-2.js |
| formEnter | 6417 | 17 | — | 0110-giac-2.js |
| formChanged | 6434 | 68 | — | 0110-giac-2.js |
| revealResult | 6506 | 14 | — | 0110-giac-2.js |
| formInsert | 6521 | 17 | — | 0110-giac-2.js |
| formCalculate | 6538 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6571 | 8 | — | 0110-giac-2.js |
| formRestore | 6579 | 8 | — | 0110-giac-2.js |
| formRemember | 6588 | 19 | — | 0110-giac-2.js |
| keepDraft | 6610 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6615 | 5 | — | 0110-giac-2.js |
| formStep | 6621 | 14 | — | 0110-giac-2.js |
| formClear | 6635 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6646 | 23 | — | 0110-giac-2.js |
| matrixCells | 6670 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6680 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6693 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6710 | 11 | — | 0110-giac-2.js |
| pasteValue | 6723 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6731 | 10 | — | 0110-giac-2.js |
| pastedValues | 6742 | 12 | — | 0110-giac-2.js |
| pasteText | 6756 | 6 | — | 0110-giac-2.js |
| clipApi | 6765 | 1 | — | 0110-giac-2.js |
| clipShow | 6768 | 4 | — | 0110-giac-2.js |
| clipLook | 6772 | 8 | — | 0110-giac-2.js |
| clipPaste | 6780 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6793 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6860 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6869 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6898 | 27 | — | 0110-giac-2.js |
| parseBlock | 6925 | 17 | — | 0110-giac-2.js |
| formPaste | 6942 | 42 | — | 0110-giac-2.js |
| splitTop | 6986 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6997 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7040 | 9 | — | 0110-giac-2.js |
| hasX | 7055 | 1 | — | 0110-giac-2.js |
| r6 | 7056 | 1 | — | 0110-giac-2.js |
| eqVars | 7057 | 4 | — | 0110-giac-2.js |
| formGraphable | 7061 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7081 | 12 | — | 0110-giac-2.js |
| around | 7093 | 1 | — | 0110-giac-2.js |
| pairText | 7094 | 1 | — | 0110-giac-2.js |
| formGraph | 7095 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7179 | 11 | — | 0120-giac-3.js |
| plotSystem | 7191 | 15 | — | 0120-giac-3.js |
| matrixRows | 7217 | 15 | — | 0120-giac-3.js |
| graphRoute | 7232 | 39 | — | 0120-giac-3.js |
| graphOf | 7271 | 23 | — | 0120-giac-3.js |
| graphLabel | 7295 | 2 | — | 0120-giac-3.js |
| plottable | 7302 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7311 | 1 | — | 0120-giac-3.js |
| beforeClose | 7313 | 4 | — | 0120-giac-3.js |
| selectBox | 7319 | 17 | — | 0120-giac-3.js |
| firstPart | 7338 | 1 | — | 0120-giac-3.js |
| referenceParts | 7352 | 1 | — | 0120-giac-3.js |
| referenceText | 7353 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7354 | 1 | — | 0120-giac-3.js |
| lineRefs | 7356 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7357 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7384 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7386 | 20 | — | 0120-giac-3.js |
| putAns | 7409 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7420 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7422 | 1 | — | 0120-giac-3.js |
| rowValue | 7453 | 8 | — | 0120-giac-3.js |
| insertText | 7464 | 1 | — | 0120-giac-3.js |
| wrapValue | 7465 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7468 | 7 | — | 0120-giac-3.js |
| roundHowText | 7476 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7482 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7488 | 1 | — | 0120-giac-3.js |
| sureZeros | 7493 | 5 | — | 0120-giac-3.js |
| farFrom | 7499 | 8 | — | 0120-giac-3.js |
| halfUlp | 7508 | 1 | — | 0120-giac-3.js |
| keptValue | 7516 | 7 | — | 0120-giac-3.js |
| applyUnc | 7525 | 1 | — | 0120-giac-3.js |
| settlePM | 7530 | 1 | — | 0120-giac-3.js |
| settleUnc | 7535 | 22 | — | 0120-giac-3.js |
| pmRight | 7574 | 1 | — | 0120-giac-3.js |
| lossKind | 7575 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7590 | 1 | — | 0120-giac-3.js |
| lossFound | 7593 | 18 | — | 0120-giac-3.js |
| settleLoss | 7613 | 34 | — | 0120-giac-3.js |
| lossPreview | 7649 | 6 | — | 0120-giac-3.js |
| decParts | 7657 | 1 | — | 0120-giac-3.js |
| sigDigits | 7659 | 1 | — | 0120-giac-3.js |
| roundSig | 7661 | 1 | — | 0120-giac-3.js |
| decAgree | 7663 | 1 | — | 0120-giac-3.js |
| curPrecision | 7665 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7669 | 1 | — | 0120-giac-3.js |
| ansBack | 7685 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7703 | 1 | — | 0120-giac-3.js |
| bigGet | 7709 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7712 | 1 | — | 0120-giac-3.js |
| bigTried | 7713 | 1 | — | 0120-giac-3.js |
| hpGet | 7714 | 1 | — | 0120-giac-3.js |
| selUnc | 7718 | 5 | — | 0120-giac-3.js |
| lineUsable | 7724 | 1 | — | 0120-giac-3.js |
| refApprox | 7726 | 6 | — | 0120-giac-3.js |
| refineRefs | 7736 | 36 | — | 0120-giac-3.js |
| askExact | 7778 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7786 | 10 | — | 0120-giac-3.js |
| knowSure | 7798 | 26 | — | 0120-giac-3.js |
| sureRefs | 7825 | 1 | — | 0120-giac-3.js |
| lineAgain | 7831 | 1 | — | 0120-giac-3.js |
| ungrouped | 7832 | 1 | — | 0120-giac-3.js |
| bigExact | 7833 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7874 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7886 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7892 | 4 | — | 0120-giac-3.js |
| insertResult | 7897 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7935 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7944 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7946 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7952 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7953 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7961 | 1 | — | 0120-giac-3.js |
| renderHistory | 7969 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8008 | 4 | — | 0120-giac-3.js |
| drawOlder | 8012 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8027 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8031 | 12 | — | 0120-giac-3.js |
| historyItem | 8044 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8107 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8133 | 16 | — | 0120-giac-3.js |
| oneItems | 8155 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8156 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8157 | 11 | — | 0120-giac-3.js |
| oneLines | 8168 | 14 | — | 0120-giac-3.js |
| edgeFade | 8184 | 6 | — | 0120-giac-3.js |
| fadeSel | 8194 | 1 | — | 0120-giac-3.js |
| fadesIn | 8195 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8208 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8217 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8243 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8294 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8295 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8303 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8337 | 93 | — | 0120-giac-3.js |
| functionOfX | 8433 | 8 | — | 0120-giac-3.js |
| outerParens | 8442 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8461 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8520 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8530 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8540 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8553 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8557 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8569 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8571 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8584 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8587 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8607 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8613 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8614 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8621 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8651 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8652 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8656 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8674 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8792 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8839 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9025 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9087 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9119 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9140 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10254 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10268 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10271 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10277 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10278 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10295 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10299 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10300 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10312 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10322 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10384 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10424 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10553 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10595 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10602 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10603 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10615 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10616 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10617 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10618 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10624 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10650 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10658 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10724 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10766 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10775 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10784 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10793 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10803 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10817 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10833 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10838 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10850 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10851 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10853 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10856 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10862 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10875 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10876 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10878 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10885 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10903 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10914 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10919 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10933 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10948 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10962 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10963 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11012 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11014 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11057 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11075 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11083 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11104 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11105 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11117 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11133 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11167 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11181 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11334 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11343 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11361 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11370 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11391 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11397 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11418 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11424 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11434 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11449 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11481 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11486 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11525 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11554 | 17 | — | 0150-a-line-of-the.js |
| panel | 11573 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11618 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11691 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11699 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11720 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11725 | 14 | — | 0160-examples.js |
| runStarter | 11739 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11749 | 1 | — | 0160-examples.js |
| useExample | 11891 | 5 | — | 0160-examples.js |
| openExamples | 11896 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11930 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 11966 | 7 | — | 0170-catalogs.js |
| catName | 12010 | 1 | — | 0170-catalogs.js |
| openCatalog | 12129 | 73 | — | 0170-catalogs.js |
| localName | 12207 | 6 | — | 0170-catalogs.js |
| catalogRow | 12213 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12250 | 11 | — | 0170-catalogs.js |
| useItem | 12261 | 5 | — | 0170-catalogs.js |
| unitText | 12303 | 5 | — | 0170-catalogs.js |
| loadSugData | 12308 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12315 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12343 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12359 | 15 | — | 0170-catalogs.js |
| unitsIn | 12376 | 14 | — | 0170-catalogs.js |
| unitNote | 12390 | 1 | — | 0170-catalogs.js |
| conversionChips | 12425 | 13 | — | 0170-catalogs.js |
| nameChips | 12440 | 40 | — | 0170-catalogs.js |
| unitCategory | 12481 | 4 | — | 0170-catalogs.js |
| showSuggest | 12485 | 11 | — | 0170-catalogs.js |
| applySuggest | 12497 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12518 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12560 | 62 | — | 0170-catalogs.js |
| argContext | 12628 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12646 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12682 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12710 | 1 | — | 0180-plot.js |
| topParts | 12712 | 12 | — | 0180-plot.js |
| topEquals | 12725 | 9 | — | 0180-plot.js |
| lineItems | 12737 | 28 | — | 0180-plot.js |
| equal2dKey | 12769 | 1 | — | 0180-plot.js |
| equal2dFor | 12770 | 9 | — | 0180-plot.js |
| plotItems | 12779 | 7 | — | 0180-plot.js |
| itemDefines | 12789 | 1 | — | 0180-plot.js |
| boxKind | 12804 | 1 | — | 0180-plot.js |
| tRange | 12806 | 1 | — | 0180-plot.js |
| sampleCurve | 12808 | 27 | — | 0180-plot.js |
| marchCells | 12837 | 48 | — | 0180-plot.js |
| gridAxis | 12885 | 1 | — | 0180-plot.js |
| computeImplicit | 12887 | 50 | — | 0180-plot.js |
| implicitWindow | 12938 | 8 | — | 0180-plot.js |
| shownExpr | 12949 | 1 | — | 0180-plot.js |
| setItems | 12950 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12990 | 1 | — | 0190-sliders.js |
| sliderLetters | 12992 | 10 | — | 0190-sliders.js |
| withSliders | 13003 | 7 | — | 0190-sliders.js |
| sliderOf | 13013 | 9 | — | 0190-sliders.js |
| sliderSet | 13022 | 5 | — | 0190-sliders.js |
| sliderValues | 13027 | 5 | — | 0190-sliders.js |
| sliderShown | 13032 | 1 | — | 0190-sliders.js |
| sliderBox | 13035 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13163 | 22 | — | 0190-sliders.js |
| sliderGif | 13187 | 39 | — | 0190-sliders.js |
| frameWithBand | 13227 | 12 | — | 0190-sliders.js |
| closedCurve | 13241 | 6 | — | 0190-sliders.js |
| selfCrossings | 13253 | 35 | — | 0190-sliders.js |
| crossesItself | 13288 | 38 | — | 0190-sliders.js |
| overlapShare | 13329 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13365 | 1 | — | 0190-sliders.js |
| curveValue | 13366 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13382 | 23 | — | 0190-sliders.js |
| computeCurves | 13405 | 12 | — | 0190-sliders.js |
| curvesBox | 13418 | 8 | — | 0190-sliders.js |
| drawCurves | 13426 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13446 | 10 | — | 0190-sliders.js |
| openPlot | 13456 | 207 | — | 0190-sliders.js |
| openPlotWith | 13671 | 30 | — | 0190-sliders.js |
| askEngine | 13706 | 4 | — | 0190-sliders.js |
| askNumber | 13715 | 4 | — | 0190-sliders.js |
| askText | 13721 | 1 | — | 0190-sliders.js |
| withoutC | 13725 | 8 | — | 0190-sliders.js |
| applyPending | 13734 | 45 | — | 0190-sliders.js |
| compute | 13779 | 98 | — | 0190-sliders.js |
| autoView | 13877 | 50 | — | 0190-sliders.js |
| ctlRoom | 13928 | 4 | — | 0190-sliders.js |
| withoutRoom | 13933 | 5 | — | 0190-sliders.js |
| gifRoom | 13939 | 5 | — | 0190-sliders.js |
| niceStep | 13944 | 6 | — | 0190-sliders.js |
| engineNum | 13951 | 3 | — | 0190-sliders.js |
| fmt | 13955 | 7 | — | 0190-sliders.js |
| gridValues | 13964 | 8 | — | 0190-sliders.js |
| viewOk | 13973 | 4 | — | 0190-sliders.js |
| draw | 13977 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14088 | 27 | — | 0190-sliders.js |
| shortValue | 14117 | 10 | — | 0190-sliders.js |
| zoom | 14127 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14158 | 134 | — | 0190-sliders.js |
| showPoint | 14292 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14318 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14366 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14367 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14372 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14388 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14392 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14393 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14408 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14437 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14447 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14468 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14524 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14531 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14542 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14553 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14563 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14589 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14605 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14626 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14640 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14659 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14679 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14692 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14721 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14726 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14749 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14769 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14792 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14798 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14805 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14824 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14855 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14867 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14880 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14882 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14887 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14893 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14894 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14896 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14897 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14904 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14915 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14943 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15011 | 62 | — | 0230-area.js |
| syncAreaBox | 15074 | 8 | — | 0230-area.js |
| setAreaOpen | 15084 | 11 | — | 0230-area.js |
| revToggled | 15097 | 11 | — | 0230-area.js |
| revFailed | 15116 | 6 | — | 0230-area.js |
| revLit | 15122 | 1 | — | 0230-area.js |
| revTo3d | 15123 | 25 | — | 0230-area.js |
| revHint | 15150 | 13 | — | 0230-area.js |
| revReady | 15165 | 7 | — | 0230-area.js |
| buildShapes | 15176 | 27 | — | 0230-area.js |
| buildShapes2d | 15203 | 1 | — | 0230-area.js |
| drawShape2d | 15206 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15218 | 23 | — | 0230-area.js |
| areaG | 15241 | 1 | — | 0230-area.js |
| areaTyped | 15245 | 1 | — | 0230-area.js |
| areaPairChanged | 15246 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15318 | 16 | — | 0230-area.js |
| findCrossings | 15338 | 35 | — | 0230-area.js |
| crossingsOver | 15376 | 12 | — | 0230-area.js |
| niceNumber | 15390 | 14 | — | 0230-area.js |
| short | 15404 | 1 | — | 0230-area.js |
| splitRoots | 15406 | 8 | — | 0230-area.js |
| computeArea | 15417 | 11 | — | 0230-area.js |
| areaNotDrawn | 15429 | 10 | — | 0230-area.js |
| areaKey | 15440 | 4 | — | 0230-area.js |
| showAreaMode | 15444 | 7 | — | 0230-area.js |
| setAreaMode | 15451 | 11 | — | 0230-area.js |
| revealArea | 15463 | 9 | — | 0230-area.js |
| computeAreaOnly | 15473 | 75 | — | 0230-area.js |
| seriesY | 15550 | 11 | — | 0230-area.js |
| drawArea | 15561 | 88 | — | 0230-area.js |
| fmtK | 15650 | 5 | — | 0230-area.js |
| revState | 15656 | 4 | — | 0230-area.js |
| revUndoable | 15660 | 12 | — | 0230-area.js |
| revRestore | 15672 | 7 | — | 0230-area.js |
| revOpen | 15680 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15699 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15700 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15702 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15707 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15719 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15722 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15737 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15771 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15778 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15786 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15807 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15817 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15821 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15876 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15878 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16016 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16043 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16125 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16269 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16301 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16314 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16330 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16331 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16333 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16345 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16358 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16365 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16369 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16380 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16586 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16603 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16768 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16786 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16789 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16813 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16833 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16840 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16865 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16878 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16944 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17057 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17092 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17105 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17135 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17157 | 1 | — | 0260-volume.js |
| shapeTo3d | 17159 | 7 | — | 0260-volume.js |
| buildVolume3d | 17166 | 143 | — | 0260-volume.js |
| volumeAuto | 17311 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17323 | 6 | — | 0260-volume.js |
| drawSphere | 17331 | 26 | — | 0260-volume.js |
| clearVolume | 17358 | 8 | — | 0260-volume.js |
| setVolumeShade | 17368 | 15 | — | 0260-volume.js |
| solidNow | 17391 | 7 | — | 0260-volume.js |
| showSolidValues | 17398 | 17 | — | 0260-volume.js |
| solidRefresh | 17416 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17421 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17428 | 30 | — | 0260-volume.js |
| volumeSetup | 17459 | 10 | — | 0260-volume.js |
| realRegion | 17479 | 10 | — | 0260-volume.js |
| findRealRegion | 17489 | 58 | — | 0260-volume.js |
| signChanges | 17548 | 9 | — | 0260-volume.js |
| polar | 17557 | 1 | — | 0260-volume.js |
| regionExpr | 17560 | 6 | — | 0260-volume.js |
| regionNumeric | 17568 | 10 | — | 0260-volume.js |
| regionDigits | 17579 | 1 | — | 0260-volume.js |
| regionExact | 17585 | 1 | — | 0260-volume.js |
| regionIntegral | 17588 | 9 | — | 0260-volume.js |
| aboutValue | 17598 | 1 | — | 0260-volume.js |
| computeVolume | 17601 | 32 | — | 0260-volume.js |
| encOffer | 17636 | 9 | — | 0260-volume.js |
| computeSurface | 17647 | 64 | — | 0260-volume.js |
| encD | 17734 | 1 | — | 0260-volume.js |
| encGrid | 17736 | 5 | — | 0260-volume.js |
| encParts | 17742 | 22 | — | 0260-volume.js |
| encEdge | 17766 | 14 | — | 0260-volume.js |
| nearSimples | 17781 | 12 | — | 0260-volume.js |
| nearSimple | 17793 | 1 | — | 0260-volume.js |
| shiftSq | 17795 | 1 | — | 0260-volume.js |
| encValues | 17797 | 1 | — | 0260-volume.js |
| encRound | 17799 | 39 | — | 0260-volume.js |
| encRect | 17840 | 33 | — | 0260-volume.js |
| encSum | 17875 | 28 | — | 0260-volume.js |
| encNumeric | 17905 | 6 | — | 0260-volume.js |
| encText | 17912 | 12 | — | 0260-volume.js |
| encExpr | 17926 | 13 | — | 0260-volume.js |
| encIntegral | 17941 | 20 | — | 0260-volume.js |
| encRegion | 17964 | 34 | — | 0260-volume.js |
| computeEnclosed | 17999 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18089 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18090 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18103 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18115 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18136 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18138 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18238 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18311 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18328 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18328 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18330 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18337 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18352 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18360 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18366 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18400 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18410 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18422 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18506 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18512 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18521 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18593 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18595 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18604 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18629 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18660 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18726 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18746 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18759 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18770 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18771 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18777 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18827 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18828 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18834 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18858 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18867 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18898 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18905 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18908 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18915 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18933 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18937 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18961 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18968 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18973 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18974 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19158 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19171 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19221 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19229 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19245 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19279 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19297 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19298 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19305 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19311 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19323 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19328 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19343 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19362 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19383 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19433 | 10 | — | 0290-3d-plot-1.js |
| labText | 19444 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19447 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19448 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19459 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19474 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19479 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19498 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19513 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19542 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19544 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19546 | 1 | — | 0290-3d-plot-1.js |
| digits | 19548 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19558 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19562 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19569 | 29 | — | 0290-3d-plot-1.js |
| digText | 19599 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19608 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19610 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19612 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19616 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19628 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19708 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19717 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19733 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19740 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19913 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19940 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19969 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19990 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20002 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20015 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20028 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20086 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20089 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20118 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20196 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20227 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20268 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20313 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20320 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20326 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20335 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20340 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20346 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20347 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20348 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20352 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20353 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20354 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20362 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20414 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20438 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20495 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20525 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20556 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20580 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20587 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20642 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20649 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20860 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20879 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20922 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20925 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20926 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20928 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20932 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20938 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21053 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21102 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21122 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21257 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21270 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21327 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21448 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21613 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21656 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21856 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21877 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21879 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21890 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21909 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21940 | 1 | — | 0310-3d-plot-3.js |
| pp | 21942 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21945 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21952 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21962 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21969 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22007 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22047 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22055 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22062 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22092 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22094 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22101 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22118 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22132 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22207 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22322 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22392 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22421 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22474 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22499 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22558 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22570 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22822 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22826 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23609 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23622 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23643 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23674 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23897 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23913 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23919 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23930 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23931 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23944 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23977 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23991 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24011 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24034 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24058 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24079 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24094 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24140 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24150 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24174 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24187 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24213 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24750 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24756 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24758 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24777 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24835 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24839 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24845 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24853 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24865 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25069 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25072 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25075 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25076 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25077 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25103 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25110 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25122 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25131 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25151 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25174 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25180 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25184 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25203 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25241 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25285 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25319 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25321 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25322 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25328 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25330 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25342 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25355 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25367 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25378 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25397 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25410 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25432 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25439 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25451 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25456 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25501 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25529 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25544 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25581 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25649 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25869 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25894 | 14 | — | 0380-user-definitions.js |
| noteNames | 25909 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25925 | 27 | — | 0380-user-definitions.js |
| renameDef | 25956 | 9 | — | 0380-user-definitions.js |
| defsNow | 25966 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25972 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25988 | 1 | — | 0380-user-definitions.js |
| openDefs | 25989 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26133 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26141 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26160 | 9 | — | 0390-exchange-rates.js |
| openRates | 26169 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26203 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26213 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26214 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26223 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26234 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26244 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26288 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26309 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26321 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26334 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26347 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26348 | 28 | — | 0400-history-search-selection.js |
| selKey | 26381 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26382 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26406 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26431 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26439 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26468 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26476 | 12 | — | 0400-history-search-selection.js |
| selMore | 26488 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26561 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26566 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26578 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26579 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26595 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26604 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26629 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26654 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26668 | 7 | — | 0410-memory-keys.js |
| showMemory | 26675 | 9 | — | 0410-memory-keys.js |
| memOp | 26690 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26707 | 3 | — | 0410-memory-keys.js |
| memAdd | 26710 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26765 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26770 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26787 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26797 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26803 | 5 | — | 0420-what-is-new.js |
| closeNews | 26810 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26811 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26862 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26885 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26889 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26900 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26902 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26931 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26941 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26946 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26955 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27005 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27007 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27023 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27032 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27041 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27059 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27081 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27099 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27108 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27125 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27128 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27134 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27143 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27153 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27164 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27188 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27209 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27210 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27224 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27230 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27236 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27251 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27355 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27362 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27390 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27396 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27405 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27412 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27419 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27421 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27427 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27432 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27437 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27438 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27439 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27448 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27453 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27464 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27471 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27495 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27498 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27515 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27546 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27553 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27556 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27559 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27563 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27574 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27593 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27812 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27830 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27832 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27840 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27843 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27852 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27859 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27866 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27894 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27895 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27899 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27911 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27925 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27987 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28020 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28108 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28121 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28154 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28218 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28220 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28258 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28277 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28289 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28302 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28306 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28311 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28370 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28380 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28390 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28488 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28562 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28611 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28685 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28725 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28731 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28789 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28796 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28798 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28825 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28826 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28872 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28891 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28897 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28903 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28949 | 1 | — | 0450-conversion.js |
| fuelFrom | 28950 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28953 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28972 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28974 | 5 | — | 0460-statistics-1.js |
| statNum | 28980 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28995 | 5 | — | 0460-statistics-1.js |
| statVal | 29004 | 4 | — | 0460-statistics-1.js |
| statPlain | 29016 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29027 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29039 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29051 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29064 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29071 | 4 | — | 0460-statistics-1.js |
| statMedian | 29081 | 1 | — | 0460-statistics-1.js |
| statSum | 29085 | 5 | — | 0460-statistics-1.js |
| statOne | 29091 | 17 | — | 0460-statistics-1.js |
| allSame | 29111 | 1 | — | 0460-statistics-1.js |
| statLine | 29114 | 17 | — | 0460-statistics-1.js |
| statR2 | 29133 | 10 | — | 0460-statistics-1.js |
| statModels | 29144 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29263 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29273 | 14 | — | 0460-statistics-1.js |
| slipKey | 29315 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29317 | 155 | — | 0460-statistics-1.js |
| importDecode | 29487 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29504 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29525 | 7 | — | 0460-statistics-1.js |
| importParse | 29533 | 33 | — | 0460-statistics-1.js |
| importFailText | 29566 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29577 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29592 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29667 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29691 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29697 | 2 | — | 0460-statistics-1.js |
| noteWord | 29701 | 1 | — | 0460-statistics-1.js |
| noteUses | 29703 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29717 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30388 | 9 | — | 0460-statistics-1.js |
| DISTS | 30398 | 7 | — | 0460-statistics-1.js |
| distCheck | 30407 | 7 | — | 0460-statistics-1.js |
| distPdf | 30415 | 14 | — | 0460-statistics-1.js |
| distMoments | 30450 | 7 | — | 0470-statistics-2.js |
| distRange | 30457 | 8 | — | 0470-statistics-2.js |
| distExpr | 30471 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30488 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30531 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30559 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30575 | 8 | — | 0470-statistics-2.js |
| tickNum | 30583 | 1 | — | 0470-statistics-2.js |
| binStep | 30587 | 10 | — | 0470-statistics-2.js |
| statPoly | 30598 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30619 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30621 | 1 | — | 0470-statistics-2.js |
| statsNow | 30627 | 1 | — | 0470-statistics-2.js |
| statsWith | 30634 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30646 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30669 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30683 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31421 | 5 | — | 0470-statistics-2.js |
| convertPane | 31428 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31435 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31847 | 1 | — | 0480-tools-1.js |
| toolMatches | 31848 | 6 | — | 0480-tools-1.js |
| toolTexts | 31859 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31872 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31881 | 4 | — | 0480-tools-1.js |
| toolMoment | 31890 | 1 | — | 0480-tools-1.js |
| toolCopy | 31891 | 1 | — | 0480-tools-1.js |
| toolKeep | 31892 | 1 | — | 0480-tools-1.js |
| toolMemo | 31894 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31895 | 1 | — | 0480-tools-1.js |
| itApi | 31896 | 8 | — | 0480-tools-1.js |
| loadCAD | 31905 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31911 | 4 | — | 0480-tools-1.js |
| cadApi | 31915 | 12 | — | 0480-tools-1.js |
| openCAD | 31927 | 4 | — | 0480-tools-1.js |
| pickCad | 31933 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31958 | 8 | — | 0480-tools-1.js |
| cadArrived | 31966 | 26 | — | 0480-tools-1.js |
| loadAR | 31993 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31996 | 4 | — | 0480-tools-1.js |
| arApi | 32002 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32009 | 3 | — | 0480-tools-1.js |
| loadTech | 32015 | 4 | — | 0480-tools-1.js |
| jsonOf | 32019 | 1 | — | 0480-tools-1.js |
| techApi | 32020 | 23 | — | 0480-tools-1.js |
| openTech | 32043 | 3 | — | 0480-tools-1.js |
| addToolLine | 32048 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32062 | 1 | — | 0480-tools-1.js |
| itKindOf | 32067 | 15 | — | 0480-tools-1.js |
| itWork | 32082 | 4 | — | 0480-tools-1.js |
| itPreview | 32087 | 8 | — | 0480-tools-1.js |
| itCommit | 32096 | 8 | — | 0480-tools-1.js |
| updateItBand | 32107 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32123 | 3 | — | 0480-tools-1.js |
| useTool | 32126 | 11 | — | 0480-tools-1.js |
| toolRow | 32137 | 5 | — | 0480-tools-1.js |
| openTools | 32142 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32208 | 2 | — | 0480-tools-1.js |
| PV | 32211 | 23 | — | 0480-tools-1.js |
| PHYS | 32236 | 144 | — | 0480-tools-1.js |
| sigDigits | 32381 | 8 | — | 0480-tools-1.js |
| sigRound | 32391 | 13 | — | 0480-tools-1.js |
| unitShow | 32405 | 1 | — | 0480-tools-1.js |
| supNum | 32406 | 1 | — | 0480-tools-1.js |
| unitDim | 32409 | 8 | — | 0480-tools-1.js |
| physValue | 32419 | 15 | — | 0480-tools-1.js |
| physParse | 32435 | 6 | — | 0480-tools-1.js |
| physSolve | 32442 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32483 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32684 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32685 | 1 | — | 0480-tools-1.js |
| prRng | 32688 | 5 | — | 0480-tools-1.js |
| prGcd | 32693 | 1 | — | 0480-tools-1.js |
| prQ | 32694 | 1 | — | 0480-tools-1.js |
| prQtext | 32695 | 1 | — | 0480-tools-1.js |
| prPoly | 32698 | 9 | — | 0480-tools-1.js |
| prMake | 32708 | 75 | — | 0480-tools-1.js |
| prSteps | 32784 | 1 | — | 0480-tools-1.js |
| prAsk | 32785 | 6 | — | 0480-tools-1.js |
| prAnswer | 32792 | 8 | — | 0480-tools-1.js |
| prParts | 32801 | 7 | — | 0480-tools-1.js |
| prJudge | 32809 | 23 | — | 0480-tools-1.js |
| prHint | 32833 | 11 | — | 0480-tools-1.js |
| prRedo | 32844 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32845 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32846 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32850 | 2 | — | 0480-tools-1.js |
| prIsIT | 32852 | 1 | — | 0480-tools-1.js |
| prSub | 32853 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32854 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32855 | 76 | — | 0480-tools-1.js |
| prAskIT | 32931 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32957 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32969 | 18 | — | 0480-tools-1.js |
| prHintIT | 32988 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33016 | 32 | — | 0480-tools-1.js |
| itGoName | 33164 | 6 | — | 0490-tools-2.js |
| itGo | 33170 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33175 | 23 | — | 0490-tools-2.js |
| openITIndex | 33198 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33212 | 13 | — | 0490-tools-2.js |
| prPrint | 33225 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33235 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33345 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33429 | 1 | — | 0490-tools-2.js |
| cardOf | 33438 | 1 | — | 0490-tools-2.js |
| levelName | 33439 | 1 | — | 0490-tools-2.js |
| openLearn | 33440 | 30 | — | 0490-tools-2.js |
| cardGraph | 33471 | 34 | — | 0490-tools-2.js |
| cardExample | 33509 | 18 | — | 0490-tools-2.js |
| cardSection | 33527 | 1 | — | 0490-tools-2.js |
| symLearned | 33544 | 1 | — | 0490-tools-2.js |
| symDictInto | 33545 | 26 | — | 0490-tools-2.js |
| symExample | 33575 | 7 | — | 0490-tools-2.js |
| symSlider | 33583 | 25 | — | 0490-tools-2.js |
| openSymCard | 33609 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33636 | 33 | — | 0490-tools-2.js |
| openCard | 33670 | 34 | — | 0490-tools-2.js |
| autoArgs | 33705 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33715 | 27 | — | 0490-tools-2.js |
| keyWhere | 33746 | 8 | — | 0490-tools-2.js |
| howShown | 33754 | 1 | — | 0490-tools-2.js |
| howGo | 33755 | 1 | — | 0490-tools-2.js |
| howRow | 33756 | 9 | — | 0490-tools-2.js |
| cardForLine | 33766 | 24 | — | 0490-tools-2.js |
| cardKeys | 33791 | 1 | — | 0490-tools-2.js |
| cardHow | 33796 | 7 | — | 0490-tools-2.js |
| lsE | 33804 | 1 | — | 0490-tools-2.js |
| lsS | 33805 | 1 | — | 0490-tools-2.js |
| ownText | 33807 | 1 | — | 0490-tools-2.js |
| lessonFill | 33818 | 10 | — | 0490-tools-2.js |
| prHow | 33830 | 1 | — | 0490-tools-2.js |
| unitSheet | 33833 | 10 | — | 0490-tools-2.js |
| newestLine | 33846 | 1 | — | 0490-tools-2.js |
| openToolId | 33847 | 1 | — | 0490-tools-2.js |
| open3dTry | 33848 | 7 | — | 0490-tools-2.js |
| needLine | 33855 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33856 | 36 | — | 0490-tools-2.js |
| openAppCard | 33892 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33911 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33916 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33924 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33936 | 8 | — | 0500-lists.js |
| openLists | 33944 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33954 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34021 | 2 | — | 0510-result-actions.js |
| copyActs | 34023 | 1 | — | 0510-result-actions.js |
| valueSheet | 34024 | 6 | — | 0510-result-actions.js |
| resultSheet | 34038 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34051 | 7 | — | 0510-result-actions.js |
| keepResult | 34065 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34238 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34443 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34483 | 1 | — | 0520-settings.js |
| updateChips | 34484 | 12 | — | 0520-settings.js |
| fitBar | 34502 | 8 | — | 0520-settings.js |
| fitEntry | 34520 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34536 | 10 | — | 0520-settings.js |
| precisionSheet | 34547 | 14 | — | 0520-settings.js |
| cycle | 34561 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34587 | 5 | — | 0530-about.js |
| shareApp | 34593 | 6 | — | 0530-about.js |
| sendFeedback | 34601 | 9 | — | 0530-about.js |
| openAbout | 34610 | 51 | — | 0530-about.js |
| loadLicenses | 34662 | 10 | — | 0530-about.js |
| openLicenses | 34672 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34702 | 1 | — | 0540-pro.js |
| proPrompt | 34708 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34745 | 5 | — | 0540-pro.js |
| openTerms | 34753 | 1 | — | 0540-pro.js |
| cautionLine | 34759 | 4 | — | 0540-pro.js |
| joinSentences | 34764 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34769 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34781 | 1 | — | 0540-pro.js |
| PRO_LINE | 34783 | 24 | — | 0540-pro.js |
| PRO_INFO | 34808 | 32 | — | 0540-pro.js |
| proFeatures | 34844 | 7 | — | 0540-pro.js |
| proIco | 34874 | 6 | — | 0540-pro.js |
| freeFeatures | 34881 | 6 | — | 0540-pro.js |
| openPro | 34887 | 7 | — | 0540-pro.js |
| proStrip | 34898 | 18 | — | 0540-pro.js |
| fillPro | 34916 | 78 | — | 0540-pro.js |
| buyPro | 34994 | 4 | — | 0540-pro.js |
| restorePro | 34998 | 5 | — | 0540-pro.js |
| proChanged | 35004 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35020 | 30 | — | 0550-export.js |
| plainNumber | 35055 | 4 | — | 0550-export.js |
| clearHistImport | 35067 | 4 | histImport | 0550-export.js |
| importHistory | 35071 | 6 | histImport | 0550-export.js |
| csvContext | 35092 | 6 | — | 0550-export.js |
| readContext | 35098 | 13 | — | 0550-export.js |
| mapSnapshot | 35111 | 1 | — | 0550-export.js |
| fitFormOk | 35116 | 1 | — | 0550-export.js |
| histArith | 35117 | 1 | — | 0550-export.js |
| histValueOk | 35118 | 1 | — | 0550-export.js |
| saysExact | 35121 | 1 | — | 0550-export.js |
| keptValueOk | 35122 | 1 | — | 0550-export.js |
| histDec | 35130 | 1 | — | 0550-export.js |
| histKindCell | 35138 | 1 | — | 0550-export.js |
| histValueCell | 35145 | 1 | — | 0550-export.js |
| histSolFits | 35148 | 9 | — | 0550-export.js |
| histValueFits | 35160 | 21 | — | 0550-export.js |
| histToolFromFile | 35185 | 15 | — | 0550-export.js |
| withZeros | 35202 | 1 | — | 0550-export.js |
| histKeyExpr | 35203 | 1 | — | 0550-export.js |
| histFromComma | 35205 | 7 | — | 0550-export.js |
| histFromFile | 35216 | 6 | — | 0550-export.js |
| histExprFromFile | 35225 | 4 | — | 0550-export.js |
| histMinute | 35231 | 1 | — | 0550-export.js |
| histFileSame | 35244 | 23 | — | 0550-export.js |
| histAnswerKey | 35270 | 6 | — | 0550-export.js |
| histSameLine | 35279 | 2 | — | 0550-export.js |
| renumberRead | 35285 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35300 | 6 | — | 0550-export.js |
| parseHistoryFile | 35307 | 91 | — | 0550-export.js |
| histCsvKey | 35423 | 1 | — | 0550-export.js |
| readHistoryFile | 35432 | 85 | histPinned | 0550-export.js |
| historyFileText | 35521 | 1 | — | 0550-export.js |
| exportHistory | 35524 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35555 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35560 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35568 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35578 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35584 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35593 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35611 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35641 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35664 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35671 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35706 | 7 | — | 0570-back-pause.js |
| resetKeys | 35717 | 5 | — | 0570-back-pause.js |
| resetSheet | 35722 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35747 | 12 | — | 0570-back-pause.js |
| undoReady | 35761 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35765 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35767 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35770 | 7 | — | 0570-back-pause.js |
| resetAll | 35777 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35807 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35816 | 23 | — | 0570-back-pause.js |
| defsOf | 35839 | 1 | — | 0570-back-pause.js |
| namesGone | 35841 | 10 | — | 0570-back-pause.js |
| putBackLater | 35854 | 7 | — | 0570-back-pause.js |
| lostSheet | 35863 | 10 | — | 0570-back-pause.js |
| resetUndo | 35873 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35934 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35943 | 4 | — | 0570-back-pause.js |
| plainObj | 35947 | 1 | — | 0570-back-pause.js |
| keptInner | 35949 | 1 | — | 0570-back-pause.js |
| nameOk | 35951 | 1 | — | 0570-back-pause.js |
| textOk | 35952 | 1 | — | 0570-back-pause.js |
| defVarOk | 35953 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35954 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35957 | 2 | — | 0570-back-pause.js |
| backupValue | 35960 | 57 | — | 0570-back-pause.js |
| backupCheck | 36020 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36069 | 4 | — | 0570-back-pause.js |
| utf8Size | 36094 | 10 | — | 0570-back-pause.js |
| megabytes | 36104 | 1 | — | 0570-back-pause.js |
| groupedInt | 36105 | 1 | — | 0570-back-pause.js |
| backupOver | 36107 | 35 | — | 0570-back-pause.js |
| backupData | 36143 | 24 | — | 0570-back-pause.js |
| backupExport | 36167 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36204 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36218 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36236 | 13 | — | 0570-back-pause.js |
| backupArrived | 36250 | 7 | — | 0570-back-pause.js |
| backupSheet | 36258 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36288 | 1 | — | 0570-back-pause.js |
| defineEach | 36290 | 12 | — | 0570-back-pause.js |
| backupApply | 36302 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36353 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36354 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36387 | 3 | — | 0580-boot.js |
| activeSkin | 36390 | 1 | — | 0580-boot.js |
| skinFace | 36392 | 6 | — | 0580-boot.js |
| openSettingAt | 36399 | 8 | — | 0580-boot.js |
| openThemes | 36408 | 5 | — | 0580-boot.js |
| closeSkinTip | 36418 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36419 | 21 | skinTip | 0580-boot.js |
| tellBars | 36443 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36453 | 7 | — | 0580-boot.js |
| addKeyHint | 36461 | 4 | — | 0580-boot.js |
| syncKeyHints | 36465 | 6 | — | 0580-boot.js |
| fitKeyHints | 36473 | 13 | — | 0580-boot.js |
| applyTheme | 36487 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36518 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36542 | 20 | — | 0580-boot.js |
| chooseLanguage | 36565 | 5 | — | 0580-boot.js |
| langAutoLabel | 36571 | 5 | — | 0580-boot.js |
| langAutoNote | 36576 | 1 | — | 0580-boot.js |
| setLanguage | 36577 | 25 | — | 0580-boot.js |
| boot | 36626 | 29 | — | 0580-boot.js |
| startupMark | 36660 | 8 | — | 0580-boot.js |
| startEngine | 36668 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
