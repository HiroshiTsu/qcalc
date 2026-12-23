# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,602、ページの関数の一番上の関数 1,618、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22727 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30605 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29636 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24114 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5018 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22471 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25550 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27505 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13352 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34121 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16281 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24766 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21557 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32366 | 193 | tools | 0480-tools-1.js |
| openWhole | 8749 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18875 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31343 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20550 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19641 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16504 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21349 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29236 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11091 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32119 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17067 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25901 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16026 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4497 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15779 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14054 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11252 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1720 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2712 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27739 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1587 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10479 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1727 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2217 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2453 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26071 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7878 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2677 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26199 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29509 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1724 | 47 | 2 | keepLine, releaseKept |
| histSel | 1702 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1729 | 7 | 2 | liveCell, liveCellOff |
| page | 2011 | 7 | 2 | setPage, settingsChanged |
| sugData | 12172 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1704 | 5 | 2 | memAdd, memOp |
| backupTip | 36230 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1702 | 4 | 2 | closeNews, showNews |
| fromBand | 1730 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4987 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4987 | 3 | 2 | commit, commitWork |
| skinTip | 36295 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1702 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1729 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1800 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1728 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4987 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11629 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12172 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34942 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 35 | 1 | applyNumFmt |
| engineReady | 3274 | 11 | 1 | startEngine |
| ansNos | 1604 | 9 | 1 | setAnsNos |
| PRO | 1153 | 6 | 1 | proChanged |
| keysFolded | 2261 | 6 | 1 | foldKeys |
| dualKeys | 2217 | 5 | 1 | applyDualKeys |
| histTouching | 1743 | 4 | 1 | histTouchEnd |
| rpnKeys | 2170 | 4 | 1 | buildKeypad |
| digitsSeen | 26943 | 4 | 1 | digitsMark |
| histReveal | 1733 | 3 | 1 | revealHistLine |
| pinch | 1860 | 3 | 1 | bindPinch |
| engineName | 34455 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1728 | 2 | 1 | showPreview |
| progEl | 2389 | 2 | 1 | progBand |
| previewTimer | 3274 | 2 | 1 | exprChanged |
| busyTimer | 4987 | 2 | 1 | commitWork |
| flashTimer | 5300 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 776 | 1 | 1 | applyTextSize |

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
| textMax | 754 | 1 | — | 0040-settings.js |
| clampText | 755 | 1 | — | 0040-settings.js |
| textFactor | 756 | 1 | — | 0040-settings.js |
| textScale | 757 | 1 | — | 0040-settings.js |
| histScale | 758 | 1 | — | 0040-settings.js |
| wrapMode | 766 | 1 | — | 0040-settings.js |
| wrapChars | 767 | 1 | — | 0040-settings.js |
| applyWrap | 768 | 5 | — | 0040-settings.js |
| applyTextSize | 777 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 793 | 5 | refitT | 0040-settings.js |
| setTextFactor | 800 | 8 | — | 0040-settings.js |
| saveSettings | 858 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 878 | 4 | — | 0050-number-format.js |
| localeFormat | 885 | 11 | — | 0050-number-format.js |
| groupLike | 903 | 14 | — | 0050-number-format.js |
| applyNumFmt | 918 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 950 | 14 | — | 0050-number-format.js |
| isDigit | 964 | 1 | — | 0050-number-format.js |
| ungroupDots | 970 | 5 | — | 0050-number-format.js |
| toInternal | 975 | 10 | — | 0050-number-format.js |
| basedPoint | 986 | 1 | — | 0050-number-format.js |
| toDisplay | 989 | 1 | — | 0050-number-format.js |
| answerDisplay | 991 | 1 | — | 0050-number-format.js |
| withSigns | 992 | 9 | — | 0050-number-format.js |
| mathSource | 1018 | 13 | — | 0050-number-format.js |
| commaMath | 1032 | 17 | — | 0050-number-format.js |
| decSign | 1050 | 1 | — | 0050-number-format.js |
| digitSpaces | 1062 | 23 | — | 0050-number-format.js |
| groupedRun | 1088 | 11 | — | 0050-number-format.js |
| barsProblem | 1102 | 5 | — | 0050-number-format.js |
| formatProblem | 1108 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1154 | 8 | — | 0060-pro.js |
| proOffered | 1162 | 1 | — | 0060-pro.js |
| hasPro | 1163 | 1 | — | 0060-pro.js |
| proGate | 1234 | 6 | — | 0060-pro.js |
| maxPrecision | 1240 | 1 | — | 0060-pro.js |
| try3dLeft | 1250 | 4 | — | 0060-pro.js |
| can3d | 1254 | 1 | — | 0060-pro.js |
| may3d | 1256 | 1 | — | 0060-pro.js |
| open3dOk | 1258 | 6 | — | 0060-pro.js |
| startTry3d | 1264 | 6 | — | 0060-pro.js |
| endTry3d | 1271 | 7 | — | 0060-pro.js |
| showTry3d | 1278 | 1 | — | 0060-pro.js |
| trycadLeft | 1283 | 1 | — | 0060-pro.js |
| trycadMark | 1287 | 1 | — | 0060-pro.js |
| trycadWasOn | 1288 | 1 | — | 0060-pro.js |
| cadOk | 1289 | 12 | — | 0060-pro.js |
| endTrycad | 1301 | 6 | — | 0060-pro.js |
| left3d | 1309 | 6 | — | 0060-pro.js |
| reviewApi | 1339 | 4 | — | 0060-pro.js |
| reviewRec | 1343 | 1 | — | 0060-pro.js |
| installTime | 1351 | 6 | — | 0060-pro.js |
| reviewWhy | 1358 | 22 | — | 0060-pro.js |
| reviewMoment | 1381 | 6 | — | 0060-pro.js |
| askReview | 1387 | 6 | — | 0060-pro.js |
| reviewNote | 1393 | 1 | — | 0060-pro.js |
| noteUse | 1399 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1404 | 9 | — | 0060-pro.js |
| reviewDone | 1414 | 7 | — | 0060-pro.js |
| decimalsOnly | 1428 | 1 | — | 0060-pro.js |
| optsFor | 1429 | 4 | — | 0060-pro.js |
| addNotes | 1436 | 4 | — | 0060-pro.js |
| exactBeside | 1443 | 4 | — | 0060-pro.js |
| plainerForms | 1447 | 17 | — | 0060-pro.js |
| engineOpts | 1464 | 7 | — | 0060-pro.js |
| timeLimit | 1494 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1512 | 14 | — | 0070-history.js |
| histLineCheck | 1552 | 16 | — | 0070-history.js |
| validAnsNo | 1568 | 1 | — | 0070-history.js |
| histNoOf | 1586 | 1 | — | 0070-history.js |
| numberLines | 1589 | 6 | histNo | 0070-history.js |
| ansSkip | 1603 | 1 | — | 0070-history.js |
| setAnsNos | 1612 | 4 | ansNos | 0070-history.js |
| ansOf | 1618 | 13 | — | 0070-history.js |
| ansFollowHistory | 1633 | 12 | — | 0070-history.js |
| ansNowIndex | 1646 | 6 | — | 0070-history.js |
| ansNowAt | 1653 | 6 | — | 0070-history.js |
| toAsk | 1674 | 1 | — | 0070-history.js |
| askUses | 1675 | 16 | — | 0070-history.js |
| saveHistoryNow | 1692 | 1 | — | 0070-history.js |
| trimHistory | 1695 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1754 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1760 | 1 | — | 0080-elements-1.js |
| histUser | 1761 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1762 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1788 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1803 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1814 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1836 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1842 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1861 | 1 | — | 0080-elements-1.js |
| pinchApply | 1864 | 9 | — | 0080-elements-1.js |
| freezeLong | 1877 | 9 | — | 0080-elements-1.js |
| thawLong | 1886 | 1 | — | 0080-elements-1.js |
| bindPinch | 1887 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1997 | 1 | — | 0080-elements-1.js |
| makeKey | 2036 | 44 | — | 0080-elements-1.js |
| bindPress | 2083 | 26 | — | 0080-elements-1.js |
| openVarPop | 2112 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2126 | 1 | — | 0080-elements-1.js |
| symPage | 2130 | 23 | — | 0080-elements-1.js |
| symFields | 2154 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2171 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2219 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2242 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2243 | 12 | — | 0080-elements-1.js |
| foldKeys | 2262 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2278 | 35 | — | 0080-elements-1.js |
| setPage | 2313 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2326 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2339 | 9 | — | 0080-elements-1.js |
| progOn | 2359 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2360 | 4 | — | 0080-elements-1.js |
| progType | 2365 | 7 | — | 0080-elements-1.js |
| progInt | 2373 | 5 | — | 0080-elements-1.js |
| progParts | 2378 | 11 | — | 0080-elements-1.js |
| progBand | 2390 | 10 | progEl | 0080-elements-1.js |
| progSave | 2400 | 1 | — | 0080-elements-1.js |
| rpnClean | 2416 | 10 | — | 0080-elements-1.js |
| rpnItem | 2427 | 8 | — | 0080-elements-1.js |
| rpnLine | 2436 | 1 | — | 0080-elements-1.js |
| rpnFill | 2438 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2445 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2452 | 1 | — | 0080-elements-1.js |
| rpnSave | 2454 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2455 | 1 | — | 0080-elements-1.js |
| rpnKey | 2459 | 7 | — | 0080-elements-1.js |
| rpnArg | 2469 | 14 | — | 0080-elements-1.js |
| rpnWork | 2486 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2496 | 1 | — | 0080-elements-1.js |
| rpnTake | 2497 | 15 | — | 0080-elements-1.js |
| rpnOp | 2512 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2537 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2548 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2559 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2565 | 7 | — | 0080-elements-1.js |
| rpnShown | 2576 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2589 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2620 | 6 | — | 0080-elements-1.js |
| progRefresh | 2627 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2632 | 37 | — | 0080-elements-1.js |
| offerUndo | 2678 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2683 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2701 | 8 | — | 0080-elements-1.js |
| tgt | 2713 | 1 | — | 0080-elements-1.js |
| targetChanged | 2714 | 1 | — | 0080-elements-1.js |
| boxSelected | 2716 | 1 | — | 0080-elements-1.js |
| insert | 2717 | 32 | — | 0080-elements-1.js |
| naturalKey | 2754 | 17 | — | 0080-elements-1.js |
| naturalMove | 2773 | 11 | — | 0080-elements-1.js |
| mlOn | 2791 | 1 | — | 0080-elements-1.js |
| mlSetup | 2802 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2831 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2833 | 1 | — | 0080-elements-1.js |
| mlFromField | 2836 | 12 | — | 0080-elements-1.js |
| mlChanged | 2849 | 12 | — | 0080-elements-1.js |
| mlWords | 2862 | 5 | — | 0080-elements-1.js |
| mlTeX | 2872 | 15 | — | 0080-elements-1.js |
| mlInsert | 2888 | 11 | — | 0080-elements-1.js |
| mlAction | 2900 | 9 | — | 0080-elements-1.js |
| action | 2909 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2999 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3117 | 14 | — | 0080-elements-1.js |
| autosize | 3131 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3153 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3160 | 15 | — | 0080-elements-1.js |
| revealX | 3175 | 15 | — | 0080-elements-1.js |
| focusExpr | 3190 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3208 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3241 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3257 | 7 | — | 0090-elements-2.js |
| normalizeField | 3264 | 7 | — | 0090-elements-2.js |
| noteField | 3281 | 9 | — | 0090-elements-2.js |
| stepField | 3290 | 13 | — | 0090-elements-2.js |
| syncTyping | 3305 | 1 | — | 0090-elements-2.js |
| exprChanged | 3306 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3327 | 1 | — | 0090-elements-2.js |
| asRead | 3328 | 1 | — | 0090-elements-2.js |
| treeProblem | 3330 | 16 | — | 0090-elements-2.js |
| isOpen | 3347 | 1 | — | 0090-elements-2.js |
| updateMathView | 3351 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3381 | 8 | — | 0090-elements-2.js |
| mathMarks | 3392 | 9 | — | 0090-elements-2.js |
| naturalSource | 3404 | 8 | — | 0090-elements-2.js |
| revealAt | 3412 | 10 | — | 0090-elements-2.js |
| revealIn | 3423 | 5 | — | 0090-elements-2.js |
| inputNotes | 3460 | 74 | — | 0090-elements-2.js |
| withNotes | 3536 | 10 | — | 0090-elements-2.js |
| previewFor | 3548 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3573 | 9 | — | 0090-elements-2.js |
| previewRefs | 3585 | 9 | — | 0090-elements-2.js |
| runPreview | 3594 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3631 | 16 | — | 0090-elements-2.js |
| shownText | 3648 | 6 | — | 0090-elements-2.js |
| displayResult | 3654 | 6 | — | 0090-elements-2.js |
| copyResultText | 3662 | 5 | — | 0090-elements-2.js |
| latexOf | 3670 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3704 | 20 | — | 0090-elements-2.js |
| ungroupText | 3726 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3732 | 4 | — | 0090-elements-2.js |
| resultText | 3736 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3747 | 40 | — | 0090-elements-2.js |
| supText | 3800 | 1 | — | 0090-elements-2.js |
| topApprox | 3802 | 13 | — | 0090-elements-2.js |
| resultLines | 3816 | 7 | — | 0090-elements-2.js |
| hasUnits | 3824 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3830 | 7 | — | 0090-elements-2.js |
| numberNodes | 3840 | 41 | — | 0090-elements-2.js |
| plainInto | 3882 | 14 | — | 0090-elements-2.js |
| groupText | 3902 | 14 | — | 0090-elements-2.js |
| mathWords | 3920 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3984 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4015 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4052 | 7 | — | 0090-elements-2.js |
| showResult | 4059 | 20 | — | 0090-elements-2.js |
| showReply | 4079 | 1 | — | 0090-elements-2.js |
| fitLines | 4082 | 33 | — | 0090-elements-2.js |
| isMathWord | 4118 | 1 | — | 0090-elements-2.js |
| mathResult | 4121 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4261 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4262 | 6 | — | 0090-elements-2.js |
| localMessage | 4268 | 13 | — | 0090-elements-2.js |
| sayable | 4289 | 1 | — | 0090-elements-2.js |
| POLE | 4290 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4291 | 1 | — | 0090-elements-2.js |
| typedCall | 4293 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4297 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4308 | 1 | — | 0100-giac-1.js |
| casKind | 4312 | 4 | — | 0100-giac-1.js |
| lateReply | 4316 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4318 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4329 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4330 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4340 | 7 | — | 0100-giac-1.js |
| casHint | 4348 | 13 | — | 0100-giac-1.js |
| casLoad | 4364 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4368 | 9 | — | 0100-giac-1.js |
| casFailText | 4379 | 1 | — | 0100-giac-1.js |
| casPlain | 4386 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4387 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4392 | 6 | — | 0100-giac-1.js |
| casChecks | 4401 | 1 | — | 0100-giac-1.js |
| casSame | 4402 | 1 | — | 0100-giac-1.js |
| casClose | 4402 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4403 | 1 | — | 0100-giac-1.js |
| casCheck | 4403 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4410 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4440 | 21 | — | 0100-giac-1.js |
| casAngled | 4466 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4472 | 12 | — | 0100-giac-1.js |
| casSigned | 4487 | 9 | — | 0100-giac-1.js |
| casTry | 4497 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4643 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4666 | 64 | — | 0100-giac-1.js |
| whyNone | 4731 | 6 | — | 0100-giac-1.js |
| topArgs | 4738 | 10 | — | 0100-giac-1.js |
| orderNote | 4750 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4753 | 1 | — | 0100-giac-1.js |
| engineForm | 4754 | 1 | — | 0100-giac-1.js |
| exactAgain | 4765 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4776 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4814 | 15 | — | 0100-giac-1.js |
| quantityName | 4829 | 1 | — | 0100-giac-1.js |
| dimText | 4831 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4843 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4848 | 25 | — | 0100-giac-1.js |
| showPreview | 4881 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4893 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4894 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4895 | 36 | — | 0100-giac-1.js |
| inchHint | 4934 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4945 | 1 | — | 0100-giac-1.js |
| symbolNote | 4948 | 20 | — | 0100-giac-1.js |
| inchNote | 4968 | 11 | — | 0100-giac-1.js |
| cutMessage | 4980 | 6 | — | 0100-giac-1.js |
| commit | 4999 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5015 | 3 | — | 0100-giac-1.js |
| commitWork | 5018 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5294 | 1 | — | 0100-giac-1.js |
| keptStale | 5295 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5297 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5301 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5308 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5354 | 19 | — | 0100-giac-1.js |
| releaseKept | 5375 | 31 | kept | 0100-giac-1.js |
| keptCut | 5412 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5463 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5487 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5497 | 16 | — | 0100-giac-1.js |
| definitionMade | 5513 | 24 | — | 0100-giac-1.js |
| setInput | 5537 | 11 | — | 0100-giac-1.js |
| hasAns | 5554 | 1 | — | 0110-giac-2.js |
| ansResolved | 5555 | 14 | — | 0110-giac-2.js |
| ansAgain | 5574 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5598 | 7 | — | 0110-giac-2.js |
| announce | 5630 | 7 | — | 0110-giac-2.js |
| formBoxes | 5663 | 1 | — | 0110-giac-2.js |
| cfRow | 5665 | 1 | — | 0110-giac-2.js |
| cfCol | 5666 | 1 | — | 0110-giac-2.js |
| cfOp | 5667 | 1 | — | 0110-giac-2.js |
| cfBig | 5668 | 1 | — | 0110-giac-2.js |
| cfT | 5669 | 1 | — | 0110-giac-2.js |
| cfLbl | 5670 | 1 | — | 0110-giac-2.js |
| textWidth | 5770 | 1 | — | 0110-giac-2.js |
| cfTeX | 5772 | 1 | — | 0110-giac-2.js |
| renderTeX | 5773 | 4 | — | 0110-giac-2.js |
| scanBox | 5781 | 11 | — | 0110-giac-2.js |
| boxText | 5793 | 5 | — | 0110-giac-2.js |
| isName | 5798 | 1 | — | 0110-giac-2.js |
| asUnknown | 5801 | 5 | — | 0110-giac-2.js |
| formUnknown | 5809 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5811 | 9 | — | 0110-giac-2.js |
| formVar | 5821 | 5 | — | 0110-giac-2.js |
| formValue | 5826 | 10 | — | 0110-giac-2.js |
| eqNames | 5837 | 4 | — | 0110-giac-2.js |
| countEq | 5841 | 1 | — | 0110-giac-2.js |
| formProblems | 5843 | 36 | — | 0110-giac-2.js |
| formMissing | 5880 | 9 | — | 0110-giac-2.js |
| openForm | 5890 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6013 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6075 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6099 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6149 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6153 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6188 | 7 | — | 0110-giac-2.js |
| showCellPos | 6195 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6200 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6228 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6238 | 1 | — | 0110-giac-2.js |
| buildEquations | 6239 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6273 | 2 | — | 0110-giac-2.js |
| removeEquation | 6275 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6286 | 6 | — | 0110-giac-2.js |
| eqSide | 6293 | 5 | — | 0110-giac-2.js |
| solveExpr | 6298 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6312 | 4 | — | 0110-giac-2.js |
| closeForm | 6316 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6328 | 4 | — | 0110-giac-2.js |
| focusBox | 6335 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6344 | 11 | — | 0110-giac-2.js |
| formEnter | 6358 | 17 | — | 0110-giac-2.js |
| formChanged | 6375 | 68 | — | 0110-giac-2.js |
| revealResult | 6447 | 14 | — | 0110-giac-2.js |
| formInsert | 6462 | 17 | — | 0110-giac-2.js |
| formCalculate | 6479 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6512 | 8 | — | 0110-giac-2.js |
| formRestore | 6520 | 8 | — | 0110-giac-2.js |
| formRemember | 6529 | 19 | — | 0110-giac-2.js |
| keepDraft | 6551 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6556 | 5 | — | 0110-giac-2.js |
| formStep | 6562 | 14 | — | 0110-giac-2.js |
| formClear | 6576 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6587 | 23 | — | 0110-giac-2.js |
| matrixCells | 6611 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6621 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6634 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6651 | 11 | — | 0110-giac-2.js |
| pasteValue | 6664 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6672 | 10 | — | 0110-giac-2.js |
| pastedValues | 6683 | 12 | — | 0110-giac-2.js |
| pasteText | 6697 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6703 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6770 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6779 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6808 | 27 | — | 0110-giac-2.js |
| parseBlock | 6835 | 17 | — | 0110-giac-2.js |
| formPaste | 6852 | 42 | — | 0110-giac-2.js |
| splitTop | 6896 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6907 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6950 | 9 | — | 0110-giac-2.js |
| hasX | 6965 | 1 | — | 0110-giac-2.js |
| r6 | 6966 | 1 | — | 0110-giac-2.js |
| eqVars | 6967 | 4 | — | 0110-giac-2.js |
| formGraphable | 6971 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6991 | 12 | — | 0110-giac-2.js |
| around | 7003 | 1 | — | 0110-giac-2.js |
| pairText | 7004 | 1 | — | 0110-giac-2.js |
| formGraph | 7005 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7089 | 11 | — | 0120-giac-3.js |
| plotSystem | 7101 | 15 | — | 0120-giac-3.js |
| matrixRows | 7127 | 15 | — | 0120-giac-3.js |
| graphRoute | 7142 | 39 | — | 0120-giac-3.js |
| graphOf | 7181 | 23 | — | 0120-giac-3.js |
| graphLabel | 7205 | 2 | — | 0120-giac-3.js |
| plottable | 7212 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7221 | 1 | — | 0120-giac-3.js |
| beforeClose | 7223 | 4 | — | 0120-giac-3.js |
| selectBox | 7229 | 17 | — | 0120-giac-3.js |
| firstPart | 7248 | 1 | — | 0120-giac-3.js |
| referenceParts | 7262 | 1 | — | 0120-giac-3.js |
| referenceText | 7263 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7264 | 1 | — | 0120-giac-3.js |
| lineRefs | 7266 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7267 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7294 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7296 | 20 | — | 0120-giac-3.js |
| putAns | 7319 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7330 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7332 | 1 | — | 0120-giac-3.js |
| rowValue | 7363 | 8 | — | 0120-giac-3.js |
| insertText | 7374 | 1 | — | 0120-giac-3.js |
| wrapValue | 7375 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7378 | 7 | — | 0120-giac-3.js |
| roundHowText | 7386 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7392 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7398 | 1 | — | 0120-giac-3.js |
| sureZeros | 7403 | 5 | — | 0120-giac-3.js |
| farFrom | 7409 | 8 | — | 0120-giac-3.js |
| halfUlp | 7418 | 1 | — | 0120-giac-3.js |
| keptValue | 7426 | 7 | — | 0120-giac-3.js |
| applyUnc | 7435 | 1 | — | 0120-giac-3.js |
| settlePM | 7440 | 1 | — | 0120-giac-3.js |
| settleUnc | 7445 | 22 | — | 0120-giac-3.js |
| pmRight | 7484 | 1 | — | 0120-giac-3.js |
| lossKind | 7485 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7500 | 1 | — | 0120-giac-3.js |
| lossFound | 7503 | 18 | — | 0120-giac-3.js |
| settleLoss | 7523 | 34 | — | 0120-giac-3.js |
| lossPreview | 7559 | 6 | — | 0120-giac-3.js |
| decParts | 7567 | 1 | — | 0120-giac-3.js |
| sigDigits | 7569 | 1 | — | 0120-giac-3.js |
| roundSig | 7571 | 1 | — | 0120-giac-3.js |
| decAgree | 7573 | 1 | — | 0120-giac-3.js |
| curPrecision | 7575 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7579 | 1 | — | 0120-giac-3.js |
| ansBack | 7595 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7613 | 1 | — | 0120-giac-3.js |
| bigGet | 7619 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7622 | 1 | — | 0120-giac-3.js |
| bigTried | 7623 | 1 | — | 0120-giac-3.js |
| hpGet | 7624 | 1 | — | 0120-giac-3.js |
| selUnc | 7628 | 5 | — | 0120-giac-3.js |
| lineUsable | 7634 | 1 | — | 0120-giac-3.js |
| refApprox | 7636 | 6 | — | 0120-giac-3.js |
| refineRefs | 7646 | 36 | — | 0120-giac-3.js |
| askExact | 7688 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7696 | 10 | — | 0120-giac-3.js |
| knowSure | 7708 | 26 | — | 0120-giac-3.js |
| sureRefs | 7735 | 1 | — | 0120-giac-3.js |
| lineAgain | 7741 | 1 | — | 0120-giac-3.js |
| ungrouped | 7742 | 1 | — | 0120-giac-3.js |
| bigExact | 7743 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7784 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7796 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7802 | 4 | — | 0120-giac-3.js |
| insertResult | 7807 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7845 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7854 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7856 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7862 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7863 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7871 | 1 | — | 0120-giac-3.js |
| renderHistory | 7879 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7918 | 4 | — | 0120-giac-3.js |
| drawOlder | 7922 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7937 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7941 | 12 | — | 0120-giac-3.js |
| historyItem | 7954 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8017 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8043 | 16 | — | 0120-giac-3.js |
| oneItems | 8065 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8066 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8067 | 11 | — | 0120-giac-3.js |
| oneLines | 8078 | 14 | — | 0120-giac-3.js |
| edgeFade | 8094 | 6 | — | 0120-giac-3.js |
| fadeSel | 8104 | 1 | — | 0120-giac-3.js |
| fadesIn | 8105 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8118 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8127 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8153 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8204 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8205 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8213 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8247 | 93 | — | 0120-giac-3.js |
| functionOfX | 8343 | 8 | — | 0120-giac-3.js |
| outerParens | 8352 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8371 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8430 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8440 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8450 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8463 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8467 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8479 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8481 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8494 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8497 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8517 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8523 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8524 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8531 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8561 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8562 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8566 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8584 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8702 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8749 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8935 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8997 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9029 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9050 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10164 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10178 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10181 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10187 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10188 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10209 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10210 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10222 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10232 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10294 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10334 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10463 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10505 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10512 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10513 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10525 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10526 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10527 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10528 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10534 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10560 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10568 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10634 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10676 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10685 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10694 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10703 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10713 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10727 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10743 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10748 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10760 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10761 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10763 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10766 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10772 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10785 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10786 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10788 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10795 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10813 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10824 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10829 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10843 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10858 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10872 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10873 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10922 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10924 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10967 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10985 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10993 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11014 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11015 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11027 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11043 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11077 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11091 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11244 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11253 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11271 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11280 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11301 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11307 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11328 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11334 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11344 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11359 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11391 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11396 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11435 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11464 | 17 | — | 0150-a-line-of-the.js |
| panel | 11483 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11528 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11601 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11609 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11630 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11635 | 14 | — | 0160-examples.js |
| runStarter | 11649 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11659 | 1 | — | 0160-examples.js |
| useExample | 11801 | 5 | — | 0160-examples.js |
| openExamples | 11806 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11840 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11875 | 7 | — | 0170-catalogs.js |
| catName | 11919 | 1 | — | 0170-catalogs.js |
| openCatalog | 12038 | 73 | — | 0170-catalogs.js |
| catalogRow | 12111 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12145 | 11 | — | 0170-catalogs.js |
| useItem | 12156 | 5 | — | 0170-catalogs.js |
| unitText | 12198 | 5 | — | 0170-catalogs.js |
| loadSugData | 12203 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12210 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12238 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12254 | 15 | — | 0170-catalogs.js |
| unitsIn | 12271 | 14 | — | 0170-catalogs.js |
| unitNote | 12285 | 1 | — | 0170-catalogs.js |
| conversionChips | 12320 | 13 | — | 0170-catalogs.js |
| nameChips | 12335 | 40 | — | 0170-catalogs.js |
| unitCategory | 12376 | 4 | — | 0170-catalogs.js |
| showSuggest | 12380 | 11 | — | 0170-catalogs.js |
| applySuggest | 12392 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12413 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12455 | 62 | — | 0170-catalogs.js |
| argContext | 12522 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12540 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12576 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12604 | 1 | — | 0180-plot.js |
| topParts | 12606 | 12 | — | 0180-plot.js |
| topEquals | 12619 | 9 | — | 0180-plot.js |
| polarText | 12631 | 1 | — | 0180-plot.js |
| lineItems | 12633 | 28 | — | 0180-plot.js |
| equal2dKey | 12665 | 1 | — | 0180-plot.js |
| equal2dFor | 12666 | 9 | — | 0180-plot.js |
| plotItems | 12675 | 7 | — | 0180-plot.js |
| itemDefines | 12685 | 1 | — | 0180-plot.js |
| boxKind | 12700 | 1 | — | 0180-plot.js |
| tRange | 12702 | 1 | — | 0180-plot.js |
| sampleCurve | 12704 | 27 | — | 0180-plot.js |
| marchCells | 12733 | 48 | — | 0180-plot.js |
| gridAxis | 12781 | 1 | — | 0180-plot.js |
| computeImplicit | 12783 | 50 | — | 0180-plot.js |
| implicitWindow | 12834 | 8 | — | 0180-plot.js |
| shownExpr | 12845 | 1 | — | 0180-plot.js |
| setItems | 12846 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12886 | 1 | — | 0190-sliders.js |
| sliderLetters | 12888 | 10 | — | 0190-sliders.js |
| withSliders | 12899 | 7 | — | 0190-sliders.js |
| sliderOf | 12909 | 9 | — | 0190-sliders.js |
| sliderSet | 12918 | 5 | — | 0190-sliders.js |
| sliderValues | 12923 | 5 | — | 0190-sliders.js |
| sliderShown | 12928 | 1 | — | 0190-sliders.js |
| sliderBox | 12931 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13059 | 22 | — | 0190-sliders.js |
| sliderGif | 13083 | 39 | — | 0190-sliders.js |
| frameWithBand | 13123 | 12 | — | 0190-sliders.js |
| closedCurve | 13137 | 6 | — | 0190-sliders.js |
| selfCrossings | 13149 | 35 | — | 0190-sliders.js |
| crossesItself | 13184 | 38 | — | 0190-sliders.js |
| overlapShare | 13225 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13261 | 1 | — | 0190-sliders.js |
| curveValue | 13262 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13278 | 23 | — | 0190-sliders.js |
| computeCurves | 13301 | 12 | — | 0190-sliders.js |
| curvesBox | 13314 | 8 | — | 0190-sliders.js |
| drawCurves | 13322 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13342 | 10 | — | 0190-sliders.js |
| openPlot | 13352 | 207 | — | 0190-sliders.js |
| openPlotWith | 13567 | 30 | — | 0190-sliders.js |
| askEngine | 13602 | 4 | — | 0190-sliders.js |
| askNumber | 13611 | 4 | — | 0190-sliders.js |
| askText | 13617 | 1 | — | 0190-sliders.js |
| withoutC | 13621 | 8 | — | 0190-sliders.js |
| applyPending | 13630 | 45 | — | 0190-sliders.js |
| compute | 13675 | 98 | — | 0190-sliders.js |
| autoView | 13773 | 50 | — | 0190-sliders.js |
| ctlRoom | 13824 | 4 | — | 0190-sliders.js |
| withoutRoom | 13829 | 5 | — | 0190-sliders.js |
| gifRoom | 13835 | 5 | — | 0190-sliders.js |
| niceStep | 13840 | 6 | — | 0190-sliders.js |
| engineNum | 13847 | 3 | — | 0190-sliders.js |
| fmt | 13851 | 7 | — | 0190-sliders.js |
| gridValues | 13860 | 8 | — | 0190-sliders.js |
| viewOk | 13869 | 4 | — | 0190-sliders.js |
| draw | 13873 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13984 | 27 | — | 0190-sliders.js |
| shortValue | 14013 | 10 | — | 0190-sliders.js |
| zoom | 14023 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14054 | 134 | — | 0190-sliders.js |
| showPoint | 14188 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14214 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14262 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14263 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14268 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14284 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14288 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14289 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14304 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14333 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14343 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14364 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14423 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14427 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14438 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14449 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14459 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14485 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14501 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14522 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14536 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14555 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14575 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14588 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14617 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14622 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14643 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14645 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14665 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14688 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14694 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14701 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14720 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14751 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14763 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14776 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14778 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14783 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14789 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14790 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14792 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14793 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14800 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14811 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14839 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14907 | 62 | — | 0230-area.js |
| syncAreaBox | 14970 | 8 | — | 0230-area.js |
| setAreaOpen | 14980 | 11 | — | 0230-area.js |
| revToggled | 14993 | 11 | — | 0230-area.js |
| revFailed | 15012 | 6 | — | 0230-area.js |
| revLit | 15018 | 1 | — | 0230-area.js |
| revTo3d | 15019 | 25 | — | 0230-area.js |
| revHint | 15046 | 13 | — | 0230-area.js |
| revReady | 15061 | 7 | — | 0230-area.js |
| buildShapes | 15072 | 27 | — | 0230-area.js |
| buildShapes2d | 15099 | 1 | — | 0230-area.js |
| drawShape2d | 15102 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15114 | 23 | — | 0230-area.js |
| areaG | 15137 | 1 | — | 0230-area.js |
| areaTyped | 15141 | 1 | — | 0230-area.js |
| areaPairChanged | 15142 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15214 | 16 | — | 0230-area.js |
| findCrossings | 15234 | 35 | — | 0230-area.js |
| crossingsOver | 15272 | 12 | — | 0230-area.js |
| niceNumber | 15286 | 14 | — | 0230-area.js |
| short | 15300 | 1 | — | 0230-area.js |
| numberPart | 15302 | 4 | — | 0230-area.js |
| splitRoots | 15307 | 8 | — | 0230-area.js |
| computeArea | 15318 | 11 | — | 0230-area.js |
| areaNotDrawn | 15330 | 10 | — | 0230-area.js |
| areaKey | 15341 | 4 | — | 0230-area.js |
| showAreaMode | 15345 | 7 | — | 0230-area.js |
| setAreaMode | 15352 | 11 | — | 0230-area.js |
| revealArea | 15364 | 9 | — | 0230-area.js |
| computeAreaOnly | 15374 | 75 | — | 0230-area.js |
| seriesY | 15451 | 11 | — | 0230-area.js |
| drawArea | 15462 | 88 | — | 0230-area.js |
| fmtK | 15551 | 5 | — | 0230-area.js |
| revState | 15557 | 4 | — | 0230-area.js |
| revUndoable | 15561 | 12 | — | 0230-area.js |
| revRestore | 15573 | 7 | — | 0230-area.js |
| revOpen | 15581 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15600 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15601 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15603 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15608 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15620 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15623 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15638 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15672 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15679 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15687 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15708 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15718 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15722 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15777 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15779 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15917 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15944 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16026 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16170 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16202 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16215 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16231 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16232 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16234 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16246 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16259 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16266 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16270 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16281 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16487 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16504 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16669 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16687 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16690 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16714 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16734 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16741 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16766 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16779 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16845 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16958 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16993 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17006 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17036 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17058 | 1 | — | 0260-volume.js |
| shapeTo3d | 17060 | 7 | — | 0260-volume.js |
| buildVolume3d | 17067 | 143 | — | 0260-volume.js |
| volumeAuto | 17212 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17224 | 6 | — | 0260-volume.js |
| drawSphere | 17232 | 26 | — | 0260-volume.js |
| clearVolume | 17259 | 8 | — | 0260-volume.js |
| setVolumeShade | 17269 | 15 | — | 0260-volume.js |
| solidNow | 17292 | 7 | — | 0260-volume.js |
| showSolidValues | 17299 | 17 | — | 0260-volume.js |
| solidRefresh | 17317 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17322 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17329 | 30 | — | 0260-volume.js |
| volumeSetup | 17360 | 10 | — | 0260-volume.js |
| realRegion | 17380 | 10 | — | 0260-volume.js |
| findRealRegion | 17390 | 58 | — | 0260-volume.js |
| signChanges | 17449 | 9 | — | 0260-volume.js |
| polar | 17458 | 1 | — | 0260-volume.js |
| regionExpr | 17461 | 6 | — | 0260-volume.js |
| regionNumeric | 17469 | 10 | — | 0260-volume.js |
| regionDigits | 17480 | 1 | — | 0260-volume.js |
| regionExact | 17486 | 1 | — | 0260-volume.js |
| regionIntegral | 17489 | 9 | — | 0260-volume.js |
| aboutValue | 17499 | 1 | — | 0260-volume.js |
| computeVolume | 17502 | 32 | — | 0260-volume.js |
| encOffer | 17537 | 9 | — | 0260-volume.js |
| computeSurface | 17548 | 64 | — | 0260-volume.js |
| encD | 17635 | 1 | — | 0260-volume.js |
| encGrid | 17637 | 5 | — | 0260-volume.js |
| encParts | 17643 | 22 | — | 0260-volume.js |
| encEdge | 17667 | 14 | — | 0260-volume.js |
| nearSimples | 17682 | 12 | — | 0260-volume.js |
| nearSimple | 17694 | 1 | — | 0260-volume.js |
| shiftSq | 17696 | 1 | — | 0260-volume.js |
| encValues | 17698 | 1 | — | 0260-volume.js |
| encRound | 17700 | 39 | — | 0260-volume.js |
| encRect | 17741 | 33 | — | 0260-volume.js |
| encSum | 17776 | 28 | — | 0260-volume.js |
| encNumeric | 17806 | 6 | — | 0260-volume.js |
| encText | 17813 | 12 | — | 0260-volume.js |
| encExpr | 17827 | 13 | — | 0260-volume.js |
| encIntegral | 17842 | 20 | — | 0260-volume.js |
| encRegion | 17865 | 34 | — | 0260-volume.js |
| computeEnclosed | 17900 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17990 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17991 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18004 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18016 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18037 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18039 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18139 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18212 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18229 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18229 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18231 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18238 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18253 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18261 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18267 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18301 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18311 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18323 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18407 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18413 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18422 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18494 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18496 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18505 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18530 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18561 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18627 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18647 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18660 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18671 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18672 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18678 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18728 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18729 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18735 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18759 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18768 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18799 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18806 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18809 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18816 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18834 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18838 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18862 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18869 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18874 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18875 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19059 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19072 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19122 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19130 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19146 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19180 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19198 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19199 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19206 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19212 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19224 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19229 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19244 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19263 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19284 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19334 | 10 | — | 0290-3d-plot-1.js |
| labText | 19345 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19348 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19349 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19360 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19375 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19380 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19399 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19414 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19443 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19445 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19447 | 1 | — | 0290-3d-plot-1.js |
| digits | 19449 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19459 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19463 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19470 | 29 | — | 0290-3d-plot-1.js |
| digText | 19500 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19509 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19511 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19513 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19517 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19529 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19609 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19618 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19634 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19641 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19814 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19841 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19870 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19891 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19903 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19916 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19929 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19987 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19990 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20019 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20097 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20128 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20169 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20214 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20221 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20227 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20236 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20241 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20247 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20248 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20249 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20253 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20254 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20255 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20263 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20315 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20339 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20396 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20426 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20457 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20481 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20488 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20543 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20550 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20761 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20780 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20823 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20826 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20827 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20829 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20833 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20839 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20954 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21003 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21023 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21158 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21171 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21228 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21349 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21514 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21557 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21757 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21778 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21780 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21791 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21810 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21841 | 1 | — | 0310-3d-plot-3.js |
| pp | 21843 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21846 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21853 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21863 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21870 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21908 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21948 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21956 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21963 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21993 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21995 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22002 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22019 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22033 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22108 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22223 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22293 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22322 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22375 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22400 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22459 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22471 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22723 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22727 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23510 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23523 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23544 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23575 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23795 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23796 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23798 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23814 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23820 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23832 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23878 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23892 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23912 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23935 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23959 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23980 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23995 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24015 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24041 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24051 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24075 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24088 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24114 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24651 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24657 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24659 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24678 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24736 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24740 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24746 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24754 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24766 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24970 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24973 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24976 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24977 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24978 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25004 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25011 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25023 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25032 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25052 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25075 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25081 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25085 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25104 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25142 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25186 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25222 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25223 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25229 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25231 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25243 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25256 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25268 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25279 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25298 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25311 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25333 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25340 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25352 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25357 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25402 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25430 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25445 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25482 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25550 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25770 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25795 | 14 | — | 0380-user-definitions.js |
| noteNames | 25810 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25829 | 8 | — | 0380-user-definitions.js |
| defineAgain | 25837 | 27 | — | 0380-user-definitions.js |
| renameDef | 25868 | 9 | — | 0380-user-definitions.js |
| defsNow | 25878 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25884 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25900 | 1 | — | 0380-user-definitions.js |
| openDefs | 25901 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26045 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26053 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26072 | 9 | — | 0390-exchange-rates.js |
| openRates | 26081 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26115 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26125 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26126 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26135 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26146 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26156 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26200 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26221 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26233 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26246 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26259 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26260 | 28 | — | 0400-history-search-selection.js |
| selKey | 26293 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26294 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26318 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26343 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26351 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26380 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26388 | 12 | — | 0400-history-search-selection.js |
| selMore | 26400 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26473 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26478 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26490 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26491 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26507 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26516 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26541 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26566 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26580 | 7 | — | 0410-memory-keys.js |
| showMemory | 26587 | 9 | — | 0410-memory-keys.js |
| memOp | 26602 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26619 | 3 | — | 0410-memory-keys.js |
| memAdd | 26622 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26677 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26682 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26699 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26709 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26715 | 5 | — | 0420-what-is-new.js |
| closeNews | 26722 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26723 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26774 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26797 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26798 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26801 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26812 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26814 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26843 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26853 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26858 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26867 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26917 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26919 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26935 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26944 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26953 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26971 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26993 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27011 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27020 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27037 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27040 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27046 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27055 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27065 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27076 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27100 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27121 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27122 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27136 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27142 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27148 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27163 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27267 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27274 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27302 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27308 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27317 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27324 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27331 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27333 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27339 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27344 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27349 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27350 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27351 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27360 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27365 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27376 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27383 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27407 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27410 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27427 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27458 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27465 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27468 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27471 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27475 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27486 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27505 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27724 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27742 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27744 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27752 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27755 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27764 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27771 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27778 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27806 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27807 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27811 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27823 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27837 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27899 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27932 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28020 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28033 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28066 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28130 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28132 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28170 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28201 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28223 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28282 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28292 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28302 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28400 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28474 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28523 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28597 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28637 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28643 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28701 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28708 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28710 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28730 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28731 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28732 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28738 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28784 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28803 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28809 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28815 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28861 | 1 | — | 0450-conversion.js |
| fuelFrom | 28862 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28865 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28884 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28886 | 5 | — | 0460-statistics-1.js |
| statNum | 28892 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28907 | 5 | — | 0460-statistics-1.js |
| statVal | 28916 | 4 | — | 0460-statistics-1.js |
| statPlain | 28928 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28939 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28951 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28963 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28976 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28983 | 4 | — | 0460-statistics-1.js |
| statMedian | 28993 | 1 | — | 0460-statistics-1.js |
| statSum | 28997 | 5 | — | 0460-statistics-1.js |
| statOne | 29003 | 17 | — | 0460-statistics-1.js |
| allSame | 29023 | 1 | — | 0460-statistics-1.js |
| statLine | 29026 | 17 | — | 0460-statistics-1.js |
| statR2 | 29045 | 10 | — | 0460-statistics-1.js |
| statModels | 29056 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29175 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29188 | 18 | — | 0460-statistics-1.js |
| slipKey | 29234 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29236 | 155 | — | 0460-statistics-1.js |
| importDecode | 29406 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29423 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29444 | 7 | — | 0460-statistics-1.js |
| importParse | 29452 | 33 | — | 0460-statistics-1.js |
| importFailText | 29485 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29496 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29511 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29586 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29610 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29616 | 2 | — | 0460-statistics-1.js |
| noteWord | 29620 | 1 | — | 0460-statistics-1.js |
| noteUses | 29622 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29636 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30310 | 9 | — | 0460-statistics-1.js |
| DISTS | 30320 | 7 | — | 0460-statistics-1.js |
| distCheck | 30329 | 7 | — | 0460-statistics-1.js |
| distPdf | 30337 | 14 | — | 0460-statistics-1.js |
| distMoments | 30372 | 7 | — | 0470-statistics-2.js |
| distRange | 30379 | 8 | — | 0470-statistics-2.js |
| distExpr | 30393 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30410 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30453 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30481 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30497 | 8 | — | 0470-statistics-2.js |
| tickNum | 30505 | 1 | — | 0470-statistics-2.js |
| binStep | 30509 | 10 | — | 0470-statistics-2.js |
| statPoly | 30520 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30541 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30543 | 1 | — | 0470-statistics-2.js |
| statsNow | 30549 | 1 | — | 0470-statistics-2.js |
| statsWith | 30556 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30568 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30591 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30605 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31343 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31730 | 1 | — | 0480-tools-1.js |
| toolMatches | 31731 | 6 | — | 0480-tools-1.js |
| toolTexts | 31742 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31755 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31764 | 4 | — | 0480-tools-1.js |
| toolMoment | 31773 | 1 | — | 0480-tools-1.js |
| toolCopy | 31774 | 1 | — | 0480-tools-1.js |
| toolKeep | 31775 | 1 | — | 0480-tools-1.js |
| toolMemo | 31777 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31778 | 1 | — | 0480-tools-1.js |
| itApi | 31779 | 8 | — | 0480-tools-1.js |
| loadCAD | 31788 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31794 | 4 | — | 0480-tools-1.js |
| cadApi | 31798 | 12 | — | 0480-tools-1.js |
| openCAD | 31810 | 4 | — | 0480-tools-1.js |
| pickCad | 31816 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31841 | 8 | — | 0480-tools-1.js |
| cadArrived | 31849 | 26 | — | 0480-tools-1.js |
| loadAR | 31876 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31879 | 4 | — | 0480-tools-1.js |
| arApi | 31885 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31892 | 3 | — | 0480-tools-1.js |
| loadTech | 31898 | 4 | — | 0480-tools-1.js |
| jsonOf | 31902 | 1 | — | 0480-tools-1.js |
| techApi | 31903 | 23 | — | 0480-tools-1.js |
| openTech | 31926 | 3 | — | 0480-tools-1.js |
| addToolLine | 31931 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31945 | 1 | — | 0480-tools-1.js |
| itKindOf | 31950 | 15 | — | 0480-tools-1.js |
| itWork | 31965 | 4 | — | 0480-tools-1.js |
| itPreview | 31970 | 8 | — | 0480-tools-1.js |
| itCommit | 31979 | 8 | — | 0480-tools-1.js |
| updateItBand | 31990 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32006 | 3 | — | 0480-tools-1.js |
| useTool | 32009 | 11 | — | 0480-tools-1.js |
| toolRow | 32020 | 5 | — | 0480-tools-1.js |
| openTools | 32025 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32091 | 2 | — | 0480-tools-1.js |
| PV | 32094 | 23 | — | 0480-tools-1.js |
| PHYS | 32119 | 144 | — | 0480-tools-1.js |
| sigDigits | 32264 | 8 | — | 0480-tools-1.js |
| sigRound | 32274 | 13 | — | 0480-tools-1.js |
| unitShow | 32288 | 1 | — | 0480-tools-1.js |
| supNum | 32289 | 1 | — | 0480-tools-1.js |
| unitDim | 32292 | 8 | — | 0480-tools-1.js |
| physValue | 32302 | 15 | — | 0480-tools-1.js |
| physParse | 32318 | 6 | — | 0480-tools-1.js |
| physSolve | 32325 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32366 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32567 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32568 | 1 | — | 0480-tools-1.js |
| prRng | 32571 | 5 | — | 0480-tools-1.js |
| prGcd | 32576 | 1 | — | 0480-tools-1.js |
| prQ | 32577 | 1 | — | 0480-tools-1.js |
| prQtext | 32578 | 1 | — | 0480-tools-1.js |
| prPoly | 32581 | 9 | — | 0480-tools-1.js |
| prMake | 32591 | 75 | — | 0480-tools-1.js |
| prSteps | 32667 | 1 | — | 0480-tools-1.js |
| prAsk | 32668 | 6 | — | 0480-tools-1.js |
| prAnswer | 32675 | 8 | — | 0480-tools-1.js |
| prParts | 32684 | 7 | — | 0480-tools-1.js |
| prJudge | 32692 | 23 | — | 0480-tools-1.js |
| prHint | 32716 | 11 | — | 0480-tools-1.js |
| prRedo | 32727 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32728 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32729 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32733 | 2 | — | 0480-tools-1.js |
| prIsIT | 32735 | 1 | — | 0480-tools-1.js |
| prSub | 32736 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32737 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32738 | 76 | — | 0480-tools-1.js |
| prAskIT | 32814 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32840 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32852 | 18 | — | 0480-tools-1.js |
| prHintIT | 32871 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32899 | 32 | — | 0480-tools-1.js |
| itGoName | 33047 | 6 | — | 0490-tools-2.js |
| itGo | 33053 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33058 | 23 | — | 0490-tools-2.js |
| openITIndex | 33081 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33095 | 13 | — | 0490-tools-2.js |
| prPrint | 33108 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33118 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33228 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33312 | 1 | — | 0490-tools-2.js |
| cardOf | 33321 | 1 | — | 0490-tools-2.js |
| levelName | 33322 | 1 | — | 0490-tools-2.js |
| openLearn | 33323 | 30 | — | 0490-tools-2.js |
| cardGraph | 33354 | 34 | — | 0490-tools-2.js |
| cardExample | 33392 | 18 | — | 0490-tools-2.js |
| cardSection | 33410 | 1 | — | 0490-tools-2.js |
| symLearned | 33427 | 1 | — | 0490-tools-2.js |
| symDictInto | 33428 | 26 | — | 0490-tools-2.js |
| symExample | 33458 | 7 | — | 0490-tools-2.js |
| symSlider | 33466 | 25 | — | 0490-tools-2.js |
| openSymCard | 33492 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33519 | 33 | — | 0490-tools-2.js |
| openCard | 33553 | 34 | — | 0490-tools-2.js |
| autoArgs | 33588 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33598 | 27 | — | 0490-tools-2.js |
| keyWhere | 33629 | 8 | — | 0490-tools-2.js |
| howShown | 33637 | 1 | — | 0490-tools-2.js |
| howGo | 33638 | 1 | — | 0490-tools-2.js |
| howRow | 33639 | 9 | — | 0490-tools-2.js |
| cardForLine | 33649 | 24 | — | 0490-tools-2.js |
| cardKeys | 33674 | 1 | — | 0490-tools-2.js |
| cardHow | 33679 | 7 | — | 0490-tools-2.js |
| lsE | 33687 | 1 | — | 0490-tools-2.js |
| lsS | 33688 | 1 | — | 0490-tools-2.js |
| ownText | 33690 | 1 | — | 0490-tools-2.js |
| lessonFill | 33701 | 10 | — | 0490-tools-2.js |
| prHow | 33713 | 1 | — | 0490-tools-2.js |
| unitSheet | 33716 | 10 | — | 0490-tools-2.js |
| newestLine | 33729 | 1 | — | 0490-tools-2.js |
| openToolId | 33730 | 1 | — | 0490-tools-2.js |
| open3dTry | 33731 | 7 | — | 0490-tools-2.js |
| needLine | 33738 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33739 | 36 | — | 0490-tools-2.js |
| openAppCard | 33775 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33794 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33799 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33807 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33819 | 8 | — | 0500-lists.js |
| openLists | 33827 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33837 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33904 | 2 | — | 0510-result-actions.js |
| copyActs | 33906 | 1 | — | 0510-result-actions.js |
| valueSheet | 33907 | 6 | — | 0510-result-actions.js |
| resultSheet | 33921 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33934 | 7 | — | 0510-result-actions.js |
| keepResult | 33948 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34121 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34326 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34363 | 11 | — | 0520-settings.js |
| fitBar | 34380 | 8 | — | 0520-settings.js |
| fitEntry | 34398 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34414 | 10 | — | 0520-settings.js |
| precisionSheet | 34425 | 14 | — | 0520-settings.js |
| cycle | 34439 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34465 | 5 | — | 0530-about.js |
| shareApp | 34471 | 6 | — | 0530-about.js |
| sendFeedback | 34479 | 9 | — | 0530-about.js |
| openAbout | 34488 | 51 | — | 0530-about.js |
| loadLicenses | 34540 | 10 | — | 0530-about.js |
| openLicenses | 34550 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34580 | 1 | — | 0540-pro.js |
| proPrompt | 34586 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34623 | 5 | — | 0540-pro.js |
| openTerms | 34631 | 1 | — | 0540-pro.js |
| cautionLine | 34637 | 4 | — | 0540-pro.js |
| joinSentences | 34642 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34647 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34659 | 1 | — | 0540-pro.js |
| PRO_LINE | 34661 | 24 | — | 0540-pro.js |
| PRO_INFO | 34686 | 32 | — | 0540-pro.js |
| proFeatures | 34722 | 7 | — | 0540-pro.js |
| proIco | 34752 | 6 | — | 0540-pro.js |
| freeFeatures | 34759 | 6 | — | 0540-pro.js |
| openPro | 34765 | 7 | — | 0540-pro.js |
| proStrip | 34776 | 18 | — | 0540-pro.js |
| fillPro | 34794 | 78 | — | 0540-pro.js |
| buyPro | 34872 | 4 | — | 0540-pro.js |
| restorePro | 34876 | 5 | — | 0540-pro.js |
| proChanged | 34882 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34898 | 30 | — | 0550-export.js |
| plainNumber | 34933 | 4 | — | 0550-export.js |
| clearHistImport | 34945 | 4 | histImport | 0550-export.js |
| importHistory | 34949 | 6 | histImport | 0550-export.js |
| csvContext | 34970 | 6 | — | 0550-export.js |
| readContext | 34976 | 13 | — | 0550-export.js |
| mapSnapshot | 34989 | 1 | — | 0550-export.js |
| fitFormOk | 34994 | 1 | — | 0550-export.js |
| histArith | 34995 | 1 | — | 0550-export.js |
| histValueOk | 34996 | 1 | — | 0550-export.js |
| saysExact | 34999 | 1 | — | 0550-export.js |
| keptValueOk | 35000 | 1 | — | 0550-export.js |
| histDec | 35008 | 1 | — | 0550-export.js |
| histKindCell | 35016 | 1 | — | 0550-export.js |
| histValueCell | 35023 | 1 | — | 0550-export.js |
| histSolFits | 35026 | 9 | — | 0550-export.js |
| histValueFits | 35038 | 21 | — | 0550-export.js |
| histToolFromFile | 35063 | 15 | — | 0550-export.js |
| withZeros | 35080 | 1 | — | 0550-export.js |
| histKeyExpr | 35081 | 1 | — | 0550-export.js |
| histFromComma | 35083 | 7 | — | 0550-export.js |
| histFromFile | 35094 | 6 | — | 0550-export.js |
| histExprFromFile | 35103 | 4 | — | 0550-export.js |
| histMinute | 35109 | 1 | — | 0550-export.js |
| histFileSame | 35122 | 23 | — | 0550-export.js |
| histAnswerKey | 35148 | 6 | — | 0550-export.js |
| histSameLine | 35157 | 2 | — | 0550-export.js |
| renumberRead | 35163 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35178 | 6 | — | 0550-export.js |
| parseHistoryFile | 35185 | 91 | — | 0550-export.js |
| histCsvKey | 35301 | 1 | — | 0550-export.js |
| readHistoryFile | 35310 | 85 | histPinned | 0550-export.js |
| historyFileText | 35399 | 1 | — | 0550-export.js |
| exportHistory | 35402 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35433 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35438 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35446 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35456 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35462 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35471 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35489 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35519 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35542 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35549 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35584 | 7 | — | 0570-back-pause.js |
| resetKeys | 35595 | 5 | — | 0570-back-pause.js |
| resetSheet | 35600 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35625 | 12 | — | 0570-back-pause.js |
| undoReady | 35639 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35643 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35645 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35648 | 7 | — | 0570-back-pause.js |
| resetAll | 35655 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35685 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35694 | 23 | — | 0570-back-pause.js |
| defsOf | 35717 | 1 | — | 0570-back-pause.js |
| namesGone | 35719 | 10 | — | 0570-back-pause.js |
| putBackLater | 35732 | 7 | — | 0570-back-pause.js |
| lostSheet | 35741 | 10 | — | 0570-back-pause.js |
| resetUndo | 35751 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35812 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35821 | 4 | — | 0570-back-pause.js |
| plainObj | 35825 | 1 | — | 0570-back-pause.js |
| keptInner | 35827 | 1 | — | 0570-back-pause.js |
| nameOk | 35829 | 1 | — | 0570-back-pause.js |
| textOk | 35830 | 1 | — | 0570-back-pause.js |
| defVarOk | 35831 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35832 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35835 | 2 | — | 0570-back-pause.js |
| backupValue | 35838 | 57 | — | 0570-back-pause.js |
| backupCheck | 35898 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35947 | 4 | — | 0570-back-pause.js |
| utf8Size | 35972 | 10 | — | 0570-back-pause.js |
| megabytes | 35982 | 1 | — | 0570-back-pause.js |
| groupedInt | 35983 | 1 | — | 0570-back-pause.js |
| backupOver | 35985 | 35 | — | 0570-back-pause.js |
| backupData | 36021 | 24 | — | 0570-back-pause.js |
| backupExport | 36045 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36082 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36096 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36114 | 13 | — | 0570-back-pause.js |
| backupArrived | 36128 | 7 | — | 0570-back-pause.js |
| backupSheet | 36136 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36166 | 1 | — | 0570-back-pause.js |
| defineEach | 36168 | 12 | — | 0570-back-pause.js |
| backupApply | 36180 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36231 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36232 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36265 | 3 | — | 0580-boot.js |
| activeSkin | 36268 | 1 | — | 0580-boot.js |
| skinFace | 36270 | 6 | — | 0580-boot.js |
| openSettingAt | 36277 | 8 | — | 0580-boot.js |
| openThemes | 36286 | 5 | — | 0580-boot.js |
| closeSkinTip | 36296 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36297 | 21 | skinTip | 0580-boot.js |
| tellBars | 36321 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36331 | 7 | — | 0580-boot.js |
| addKeyHint | 36339 | 4 | — | 0580-boot.js |
| syncKeyHints | 36343 | 6 | — | 0580-boot.js |
| fitKeyHints | 36351 | 13 | — | 0580-boot.js |
| applyTheme | 36365 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36396 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36420 | 20 | — | 0580-boot.js |
| chooseLanguage | 36443 | 5 | — | 0580-boot.js |
| langAutoLabel | 36449 | 5 | — | 0580-boot.js |
| langAutoNote | 36454 | 1 | — | 0580-boot.js |
| setLanguage | 36455 | 25 | — | 0580-boot.js |
| boot | 36504 | 28 | — | 0580-boot.js |
| startupMark | 36537 | 8 | — | 0580-boot.js |
| startEngine | 36545 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
