# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,663、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22841 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30649 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29678 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24227 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22585 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5182 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27536 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25655 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34158 | 205 | settings | 0520-settings.js |
| openPlot | 13473 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16391 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24872 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21671 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32407 | 193 | tools | 0480-tools-1.js |
| openWhole | 8911 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18985 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31387 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20664 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19751 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16614 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21463 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29278 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11240 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25964 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32161 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17179 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16136 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15890 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14175 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21137 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11402 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1645 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2636 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27770 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1519 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10663 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1652 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2142 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2377 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26137 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8045 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2601 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26265 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29551 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1649 | 46 | 2 | keepLine, releaseKept |
| histSel | 1627 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1654 | 7 | 2 | liveCell, liveCellOff |
| page | 1936 | 7 | 2 | setPage, settingsChanged |
| sugData | 12316 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36291 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1627 | 4 | 2 | closeNews, showNews |
| memory | 1629 | 4 | 2 | memAdd, memOp |
| fromBand | 1655 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 534 | 3 | 2 | ansAgain, ansBack |
| committing | 5159 | 3 | 2 | commit, commitWork |
| stopping | 5159 | 3 | 2 | commit, commitWork |
| skinTip | 36356 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1627 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1654 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1725 | 2 | 2 | autoFold, foldKeys |
| refitT | 709 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 790 | 1 | 2 | openSettings, saveSettings |
| livePending | 1653 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5159 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11775 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12316 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34978 | 1 | 2 | clearHistImport, importHistory |
| S | 758 | 79 | 1 | openSettings |
| NF | 829 | 45 | 1 | applyNumFmt |
| commaMode | 829 | 35 | 1 | applyNumFmt |
| engineReady | 3199 | 11 | 1 | startEngine |
| ansNos | 1536 | 8 | 1 | setAnsNos |
| PRO | 1086 | 6 | 1 | proChanged |
| keysFolded | 2186 | 6 | 1 | foldKeys |
| dualKeys | 2142 | 5 | 1 | applyDualKeys |
| histTouching | 1668 | 4 | 1 | histTouchEnd |
| rpnKeys | 2095 | 4 | 1 | buildKeypad |
| digitsSeen | 26980 | 4 | 1 | digitsMark |
| histReveal | 1658 | 3 | 1 | revealHistLine |
| pinch | 1785 | 3 | 1 | bindPinch |
| engineName | 34491 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 544 | 2 | 1 | setAnsFromPage |
| liveRes | 1653 | 2 | 1 | showPreview |
| progEl | 2314 | 2 | 1 | progBand |
| previewTimer | 3199 | 2 | 1 | exprChanged |
| busyTimer | 5159 | 2 | 1 | commitWork |
| flashTimer | 5453 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 709 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 550 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 687 | 1 | — | 0040-settings.js |
| clampText | 688 | 1 | — | 0040-settings.js |
| textFactor | 689 | 1 | — | 0040-settings.js |
| textScale | 690 | 1 | — | 0040-settings.js |
| histScale | 691 | 1 | — | 0040-settings.js |
| wrapMode | 699 | 1 | — | 0040-settings.js |
| wrapChars | 700 | 1 | — | 0040-settings.js |
| applyWrap | 701 | 5 | — | 0040-settings.js |
| applyTextSize | 710 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 726 | 5 | refitT | 0040-settings.js |
| setTextFactor | 733 | 8 | — | 0040-settings.js |
| saveSettings | 791 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 811 | 4 | — | 0050-number-format.js |
| localeFormat | 818 | 11 | — | 0050-number-format.js |
| groupLike | 836 | 14 | — | 0050-number-format.js |
| applyNumFmt | 851 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 881 | 13 | — | 0050-number-format.js |
| isDigit | 894 | 1 | — | 0050-number-format.js |
| ungroupDots | 900 | 4 | — | 0050-number-format.js |
| toInternal | 904 | 10 | — | 0050-number-format.js |
| toDisplay | 915 | 8 | — | 0050-number-format.js |
| mathSource | 939 | 13 | — | 0050-number-format.js |
| commaMath | 953 | 17 | — | 0050-number-format.js |
| decSign | 971 | 1 | — | 0050-number-format.js |
| digitSpaces | 983 | 22 | — | 0050-number-format.js |
| groupedRun | 1008 | 11 | — | 0050-number-format.js |
| inverseProblem | 1022 | 7 | — | 0050-number-format.js |
| treeProblem | 1031 | 10 | — | 0050-number-format.js |
| formatProblem | 1041 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1087 | 8 | — | 0060-pro.js |
| proOffered | 1095 | 1 | — | 0060-pro.js |
| hasPro | 1096 | 1 | — | 0060-pro.js |
| proGate | 1167 | 6 | — | 0060-pro.js |
| maxPrecision | 1173 | 1 | — | 0060-pro.js |
| try3dLeft | 1183 | 4 | — | 0060-pro.js |
| can3d | 1187 | 1 | — | 0060-pro.js |
| may3d | 1189 | 1 | — | 0060-pro.js |
| open3dOk | 1191 | 6 | — | 0060-pro.js |
| startTry3d | 1197 | 6 | — | 0060-pro.js |
| endTry3d | 1204 | 7 | — | 0060-pro.js |
| showTry3d | 1211 | 1 | — | 0060-pro.js |
| trycadLeft | 1216 | 1 | — | 0060-pro.js |
| trycadMark | 1220 | 1 | — | 0060-pro.js |
| trycadWasOn | 1221 | 1 | — | 0060-pro.js |
| cadOk | 1222 | 12 | — | 0060-pro.js |
| endTrycad | 1234 | 6 | — | 0060-pro.js |
| left3d | 1242 | 6 | — | 0060-pro.js |
| reviewApi | 1272 | 4 | — | 0060-pro.js |
| reviewRec | 1276 | 1 | — | 0060-pro.js |
| installTime | 1284 | 6 | — | 0060-pro.js |
| reviewWhy | 1291 | 22 | — | 0060-pro.js |
| reviewMoment | 1314 | 6 | — | 0060-pro.js |
| askReview | 1320 | 6 | — | 0060-pro.js |
| reviewNote | 1326 | 1 | — | 0060-pro.js |
| noteUse | 1332 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1337 | 9 | — | 0060-pro.js |
| reviewDone | 1347 | 7 | — | 0060-pro.js |
| decimalsOnly | 1361 | 1 | — | 0060-pro.js |
| optsFor | 1362 | 4 | — | 0060-pro.js |
| addNotes | 1369 | 4 | — | 0060-pro.js |
| exactBeside | 1376 | 4 | — | 0060-pro.js |
| plainerForms | 1380 | 16 | — | 0060-pro.js |
| engineOpts | 1396 | 7 | — | 0060-pro.js |
| timeLimit | 1426 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1444 | 14 | — | 0070-history.js |
| histLineCheck | 1484 | 16 | — | 0070-history.js |
| validAnsNo | 1500 | 1 | — | 0070-history.js |
| histNoOf | 1518 | 1 | — | 0070-history.js |
| numberLines | 1521 | 6 | histNo | 0070-history.js |
| ansSkip | 1535 | 1 | — | 0070-history.js |
| setAnsNos | 1544 | 4 | ansNos | 0070-history.js |
| ansOf | 1550 | 13 | — | 0070-history.js |
| ansFollowHistory | 1565 | 12 | — | 0070-history.js |
| ansNowIndex | 1578 | 6 | — | 0070-history.js |
| toAsk | 1599 | 1 | — | 0070-history.js |
| askUses | 1600 | 16 | — | 0070-history.js |
| saveHistoryNow | 1617 | 1 | — | 0070-history.js |
| trimHistory | 1620 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1679 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1685 | 1 | — | 0080-elements-1.js |
| histUser | 1686 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1687 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1713 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1728 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1739 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1761 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1767 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1786 | 1 | — | 0080-elements-1.js |
| pinchApply | 1789 | 9 | — | 0080-elements-1.js |
| freezeLong | 1802 | 9 | — | 0080-elements-1.js |
| thawLong | 1811 | 1 | — | 0080-elements-1.js |
| bindPinch | 1812 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1922 | 1 | — | 0080-elements-1.js |
| makeKey | 1961 | 44 | — | 0080-elements-1.js |
| bindPress | 2008 | 26 | — | 0080-elements-1.js |
| openVarPop | 2037 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2051 | 1 | — | 0080-elements-1.js |
| symPage | 2055 | 23 | — | 0080-elements-1.js |
| symFields | 2079 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2096 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2144 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2167 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2168 | 12 | — | 0080-elements-1.js |
| foldKeys | 2187 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2203 | 35 | — | 0080-elements-1.js |
| setPage | 2238 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2251 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2264 | 9 | — | 0080-elements-1.js |
| progOn | 2284 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2285 | 4 | — | 0080-elements-1.js |
| progType | 2290 | 7 | — | 0080-elements-1.js |
| progInt | 2298 | 5 | — | 0080-elements-1.js |
| progParts | 2303 | 11 | — | 0080-elements-1.js |
| progBand | 2315 | 10 | progEl | 0080-elements-1.js |
| progSave | 2325 | 1 | — | 0080-elements-1.js |
| rpnClean | 2341 | 9 | — | 0080-elements-1.js |
| rpnItem | 2351 | 8 | — | 0080-elements-1.js |
| rpnLine | 2360 | 1 | — | 0080-elements-1.js |
| rpnFill | 2362 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2369 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2376 | 1 | — | 0080-elements-1.js |
| rpnSave | 2378 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2379 | 1 | — | 0080-elements-1.js |
| rpnKey | 2383 | 7 | — | 0080-elements-1.js |
| rpnArg | 2393 | 14 | — | 0080-elements-1.js |
| rpnWork | 2410 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2420 | 1 | — | 0080-elements-1.js |
| rpnTake | 2421 | 15 | — | 0080-elements-1.js |
| rpnOp | 2436 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2461 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2472 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2483 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2489 | 7 | — | 0080-elements-1.js |
| rpnShown | 2500 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2513 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2544 | 6 | — | 0080-elements-1.js |
| progRefresh | 2551 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2556 | 37 | — | 0080-elements-1.js |
| offerUndo | 2602 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2607 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2625 | 8 | — | 0080-elements-1.js |
| tgt | 2637 | 1 | — | 0080-elements-1.js |
| targetChanged | 2638 | 1 | — | 0080-elements-1.js |
| boxSelected | 2640 | 1 | — | 0080-elements-1.js |
| insert | 2641 | 32 | — | 0080-elements-1.js |
| naturalKey | 2678 | 17 | — | 0080-elements-1.js |
| naturalMove | 2697 | 11 | — | 0080-elements-1.js |
| mlOn | 2715 | 1 | — | 0080-elements-1.js |
| mlSetup | 2726 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2755 | 1 | — | 0080-elements-1.js |
| mlFromField | 2758 | 12 | — | 0080-elements-1.js |
| mlChanged | 2771 | 12 | — | 0080-elements-1.js |
| mlWords | 2784 | 5 | — | 0080-elements-1.js |
| mlTeX | 2794 | 15 | — | 0080-elements-1.js |
| mlInsert | 2810 | 11 | — | 0080-elements-1.js |
| mlAction | 2822 | 9 | — | 0080-elements-1.js |
| action | 2831 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2921 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3039 | 14 | — | 0080-elements-1.js |
| autosize | 3053 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3075 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3082 | 15 | — | 0080-elements-1.js |
| revealX | 3097 | 15 | — | 0080-elements-1.js |
| focusExpr | 3112 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3130 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3163 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3179 | 10 | — | 0090-elements-2.js |
| normalizeField | 3189 | 7 | — | 0090-elements-2.js |
| noteField | 3206 | 9 | — | 0090-elements-2.js |
| stepField | 3215 | 13 | — | 0090-elements-2.js |
| syncTyping | 3230 | 1 | — | 0090-elements-2.js |
| exprChanged | 3231 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3252 | 1 | — | 0090-elements-2.js |
| updateMathView | 3256 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3286 | 8 | — | 0090-elements-2.js |
| mathMarks | 3297 | 9 | — | 0090-elements-2.js |
| naturalSource | 3309 | 8 | — | 0090-elements-2.js |
| revealAt | 3317 | 10 | — | 0090-elements-2.js |
| revealIn | 3328 | 5 | — | 0090-elements-2.js |
| inputNotes | 3368 | 82 | — | 0090-elements-2.js |
| withNotes | 3451 | 10 | — | 0090-elements-2.js |
| previewFor | 3463 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3490 | 9 | — | 0090-elements-2.js |
| previewRefs | 3502 | 9 | — | 0090-elements-2.js |
| runPreview | 3511 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3547 | 16 | — | 0090-elements-2.js |
| shownText | 3564 | 6 | — | 0090-elements-2.js |
| displayResult | 3570 | 6 | — | 0090-elements-2.js |
| copyResultText | 3578 | 5 | — | 0090-elements-2.js |
| latexOf | 3586 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3620 | 20 | — | 0090-elements-2.js |
| ungroupText | 3642 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3648 | 4 | — | 0090-elements-2.js |
| resultText | 3652 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3663 | 40 | — | 0090-elements-2.js |
| supText | 3716 | 1 | — | 0090-elements-2.js |
| topApprox | 3718 | 13 | — | 0090-elements-2.js |
| resultLines | 3732 | 7 | — | 0090-elements-2.js |
| hasUnits | 3740 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3746 | 7 | — | 0090-elements-2.js |
| numberNodes | 3756 | 41 | — | 0090-elements-2.js |
| plainInto | 3798 | 14 | — | 0090-elements-2.js |
| groupText | 3818 | 14 | — | 0090-elements-2.js |
| mathWords | 3836 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3900 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3931 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3968 | 7 | — | 0090-elements-2.js |
| showResult | 3975 | 20 | — | 0090-elements-2.js |
| showReply | 3995 | 1 | — | 0090-elements-2.js |
| fitLines | 3998 | 27 | — | 0090-elements-2.js |
| isMathWord | 4028 | 1 | — | 0090-elements-2.js |
| mathResult | 4031 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4172 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4173 | 6 | — | 0090-elements-2.js |
| endsOpen | 4180 | 1 | — | 0090-elements-2.js |
| localMessage | 4181 | 13 | — | 0090-elements-2.js |
| sayable | 4202 | 1 | — | 0090-elements-2.js |
| POLE | 4203 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4204 | 1 | — | 0090-elements-2.js |
| typedCall | 4206 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4217 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4230 | 1 | — | 0100-giac-1.js |
| casKind | 4231 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4250 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4262 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4272 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4282 | 10 | — | 0100-giac-1.js |
| casHint | 4293 | 13 | — | 0100-giac-1.js |
| casLoad | 4309 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4313 | 9 | — | 0100-giac-1.js |
| casFailText | 4324 | 1 | — | 0100-giac-1.js |
| casPlain | 4331 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4332 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4337 | 6 | — | 0100-giac-1.js |
| casSame | 4345 | 5 | — | 0100-giac-1.js |
| casNum | 4366 | 6 | — | 0100-giac-1.js |
| casClose | 4374 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4379 | 1 | — | 0100-giac-1.js |
| listOf | 4380 | 1 | — | 0100-giac-1.js |
| casCheck | 4381 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4489 | 5 | — | 0100-giac-1.js |
| casDefinite | 4499 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4551 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4583 | 23 | — | 0100-giac-1.js |
| topSplit | 4607 | 9 | — | 0100-giac-1.js |
| casAngled | 4622 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4628 | 12 | — | 0100-giac-1.js |
| casTry | 4640 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4775 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4794 | 68 | — | 0100-giac-1.js |
| topArgs | 4863 | 10 | — | 0100-giac-1.js |
| orderNote | 4877 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4880 | 1 | — | 0100-giac-1.js |
| engineForm | 4881 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4882 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4883 | 44 | — | 0100-giac-1.js |
| exactAgain | 4938 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4949 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4986 | 15 | — | 0100-giac-1.js |
| quantityName | 5001 | 1 | — | 0100-giac-1.js |
| dimText | 5003 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5015 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5020 | 25 | — | 0100-giac-1.js |
| showPreview | 5053 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5065 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5066 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5067 | 36 | — | 0100-giac-1.js |
| inchHint | 5106 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5117 | 1 | — | 0100-giac-1.js |
| symbolNote | 5120 | 20 | — | 0100-giac-1.js |
| inchNote | 5140 | 11 | — | 0100-giac-1.js |
| cutMessage | 5152 | 6 | — | 0100-giac-1.js |
| commit | 5170 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5182 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5447 | 1 | — | 0100-giac-1.js |
| keptStale | 5448 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5450 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5454 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5461 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5505 | 19 | — | 0100-giac-1.js |
| releaseKept | 5526 | 31 | kept | 0100-giac-1.js |
| keptCut | 5563 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5611 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5635 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5645 | 16 | — | 0100-giac-1.js |
| definitionMade | 5661 | 28 | — | 0100-giac-1.js |
| setInput | 5689 | 8 | — | 0100-giac-1.js |
| hasAns | 5703 | 1 | — | 0110-giac-2.js |
| ansResolved | 5704 | 13 | — | 0110-giac-2.js |
| ansAgain | 5722 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5746 | 7 | — | 0110-giac-2.js |
| announce | 5777 | 7 | — | 0110-giac-2.js |
| formBoxes | 5810 | 1 | — | 0110-giac-2.js |
| cfRow | 5812 | 1 | — | 0110-giac-2.js |
| cfCol | 5813 | 1 | — | 0110-giac-2.js |
| cfOp | 5814 | 1 | — | 0110-giac-2.js |
| cfBig | 5815 | 1 | — | 0110-giac-2.js |
| cfT | 5816 | 1 | — | 0110-giac-2.js |
| cfLbl | 5817 | 1 | — | 0110-giac-2.js |
| textWidth | 5917 | 1 | — | 0110-giac-2.js |
| cfTeX | 5919 | 1 | — | 0110-giac-2.js |
| renderTeX | 5920 | 4 | — | 0110-giac-2.js |
| scanBox | 5928 | 11 | — | 0110-giac-2.js |
| boxText | 5940 | 5 | — | 0110-giac-2.js |
| isName | 5945 | 1 | — | 0110-giac-2.js |
| asUnknown | 5948 | 5 | — | 0110-giac-2.js |
| formUnknown | 5956 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5958 | 9 | — | 0110-giac-2.js |
| formVar | 5968 | 5 | — | 0110-giac-2.js |
| formValue | 5973 | 10 | — | 0110-giac-2.js |
| eqNames | 5984 | 4 | — | 0110-giac-2.js |
| countEq | 5988 | 1 | — | 0110-giac-2.js |
| formProblems | 5990 | 36 | — | 0110-giac-2.js |
| formMissing | 6027 | 9 | — | 0110-giac-2.js |
| openForm | 6037 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6160 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6222 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6246 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6296 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6300 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6335 | 7 | — | 0110-giac-2.js |
| showCellPos | 6342 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6347 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6375 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6385 | 1 | — | 0110-giac-2.js |
| buildEquations | 6386 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6420 | 2 | — | 0110-giac-2.js |
| removeEquation | 6422 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6433 | 6 | — | 0110-giac-2.js |
| eqSide | 6440 | 5 | — | 0110-giac-2.js |
| solveExpr | 6445 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6459 | 4 | — | 0110-giac-2.js |
| closeForm | 6463 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6475 | 4 | — | 0110-giac-2.js |
| focusBox | 6482 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6491 | 11 | — | 0110-giac-2.js |
| formEnter | 6505 | 17 | — | 0110-giac-2.js |
| formChanged | 6522 | 67 | — | 0110-giac-2.js |
| revealResult | 6593 | 14 | — | 0110-giac-2.js |
| formInsert | 6608 | 17 | — | 0110-giac-2.js |
| formCalculate | 6625 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6658 | 8 | — | 0110-giac-2.js |
| formRestore | 6666 | 8 | — | 0110-giac-2.js |
| formRemember | 6675 | 19 | — | 0110-giac-2.js |
| keepDraft | 6697 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6702 | 5 | — | 0110-giac-2.js |
| formStep | 6708 | 14 | — | 0110-giac-2.js |
| formClear | 6722 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6733 | 23 | — | 0110-giac-2.js |
| matrixCells | 6757 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6767 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6780 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6797 | 11 | — | 0110-giac-2.js |
| pasteValue | 6810 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6818 | 10 | — | 0110-giac-2.js |
| pastedValues | 6829 | 12 | — | 0110-giac-2.js |
| pasteText | 6843 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6849 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6916 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6925 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6954 | 27 | — | 0110-giac-2.js |
| parseBlock | 6981 | 17 | — | 0110-giac-2.js |
| formPaste | 6998 | 42 | — | 0110-giac-2.js |
| splitTop | 7042 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7053 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7096 | 8 | — | 0110-giac-2.js |
| hasX | 7110 | 1 | — | 0110-giac-2.js |
| r6 | 7111 | 1 | — | 0110-giac-2.js |
| eqVars | 7112 | 4 | — | 0110-giac-2.js |
| formGraphable | 7116 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7136 | 11 | — | 0110-giac-2.js |
| around | 7147 | 1 | — | 0110-giac-2.js |
| pairText | 7148 | 1 | — | 0110-giac-2.js |
| formGraph | 7149 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7233 | 11 | — | 0120-giac-3.js |
| plotSystem | 7245 | 15 | — | 0120-giac-3.js |
| matrixRows | 7271 | 15 | — | 0120-giac-3.js |
| graphRoute | 7286 | 32 | — | 0120-giac-3.js |
| graphOf | 7318 | 23 | — | 0120-giac-3.js |
| graphLabel | 7342 | 2 | — | 0120-giac-3.js |
| plottable | 7349 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7358 | 1 | — | 0120-giac-3.js |
| beforeClose | 7360 | 4 | — | 0120-giac-3.js |
| selectBox | 7366 | 17 | — | 0120-giac-3.js |
| firstPart | 7385 | 5 | — | 0120-giac-3.js |
| referenceParts | 7403 | 1 | — | 0120-giac-3.js |
| referenceText | 7404 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7405 | 1 | — | 0120-giac-3.js |
| lineRefs | 7407 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7408 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7430 | 16 | — | 0120-giac-3.js |
| rowValue | 7476 | 7 | — | 0120-giac-3.js |
| insertText | 7486 | 7 | — | 0120-giac-3.js |
| wrapValue | 7493 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7507 | 7 | — | 0120-giac-3.js |
| roundHowText | 7515 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7521 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7546 | 4 | — | 0120-giac-3.js |
| halfUlp | 7551 | 6 | — | 0120-giac-3.js |
| keptValue | 7564 | 7 | — | 0120-giac-3.js |
| applyUnc | 7573 | 10 | — | 0120-giac-3.js |
| settlePM | 7587 | 1 | — | 0120-giac-3.js |
| settleUnc | 7592 | 21 | — | 0120-giac-3.js |
| pmRight | 7631 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7632 | 1 | — | 0120-giac-3.js |
| lossKind | 7633 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7648 | 1 | — | 0120-giac-3.js |
| lossFound | 7651 | 17 | — | 0120-giac-3.js |
| settleLoss | 7670 | 31 | — | 0120-giac-3.js |
| lossPreview | 7703 | 6 | — | 0120-giac-3.js |
| decParts | 7711 | 6 | — | 0120-giac-3.js |
| sigDigits | 7718 | 1 | — | 0120-giac-3.js |
| roundSig | 7720 | 12 | — | 0120-giac-3.js |
| decAgree | 7733 | 7 | — | 0120-giac-3.js |
| curPrecision | 7741 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7745 | 1 | — | 0120-giac-3.js |
| ansBack | 7761 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7779 | 1 | — | 0120-giac-3.js |
| bigGet | 7785 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7788 | 1 | — | 0120-giac-3.js |
| bigTried | 7789 | 1 | — | 0120-giac-3.js |
| hpGet | 7790 | 1 | — | 0120-giac-3.js |
| selUnc | 7794 | 5 | — | 0120-giac-3.js |
| lineUsable | 7800 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7802 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7806 | 5 | — | 0120-giac-3.js |
| refApprox | 7812 | 12 | — | 0120-giac-3.js |
| refineRefs | 7828 | 31 | — | 0120-giac-3.js |
| askExact | 7865 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7872 | 10 | — | 0120-giac-3.js |
| knowSure | 7884 | 17 | — | 0120-giac-3.js |
| sureRefs | 7902 | 1 | — | 0120-giac-3.js |
| lineAgain | 7908 | 1 | — | 0120-giac-3.js |
| bigExact | 7909 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7951 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7963 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7969 | 4 | — | 0120-giac-3.js |
| insertResult | 7974 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8012 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8021 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8023 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8029 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8030 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8038 | 1 | — | 0120-giac-3.js |
| renderHistory | 8046 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8085 | 4 | — | 0120-giac-3.js |
| drawOlder | 8089 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8104 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8108 | 12 | — | 0120-giac-3.js |
| historyItem | 8121 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8184 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8210 | 16 | — | 0120-giac-3.js |
| oneItems | 8232 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8233 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8234 | 11 | — | 0120-giac-3.js |
| oneLines | 8245 | 14 | — | 0120-giac-3.js |
| edgeFade | 8261 | 6 | — | 0120-giac-3.js |
| fadeSel | 8271 | 1 | — | 0120-giac-3.js |
| fadesIn | 8272 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8285 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8294 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8320 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8371 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8372 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8380 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8414 | 92 | — | 0120-giac-3.js |
| functionOfX | 8509 | 8 | — | 0120-giac-3.js |
| outerParens | 8518 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8537 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8596 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8606 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8616 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8629 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8633 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8645 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8658 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8661 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8681 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8687 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8688 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8695 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8724 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8725 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8729 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8749 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8864 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8911 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9100 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9165 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9197 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9218 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10330 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10342 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10365 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10368 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10372 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10389 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10393 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10394 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10406 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10417 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10479 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10518 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10647 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10689 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10696 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10697 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10710 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10711 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10712 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10718 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10744 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10752 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10818 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10860 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10869 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10878 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10887 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10897 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10911 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10927 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10932 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10944 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10945 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10947 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10950 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10957 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10969 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10970 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10972 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10981 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10996 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11007 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11008 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11025 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11041 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11056 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11070 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11071 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11073 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11120 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11138 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11146 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11167 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11168 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11179 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11192 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11226 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11240 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11394 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11403 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11421 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11430 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11451 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11457 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11478 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11484 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11494 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11509 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11541 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11546 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11585 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11614 | 17 | — | 0150-a-line-of-the.js |
| panel | 11633 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11678 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11747 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11755 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11776 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11781 | 14 | — | 0160-examples.js |
| runStarter | 11795 | 6 | nextOpts | 0160-examples.js |
| useExample | 11945 | 5 | — | 0160-examples.js |
| openExamples | 11950 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11984 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12019 | 7 | — | 0170-catalogs.js |
| catName | 12063 | 1 | — | 0170-catalogs.js |
| openCatalog | 12182 | 73 | — | 0170-catalogs.js |
| catalogRow | 12255 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12289 | 11 | — | 0170-catalogs.js |
| useItem | 12300 | 5 | — | 0170-catalogs.js |
| unitText | 12342 | 5 | — | 0170-catalogs.js |
| loadSugData | 12347 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12354 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12382 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12398 | 15 | — | 0170-catalogs.js |
| unitsIn | 12415 | 14 | — | 0170-catalogs.js |
| unitNote | 12429 | 1 | — | 0170-catalogs.js |
| conversionChips | 12445 | 13 | — | 0170-catalogs.js |
| nameChips | 12460 | 40 | — | 0170-catalogs.js |
| unitCategory | 12501 | 4 | — | 0170-catalogs.js |
| showSuggest | 12505 | 11 | — | 0170-catalogs.js |
| applySuggest | 12517 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12538 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12580 | 62 | — | 0170-catalogs.js |
| argContext | 12647 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12665 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12701 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12729 | 1 | — | 0180-plot.js |
| topParts | 12731 | 12 | — | 0180-plot.js |
| topEquals | 12744 | 9 | — | 0180-plot.js |
| lineItems | 12756 | 28 | — | 0180-plot.js |
| equal2dKey | 12788 | 1 | — | 0180-plot.js |
| equal2dFor | 12789 | 9 | — | 0180-plot.js |
| plotItems | 12798 | 7 | — | 0180-plot.js |
| itemDefines | 12808 | 1 | — | 0180-plot.js |
| boxKind | 12822 | 1 | — | 0180-plot.js |
| tRange | 12824 | 1 | — | 0180-plot.js |
| sampleCurve | 12826 | 27 | — | 0180-plot.js |
| marchCells | 12855 | 48 | — | 0180-plot.js |
| gridAxis | 12903 | 1 | — | 0180-plot.js |
| computeImplicit | 12905 | 50 | — | 0180-plot.js |
| implicitWindow | 12956 | 8 | — | 0180-plot.js |
| shownExpr | 12967 | 1 | — | 0180-plot.js |
| setItems | 12968 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13009 | 1 | — | 0190-sliders.js |
| sliderLetters | 13011 | 13 | — | 0190-sliders.js |
| withSliders | 13025 | 4 | — | 0190-sliders.js |
| sliderOf | 13032 | 9 | — | 0190-sliders.js |
| sliderSet | 13041 | 5 | — | 0190-sliders.js |
| sliderValues | 13046 | 5 | — | 0190-sliders.js |
| sliderShown | 13051 | 1 | — | 0190-sliders.js |
| sliderBox | 13054 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13180 | 22 | — | 0190-sliders.js |
| sliderGif | 13204 | 39 | — | 0190-sliders.js |
| frameWithBand | 13244 | 12 | — | 0190-sliders.js |
| closedCurve | 13258 | 6 | — | 0190-sliders.js |
| selfCrossings | 13270 | 35 | — | 0190-sliders.js |
| crossesItself | 13305 | 38 | — | 0190-sliders.js |
| overlapShare | 13346 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13382 | 1 | — | 0190-sliders.js |
| curveValue | 13383 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13399 | 23 | — | 0190-sliders.js |
| computeCurves | 13422 | 12 | — | 0190-sliders.js |
| curvesBox | 13435 | 8 | — | 0190-sliders.js |
| drawCurves | 13443 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13463 | 10 | — | 0190-sliders.js |
| openPlot | 13473 | 204 | — | 0190-sliders.js |
| openPlotWith | 13685 | 30 | — | 0190-sliders.js |
| askEngine | 13721 | 4 | — | 0190-sliders.js |
| numValue | 13729 | 5 | — | 0190-sliders.js |
| exactText | 13735 | 4 | — | 0190-sliders.js |
| withoutC | 13742 | 8 | — | 0190-sliders.js |
| applyPending | 13751 | 45 | — | 0190-sliders.js |
| compute | 13796 | 98 | — | 0190-sliders.js |
| autoView | 13894 | 50 | — | 0190-sliders.js |
| ctlRoom | 13945 | 4 | — | 0190-sliders.js |
| withoutRoom | 13950 | 5 | — | 0190-sliders.js |
| gifRoom | 13956 | 5 | — | 0190-sliders.js |
| niceStep | 13961 | 6 | — | 0190-sliders.js |
| engineNum | 13968 | 3 | — | 0190-sliders.js |
| fmt | 13972 | 7 | — | 0190-sliders.js |
| gridValues | 13981 | 8 | — | 0190-sliders.js |
| viewOk | 13990 | 4 | — | 0190-sliders.js |
| draw | 13994 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14105 | 27 | — | 0190-sliders.js |
| shortValue | 14134 | 10 | — | 0190-sliders.js |
| zoom | 14144 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14175 | 134 | — | 0190-sliders.js |
| showPoint | 14309 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14335 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14383 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14384 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14389 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14405 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14409 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14410 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14425 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14454 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14464 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14485 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14537 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14542 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14548 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14559 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14570 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14581 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14606 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14621 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14642 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14656 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14675 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14693 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14695 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14708 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14737 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14742 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14755 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14765 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14784 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14807 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14813 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14821 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14840 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14871 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14883 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14896 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14898 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14903 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14909 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14910 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14912 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14913 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14920 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14938 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14965 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15033 | 62 | — | 0230-area.js |
| syncAreaBox | 15096 | 8 | — | 0230-area.js |
| setAreaOpen | 15106 | 11 | — | 0230-area.js |
| revToggled | 15119 | 11 | — | 0230-area.js |
| revFailed | 15138 | 6 | — | 0230-area.js |
| revLit | 15144 | 1 | — | 0230-area.js |
| revTo3d | 15145 | 25 | — | 0230-area.js |
| revHint | 15172 | 13 | — | 0230-area.js |
| revReady | 15187 | 7 | — | 0230-area.js |
| buildShapes | 15198 | 27 | — | 0230-area.js |
| buildShapes2d | 15225 | 1 | — | 0230-area.js |
| drawShape2d | 15228 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15239 | 23 | — | 0230-area.js |
| areaG | 15262 | 1 | — | 0230-area.js |
| areaTyped | 15266 | 1 | — | 0230-area.js |
| areaPairChanged | 15267 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15339 | 16 | — | 0230-area.js |
| findCrossings | 15359 | 34 | — | 0230-area.js |
| crossingsOver | 15396 | 12 | — | 0230-area.js |
| niceNumber | 15410 | 14 | — | 0230-area.js |
| short | 15424 | 1 | — | 0230-area.js |
| numberPart | 15426 | 4 | — | 0230-area.js |
| splitRoots | 15431 | 8 | — | 0230-area.js |
| computeArea | 15442 | 11 | — | 0230-area.js |
| areaKey | 15454 | 4 | — | 0230-area.js |
| showAreaMode | 15458 | 7 | — | 0230-area.js |
| setAreaMode | 15465 | 11 | — | 0230-area.js |
| revealArea | 15477 | 9 | — | 0230-area.js |
| computeAreaOnly | 15487 | 75 | — | 0230-area.js |
| seriesY | 15564 | 11 | — | 0230-area.js |
| drawArea | 15575 | 88 | — | 0230-area.js |
| fmtK | 15664 | 5 | — | 0230-area.js |
| revState | 15670 | 4 | — | 0230-area.js |
| revUndoable | 15674 | 12 | — | 0230-area.js |
| revRestore | 15686 | 7 | — | 0230-area.js |
| revOpen | 15694 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15713 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15714 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15716 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15721 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15733 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15736 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15750 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15784 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15791 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15799 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15819 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15829 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15833 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15888 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15890 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16028 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16055 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16136 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16280 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16312 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16325 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16341 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16342 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16344 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16356 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16369 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16376 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16380 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16391 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16597 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16614 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16780 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16798 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16801 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16825 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16845 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16852 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16877 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16890 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16956 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17070 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17105 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17118 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17148 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17170 | 1 | — | 0260-volume.js |
| shapeTo3d | 17172 | 7 | — | 0260-volume.js |
| buildVolume3d | 17179 | 143 | — | 0260-volume.js |
| volumeAuto | 17324 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17336 | 6 | — | 0260-volume.js |
| drawSphere | 17344 | 25 | — | 0260-volume.js |
| clearVolume | 17370 | 8 | — | 0260-volume.js |
| setVolumeShade | 17380 | 15 | — | 0260-volume.js |
| solidNow | 17403 | 7 | — | 0260-volume.js |
| showSolidValues | 17410 | 17 | — | 0260-volume.js |
| solidRefresh | 17428 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17433 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17440 | 30 | — | 0260-volume.js |
| volumeSetup | 17471 | 10 | — | 0260-volume.js |
| realRegion | 17491 | 10 | — | 0260-volume.js |
| findRealRegion | 17501 | 58 | — | 0260-volume.js |
| signChanges | 17560 | 9 | — | 0260-volume.js |
| polar | 17569 | 1 | — | 0260-volume.js |
| regionExpr | 17572 | 6 | — | 0260-volume.js |
| regionNumeric | 17580 | 10 | — | 0260-volume.js |
| regionDigits | 17591 | 1 | — | 0260-volume.js |
| regionExact | 17597 | 1 | — | 0260-volume.js |
| regionIntegral | 17600 | 9 | — | 0260-volume.js |
| aboutValue | 17610 | 1 | — | 0260-volume.js |
| computeVolume | 17613 | 32 | — | 0260-volume.js |
| encOffer | 17648 | 9 | — | 0260-volume.js |
| computeSurface | 17659 | 64 | — | 0260-volume.js |
| encD | 17746 | 1 | — | 0260-volume.js |
| encGrid | 17748 | 5 | — | 0260-volume.js |
| encParts | 17754 | 22 | — | 0260-volume.js |
| encEdge | 17778 | 14 | — | 0260-volume.js |
| nearSimples | 17793 | 12 | — | 0260-volume.js |
| nearSimple | 17805 | 1 | — | 0260-volume.js |
| shiftSq | 17807 | 1 | — | 0260-volume.js |
| encValues | 17809 | 1 | — | 0260-volume.js |
| encRound | 17811 | 39 | — | 0260-volume.js |
| encRect | 17852 | 33 | — | 0260-volume.js |
| encSum | 17887 | 28 | — | 0260-volume.js |
| encNumeric | 17917 | 6 | — | 0260-volume.js |
| encText | 17924 | 12 | — | 0260-volume.js |
| encExpr | 17938 | 13 | — | 0260-volume.js |
| encIntegral | 17953 | 20 | — | 0260-volume.js |
| encRegion | 17976 | 34 | — | 0260-volume.js |
| computeEnclosed | 18011 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18101 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18102 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18115 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18127 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18148 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18150 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18249 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18321 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18338 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18338 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18340 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18347 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18362 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18370 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18376 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18410 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18420 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18432 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18516 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18522 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18531 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18604 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18606 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18615 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18640 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18671 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18737 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18757 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18770 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18781 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18782 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18788 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18838 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18839 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18845 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18869 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18878 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18909 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18916 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18919 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18926 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18944 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18948 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18972 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18979 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18984 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18985 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19169 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19182 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19232 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19240 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19256 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19290 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19308 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19309 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19316 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19322 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19334 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19339 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19354 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19373 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19394 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19444 | 10 | — | 0290-3d-plot-1.js |
| labText | 19455 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19458 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19459 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19470 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19485 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19490 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19509 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19524 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19553 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19555 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19557 | 1 | — | 0290-3d-plot-1.js |
| digits | 19559 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19569 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19573 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19580 | 29 | — | 0290-3d-plot-1.js |
| digText | 19610 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19619 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19621 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19623 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19627 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19639 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19719 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19728 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19744 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19751 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19924 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19951 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19980 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20001 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20013 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20026 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20039 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20099 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20102 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20131 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20209 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20240 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20282 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20328 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20335 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20341 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20350 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20355 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20361 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20362 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20363 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20367 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20368 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20369 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20377 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20429 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20453 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20510 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20540 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20571 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20595 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20602 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20657 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20664 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20875 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20894 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20937 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20940 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20941 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20943 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20947 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20953 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21068 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21117 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21137 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21272 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21285 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21342 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21463 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21628 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21671 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21871 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21892 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21894 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21905 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21924 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21955 | 1 | — | 0310-3d-plot-3.js |
| pp | 21957 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21960 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21967 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21977 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21984 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22022 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22062 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22070 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22077 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22107 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22109 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22116 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22133 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22147 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22222 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22337 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22407 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22436 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22489 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22514 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22573 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22585 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22837 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22841 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23624 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23637 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23658 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23689 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23912 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23921 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23922 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23928 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23934 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23945 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23946 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23959 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23992 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24006 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24026 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24049 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24073 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24094 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24109 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24129 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24155 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24165 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24188 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24201 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24227 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24757 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24763 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24765 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24784 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24842 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24846 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24852 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24860 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24872 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25075 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25078 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25081 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25082 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25083 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25109 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25116 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25128 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25137 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25157 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25180 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25186 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25190 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25209 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25247 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25291 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25325 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25327 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25328 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25334 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25336 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25348 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25361 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25373 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25384 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25403 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25416 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25438 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25445 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25457 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25462 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25507 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25535 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25550 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25587 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25655 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25868 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25893 | 14 | — | 0380-user-definitions.js |
| noteNames | 25908 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25924 | 26 | — | 0380-user-definitions.js |
| renameDef | 25954 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25963 | 1 | — | 0380-user-definitions.js |
| openDefs | 25964 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26111 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26119 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26138 | 9 | — | 0390-exchange-rates.js |
| openRates | 26147 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26181 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26191 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26192 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26201 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26212 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26222 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26266 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26287 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26299 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26312 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26325 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26326 | 28 | — | 0400-history-search-selection.js |
| selKey | 26359 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26360 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26384 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26409 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26417 | 24 | — | 0400-history-search-selection.js |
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
| showMemory | 26643 | 6 | — | 0410-memory-keys.js |
| memOp | 26655 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26672 | 3 | — | 0410-memory-keys.js |
| memAdd | 26675 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26725 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26742 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26752 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26758 | 5 | — | 0420-what-is-new.js |
| closeNews | 26765 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26766 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26811 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26834 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26835 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26838 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26849 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26851 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26880 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26890 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26895 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26904 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26954 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26956 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26972 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26981 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26990 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27008 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27030 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27048 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27057 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27074 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27077 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27083 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27092 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27102 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27113 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27137 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27158 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27159 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27173 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27179 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27185 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27200 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27304 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27311 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27339 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27345 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27354 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27361 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27370 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27375 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27380 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27381 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27382 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27391 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27396 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27407 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27414 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27438 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27441 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27458 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27489 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27496 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27499 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27502 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27506 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27517 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27536 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27755 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27773 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27775 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27783 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27786 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27795 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27802 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27809 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27837 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27838 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27842 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27854 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27868 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27930 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27963 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28052 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28065 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28098 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28161 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28163 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28199 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28232 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28245 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28259 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28320 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28330 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28340 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28443 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28518 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28568 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28641 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28681 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28686 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28692 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28750 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28759 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28787 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28833 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28848 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28852 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28858 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28864 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28910 | 1 | — | 0450-conversion.js |
| fuelFrom | 28911 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28914 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28933 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28935 | 5 | — | 0460-statistics-1.js |
| statNum | 28941 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28956 | 5 | — | 0460-statistics-1.js |
| statVal | 28965 | 4 | — | 0460-statistics-1.js |
| statPlain | 28977 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28988 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29000 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29012 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29025 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29032 | 4 | — | 0460-statistics-1.js |
| statMedian | 29042 | 1 | — | 0460-statistics-1.js |
| statSum | 29046 | 5 | — | 0460-statistics-1.js |
| statOne | 29052 | 17 | — | 0460-statistics-1.js |
| allSame | 29072 | 1 | — | 0460-statistics-1.js |
| statLine | 29075 | 17 | — | 0460-statistics-1.js |
| statR2 | 29094 | 10 | — | 0460-statistics-1.js |
| statModels | 29105 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29224 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29234 | 14 | — | 0460-statistics-1.js |
| slipKey | 29276 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29278 | 155 | — | 0460-statistics-1.js |
| importDecode | 29448 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29465 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29486 | 7 | — | 0460-statistics-1.js |
| importParse | 29494 | 33 | — | 0460-statistics-1.js |
| importFailText | 29527 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29538 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29553 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29628 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29652 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29658 | 2 | — | 0460-statistics-1.js |
| noteWord | 29662 | 1 | — | 0460-statistics-1.js |
| noteUses | 29664 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29678 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30354 | 9 | — | 0460-statistics-1.js |
| DISTS | 30364 | 7 | — | 0460-statistics-1.js |
| distCheck | 30373 | 7 | — | 0460-statistics-1.js |
| distPdf | 30381 | 14 | — | 0460-statistics-1.js |
| distMoments | 30416 | 7 | — | 0470-statistics-2.js |
| distRange | 30423 | 8 | — | 0470-statistics-2.js |
| distExpr | 30437 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30454 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30497 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30525 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30541 | 8 | — | 0470-statistics-2.js |
| tickNum | 30549 | 1 | — | 0470-statistics-2.js |
| binStep | 30553 | 10 | — | 0470-statistics-2.js |
| statPoly | 30564 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30585 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30587 | 1 | — | 0470-statistics-2.js |
| statsNow | 30593 | 1 | — | 0470-statistics-2.js |
| statsWith | 30600 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30612 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30635 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30649 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31387 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31772 | 1 | — | 0480-tools-1.js |
| toolMatches | 31773 | 6 | — | 0480-tools-1.js |
| toolTexts | 31784 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31797 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31806 | 4 | — | 0480-tools-1.js |
| toolMoment | 31815 | 1 | — | 0480-tools-1.js |
| toolCopy | 31816 | 1 | — | 0480-tools-1.js |
| toolKeep | 31817 | 1 | — | 0480-tools-1.js |
| toolMemo | 31819 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31820 | 1 | — | 0480-tools-1.js |
| itApi | 31821 | 8 | — | 0480-tools-1.js |
| loadCAD | 31830 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31836 | 4 | — | 0480-tools-1.js |
| cadApi | 31840 | 12 | — | 0480-tools-1.js |
| openCAD | 31852 | 4 | — | 0480-tools-1.js |
| pickCad | 31858 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31883 | 8 | — | 0480-tools-1.js |
| cadArrived | 31891 | 26 | — | 0480-tools-1.js |
| loadAR | 31918 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31921 | 4 | — | 0480-tools-1.js |
| arApi | 31927 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31934 | 3 | — | 0480-tools-1.js |
| loadTech | 31940 | 4 | — | 0480-tools-1.js |
| jsonOf | 31944 | 1 | — | 0480-tools-1.js |
| techApi | 31945 | 23 | — | 0480-tools-1.js |
| openTech | 31968 | 3 | — | 0480-tools-1.js |
| addToolLine | 31973 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31987 | 1 | — | 0480-tools-1.js |
| itKindOf | 31992 | 15 | — | 0480-tools-1.js |
| itWork | 32007 | 4 | — | 0480-tools-1.js |
| itPreview | 32012 | 8 | — | 0480-tools-1.js |
| itCommit | 32021 | 8 | — | 0480-tools-1.js |
| updateItBand | 32032 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32048 | 3 | — | 0480-tools-1.js |
| useTool | 32051 | 11 | — | 0480-tools-1.js |
| toolRow | 32062 | 5 | — | 0480-tools-1.js |
| openTools | 32067 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32133 | 2 | — | 0480-tools-1.js |
| PV | 32136 | 23 | — | 0480-tools-1.js |
| PHYS | 32161 | 144 | — | 0480-tools-1.js |
| sigDigits | 32306 | 8 | — | 0480-tools-1.js |
| sigRound | 32316 | 13 | — | 0480-tools-1.js |
| unitShow | 32330 | 1 | — | 0480-tools-1.js |
| supNum | 32331 | 1 | — | 0480-tools-1.js |
| unitDim | 32334 | 8 | — | 0480-tools-1.js |
| physValue | 32344 | 14 | — | 0480-tools-1.js |
| physParse | 32359 | 6 | — | 0480-tools-1.js |
| physSolve | 32366 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32407 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32608 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32609 | 1 | — | 0480-tools-1.js |
| prRng | 32612 | 5 | — | 0480-tools-1.js |
| prGcd | 32617 | 1 | — | 0480-tools-1.js |
| prQ | 32618 | 1 | — | 0480-tools-1.js |
| prQtext | 32619 | 1 | — | 0480-tools-1.js |
| prPoly | 32622 | 9 | — | 0480-tools-1.js |
| prMake | 32632 | 75 | — | 0480-tools-1.js |
| prSteps | 32708 | 1 | — | 0480-tools-1.js |
| prAsk | 32709 | 6 | — | 0480-tools-1.js |
| prAnswer | 32716 | 8 | — | 0480-tools-1.js |
| prParts | 32725 | 7 | — | 0480-tools-1.js |
| prJudge | 32733 | 23 | — | 0480-tools-1.js |
| prHint | 32757 | 11 | — | 0480-tools-1.js |
| prRedo | 32768 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32769 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32770 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32774 | 2 | — | 0480-tools-1.js |
| prIsIT | 32776 | 1 | — | 0480-tools-1.js |
| prSub | 32777 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32778 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32779 | 76 | — | 0480-tools-1.js |
| prAskIT | 32855 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32881 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32893 | 18 | — | 0480-tools-1.js |
| prHintIT | 32912 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32940 | 32 | — | 0480-tools-1.js |
| itGoName | 33088 | 6 | — | 0490-tools-2.js |
| itGo | 33094 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33099 | 23 | — | 0490-tools-2.js |
| openITIndex | 33122 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33136 | 13 | — | 0490-tools-2.js |
| prPrint | 33149 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33159 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33269 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33353 | 1 | — | 0490-tools-2.js |
| cardOf | 33362 | 1 | — | 0490-tools-2.js |
| levelName | 33363 | 1 | — | 0490-tools-2.js |
| openLearn | 33364 | 30 | — | 0490-tools-2.js |
| cardGraph | 33395 | 34 | — | 0490-tools-2.js |
| cardExample | 33433 | 18 | — | 0490-tools-2.js |
| cardSection | 33451 | 1 | — | 0490-tools-2.js |
| symLearned | 33468 | 1 | — | 0490-tools-2.js |
| symDictInto | 33469 | 26 | — | 0490-tools-2.js |
| symExample | 33499 | 7 | — | 0490-tools-2.js |
| symSlider | 33507 | 25 | — | 0490-tools-2.js |
| openSymCard | 33533 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33560 | 33 | — | 0490-tools-2.js |
| openCard | 33594 | 34 | — | 0490-tools-2.js |
| autoArgs | 33629 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33639 | 27 | — | 0490-tools-2.js |
| keyWhere | 33670 | 8 | — | 0490-tools-2.js |
| howShown | 33678 | 1 | — | 0490-tools-2.js |
| howGo | 33679 | 1 | — | 0490-tools-2.js |
| howRow | 33680 | 9 | — | 0490-tools-2.js |
| cardForLine | 33690 | 24 | — | 0490-tools-2.js |
| cardKeys | 33715 | 1 | — | 0490-tools-2.js |
| cardHow | 33720 | 7 | — | 0490-tools-2.js |
| lsE | 33728 | 1 | — | 0490-tools-2.js |
| lsS | 33729 | 1 | — | 0490-tools-2.js |
| lessonFill | 33740 | 10 | — | 0490-tools-2.js |
| prHow | 33751 | 1 | — | 0490-tools-2.js |
| unitSheet | 33754 | 10 | — | 0490-tools-2.js |
| newestLine | 33767 | 1 | — | 0490-tools-2.js |
| openToolId | 33768 | 1 | — | 0490-tools-2.js |
| open3dTry | 33769 | 7 | — | 0490-tools-2.js |
| needLine | 33776 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33777 | 36 | — | 0490-tools-2.js |
| openAppCard | 33813 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33832 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33837 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33845 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33857 | 8 | — | 0500-lists.js |
| openLists | 33865 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33875 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33941 | 2 | — | 0510-result-actions.js |
| copyActs | 33943 | 1 | — | 0510-result-actions.js |
| valueSheet | 33944 | 6 | — | 0510-result-actions.js |
| resultSheet | 33958 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33971 | 7 | — | 0510-result-actions.js |
| keepResult | 33985 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34158 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34363 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34400 | 10 | — | 0520-settings.js |
| fitBar | 34416 | 8 | — | 0520-settings.js |
| fitEntry | 34434 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34450 | 10 | — | 0520-settings.js |
| precisionSheet | 34461 | 14 | — | 0520-settings.js |
| cycle | 34475 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34501 | 5 | — | 0530-about.js |
| shareApp | 34507 | 6 | — | 0530-about.js |
| sendFeedback | 34515 | 9 | — | 0530-about.js |
| openAbout | 34524 | 51 | — | 0530-about.js |
| loadLicenses | 34576 | 10 | — | 0530-about.js |
| openLicenses | 34586 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34616 | 1 | — | 0540-pro.js |
| proPrompt | 34622 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34659 | 5 | — | 0540-pro.js |
| openTerms | 34667 | 1 | — | 0540-pro.js |
| cautionLine | 34673 | 4 | — | 0540-pro.js |
| joinSentences | 34678 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34683 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34695 | 1 | — | 0540-pro.js |
| PRO_LINE | 34697 | 24 | — | 0540-pro.js |
| PRO_INFO | 34722 | 32 | — | 0540-pro.js |
| proFeatures | 34758 | 7 | — | 0540-pro.js |
| proIco | 34788 | 6 | — | 0540-pro.js |
| freeFeatures | 34795 | 6 | — | 0540-pro.js |
| openPro | 34801 | 7 | — | 0540-pro.js |
| proStrip | 34812 | 18 | — | 0540-pro.js |
| fillPro | 34830 | 78 | — | 0540-pro.js |
| buyPro | 34908 | 4 | — | 0540-pro.js |
| restorePro | 34912 | 5 | — | 0540-pro.js |
| proChanged | 34918 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34934 | 30 | — | 0550-export.js |
| plainNumber | 34969 | 4 | — | 0550-export.js |
| clearHistImport | 34981 | 4 | histImport | 0550-export.js |
| importHistory | 34985 | 6 | histImport | 0550-export.js |
| csvContext | 35006 | 6 | — | 0550-export.js |
| readContext | 35012 | 13 | — | 0550-export.js |
| mapSnapshot | 35025 | 1 | — | 0550-export.js |
| fitFormOk | 35030 | 1 | — | 0550-export.js |
| histArith | 35036 | 28 | — | 0550-export.js |
| histValueOk | 35064 | 1 | — | 0550-export.js |
| histDec | 35072 | 1 | — | 0550-export.js |
| histKindCell | 35080 | 1 | — | 0550-export.js |
| histValueCell | 35087 | 1 | — | 0550-export.js |
| histSolFits | 35090 | 9 | — | 0550-export.js |
| histValueFits | 35102 | 21 | — | 0550-export.js |
| histToolFromFile | 35127 | 15 | — | 0550-export.js |
| histKeyExpr | 35143 | 1 | — | 0550-export.js |
| histFromComma | 35145 | 7 | — | 0550-export.js |
| histFromFile | 35156 | 6 | — | 0550-export.js |
| histExprFromFile | 35165 | 4 | — | 0550-export.js |
| histMinute | 35171 | 1 | — | 0550-export.js |
| histFileSame | 35184 | 23 | — | 0550-export.js |
| histAnswerKey | 35210 | 6 | — | 0550-export.js |
| histSameLine | 35219 | 2 | — | 0550-export.js |
| renumberRead | 35225 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35240 | 6 | — | 0550-export.js |
| parseHistoryFile | 35247 | 91 | — | 0550-export.js |
| histCsvKey | 35363 | 1 | — | 0550-export.js |
| readHistoryFile | 35372 | 85 | histPinned | 0550-export.js |
| historyFileText | 35461 | 1 | — | 0550-export.js |
| exportHistory | 35464 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35495 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35500 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35508 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35518 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35524 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35533 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35551 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35581 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35604 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35611 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35646 | 7 | — | 0570-back-pause.js |
| resetKeys | 35657 | 5 | — | 0570-back-pause.js |
| resetSheet | 35662 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35687 | 12 | — | 0570-back-pause.js |
| undoReady | 35701 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35705 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35707 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35710 | 7 | — | 0570-back-pause.js |
| resetAll | 35717 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35747 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35756 | 23 | — | 0570-back-pause.js |
| defsOf | 35779 | 1 | — | 0570-back-pause.js |
| namesGone | 35781 | 10 | — | 0570-back-pause.js |
| putBackLater | 35794 | 7 | — | 0570-back-pause.js |
| lostSheet | 35803 | 10 | — | 0570-back-pause.js |
| resetUndo | 35813 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35874 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35883 | 4 | — | 0570-back-pause.js |
| plainObj | 35887 | 1 | — | 0570-back-pause.js |
| keptInner | 35889 | 1 | — | 0570-back-pause.js |
| nameOk | 35891 | 1 | — | 0570-back-pause.js |
| textOk | 35892 | 1 | — | 0570-back-pause.js |
| defVarOk | 35893 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35894 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35897 | 2 | — | 0570-back-pause.js |
| backupValue | 35900 | 56 | — | 0570-back-pause.js |
| backupCheck | 35959 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36008 | 4 | — | 0570-back-pause.js |
| utf8Size | 36033 | 10 | — | 0570-back-pause.js |
| megabytes | 36043 | 1 | — | 0570-back-pause.js |
| groupedInt | 36044 | 1 | — | 0570-back-pause.js |
| backupOver | 36046 | 35 | — | 0570-back-pause.js |
| backupData | 36082 | 24 | — | 0570-back-pause.js |
| backupExport | 36106 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36143 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36157 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36175 | 13 | — | 0570-back-pause.js |
| backupArrived | 36189 | 7 | — | 0570-back-pause.js |
| backupSheet | 36197 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36227 | 1 | — | 0570-back-pause.js |
| defineEach | 36229 | 12 | — | 0570-back-pause.js |
| backupApply | 36241 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36292 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36293 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36326 | 3 | — | 0580-boot.js |
| activeSkin | 36329 | 1 | — | 0580-boot.js |
| skinFace | 36331 | 6 | — | 0580-boot.js |
| openSettingAt | 36338 | 8 | — | 0580-boot.js |
| openThemes | 36347 | 5 | — | 0580-boot.js |
| closeSkinTip | 36357 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36358 | 21 | skinTip | 0580-boot.js |
| tellBars | 36382 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36392 | 7 | — | 0580-boot.js |
| addKeyHint | 36400 | 4 | — | 0580-boot.js |
| syncKeyHints | 36404 | 6 | — | 0580-boot.js |
| fitKeyHints | 36412 | 13 | — | 0580-boot.js |
| applyTheme | 36426 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36457 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36481 | 20 | — | 0580-boot.js |
| chooseLanguage | 36504 | 5 | — | 0580-boot.js |
| langAutoLabel | 36510 | 5 | — | 0580-boot.js |
| langAutoNote | 36515 | 1 | — | 0580-boot.js |
| setLanguage | 36516 | 25 | — | 0580-boot.js |
| boot | 36565 | 28 | — | 0580-boot.js |
| startupMark | 36598 | 8 | — | 0580-boot.js |
| startEngine | 36606 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
